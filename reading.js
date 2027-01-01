(()=>{const s=document.createElement('script');s.src=new URL('watermark.js',document.currentScript.src);document.head.append(s)})();
DAILY28[22]=[{"subject":"Bihar Special","title":"Bihar: economy, Budget 2026-27, Economic Survey","filename":"Endgame 72, Day 22, Bihar.pdf","pages":{"length":7}},{"subject":"Polity","title":"Constitution: making, Preamble, rights, Directive Principles","filename":"Endgame 72, Day 22, Polity.pdf","pages":{"length":8}},{"subject":"Maths","title":"Arithmetic: numbers and simplification","filename":"Endgame 72, Day 22, Maths.pdf","pages":{"length":6}}];
dayFiles[22]='data/day22.js';
DAILY28[20]=[{"subject": "Bihar Special", "title": "Bihar: crops, minerals, industry", "filename": "Endgame 72, Day 20, Bihar.pdf", "pages": {"length": 7}}, {"subject": "Geography", "title": "World: continents, countries, mountains, rivers", "filename": "Endgame 72, Day 20, Geography.pdf", "pages": {"length": 9}}, {"subject": "Maths", "title": "Direction and distance: 6 more forms", "filename": "Endgame 72, Day 20, Maths.pdf", "pages": {"length": 6}}];
dayFiles[20]='data/day20.js';
DAILY28[21]=[{"subject": "Bihar Special", "title": "Bihar: Census, districts, fairs, art", "filename": "Endgame 72, Day 21, Bihar.pdf", "pages": {"length": 9}}, {"subject": "Geography", "title": "World: oceans, straits, climate, resources", "filename": "Endgame 72, Day 21, Geography.pdf", "pages": {"length": 8}}, {"subject": "Maths", "title": "Ranking and order: 5 more forms", "filename": "Endgame 72, Day 21, Maths.pdf", "pages": {"length": 6}}];
dayFiles[21]='data/day21.js';
DAILY28[18]=[{subject:'Test 3',title:'General Studies · Booklet C',pages:{length:0}}]
TESTDAYS[18]={num:3}
DAILY28[19]=[
 {subject:'Bihar Special',title:'Bihar: rivers, relief, climate, wildlife',pages:{length:8}},
 {subject:'Geography',title:'Environment, parks, wildlife',pages:{length:10}},
 {subject:'Maths',title:'Blood relations: 4 more forms',pages:{length:5}}
]
dayFiles[19]='data/day19.js';
(()=>{
 const overview=testDay
 testDay=function(n){
  if(+n!==18)return overview(n)
  clearInterval(testTimer)
  document.getElementById('app').innerHTML=`<section class="panel daily-shell"><button onclick="dailyHome()">← All 28 days</button>
   <div class="daily-hero"><h2>Day 18 — Test 3</h2><p>150 questions · 120 minutes · Series C · Days 1–17</p></div>
   <p>Original PCS Valley question booklet and English solutions</p>
   <div class="row"><button onclick="dailyReset(18)">Reset day</button><span id="day18status">${dailyProgress()['18:0']?'✓ Test completed':'Pending'}</span></div></section>`
  window.scrollTo(0,0)
 }
})();
// Register Day 17 with the existing lazy reader.
DAILY28[17] = [
  {subject:'Geography',title:'India: crops, minerals, industry, people',pages:{length:12},filename:'Endgame 72, Day 17, Geography.pdf'},
  {subject:'Bihar Special',title:'Modern Bihar: people, press, organisations',pages:{length:5},filename:'Endgame 72, Day 17, History.pdf'},
  {subject:'Maths',title:'Logic',pages:{length:6},filename:'Endgame 72, Day 17, Maths.pdf'}
];
dayFiles[17]='data/day17.js';
(()=>{
  const home=renderHome;
  function refreshCount(){
    const p=document.querySelector('#app button[onclick="dailyHome()"]')?.previousElementSibling;
    if(p?.matches('p') && p.textContent.includes('days available'))
      p.textContent=p.textContent.replace(/\d+ days available/,dailyStats().ready+' days available').replace(/\d+ full-length tests/,Object.keys(TESTDAYS).length+' full-length tests');
  }
  renderHome=function(...args){const result=home.apply(this,args);refreshCount();return result};
  refreshCount();
})();
(()=>{
const bundled={"22-0":"audio/Day_22_Bihar.m4a","22-1":"audio/Day_22_Polity-web.m4a","20-0":"audio/Day_20_Bihar_Economy-web.m4a","20-1":"audio/Day_20_Geography-web.m4a","21-0":"audio/Day_21_Bihar-web.m4a","21-1":"audio/Day_21_Geography-web.m4a","19-0":"audio/day19-Bihar_Special.m4a","19-1":"audio/day19-Geography.m4a","17-0":"audio/day17-geography.m4a","17-1":"audio/day17-bihar-history.m4a","1-0": "audio/day01-history.m4a", "1-2": "audio/day01-science.m4a", "2-0": "audio/day02-history.m4a", "2-1": "audio/day02-science.m4a", "3-0": "audio/day03-history.m4a", "3-1": "audio/day03-science.m4a", "4-0": "audio/day04-history.m4a", "4-1": "audio/day04-science.m4a", "5-0": "audio/day05-history.m4a", "5-1": "audio/day05-science.m4a", "7-0": "audio/day07-history.m4a", "7-1": "audio/day07-science.m4a", "8-0": "audio/day08-history.m4a", "8-1": "audio/day08-science.m4a", "9-0": "audio/day09-history.m4a", "9-1": "audio/day09-science.m4a", "10-0": "audio/day10-history.m4a", "10-1": "audio/day10-science.m4a", "11-0": "audio/day11-history.m4a", "11-1": "audio/day11-science.m4a", "13-0": "audio/day13-history.m4a", "13-1": "audio/day13-science.m4a", "14-0": "audio/day14-bihar-special.m4a", "14-1": "audio/day14-geography.m4a", "15-0": "audio/day15-bihar-special.m4a", "15-1": "audio/day15-geography.m4a", "16-0": "audio/day16-bihar-special.m4a", "16-1": "audio/day16-geography.m4a"};
window.peBundledAudio=Object.freeze({...bundled});
const $=s=>document.querySelector(s), get=(k,d)=>{try{return JSON.parse(localStorage.getItem('pe2:'+k))??d}catch{return d}},save=(k,x)=>{try{localStorage.setItem('pe2:'+k,JSON.stringify(x));return true}catch{return false}};
const css=document.createElement('style');css.textContent=`
#peTint,.peDialog:after{content:"";position:fixed;inset:0;pointer-events:none;background:rgba(255,155,24,var(--warm,0));mix-blend-mode:multiply;z-index:2147483647}
.peDialog{color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:17px;padding:clamp(14px,3vw,26px);width:min(660px,95vw);max-height:88dvh;box-shadow:0 18px 70px #10244338}
.peDialog::backdrop{background:#07172e88}.peDialog h3{margin:14px 0;font-size:19px;line-height:1.5}.peDialog button{white-space:normal;overflow-wrap:anywhere}.peDialog .peAnswer{display:block;text-align:left;width:100%;margin:8px 0;padding:12px;opacity:1}.peAnswer.right{background:#dcfce7;color:#14532d;border-color:#16a34a}.peAnswer.wrong{background:#ffe4e6;color:#881337;border-color:#e11d48}
.peRow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.peRow strong{margin-right:auto}.peDialog progress{width:100%;accent-color:#2563eb}.peDialog aside{padding:12px;border-left:3px solid #3b82f6;background:var(--bg);margin:12px 0}.peAudio{border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:10px;margin:12px 0}.peAudio audio{max-width:100%;min-width:0;flex:1 1 240px;height:40px}.peAudio small{overflow-wrap:anywhere}.peAudio button,.peAudio select{padding:8px;font-size:14px}.peWarm[aria-pressed=true]{background:#ffe3a6;color:#6b3805;border-color:#f4b856}.peDialog input[type=range]{width:100%;accent-color:#d97706}header .peRow{justify-content:end}
@media(max-width:650px){header{flex-wrap:wrap}header .peRow{margin-left:auto}header .peRow button{padding:7px 10px;font-size:13px}.peAudio audio{flex-basis:100%}}
@media print{#peTint,.peWarm,.peAudio,.peDialog,.pePractice{display:none!important}}`;
document.head.append(css);
const tint=document.createElement('div');tint.id='peTint';tint.setAttribute('aria-hidden','true');document.body.append(tint);
function warm(v){document.documentElement.style.setProperty('--warm',v*.0045);document.querySelectorAll('.peWarm').forEach(b=>b.setAttribute('aria-pressed',v>0));save('warm',v)}
function dialog(){const d=document.createElement('dialog');d.className='peDialog';document.body.append(d);d.onclose=()=>d.remove();d.showModal();return d}
function filter(){let d=dialog();d.innerHTML='<div class="peRow"><strong>Blue light filter</strong><button>Done</button></div><p>Screen warmth · <output></output></p><input aria-label="Screen warmth" type="range" min="0" max="100"><div class="peRow"></div>';d.querySelector('button').onclick=()=>d.close();let r=d.querySelector('input');function update(n){r.value=n;d.querySelector('output').textContent=n+'%';warm(+n)}r.oninput=()=>update(r.value);update(get('warm',0));['Off','Low','Medium','High'].forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>update([0,25,50,80][i]);d.lastChild.append(b)})}
const theme=$('header>button'),tools=document.createElement('div');tools.className='peRow';theme.before(tools);tools.append(theme);
function addWarm(row){let b=document.createElement('button');b.className='peWarm';b.textContent='☀ Blue light filter';b.onclick=filter;row.append(b);warm(get('warm',0))}
addWarm(tools);
function practice(n,i,host){const k=n+'-'+i,qs=window.dailyQuestions?.[k];if(!qs)return;const b=document.createElement('button');b.className='pePractice';host.append(b);
const load=()=>get('quiz:'+k,[]);function label(){let j=load().length;b.textContent=(j===qs.length?'Review':j?'Resume':'Practice')+' · '+(j?j+'/':'')+qs.length+' MCQs'}label();
b.onclick=()=>{const d=dialog();let answers=load(),pos=answers.length,stored=true;
function draw(){d.innerHTML='<div class="peRow"><strong></strong><button>Close</button></div><progress></progress><div class="peBody"></div><div class="peRow"></div>';d.querySelector('strong').textContent='Day '+n+' · '+DAILY28[n][i].subject+' · PDF practice';d.querySelector('button').onclick=()=>d.close();let pr=d.querySelector('progress');pr.max=qs.length;pr.value=answers.length;let area=d.querySelector('.peBody');
function el(tag,t,host=area){let x=document.createElement(tag);x.textContent=t;host.append(x);return x}
function nav(t,fn,blue){let x=el('button',t,d.lastChild);x.onclick=fn;if(blue)x.className='primary'}
if(!stored)el('small','Browser storage full. This attempt is temporary.');
if(pos===qs.length){let score=answers.filter((v,j)=>v===qs[j][2]).length;el('h3','Score · '+score+' / '+qs.length);el('p',Math.round(score*100/qs.length)+'% accuracy · '+(qs.length-score)+' incorrect');nav('Review answers',()=>{pos=0;draw()});nav('Try again',()=>{if(confirm('Clear this practice attempt and start again?')){answers=[];stored=save('quiz:'+k,answers);pos=0;draw()}},true)}
else{let [t,opts,a,page,e]=qs[pos],done=pos<answers.length;
el('small','Question '+(pos+1)+' of '+qs.length+(page?' · PDF page '+page:' · Topic practice'));el('h3',t);
opts.forEach((o,j)=>{let x=el('button','ABCD'[j]+'.  '+o);x.className='peAnswer';x.disabled=done;if(done){if(j===a)x.classList.add('right');else if(j===answers[pos])x.classList.add('wrong')}x.onclick=()=>{if(pos!==answers.length)return;answers.push(j);stored=save('quiz:'+k,answers);draw()}});
if(pos)nav('Previous',()=>{pos--;draw()});
if(done){el('aside',(a===answers[pos]?'Correct. ':'Correct answer: '+opts[a]+'. ')+e);
 const detail=window.PEDailySteps?.[k]?.[pos];
 if(detail&&detail[0]===t&&detail[1]===opts[a]&&detail[3].startsWith('https://')){
  const box=el('section','');box.className='peSteps';box.style.cssText='margin-block:10px;line-height:1.55;overflow-wrap:anywhere';
  el('strong','Worked solution',box);
  el('p',detail[2],box);
  const url=new URL(detail[3]);
  const link=el('a','Concept reference · '+url.hostname.replace(/^www[.]/,'')+' ↗',box);
  link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';
  link.style.cssText='color:inherit;text-decoration:underline;display:inline-block;padding:8px 0';
 }
 if(page)nav('View page '+page,()=>{d.close();if(!$('.daily-reader'))dailyRead(n,i);requestAnimationFrame(()=>$('#daily-page-'+(page-1))?.scrollIntoView({block:'start'}))});nav(pos+1===qs.length?'Results':'Next →',()=>{pos++;draw()},true)}
}d.scrollTop=0;label()}draw()}
}
const db=()=>new Promise((ok,no)=>{let req=indexedDB.open('peStudyRecordings',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks');req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)});
async function track(method,k,file){let base=await db();return new Promise((ok,no)=>{let tx=base.transaction('tracks',method==='get'?'readonly':'readwrite'),s=tx.objectStore('tracks'),r=method==='put'?s.put(file,k):s[method](k);tx.oncomplete=()=>{base.close();ok(r.result)};tx.onabort=()=>{base.close();no(tx.error)}})}
let cleanup=()=>{};
function sound(n,i){let k=n+'-'+i,box=document.createElement('div');box.className='peAudio';$('.daily-reader h2').after(box);
box.innerHTML='<div class="peRow"><strong>Listen to notes</strong><button>Add audio</button><input hidden type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg"><button hidden>Remove</button></div><div class="peRow" hidden style="display:none;margin-top:8px"><audio controls preload="metadata"></audio><select aria-label="Playback speed">'+[.75,1,1.25,1.5,1.75,2].map(x=>'<option '+(x===1?'selected':'')+' value="'+x+'">'+x+'×</option>').join('')+'</select></div><small role="status">Attach a recording for this PDF on this device.</small>';
let [pick,remove]=box.querySelectorAll('button'),input=box.querySelector('input'),player=box.querySelector('audio'),speed=box.querySelector('select'),msg=box.querySelector('small'),url='',token=0;
function stop(){player.ontimeupdate=player.onloadedmetadata=player.onerror=null;player.pause();if(url)URL.revokeObjectURL(url);url='';player.removeAttribute('src');player.load()}
cleanup=()=>{token++;stop()};
function show(f){stop();const builtin=!f&&bundled[k];if(builtin)f={name:builtin,size:0};player.parentNode.style.display=f?'flex':'none';player.parentNode.hidden=!f;remove.hidden=!f||!!builtin;pick.textContent=builtin?'Use local audio':f?'Replace audio':'Add audio';msg.textContent=builtin?'Day '+n+' · '+DAILY28[n][i].subject+' · Audio notes':f?f.name+' · Saved in this browser':'Attach a recording for this PDF on this device.';if(!f)return;
let id='time:'+k+':'+f.name+':'+f.size;player.onloadedmetadata=()=>{let t=get(id,0);if(t<player.duration-1)player.currentTime=t;player.playbackRate=+speed.value};player.ontimeupdate=()=>{if(player.readyState)save(id,player.ended?0:player.currentTime)};player.onerror=()=>{if(player.hasAttribute('src'))msg.textContent='Cannot play this file. Try MP3.'};speed.onchange=()=>player.playbackRate=+speed.value;if(builtin)player.src=builtin;else player.src=url=URL.createObjectURL(f)}
pick.onclick=()=>input.click();input.onchange=async()=>{let f=input.files[0];input.value='';if(!f)return;const x=++token;try{await track('put',k,f);if(x===token)show(f)}catch{if(x===token){show(f);msg.textContent='Temporary playback only. Browser storage unavailable.'}}};
remove.onclick=async()=>{if(!confirm('Remove this recording from this browser?'))return;token++;try{await track('delete',k);show(null)}catch{msg.textContent='Could not remove saved recording.'}};
track('get',k).then(f=>{if(!token)show(f)}).catch(()=>{if(!token)show(null)});practice(n,i,box.firstChild)}
const day=dailyDay,read=dailyRead;
dailyDay=function(n){const result=day(n);Promise.resolve(result).then(()=>{document.querySelectorAll('.daily-subject').forEach(card=>{const btn=card.querySelector('button[onclick^="dailyRead"]'),m=btn?.getAttribute('onclick').match(/dailyRead\((\d+),(\d+)\)/);if(m&&+m[1]===+n&&!card.querySelector('.pePractice')){if(bundled[n+'-'+m[2]]){let badge=document.createElement('small');badge.textContent=' · ♫ Audio available';badge.style.cssText='font-weight:500;font-size:13px;color:var(--muted)';card.querySelector('h3').append(badge)}practice(+n,+m[2],btn.parentNode);let check=card.querySelector('.daily-check');if(check)check.parentNode.append(check)}})});return result};
dailyRead=function(n,i){cleanup();read(n,i);addWarm($('.daily-readerbar'));sound(n,i)};
new MutationObserver(()=>{if(!$('.peAudio')){cleanup();cleanup=()=>{}}}).observe($('#app'),{childList:true});
})();

/* Load independent extensions after the existing reader has initialized. */
window.peV2Ready=(async()=>{
 // Fetch the two above-the-fold modules alongside the ordered extensions.
 for(const file of ['dashboard8.js','inspiration.js']){
  const link=document.createElement('link');link.rel='modulepreload';link.href=file;document.head.append(link)
 }
 const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.async=['portal-switch.js','economy-entry.js','day17-practice.js'].includes(src);s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error(src+' failed to load'));document.head.append(s)});
 await Promise.all(['endgame-tests.js','endgame.js','day19-practice.js','day17-practice.js','offline.js','v2.js','hindi.js','evidence.js','v21.js','portal-switch.js','economy-entry.js'].map(src=>load(src+'?v=20261231-111').catch(e=>console.error(e.message))));
})();
