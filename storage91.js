import {groups,databases,owner,check,compare} from './archive91.js';

const web=store=>store==='local'?localStorage:sessionStorage;
const select=(rows,key)=>rows.filter(r=>r.group===key);
function connect(spec,create){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(spec.name,1);
    let stopped=false,absent=false;
    req.onblocked=()=>{stopped=true;reject(Error('Database blocked. Close other app windows and retry.'))};
    req.onupgradeneeded=()=>{
      if(stopped||!create){absent=!create;req.transaction.abort();return}
      for(const s of spec.stores)req.result.createObjectStore(s);
    };
    req.onerror=()=>absent?resolve(null):reject(req.error);
    req.onsuccess=()=>{
      const db=req.result;
      if(stopped){db.close();return}
      if(db.objectStoreNames.length!==spec.stores.length||spec.stores.some(s=>!db.objectStoreNames.contains(s))){
        db.close();reject(Error('Unexpected database layout. Update the app before continuing.'));return;
      }
      db.onversionchange=()=>db.close();resolve(db);
    };
  });
}
async function transaction(group,mode,run){
  const spec=databases[group],db=await connect(spec,mode==='add');
  if(!db){check(mode==='read','Data changed. Reload and check the backup.');return}
  try{
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(spec.stores,mode==='read'?'readonly':'readwrite');
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error||Error('Storage operation cancelled.'));
      try{run(tx,spec.stores)}catch(e){tx.abort();reject(e)}
    });
  }finally{db.close()}
}
export async function snapshot(chosen=Object.keys(groups)){
  const rows=[];
  for(const store of ['local','session']){
    const s=web(store);
    for(let n=0;n<s.length;n++){
      const key=s.key(n),group=owner(key);
      if(group&&chosen.includes(group))rows.push({store,group,key,value:s.getItem(key)});
    }
  }
  for(const group of Object.keys(databases))if(chosen.includes(group)){
    await transaction(group,'read',(tx,stores)=>{
      for(const store of stores){
        const request=tx.objectStore(store).openCursor();
        request.onsuccess=()=>{
          const c=request.result;
          if(c){rows.push({group,store,key:c.key,value:c.value});c.continue()}
        };
      }
    });
  }
  return rows;
}
export async function singleWindow(){
  check(window===top&&location.pathname==='/reset.html','Open the dedicated data page from the main dashboard.');
  const worker=navigator.serviceWorker?.controller;
  check(worker,'No active app worker. Open the dashboard online, then reload this page.');
  const tabs=await new Promise(resolve=>{
    const ch=new MessageChannel();
    const finish=v=>{clearTimeout(timer);ch.port1.close();resolve(v)};
    const timer=setTimeout(()=>finish(true),4000);
    ch.port1.onmessage=e=>finish(e.data);
    worker.postMessage('pe-check-tabs',[ch.port2]);
  });
  check(tabs===false&&navigator.serviceWorker.controller===worker,'Close other Edutech windows, including installed apps, and retry. If a worker is updating, reload.');
}
function changeWeb(r,remove){
  const s=web(r.store);
  check(s.getItem(r.key)===(remove?r.value:null),'Record changed. Refresh the preview.');
  if(remove)s.removeItem(r.key);else s.setItem(r.key,r.value);
}
async function changeDB(group,rows,remove){
  await transaction(group,remove?'remove':'add',tx=>{
    for(const r of rows){
      const s=tx.objectStore(r.store);
      if(remove)s.delete(r.key);else s.add(r.value,r.key);
    }
  });
}
async function exact(found,expected){
  const delta=await compare(found,expected);
  check(found.length===expected.length&&delta.same===expected.length,'Stored records differ from the preview. Refresh and try again.');
}
// Each IndexedDB has its own transaction. Reverse completed steps on failure.
// A browser crash cannot be rolled back by JS. Reset therefore requires a matching file.
export async function apply(rows,remove,guard=singleWindow,progress=()=>{}){
  check(rows.length,'No selected records in the file.');
  const chosen=[...new Set(rows.map(r=>r.group))];
  await guard();
  const before=await snapshot(chosen);
  const diff=await compare(before,rows);
  check(!diff.different.length,'Existing data differs. Deselect the conflicting category or restore on a fresh profile.');
  if(remove)await exact(before,rows);
  const changes=remove?before:diff.add;
  if(!changes.length)return 0;
  const undo=[];
  try{
    for(const group of Object.keys(databases)){
      const items=select(changes,group);
      if(!items.length)continue;
      progress(groups[group]);
      await exact(await snapshot([group]),select(before,group));
      await guard();
      await changeDB(group,items,remove);
      undo.push(()=>changeDB(group,items,!remove));
    }
    await guard();
    for(const r of changes){
      if(databases[r.group])continue;
      changeWeb(r,remove);undo.push(()=>changeWeb(r,!remove));
    }
    await exact(await snapshot(chosen),remove?[]:before.concat(changes));
    await guard();
    sessionStorage.setItem('pe.resetAt',String(Date.now()));
    return changes.length;
  }catch(e){
    let incomplete=false;
    for(const reverse of undo.reverse())try{await reverse()}catch{incomplete=true}
    try{await exact(await snapshot(chosen),before)}catch{incomplete=true}
    throw Error(incomplete?'Recovery incomplete. Keep your archive and check saved data before continuing.':e.message+' Previous records verified.');
  }
}
