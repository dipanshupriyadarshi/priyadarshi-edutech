import {groups,pack,unpack,compare,check} from './archive91.js';
import {snapshot,singleWindow,apply} from './storage91.js';
const $=id=>document.getElementById(id);
const say=s=>$('status').textContent=s;
const fmt=n=>n<1024?n+' B':n<1048576?Math.ceil(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
let current=[],archive=null,busy=false,ready=false,canRestore=false,canErase=false;
const chosen=()=>Array.from(document.querySelectorAll('#list input:checked'),n=>n.value);
function selected(rows){const set=chosen();return rows.filter(r=>set.includes(r.group))}
function controls(){
  for(const n of document.querySelectorAll('input'))n.disabled=busy||!ready;
  $('save').disabled=busy||!ready||!selected(current).length;
  $('restore').disabled=busy||!ready||!canRestore;
  $('erase').disabled=busy||!ready||!canErase||$('confirm').value!=='RESET';
}
async function run(label,fn){
  if(busy)return;
  busy=true;controls();say(label);
  try{await fn()}catch(e){
    canRestore=canErase=false;
    say(e.name==='SyntaxError'?'Invalid backup data. Select another file.':e.message);
  }finally{busy=false;controls()}
}
function render(){
  const checked=ready?chosen():Object.keys(groups);
  $('list').replaceChildren();
  for(const [group,title] of Object.entries(groups)){
    const row=document.createElement('label'),box=document.createElement('input'),count=document.createElement('small');
    row.className='row';box.type='checkbox';box.value=group;box.checked=checked.includes(group);
    const records=current.filter(r=>r.group===group);
    const size=records.reduce((a,r)=>a+(r.value instanceof Blob?r.value.size:new Blob([JSON.stringify(r.value)]).size),0);
    count.textContent=records.length+' records · '+fmt(size);
    row.append(box,document.createTextNode(title),count);$('list').append(row);
  }
}
async function preview(){
  $('confirm').value='';canErase=canRestore=false;$('preview').textContent='';
  const local=selected(current);
  if(!archive){say(local.length+' device records selected. Download a copy before making changes.');return}
  const incoming=selected(archive.rows),stats=await compare(local,incoming);
  const summary=Object.keys(groups).filter(k=>incoming.some(r=>r.group===k)).map(k=>groups[k]+' · '+incoming.filter(r=>r.group===k).length);
  const conflict=[...new Set(stats.different.map(r=>groups[r.group]))];
  $('preview').textContent=[archive.created,...summary,stats.add.length+' new · '+stats.same+' identical · '+stats.different.length+' different',
    conflict.length?'Conflicts in '+conflict.join(', '):'',archive.ignored?archive.ignored+' unknown or unrelated legacy records ignored.':''].filter(Boolean).join('\n');
  canRestore=!conflict.length&&stats.add.length>0;
  canErase=!archive.legacy&&local.length>0&&incoming.length===local.length&&stats.same===local.length;
  say(canErase?'Backup matches the selected device data. No restore needed.':canRestore?'Review the preview before restoring.':conflict.length?'Restore paused. Resolve category conflicts first.':'No new records selected. Reset needs an exact backup.');
}
async function refresh(){
  current=await snapshot();render();ready=true;
  try{
    const {usage,quota}=await navigator.storage.estimate();
    $('capacity').textContent='Site storage including caches · '+fmt(usage)+' used of approximately '+fmt(quota);
  }catch{$('capacity').textContent='Storage estimate unavailable.'}
  await preview();
}
$('confirm').oninput=controls;
$('list').onchange=()=>run('Comparing selected categories…',preview);
$('file').onchange=()=>run('Checking backup and attachments…',async()=>{
  const file=$('file').files[0];archive=null;$('preview').textContent='';$('confirm').value='';
  if(file)archive=await unpack(file);
  await refresh();
});
$('save').onclick=()=>run('Preparing backup…',async()=>{
  current=await snapshot();render();
  const rows=selected(current),blob=await pack(rows);
  const parsed=await unpack(blob),result=await compare(rows,parsed.rows);
  check(result.same===rows.length,'Could not verify export. No file saved.');
  const a=document.createElement('a'),url=URL.createObjectURL(blob);
  a.download='Edutech-'+new Date().toISOString().replace(/[:.]/g,'-')+'.pebackup';a.href=url;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  await preview();say('Download requested · '+fmt(blob)+'. Check the saved file in step 2.');
});
function safeToRestore(rows){
  // Archives are data, never templates. Reject active content, including old HTML annotations.
  const active=/<\s*(?:script|iframe|object|embed|svg|math|link|style|base|meta|form|video|audio|img|input|button|template)\b|<[^>]*\s(?:on[\w:-]+|src\w*|href|action|formaction)\s*=|(?:javascript|vbscript)\s*:|url\s*\(/i;
  for(const r of rows){
    if(r.value instanceof Blob)continue;
    const inspect=v=>{
      if(typeof v==='string')check(!active.test(v),'Potential active content in '+groups[r.group]+'. Exclude this category and review the source.');
      else if(v&&typeof v==='object')Object.values(v).forEach(inspect);
    };
    inspect(r.value);
    if(typeof r.value==='string'){
      const structured=/^(?:pe\.v(?:2|21)\.|pe\.v8\.BPSC|pe\.v4\.cards\.|priyaHistoryV2|priya\.notebook\.v1\.|priyadarshi(?:Daily28Progress|MissionBPSC\.v1)|pe\.endgame72\.|bpsc(?:History|Marks|Session)$|pe2:quiz:)/.test(r.key);
      if(structured)inspect(JSON.parse(r.value,(key,v)=>{
        check(!['__proto__','constructor','prototype'].includes(key),'Unsupported record field.');
        return v;
      }));
    }
  }
}
function commit(remove){
  if(!archive||busy||(remove?(!canErase||$('confirm').value!=='RESET'):!canRestore))return;
  const rows=selected(archive.rows);
  const action=remove?'Erase':'Restore';
  if(!window.confirm(action+' selected data on this device?\n'+[...new Set(rows.map(r=>groups[r.group]))].join('\n')))return;
  run('Checking other windows…',async()=>{
    check(navigator.locks,'This browser cannot lock storage safely. Use a browser with Web Locks.');
    safeToRestore(rows);
    await navigator.locks.request('pe.recovery91',{ifAvailable:true},async lock=>{
      check(lock,'Another operation is running.');
      const count=await apply(rows,remove,singleWindow,name=>say(action+' · '+name+'…'));
      archive=null;$('file').value='';$('confirm').value='';canRestore=canErase=false;
      await refresh();say((remove?'Erased ':'Restored ')+count+' records. Storage verified. Return to the dashboard.');
    });
  });
}
$('erase').onclick=()=>commit(true);
$('restore').onclick=()=>commit(false);
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
run('Reading device storage…',refresh);

if(location.hash==='#danger')$('danger').open=true;
