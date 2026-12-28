(()=>{
'use strict';
if(!('serviceWorker' in navigator)||!('caches' in window))return;
let manifest=document.createElement('link');manifest.rel='manifest';manifest.href='manifest.webmanifest';document.head.append(manifest);
let theme=document.createElement('meta');theme.name='theme-color';theme.content='#132541';document.head.append(theme);
let installPrompt=null,registration=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
navigator.serviceWorker.register('sw.js').then(r=>{registration=r}).catch(e=>console.warn('Edutech offline unavailable',e));
const audio=window.peBundledAudio||{};
function files(n){return [...new Set([dayFiles[n],...Object.entries(audio).filter(([k])=>k.startsWith(n+'-')).map(([,v])=>v)].filter(Boolean))]}
window.peOffline=async function(){
 let dlg=document.createElement('dialog');dlg.className='v2-dlg';let header=document.createElement('div');header.className='v2-row';let title=document.createElement('h2');title.textContent='Install & offline study';header.append(title);
 const btn=(h,t,f)=>{let b=document.createElement('button');b.textContent=t;b.onclick=f;h.append(b);return b};btn(header,'Close',()=>dlg.close());dlg.append(header);
 let body=document.createElement('div');dlg.append(body);document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();
 function p(t){let el=document.createElement('p');el.textContent=t;body.append(el);return el}
 p('Save individual days for offline reading and listening. Original Endgame tests require internet. Browser storage limits apply.');
 btn(body,'Install app',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else p('Use your browser’s Install app / Add to Home Screen menu when available.')});
 if(registration?.waiting)btn(body,'Apply website update',()=>{navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});registration.waiting.postMessage('PE_ACTIVATE_UPDATE')});
 let cache;try{cache=await caches.open('pe-v2-offline-v1')}catch(e){p('Browser cache unavailable.');return}
 for(let n=1;n<=28;n++){let paths=files(n);if(!paths.length)continue;let r=document.createElement('div');r.className='v2-row v2-item';body.append(r);
 let label=document.createElement('strong');label.textContent='Day '+n;r.append(label);
 let output=document.createElement('small');r.append(output);const check=async()=>{let count=0;for(let f of paths)if(await cache.match(f))count++;output.textContent=count+'/'+paths.length+' files saved';return count};await check();
 let download=btn(r,'Save offline',async()=>{download.disabled=true;try{for(let f of paths){if(await cache.match(f))continue;output.textContent='Saving '+f.split('/').pop()+'…';let res=await fetch(f,{cache:'no-cache'});if(!res.ok||res.status===206)throw Error('Unavailable');await cache.put(f,res)}await check()}catch(e){output.textContent='Save incomplete. Retry online or free browser storage.'}finally{download.disabled=false}});
 btn(r,'Remove offline copies',async()=>{if(!confirm('Remove only Day '+n+' offline copies? Study progress stays saved.'))return;for(let f of paths)await cache.delete(f);await check()});
 }
};
})();
