(()=>{
'use strict';
// Publish tab and home screen icons even without service worker support.
for(const [rel,href,sizes,type] of [
 ['icon','favicon-32.png','32x32','image/png'],
 ['icon','favicon.svg','any','image/svg+xml'],
 ['apple-touch-icon','apple-touch-icon.png','180x180','image/png']
]){
 const link=document.createElement('link');
 Object.assign(link,{rel,href,type});
 link.setAttribute('sizes',sizes);
 document.head.append(link);
}
if(!('serviceWorker' in navigator)||!('caches' in window))return;
let manifest=document.createElement('link');manifest.rel='manifest';manifest.href='manifest.webmanifest';document.head.append(manifest);
let theme=document.createElement('meta');theme.name='theme-color';theme.content='#132541';document.head.append(theme);
let installPrompt=null,registration=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
navigator.serviceWorker.register('sw.js').then(r=>{registration=r;
 const notify=()=>{
  const ready=document.getElementById('peReady96')
  if(ready)ready.hidden=!r.waiting
  else if(r.waiting){
   const button=document.createElement('button');button.id='peReady96';button.textContent='Update ready · Apply'
   button.onclick=()=>apply(r);document.querySelector('body > header')?.append(button)
  }
 const x=[...document.querySelectorAll('.v2-dashboard button')].find(b=>b.textContent.includes('Offline & install'));if(x)x.textContent=r.waiting?'Offline & install · Update ready':'Offline & install'};
 const watch=()=>r.installing?.addEventListener('statechange',notify);
 watch();r.addEventListener('updatefound',watch);new MutationObserver(notify).observe(document.getElementById('app'),{childList:true});notify()}).catch(e=>console.warn('Edutech offline unavailable',e));
const audio=window.peBundledAudio||{};
function files(n){if(n===18)return ['Endgame72-Test3-Question-Paper-C.pdf','Endgame72-Test3-Answers-C-English.pdf','history/pdf.js','history/worker.js'];return [...new Set([dayFiles[n],...Object.entries(audio).filter(([k])=>k.startsWith(n+'-')).map(([,v])=>v)].filter(Boolean))]}
function apply(r){
 if(!r.waiting||!confirm('Reload this tab to update? Finish any active test or unsaved edits first.'))return
 navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true})
 r.waiting.postMessage('PE_ACTIVATE_UPDATE')
}
window.peOffline=async function(){
 let dlg=document.createElement('dialog');dlg.className='v2-dlg';let header=document.createElement('div');header.className='v2-row';let title=document.createElement('h2');title.textContent='Install & offline study';header.append(title);
 const btn=(h,t,f)=>{let b=document.createElement('button');b.textContent=t;b.onclick=f;h.append(b);return b};btn(header,'Close',()=>dlg.close());dlg.append(header);
 let body=document.createElement('div');dlg.append(body);document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();
 function p(t){let el=document.createElement('p');el.textContent=t;body.append(el);return el}
 p('Save individual days for offline reading and listening. Original Endgame tests require internet. Browser storage limits apply.');
 btn(body,'Install app',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else p('Use your browser’s Install app / Add to Home Screen menu when available.')});
 if(navigator.storage?.estimate)navigator.storage.estimate().then(({usage,quota})=>{if(quota)p('Browser storage · '+Math.round(usage/1048576)+' MB used of '+Math.round(quota/1048576)+' MB available quota')}).catch(()=>{});
 if(registration)btn(body,'Check for updates',async()=>{try{await registration.update();p(registration.waiting?'Update ready. Reopen this menu to apply.':registration.installing?'Downloading update. Reopen this menu when ready.':'No pending update.')}catch{p('Could not check for updates. Connect to the internet and try again.')}});
 if(registration?.waiting)btn(body,'Apply website update',()=>apply(registration));
 if(navigator.serviceWorker.controller)btn(body,'Refresh app files',async e=>{
  const button=e.currentTarget;button.disabled=true
  const message=p('Refreshing interface files. Saved PDFs and study records stay on this device.')
  const channel=new MessageChannel()
  const end=text=>{message.textContent=text;button.disabled=false;channel.port1.close()}
  const timer=setTimeout(()=>end('Refresh timed out. Check your connection and try again.'),60000)
  channel.port1.onmessage=event=>{clearTimeout(timer);end(event.data?'Refreshed. Reopen the app to use the updated files.':'Refresh incomplete. Check your connection.')}
  navigator.serviceWorker.controller.postMessage('pe-refresh-ui', [channel.port2])
 })
 let cache;try{cache=await caches.open('pe-v2-offline-v1')}catch(e){p('Browser cache unavailable.');return}
 const saved=new Set((await cache.keys()).map(k=>k.url));
 const cached=f=>saved.has(new URL(f,document.baseURI).href);
 const books=['ancient','medieval','modern','culture']
 const partial=file=>file+'?partial=v6'
 const transfer=async(file,output)=>{
  if(file.endsWith('.pdf')){
   const {savePDF}=await import('./savePDF.js')
   await savePDF(file,cache,v=>output.textContent=v)
  }else{
   const response=await fetch(file,{cache:'no-cache'})
   if(response.status!==200)throw Error('Incomplete download')
   await cache.put(file,response)
  }
 }
 p('History books and Day 18 OMR · Save before going offline. Retry resumes supported PDF downloads. Keep this tab open.')
 for(let n=-3;n<=28;n++){
  const book=books[n+3];
  const paths=book?['history/','history/pdf.js','history/worker.js','history/export.js','history/'+book+'.pdf']:files(n);
  if(!paths.length)continue;
  const r=document.createElement('div');r.className='v2-row v2-item';body.append(r);
  const label=document.createElement('strong');label.textContent=book?['Ancient History','Medieval History','Modern History','Art & Culture'][n+3]:n===18?'Day 18 · OMR & solutions':'Day '+n;r.append(label);
  const output=document.createElement('small');output.setAttribute('role','status');r.append(output);
  const pieces=new Map();
  function refresh(){
   output.textContent=book||n===18?(paths.every(cached)?'Available offline':'Save for offline access'):paths.filter(cached).length+'/'+paths.length+' files saved';
   for(const [file,{button,name}] of pieces){
    button.disabled=cached(file);
    button.textContent=cached(file)?'✓ '+name:name;
   }
  }
  async function saveFiles(selection){
   const buttons=r.querySelectorAll('button');
   buttons.forEach(x=>x.disabled=true);
   let failed=false;
   try{
    for(const file of selection){
     if(!await cache.match(file)){
      output.textContent='Saving '+file.split('/').pop()+'…';
      await transfer(file,output);
     }
     saved.add(new URL(file,document.baseURI).href);
    }
   }catch{failed=true}
   finally{
    buttons.forEach(x=>x.disabled=false);refresh();
    if(failed)output.textContent+=' · Incomplete. Connect or free storage and retry.';
   }
  }
  btn(r,'Save offline',()=>saveFiles(paths));
  btn(r,'Remove offline copies',async()=>{
   if(!confirm('Remove '+label.textContent+' offline copies? Study progress stays saved.'))return;
   try{for(const file of paths){
    if(file.startsWith('history/')&&!file.endsWith('.pdf'))continue;
    if(file.endsWith('.pdf')){
     await cache.delete(partial(file));
     for(const k of await caches.keys())if(k.startsWith('pe-v2-shell-'))await (await caches.open(k)).delete(file)
    }
    await cache.delete(file);saved.delete(new URL(file,document.baseURI).href)}refresh()}
   catch{refresh();output.textContent+=' · Removal incomplete.'}
  });
  if(paths.length>1&&!book&&n!==18){
   const details=document.createElement('details'),title=document.createElement('summary');
   title.textContent='Choose files';title.style.cursor='pointer';details.style.flexBasis='100%';
   details.append(title);r.append(details);
   for(const file of paths){
    const id=Object.keys(audio).find(k=>audio[k]===file);
    const subject=id&&DAILY28[n]?.[Number(id.split('-')[1])]?.subject;
    const name=file===dayFiles[n]?'Save notes only':'Audio · '+(subject||file.split('/').pop());
    const button=btn(details,name,()=>saveFiles([file]));
    button.style.margin='6px 6px 0 0';
    pieces.set(file,{button,name});
   }
  }
  refresh();
 }
};
})();
