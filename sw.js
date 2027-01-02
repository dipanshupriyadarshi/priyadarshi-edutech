/* Serve the installed shell immediately. Refresh in the background. */
const SHELL='pe-v2-shell-20270102-day22-eg20-22-calendar1-legal1-profile3-v50',OFFLINE='pe-v2-offline-v1';
const files=['pe-sync.js','v50.html','student.html','pe-student.js','privacy.html','terms.html','exam-calendar/','evidence.js','studyHub.js','testReview.js','sheet.js','day19-practice.js','focus96.js','portraits0.webp','portraits1.webp','portraits2.webp','portraits3.webp','portraits4.webp','portraits5.webp','inspiration.js','authors.webp','history/pdf.js','history/worker.js','watermark.js','history/export.js','library9.js','road.js','dashboard8.js','omr.js','savePDF.js','reset.html','./','favicon.ico','favicon.svg','favicon-32.png','apple-touch-icon.png','economy/languages.js','reading.js','daily-questions.js','day17-practice.js','endgame-tests.js','endgame.js','v2.js','studyPlan.js','readerPlus.js','flashcards.js','study4.js','hindi.js','v21.js','portal-switch.js','economy-entry.js','offline.js','manifest.webmanifest','icon-192.png','icon-512.png','edutech-assets/item129.jpeg','edutech-assets/item1.ttf','edutech-assets/item2.ttf','edutech-assets/item3.ttf','edutech-assets/item4.ttf','edutech-assets/item5.ttf','edutech-assets/item6.ttf'];
const economyFiles=['economy/','economy/Priyadarshi_Edutech_Economy.pdf','economy/Curve_1.pdf','economy/Curve_2.pdf','economy/Curve_3.pdf','economy/Curve_4.pdf','economy/Curve_5.pdf','economy/Economy_All_Curves.pdf'];

const href=f=>new URL(f,self.registration.scope).href;
// Cache the recovery UI and storage modules together, even when upgrading an old install.
const recovery=['reset.html','archive91.js','storage91.js','recovery91.js','v2.js'];
files.push(...recovery.filter(f=>!files.includes(f)));
const release=SHELL+'-recovery91';
const pages=new Map([...files,...economyFiles].map(f=>[href(f),href(f)]));
for(const f of ['./','economy/','exam-calendar/'])pages.set(href(f+'index.html'),href(f));
for(const f of ['','pdf.js','worker.js','export.js','ancient.pdf','culture.pdf','medieval.pdf','modern.pdf']){
 const path=href('history/'+f);pages.set(path,path);
}
pages.set(href('history/index.html'),href('history/'));
const pdfs=economyFiles.slice(1).map(href);
// Share one handle across concurrent shell requests. Retry transient storage errors.
let opened;
const shell=()=>opened??=caches.open(release).catch(err=>{opened=null;throw err});
// Keep the dashboard layout and its dynamically imported card on the same release.
const layoutKeys=new Set(['portal-switch.js','economy/languages.js','evidence.js','studyHub.js','testReview.js','sheet.js','day19-practice.js','endgame-tests.js','endgame.js','omr.js','reading.js','road.js','dashboard8.js','inspiration.js','focus96.js','offline.js','flashcards.js','v21.js','library9.js'].map(href));
const source=key=>layoutKeys.has(key)?key+'?layout='+release:key;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await shell();
 // Reuse only unchanged resources from the exact previous release.
 const previous='pe-v2-shell-20270101-119'
 const installed=await caches.keys();
 const prior=[SHELL,previous+'-recovery91',previous].find(k=>installed.includes(k));
 const old=prior?await caches.open(prior):null
 await Promise.all([...files,'economy/'].map(async f=>{
  if(f==='./'||layoutKeys.has(href(f))||recovery.includes(f)){
   const response=await fetch(f==='./'?href('./?arena='+release):recovery.includes(f)?href(f+'?release='+release):source(href(f)),{cache:'reload'});
   if(response.status!==200)throw Error('Dashboard update unavailable');
   return c.put(href(f),response);
  }
  const hit=old&&await old.match(href(f))
  if(hit&&hit.status===200)return c.put(href(f),hit)
  return c.add(new Request(href(f),{cache:'no-cache'}))
 }))
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const c=await shell();
 for(const k of await caches.keys()){
  if(!k.startsWith('pe-v2-shell-')||k===release)continue;
  const old=await caches.open(k);
  try{
   for(const key of [...pdfs,...['ancient','culture','medieval','modern'].map(n=>href('history/'+n+'.pdf'))]){const hit=await old.match(key);if(hit&&hit.status===200&&!await c.match(key))await c.put(key,hit)}
   await caches.delete(k);
  }catch(err){console.warn('Previous offline cache retained',err)}
 }
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{if(e.data==='PE_ACTIVATE_UPDATE')self.skipWaiting()});
async function answerRange(r,full){
 let m=r.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);if(!m)return full;
 let b=await full.blob(),size=b.size,first=m[1]?Number(m[1]):Math.max(0,size-Number(m[2])),last=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
 if(!Number.isFinite(first)||first<0||first>=size||last<first)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(b.slice(first,last+1),{status:206,headers:{'Content-Type':full.headers.get('Content-Type')||b.type||'audio/mp4','Content-Range':'bytes '+first+'-'+last+'/'+size,'Content-Length':String(last-first+1),'Accept-Ranges':'bytes'}})
}

