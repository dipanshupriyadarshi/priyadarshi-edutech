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
 const notify=()=>{const x=[...document.querySelectorAll('.v2-dashboard button')].find(b=>b.textContent.includes('Offline & install'));if(x&&r.waiting)x.textContent='Offline & install · Update ready'};
 const watch=()=>r.installing?.addEventListener('statechange',notify);
 watch();r.addEventListener('updatefound',watch);new MutationObserver(notify).observe(document.getElementById('app'),{childList:true});notify()}).catch(e=>console.warn('Edutech offline unavailable',e));
const audio=window.peBundledAudio||{};
function files(n){return [...new Set([dayFiles[n],...Object.entries(audio).filter(([k])=>k.startsWith(n+'-')).map(([,v])=>v)].filter(Boolean))]}
window.peOffline=async function(){
 let dlg=document.createElement('dialog');dlg.className='v2-dlg';let header=document.createElement('div');header.className='v2-row';let title=document.createElement('h2');title.textContent='Install & offline study';header.append(title);
 const btn=(h,t,f)=>{let b=document.createElement('button');b.textContent=t;b.onclick=f;h.append(b);return b};btn(header,'Close',()=>dlg.close());dlg.append(header);
 let body=document.createElement('div');dlg.append(body);document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();
 function p(t){let el=document.createElement('p');el.textContent=t;body.append(el);return el}
 p('Save individual days for offline reading and listening. Original Endgame tests require internet. Browser storage limits apply.');
 btn(body,'Install app',async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else p('Use your browser’s Install app / Add to Home Screen menu when available.')});
 if(navigator.storage?.estimate)navigator.storage.estimate().then(({usage,quota})=>{if(quota)p('Browser storage · '+Math.round(usage/1048576)+' MB used of '+Math.round(quota/1048576)+' MB available quota')}).catch(()=>{});
 if(registration)btn(body,'Check for updates',async()=>{try{await registration.update();p(registration.waiting?'Update ready. Reopen this menu to apply.':registration.installing?'Downloading update. Reopen this menu when ready.':'No pending update.')}catch{p('Could not check for updates. Connect to the internet and try again.')}});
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
