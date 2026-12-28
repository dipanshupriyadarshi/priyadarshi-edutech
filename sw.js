/* Core files network-first; selective offline copies persist across app updates. */
const SHELL='pe-v2-shell-20261228-5',OFFLINE='pe-v2-offline-v1';
const files=['./','reading.js','daily-questions.js','day17-practice.js','endgame-tests.js','endgame.js','v2.js','v21.js','portal-switch.js','economy-entry.js','offline.js','manifest.webmanifest','icon-192.png','icon-512.png','edutech-assets/item129.jpeg','edutech-assets/item1.ttf','edutech-assets/item2.ttf','edutech-assets/item3.ttf','edutech-assets/item4.ttf','edutech-assets/item5.ttf','edutech-assets/item6.ttf'];
const economyFiles=['economy/','economy/Priyadarshi_Edutech_Economy.pdf','economy/Curve_1.pdf','economy/Curve_2.pdf','economy/Curve_3.pdf','economy/Curve_4.pdf','economy/Curve_5.pdf','economy/Economy_All_Curves.pdf'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll([...files,...economyFiles].map(f=>new Request(f,{cache:'reload'})))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pe-v2-shell-')&&k!==SHELL)await caches.delete(k);await clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='PE_ACTIVATE_UPDATE')self.skipWaiting()});
async function cached(r){return (await caches.open(OFFLINE)).match(r,{ignoreSearch:true})}
async function answerRange(r,full){
 let m=r.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);if(!m)return full;
 let b=await full.blob(),size=b.size,first=m[1]?Number(m[1]):Math.max(0,size-Number(m[2])),last=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
 if(!Number.isFinite(first)||first<0||first>=size||last<first)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(b.slice(first,last+1),{status:206,headers:{'Content-Type':full.headers.get('Content-Type')||b.type||'audio/mp4','Content-Range':'bytes '+first+'-'+last+'/'+size,'Content-Length':String(last-first+1),'Accept-Ranges':'bytes'}})
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith((async()=>{
  // Economy is a same-origin module; never overwrite the main app's cached root.
  const economyKey=economyFiles.map(f=>new URL(f,self.registration.scope)).find(x=>x.pathname===u.pathname||(x.pathname.endsWith('/')&&x.pathname+'index.html'===u.pathname));
  if(economyKey){const c=await caches.open(SHELL);
    try{let res=await fetch(r);if(res.ok&&res.status===200)await c.put(economyKey.href,res.clone());return res}catch{}
    const full=await c.match(economyKey.href);return full?answerRange(r,full):new Response('Economy resource unavailable offline',{status:503});
  }
  const core=files.some(f=>new URL(f,self.registration.scope).pathname===u.pathname)||u.pathname===new URL('index.html',self.registration.scope).pathname;
  if(!core){
   try{let res=await fetch(r);if(res.ok){if(res.status===200&&(u.pathname.includes('/edutech-assets/')||await cached(new Request(u.origin+u.pathname)))){try{await (await caches.open(OFFLINE)).put(u.origin+u.pathname,res.clone())}catch{}}return res}}catch{}
   let full=await cached(new Request(u.origin+u.pathname));if(full)return answerRange(r,full);
   return new Response('Resource unavailable offline',{status:503})
  }
  const c=await caches.open(SHELL);
  try{let res=await fetch(new Request(r,{cache:'no-cache'}));if(res.ok){let k=r.mode==='navigate'?new URL('./',self.registration.scope):new URL(u.origin+u.pathname);await c.put(k.toString(),res.clone())}return res}catch{let hit=r.mode==='navigate'?await c.match(new URL('./',self.registration.scope).toString()):await c.match(new URL(u.origin+u.pathname).toString());return hit||new Response('Not cached',{status:503})}
 })())
});