// Background freshness survives worker restarts. Shell version changes still install fresh files.
const checked=new Map();
const refreshed=key=>href('__pe_fresh__/'+encodeURIComponent(key));
async function checkAge(c,key,hit){
 const interval=pdfs.includes(key)||key===href('./')||key===href('economy/')?86400000:3600000;
 if(Date.now()-(Date.parse(hit.headers.get('date'))||0)<interval)return;
 const stamp=await c.match(refreshed(key));
 if(stamp&&Date.now()-Number(await stamp.text())<interval)return;
 await refresh(c,key);
}
async function refresh(c,key){
 if(Date.now()-(checked.get(key)||0)<300000)return;
 checked.set(key,Date.now());
 try{
  const response=await fetch(source(key),{cache:'no-cache'});
  if(response.status!==200)throw Error('Unavailable');
  await c.put(key,response);
  await c.put(refreshed(key),new Response(String(Date.now())));
 }catch{checked.delete(key)}
}
async function handle(r,url,key,background){
 if((url.includes('/history/')&&/\.pdf$/.test(url))||url.endsWith('/Endgame72-Test3-Question-Paper-C.pdf')||url.endsWith('/Endgame72-Test3-Answers-C-English.pdf')){
  const saved=await (await caches.open(OFFLINE)).match(url)
  if(saved)return answerRange(r,saved)
  if(r.cache==='no-store')return fetch(r)
 }
 if(key&&url.includes('/history/')&&!url.endsWith('.pdf')){
  const saved=await (await caches.open(OFFLINE)).match(url)
  if(saved&&!(await (await shell()).match(key))){
   if(url.endsWith('/history/')){
    try{const fresh=await fetch(r);if(fresh.ok){background.push((await shell()).put(key,fresh.clone()));return fresh}}catch{}
   }
   await (await shell()).put(key,saved.clone())
  }
 }
 const c=await (key?shell():caches.open(OFFLINE));
 const dest=key||url;
 if(key===href('exam-calendar/')){
  try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){background.push(c.put(key,response.clone()).catch(()=>{}));return response}}catch{}
 }
 const hit=await c.match(dest);
 const pdf=pdfs.includes(key);
 if(hit){
  if(key&&!pdf&&!url.endsWith('.pdf'))background.push(checkAge(c,key,hit));
  return answerRange(r,hit);
 }
 const res=await fetch(r).catch(()=>new Response('Resource unavailable offline',{status:503}));
 if(res.status===200&&(key||url.includes('/edutech-assets/'))){
  background.push(c.put(dest,res.clone()).catch(()=>{}));
 }
 return res;
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(u.searchParams.has('code')||u.searchParams.has('error'))return;
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 const url=u.origin+u.pathname,key=pages.get(url);
 const jobs=[];
 const response=handle(r,url,key,jobs).catch(()=>fetch(r).catch(()=>new Response('Resource unavailable offline',{status:503})));
 e.respondWith(response);
 e.waitUntil(response.then(async res=>{
  if(key===href('economy/')&&res.ok){
   const c=await shell();
   for(const f of pdfs){const hit=await c.match(f);if(!hit)await refresh(c,f);else await checkAge(c,f,hit)}
  }
  await Promise.allSettled(jobs);
 }));
});
self.addEventListener('message',e=>{
 if(e.data==='pe-check-tabs'&&e.ports[0])e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(tabs=>e.ports[0].postMessage(tabs.some(t=>t.id!==e.source.id&&t.url.startsWith(self.registration.scope)&&t.frameType!=='nested'))));
});

self.addEventListener('message',event=>{
 if(event.data!=='pe-refresh-ui'||!event.ports[0])return
 event.waitUntil((async()=>{
  try{
   const c=await shell()
   const updates=await Promise.all([...layoutKeys].map(async key=>{
    const res=await fetch(source(key),{cache:'reload'})
    if(res.status!==200||!res.headers.get('content-type')?.includes('javascript'))throw Error('Invalid module')
    return [key,res]
   }))
   await Promise.all(updates.map(([key,res])=>c.put(key,res)))
   event.ports[0].postMessage(true)
  }catch{event.ports[0].postMessage(false)}
 })())
})


