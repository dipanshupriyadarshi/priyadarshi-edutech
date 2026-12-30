/* V2.1 — local study intelligence. Original content, answer keys and progress are unchanged. */
(()=>{
'use strict';
const root=document.getElementById('app'),P='pe.v21.',$=(s,h=root)=>h.querySelector(s);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(P+k)||'null')??d}catch{return d}};
let storageWarning=false;
function write(k,v){try{localStorage.setItem(P+k,JSON.stringify(v));return true}catch{storageWarning=true;return false}}
const el=(t,c='',s='')=>{let x=document.createElement(t);if(c)x.className=c;if(s!==undefined&&s!=='')x.textContent=String(s);return x};
const add=(h,t,s,c='')=>{let x=el(t,c,s);h.append(x);return x};
const row=(h,c='p21-row')=>add(h,'div','',c);
function btn(h,t,fn,c=''){let x=add(h,'button',t,c);x.type='button';x.onclick=fn;return x}
function select(h,label,options,val,fn){let l=add(h,'label',label,'p21-field'),x=el('select');x.setAttribute('aria-label',label);for(const opt of options){const [v,t]=Array.isArray(opt)?opt:[opt,opt];x.add(new Option(t,v))}x.value=val;x.onchange=()=>fn(x.value);l.append(x);return x}
function input(h,label,type,val,fn,min,max){let l=add(h,'label',label,'p21-field'),x=el('input');x.type=type;x.setAttribute('aria-label',label);x.value=val;if(min!==undefined)x.min=min;if(max!==undefined)x.max=max;x.onchange=()=>fn(x.value,x);l.append(x);return x}
function check(h,t,val,fn){let l=el('label','p21-check'),x=el('input');x.type='checkbox';x.checked=!!val;x.setAttribute('aria-label',t);x.onchange=()=>fn(x.checked);l.append(x,el('span','',t));h.append(l);return x}
function dialog(t,description=''){let d=el('dialog','p21-dialog'),head=row(d,'p21-dialog-head'),b=row(d,'p21-body');add(head,'h2',t);btn(head,'Close',()=>d.close());if(description)add(b,'p',description,'p21-muted');document.body.append(d);d.onclose=()=>d.remove();d.showModal();return [d,b]}
function meter(h,n,total,label){let r=row(h,'p21-meterline');add(r,'span',label);add(r,'strong',n+' / '+total);let bar=el('progress');bar.max=Math.max(total,1);bar.value=Math.min(n,total);bar.setAttribute('aria-label',label);h.append(bar)}
const day=(j=0)=>{let d=new Date();d.setDate(d.getDate()+j);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const percent=(n,d)=>d?Math.round(n*100/d)+'%':'—',fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
// Bind only to unchanged source questions. Keep the original text for translation matching.
const evidenceById=new Map();
{
 const [sources,groups]=window.PEReferences||[{},[]];
 const byId=new Map(BANK.map(q=>[q.id,q]));
 for(const [checks,refs,text,notice] of groups){
  const links=refs.map(k=>sources[k]);
  if(!links.length||links.some(pair=>!pair||!pair[1].startsWith('https://')))continue;
  for(const [id,question,options,answer] of checks){
   const q=byId.get(id);
   if(!q||q.answer!==answer||q.question!==question||JSON.stringify(options)!==JSON.stringify(q.options))continue;
   const original=q.explanation||'';
   evidenceById.set(id,{original,links,notice,text});
   q.explanation=[original.trim(),notice?notice+' · '+text:text].filter(Boolean).join('\n\n');
  }
 }
 const style=document.createElement('style');
 style.textContent=`
 .pe-evidence{margin-top:10px;padding-top:9px;border-top:1px solid currentColor;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:.9rem;line-height:1.45;max-width:100%}
 .pe-evidence a{color:inherit;display:inline-block;max-width:100%;overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:3px;padding:6px 0}
 .pe-evidence a:focus-visible{outline:2px solid currentColor}
 .explain:has(.pe-evidence){white-space:pre-line;overflow-wrap:anywhere}
 @media print{.pe-evidence a::after{content:" (" attr(href) ")"}}
 `;document.head.append(style);
}
function evidenceLinks(host,q){
 const entry=evidenceById.get(q?.id);
 if(!host||!entry||host.querySelector('.pe-evidence'))return;
 if(host.matches('.explain')&&!host.innerText.includes(entry.text)){
  add(host,'p',(entry.notice?entry.notice+' · ':'')+entry.text);
 }
 const group=add(host,'div','','pe-evidence');
 add(group,'strong',entry.links.length===1?'Source':'Sources');
 for(const [name,url] of entry.links){
  const a=add(group,'a',name+' ↗');a.target='_blank';a.rel='noopener noreferrer';a.href=url;
 }
}

// Exact source snapshots for incomplete G07–G09 records. Never rewrite an exam item.
const incompleteGeography={
 "G07-009": [
  "Match List-I with List-II and select the correct answer by using codes gven below:\nList-I List-II (Place) (Confluence of Rivers)",
  {
   "A": "1 3 2 4",
   "B": "2 4 3 1",
   "C": "3 2 4 1",
   "D": "4 1 3 2"
  }
 ],
 "G07-057": [
  "सूची- I को सूची- II से सुमेलित कीजिए और सूचियों के नीचे दिए गए कूट का प्रयोग कर सही उत्तर चुनिए -\nसूची- I सूची-ा II (स्थान) (नदियों का संगम)",
  {
   "A": "4 1 2 3",
   "B": "2 3 1 4",
   "C": "4 1 3 2",
   "D": "2 4 1 3"
  }
 ],
 "G08-059": [
  "Match the following river given in List-I with the place of origin given in List-II :\nList- I List-II (River) (Place of Origin)",
  {
   "A": "Mand (i) Ludeng hills",
   "B": "Banas (ii) Sonbera plateau",
   "C": "Jonk (iii) Devgarh hills",
   "D": "Kelo (iv) Mainpat",
   "E": "(B)"
  }
 ],
 "G08-076": [
  "Match List-I with List-II and select the correct answer by using the code given below:\nList-I (Doab) List-II (Rivers)",
  {
   "A": "iii ii i iv",
   "B": "i ii iii iv",
   "C": "iv iii ii i",
   "D": "i iv ii iii"
  }
 ],
 "G08-110": [
  "Match List-I with List-II and select the correct answer using the codes given below the lists :\nList-I (River) List-II (Tributary)",
  {
   "A": "4 2 3 1",
   "B": "2 3 4 1",
   "C": "3 4 1 2",
   "D": "4 3 1 2"
  }
 ],
 "G08-111": [
  "Match List–I with List–II and select the correct answer using the codes given below the Lists :\nList-I List-II (Rivers) (Their Tributaries)",
  {
   "A": "4 3 2 1",
   "B": "3 4 1 2",
   "C": "4 3 1 2",
   "D": "3 4 2 1"
  }
 ],
 "G08-118": [
  "Match List-I with List-II and select the correct answer by using the codes given below:\nList-I List-II (Source Region) (River)",
  {
   "A": "iv iii ii i",
   "B": "i ii iii iv",
   "C": "ii i iv iii",
   "D": "iii ii i iv"
  }
 ],
 "G08-120": [
  "Match list-I with list-II and choose the correct answer from the code given below :\nList - I (River) List - II (Tributary)",
  {
   "A": "iv ii i iii",
   "B": "ii iii iv i",
   "C": "i ii iv iii",
   "D": "iii i ii iv"
  }
 ],
 "G08-122": [
  "Match List-I with List-II and select the correct answer using the codes given below the lists –\nList-I List - II (Tributaries) (Rivers)",
  {
   "A": "3 4 2 1",
   "B": "2 1 4 3",
   "C": "3 4 1 2",
   "D": "1 3 2 4"
  }
 ],
 "G08-123": [
  "Make the pairs of chief rivers of their place of origin : Rivers Place of origin",
  {
   "A": "Yamuna (1) Sihawa",
   "B": "Krishna (2) Nasik",
   "C": "Godavari (3) Mahabaleshwar",
   "D": "Mahanadi (4) Yamunotri",
   "E": "A-(4), B-(3), C-(2), D-(1)"
  }
 ],
 "G08-134": [
  "सूची- I को सूची- II से सुमेलित कीजिए तथा नीचे दिए गए कूटों की सहायता से सही उत्तर चुनिए -\nसूची-ा I सूची II (सहायक-नदी) (नदी)",
  {
   "A": "iv ii iii मी i",
   "B": "i ii iii iv",
   "C": "iii i iv ii",
   "D": "iv i ii iii"
  }
 ],
 "G09-008": [
  "Match the following –",
  {
   "A": "Cuttack 1. Godavari",
   "B": "Ludhiana 2. Kshipra",
   "C": "Nashik 3. Mahanadi",
   "D": "Ujjain 4. Satluj Code : A B C D",
   "E": "3 4 1 2"
  }
 ],
 "G09-011": [
  "Match list I with II and select the correct answer using the codes given below the lists :\nList I List II (Town) (River nearby)",
  {
   "A": "1 4 2 3",
   "B": "4 1 2 3",
   "C": "4 1 3 2",
   "D": "1 4 3 2"
  }
 ],
 "G09-015": [
  "Match List - I with List- II and select the correct answer from the code given below the lists.\nList - I List - II (Waterfalls of India) (Location)",
  {
   "A": "4 3 2 1",
   "B": "4 1 2 3",
   "C": "3 2 4 1",
   "D": "1 2 3 4"
  }
 ],
 "G09-019": [
  "Match List-I with List-II and select the correct answer by using the code given below:\nList-I (Waterfall) List-II (Rivers)",
  {
   "A": "4 2 1 3",
   "B": "4 2 3 1",
   "C": "2 4 1 3",
   "D": "2 3 4 1"
  }
 ],
 "G09-048": [
  "Match List-I and List-II and select the correct answer from the codes given below:\nList-I List-II Lakes Location",
  {
   "A": "3 2 1 4",
   "B": "2 3 4 1",
   "C": "4 2 3 1",
   "D": "1 4 2 3"
  }
 ],
 "G09-053": [
  "Match List-I with List-II and select the correct answer from the codes given below the lists:\nList-I List-II (Lake) (Location)",
  {
   "A": "1 2 3 4",
   "B": "2 1 3 4",
   "C": "1 3 2 4",
   "D": "1 4 2 3"
  }
 ],
 "G09-062": [
  "निम्नलिखित सूचना पर विचार कीजिए - 1 जलप्रपात 1\n1. धुआंधार मालवा नर्मदा\n2. हुंडरू छोटा नागपुर सुवर्णरेखा\n3. पश्चिमी घाट 1 नेत्रवती\nउपर्युक्त सूचना में से कितनी पंक्तियां सही सुमेलित हैं?",
  {
   "A": "केवल एक",
   "B": "केवल दो",
   "C": "सभी तीन",
   "D": "कोई नहीं"
  }
 ]
};
function missingGeographyTable(q){
 const prev=incompleteGeography[q.id];
 return !!prev&&q.question===prev[0]&&JSON.stringify(q.options)===JSON.stringify(prev[1]);
}
function explanationCentre(){
 const [d,b]=dialog('Explanation centre','Find explanations and supporting material by subject, topic or exam. A link is a reference, not certification of the scoring key.');
 const controls=row(b),all='All subjects',anyTopic='All topics';
 const names=xs=>[...new Set(xs)].sort((a,b)=>a.localeCompare(b));
 const subjects=select(controls,'Subject',[all,...names(BANK.map(q=>q.subject))],all,()=>{setTopics();render()});
 const topics=select(controls,'Topic',[anyTopic],anyTopic,render);
 const filters=['All questions','Missing explanation','Text without source','Source linked','Review note','Disputed key','Incomplete geography tables','My flags'];
 const state=select(controls,'Show',filters,filters[0],render);
 const search=input(controls,'Question ID, exam, year or words','search','',render);
 search.placeholder='e.g. G08-121 or 2019';
 let timer;
 search.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(d.open)render()},180)};
 const summary=row(b,'p21-grid'),bars=row(b,''),actions=row(b),count=add(b,'p','','p21-muted'),out=row(b,'');
 count.setAttribute('role','status');
 const save=btn(actions,'Export filtered IDs',exportRows);
 const reset=btn(actions,'Clear filters',()=>{subjects.value=all;setTopics();state.value=filters[0];search.value='';render()});
 let shown=[],offset=0;
 function setTopics(){
   const pool=subjects.value===all?BANK:BANK.filter(q=>q.subject===subjects.value);
   topics.replaceChildren(new Option(anyTopic,anyTopic),...names(pool.map(q=>q.topic).filter(Boolean)).map(t=>new Option(t,t)));
 }
 function has(q){return !!q.explanation?.trim()}
 function info(q){return evidenceById.get(q.id)}
 function review(q){return missingGeographyTable(q)?'Matching list or answer layout needs the original paper.':info(q)?.notice||''}
 function passes(q){
   switch(state.value){
    case 'Missing explanation':return !has(q);
    case 'Text without source':return has(q)&&!info(q);
    case 'Source linked':return !!info(q);
    case 'Review note':return !!review(q);
    case 'Disputed key':return !valid(q);
    case 'Incomplete geography tables':return missingGeographyTable(q);
    case 'My flags':return !!flagged[key(q)];
    default:return true;
   }
 }
 function exportRows(){
   download('Edutech-explanation-review-'+day()+'.json',{date:day(),subject:subjects.value,topic:topics.value,category:state.value,query:search.value,count:shown.length,
    records:shown.map(q=>({id:q.id,subject:q.subject,topic:q.topic,exam:q.exam,explained:has(q),sourceCount:info(q)?.links.length||0,disputed:!valid(q),review:review(q),flagged:!!flagged[key(q)]}))});
 }
 function render(){
   const query=search.value.trim().toLocaleLowerCase();
   const pool=BANK.filter(q=>(subjects.value===all||subjects.value===q.subject)&&(topics.value===anyTopic||topics.value===q.topic)&&(!query||[q.id,q.exam,q.question,q.topic].some(x=>String(x).toLocaleLowerCase().includes(query))));
   const linked=pool.filter(info).length,explained=pool.filter(has).length;
   summary.replaceChildren();bars.replaceChildren();
   for(const [n,label] of [[pool.length,'In search scope'],[linked,'Source linked'],[explained-linked,'Text without source'],[pool.length-explained,'Missing explanation']])stat(summary,String(n),label);
   if(pool.length)meter(bars,explained,pool.length,'Explanation coverage');
   shown=pool.filter(passes);offset=0;out.replaceChildren();save.disabled=!shown.length;
   if(!shown.length){count.textContent='No matching questions. Try a different category or clear the filters.';return}
   more();
 }
 function more(){
  for(const q of shown.slice(offset,offset+15)){
   const card=row(out,'p21-item'),head=add(card,'small',[q.id,q.subject,q.topic,q.exam].join(' · '));
   add(card,'strong',q.question).style.whiteSpace='pre-line';
   if(review(q))add(card,'p',review(q));
   if(!valid(q))add(card,'p','Disputed or unscored key');
   if(has(q)){
     const details=add(card,'details',''),label=add(details,'summary',info(q)?'Read explanation and sources':'Read explanation');
     label.style.cursor='pointer';label.style.padding='12px 0';
     details.ontoggle=()=>{
       if(!details.open||details.childElementCount>1)return;
       if(session?.ids?.length&&!session.done){details.open=false;count.textContent='Finish your current session before opening solutions.';return}
       add(details,'p',q.explanation).style.whiteSpace='pre-line';evidenceLinks(details,q);
     };
   }else add(card,'p','No explanation yet.','p21-muted');
   check(card,'Flag for review',!!flagged[key(q)],v=>{
     const old=flagged[key(q)];flagged[key(q)]=v;
     const ok=write('qualityFlags',flagged);
     if(!ok){flagged[key(q)]=old;render();count.textContent='Could not save this flag. Check browser storage.';return}
     if(state.value==='My flags')render();
   });
  }
  offset=Math.min(offset+15,shown.length);count.textContent=offset+' of '+shown.length+' results · '+state.value;
  if(offset<shown.length){const next=btn(out,'Show more',()=>{next.remove();more()})}
 }
 setTopics();render();
}

const qsById=new Map(BANK.map(q=>[key(q),q])),eligible=BANK.filter(valid),validSet=new Set(eligible.map(key));
const groups=new Map(),bySub=new Map();
for(const q of eligible){let s=q.subject,t=q.topic,k=s+'\u001f'+t;if(!groups.has(k))groups.set(k,{subject:s,topic:t,questions:[]});groups.get(k).questions.push(q);if(!bySub.has(s))bySub.set(s,[]);bySub.get(s).push(q)}
const generalNotes={'Ancient History':ANCIENT_NOTES,'Medieval History':MEDIEVAL_NOTES,'Modern History':MODERN_NOTES,'Physics':PHYSICS_NOTES,'Chemistry':CHEMISTRY_NOTES,'Biology':BIOLOGY_NOTES,'Polity':POLITY_NOTES,'Indian Geography':GEOGRAPHY_NOTES,'World Geography':WORLD_GEOGRAPHY_NOTES};
const pyqNotes={'BPSC PYQ Ancient History':BPSC_PYQ_NOTES,'BPSC PYQ Medieval History':BPSC_PYQ_MEDIEVAL,'BPSC PYQ Modern History':BPSC_PYQ_MODERN,'BPSC PYQ Bihar Special':BPSC_PYQ_BIHAR,'BPSC PYQ Indian Polity':BPSC_PYQ_POLITY,'BPSC PYQ Indian Geography':BPSC_PYQ_INDIAN_GEO,'BPSC PYQ World Geography':BPSC_PYQ_WORLD_GEO,'BPSC PYQ Economy':BPSC_PYQ_ECONOMY,'BPSC PYQ Physics':BPSC_PYQ_PHYSICS,'BPSC PYQ Chemistry':BPSC_PYQ_CHEMISTRY,'BPSC PYQ Biology':BPSC_PYQ_BIOLOGY};
const notes={...generalNotes,...pyqNotes},chapters=read('chapters',{}),prefs=read('prefs',{minutes:90,questions:30}),plan=read('plan',{}),flagged=read('qualityFlags',{}),summary=read('sessions',[]),attempts=read('attempts',{});
let run=read('run',null),lastInteraction=Date.now(),focusTime=Date.now(),focusId=null;
function chapterKey(s,n){return s+'|'+String(n.n)+'|'+n.title}
function chapterStats(set){let total=0,done=0;for(let [s,ns] of Object.entries(set))for(let n of ns){total++;if(chapters[chapterKey(s,n)]?.done)done++}return{total,done}}
function existingStatus(q){return ['right','wrong','skipped'].includes(history[key(q)])?history[key(q)]:null}
function coverage(qs){let r=0,w=0,s=0;for(let q of qs){let st=existingStatus(q);if(st==='right')r++;else if(st==='wrong')w++;else if(st==='skipped')s++}return{r,w,s,n:qs.length,answered:r+w}}
const css=el('style');css.textContent=`
/* Dashboard: preserve the same sections, align order and rhythm on every home render. */
#app:has(>.p21-overview){--p21-home-gap:18px}
#app:has(>.p21-overview)>:is(.hero,.mb-home,.v2-dashboard,.p21-overview){margin:0 0 var(--p21-home-gap)}
#app:has(>.p21-overview)>.p21-overview+.cards{margin-top:0}
@media(max-width:700px){#app:has(>.p21-overview){--p21-home-gap:14px}}
.p21-panel{border:1px solid var(--line);border-radius:18px;background:var(--paper);color:var(--ink);padding:clamp(14px,2vw,24px);margin:16px 0;box-shadow:0 8px 24px #172d4410;min-width:0}
.p21-panel h2,.p21-panel h3{margin:0 0 8px}.p21-muted{color:var(--muted);font-size:13px;line-height:1.5;margin:5px 0 12px}
.p21-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.p21-head h2{font-size:clamp(20px,2vw,27px)}
.p21-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0}.p21-row button,.p21-dialog button,.p21-panel button,.p21-mini button,.p21-split button{min-height:42px;white-space:normal;overflow-wrap:anywhere;font-size:13px}
.p21-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));gap:10px;margin:12px 0}
.p21-stat{border:1px solid var(--line);border-radius:12px;min-width:0;padding:12px;background:var(--bg)}.p21-stat strong{display:block;font-size:clamp(19px,2vw,27px);font-variant-numeric:tabular-nums}.p21-stat small{color:var(--muted);font-size:12px}
.p21-meterline{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;margin-top:12px}.p21-meterline span{overflow-wrap:anywhere}.p21-panel progress,.p21-dialog progress,.p21-mini progress{display:block;width:100%;height:11px;accent-color:#0d8d7a;margin:4px 0 10px}
.p21-dialog{width:min(1000px,95vw);max-height:90dvh;border:1px solid var(--line);border-radius:18px;padding:0;background:var(--paper);color:var(--ink);overflow:auto}.p21-dialog::backdrop{background:#07172eb8}
.p21-dialog-head{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 18px;background:var(--paper);border-bottom:1px solid var(--line)}.p21-dialog-head h2{font-size:21px;line-height:1.3;margin:0}
.p21-body{padding:16px 18px;min-width:0}.p21-body h3{margin:18px 0 8px;font-size:17px}.p21-field{min-width:0;flex:1 1 150px;display:grid;gap:5px;color:var(--muted);font-size:12px}.p21-field select,.p21-field input{max-width:100%;width:100%;min-width:0;min-height:42px}
.p21-check{display:flex;align-items:center;gap:8px;min-height:42px;cursor:pointer;font-size:13px}.p21-check input{accent-color:#0d8d7a;min-width:18px;width:18px;height:18px}
.p21-item{border-bottom:1px solid var(--line);padding:11px 0;overflow-wrap:anywhere}.p21-item strong{display:block}.p21-item p{margin:4px 0 8px;font-size:13px}.p21-item small{color:var(--muted)}.p21-item:last-child{border-bottom:0}
.p21-pill{display:inline-block;border-radius:999px;padding:5px 10px;background:#d6f5ea;color:#165748;font-size:12px;font-weight:700}
.p21-topic{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px}.p21-topic p{margin:4px 0}
.p21-chaptertools{padding:10px 0;border-block:1px solid var(--line);margin:10px 0}
.p21-mini{position:fixed;bottom:12px;right:12px;z-index:9990;width:min(420px,calc(100vw - 24px));background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:0 12px 36px #102c4c44;border-radius:16px;padding:12px;box-sizing:border-box}.p21-mini[hidden]{display:none}.p21-mini audio{width:100%;margin:8px 0 0;height:40px}.p21-mini select{max-width:100%;min-width:0}.p21-mini strong{font-size:14px;overflow-wrap:anywhere}.p21-mini label{font-size:12px}
.p21-mini .p21-row{justify-content:space-between}.p21-mini .p21-field{flex:1 1 130px}.p21-mini input[type=checkbox]{width:16px;height:16px}.p21-mini output{display:block;font-size:12px;color:var(--muted)}
body:has(.p21-mini:not([hidden])){padding-bottom:180px}
.p21-split{border:1px solid var(--line);background:var(--paper);border-radius:12px;padding:12px;margin:10px 0;min-width:0}.p21-split button{width:100%;margin:4px 0;text-align:left}.p21-split .p21-row button{width:auto}.p21-split .correctOption{background:#d6f5ea;color:#165748}.p21-split .wrongOption{background:#ffe5e8;color:#8a2035}
.p21-splitwrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(235px,38%);gap:12px;align-items:start}.p21-splitwrap #noteContent{min-width:0;overflow-wrap:anywhere}.p21-splitwrap .p21-split{position:sticky;top:10px;max-height:75vh;overflow:auto}
@media(max-width:700px){.p21-topic{grid-template-columns:1fr}.p21-body{padding:12px}.p21-splitwrap{grid-template-columns:1fr}.p21-splitwrap .p21-split{position:static;max-height:none}.p21-mini .p21-row button{padding:7px 9px}.p21-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media print{.p21-panel,.p21-dialog,.p21-chaptertools,.p21-mini,.p21-split,.p21-result{display:none!important}.p21-splitwrap{display:block}}
`;document.head.append(css);
function stat(h,x,t){let r=row(h,'p21-stat');add(r,'strong',x);add(r,'small',t)}
function download(name,x){let u=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'})),a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}
function jump(d,fn){if(d?.open)d.close();fn()}
function shuffled(items){let a=[...items];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function launch(d,items,m='practice',mins=0,penalty=1/3){const a=[...new Map(items.filter(q=>safeQuestion(q)&&!missingGeographyTable(q)).map(q=>[key(q),q])).values()];if(!a.length){alert('No eligible questions in this selection.');return}if(session?.ids?.length&&!session.done&&!confirm('Replace the unfinished question session? Previous saved progress and bookmarks remain.'))return;jump(d,()=>{begin(m,a,mins,penalty,m==='practice'&&mins>0);window.scrollTo(0,0)})}

/* Track first response in practice, submitted final response in tests. No reconstructed timings. */
function currentConfidence(){let b=$('.v2-quiz button[aria-pressed=true]');return ['Sure','Doubtful','Guess'].includes(b?.textContent)?b.textContent:''}
function newRun(kind){return{id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9),kind,date:day(),q:{},logged:{},final:false}}
function ensureRun(){if(!run||run.final){run=newRun(mode);write('run',run)}return run}
function stateFor(q){return ensureRun().q[key(q)]??={sec:0,elim:0,cross:0}}
function tickFocus(){let now=Date.now(),q=list[i],id=q&&key(q);if(!done&&id&&focusId===id&&$('.v2-quiz')&&!document.hidden&&now-lastInteraction<90000){let sec=Math.min(2,Math.max(0,(now-focusTime)/1000));stateFor(q).sec+=sec}focusTime=now;focusId=id||null}
for(const e of ['pointerdown','keydown','scroll'])document.addEventListener(e,()=>lastInteraction=Date.now(),{passive:true,capture:true});
function flushRun(){if(run)write('run',run)}
let ticks=0;setInterval(()=>{tickFocus();if(++ticks%10===0&&run&&!run.final)flushRun()},1000);
window.addEventListener('pagehide',()=>{tickFocus();flushRun()});
const originalBegin=begin,originalPick=pick,originalFinish=finish,originalEliminate=eliminate,originalRender=render,originalHome=renderHome,originalNotePage=notePage,originalDailyRead=dailyRead;
begin=function(...args){if(args[1]?.length){tickFocus();flushRun();run=newRun(args[0]);run.minutes=args[2];focusTime=Date.now();focusId=null;flushRun()}return originalBegin.apply(this,args)};
function addAttempt(q,answer,meta,kind,persist=true){if(!valid(q)||!Object.hasOwn(q.options,answer))return;const k=key(q);let a=attempts[k]??={n:0,r:0,sec:0,timed:0,sure:0,sureWrong:0,guess:0,guessRight:0,elim:0,cross:0,testWrong:0,last:''};let right=answer===q.answer;a.lastRight=right;a.lastConfidence=meta.conf||'Unrated';a.n++;if(right)a.r++;if(meta.sec>0){a.sec+=Math.round(meta.sec);a.timed++}if(meta.conf==='Sure'){a.sure++;if(!right)a.sureWrong++}if(meta.conf==='Guess'){a.guess++;if(right)a.guessRight++}if(meta.elim>0)a.elim++;if(meta.cross)a.cross++;if(kind==='test'&&!right)a.testWrong++;a.last=day();if(persist&&!write('attempts',attempts))storageWarning=true}
pick=function(a){let q=list[i],m=null,expected=q&&!done&&valid(q)&&Object.hasOwn(q.options,a)&&!(elims[key(q)]||[]).includes(a);if(expected){tickFocus();m=stateFor(q);m.conf=currentConfidence();m.elim=Math.max(m.elim,(elims[key(q)]||[]).length);m.cross=+(!!m.cross||(elims[key(q)]||[]).includes(q.answer))}
let result=originalPick.apply(this,arguments);if(expected&&mode==='practice'&&answers[key(q)]===a&&!ensureRun().logged[key(q)]){run.logged[key(q)]=true;addAttempt(q,a,m,'practice');flushRun()}else if(expected)flushRun();return result};
eliminate=function(a){let q=list[i];if(q&&!done&&valid(q)&&Object.hasOwn(q.options,a)){tickFocus();let m=stateFor(q);if(!(elims[key(q)]||[]).includes(a)){m.elim++;if(a===q.answer)m.cross=1}}let re=originalEliminate.apply(this,arguments);flushRun();return re};
finish=function(...a){let active=!done,kind=mode,cur=run;if(active){tickFocus();if(list[i]&&valid(list[i]))stateFor(list[i]).conf=currentConfidence();cur=run}let result=originalFinish.apply(this,a);if(active&&done&&cur&&!cur.final){const e=list.filter(valid),r=e.filter(q=>status(q)==='right').length,w=e.filter(q=>status(q)==='wrong').length;if(kind==='test')for(const q of e){let k=key(q);if(answers[k]&&!cur.logged[k]){cur.logged[k]=true;addAttempt(q,answers[k],cur.q[k]||{},'test',false)}}if(kind==='test')write('attempts',attempts);cur.final=true;
if(kind==='test'&&e.length){
 const saved=read('papers7',[])
 saved.unshift({date:day(),ids:list.map(key),mins:cur.minutes||Math.ceil(list.length*.8),neg})
 write('papers7',saved.slice(0,5))
 summary.push({id:cur.id,date:day(),n:e.length,r,w,skipped:e.length-r-w,penalty:neg,score:r-neg*w});if(summary.length>50)summary.splice(0,summary.length-50);write('sessions',summary)}flushRun();resultPanel()}return result};
render=function(...a){tickFocus();let re=originalRender.apply(this,a);questionLanguage();evidenceLinks($(".explain"),list[i]);focusTime=Date.now();focusId=list[i]?key(list[i]):null;if(!done&&list[i]&&$('.v2-quiz')){let m=stateFor(list[i]);m.conf=currentConfidence()}if(list[i]&&$('.question')&&heldIds().has(key(list[i]))&&!$('.p21-quality-notice')){let n=el('p','p21-muted p21-quality-notice','Source review flagged: original key/content retained. This item is excluded from new V2.1 generated sessions.');$('.question').before(n)}if(done)resultPanel();else tools3();return re};
function aggregate(items){let a={n:0,r:0,sec:0,timed:0,sure:0,sureWrong:0,guess:0,guessRight:0,elim:0,cross:0,testWrong:0};for(const q of items){let v=attempts[key(q)];if(v)for(const k of Object.keys(a))a[k]+=Number(v[k])||0}return a}
function resultPanel(){if(!done||$('.p21-result')||!$('.stats'))return;let e=list.filter(valid),wrong=e.filter(q=>status(q)==='wrong'),right=e.filter(q=>status(q)==='right'),panel=el('section','p21-panel p21-result');add(panel,'h3','Session review');let g=row(panel,'p21-grid');stat(g,percent(right.length,right.length+wrong.length),'Accuracy among attempted');stat(g,(wrong.length*neg).toFixed(2),'Marks lost to negative marking');stat(g,String(e.length-right.length-wrong.length),'Unanswered eligible');const b=row(panel);btn(b,'Retry incorrect',()=>launch(null,wrong)).disabled=!wrong.length;btn(b,'Retry unanswered',()=>launch(null,e.filter(q=>!answers[key(q)]))).disabled=!e.some(q=>!answers[key(q)]);btn(b,'Advanced analysis',analytics);confidence31(panel,e);
 const rows=e.map((q,j)=>({number:j+1,id:key(q),topic:q.topic,outcome:status(q),confidence:run?.q?.[key(q)]?.conf||'Unrated',penalty:status(q)==='wrong'?neg:0,seconds:Math.round(run?.q?.[key(q)]?.sec||0)}));
 btn(b,'Print result',printReview)
 btn(b,'Reattempt test',()=>launch(null,list,'test',run?.minutes||Math.max(1,Math.ceil(list.length*.8)),neg))
 const retry=e.filter(q=>!answers[key(q)]||status(q)==='wrong')
 btn(b,'Mock from mistakes + skipped',()=>launch(null,retry,'test',Math.ceil(retry.length*.8),neg)).disabled=!retry.length
 btn(b,'Question timings',()=>{let[d,body]=dialog('Question timings','Active seconds recorded for eligible questions.');for(const x of rows)add(body,'p','#'+x.number+' · '+x.topic+' · '+x.outcome+' · '+x.seconds+'s')});
 btn(b,'Download report',()=>download('BPSC-session-'+day()+'.json',{date:day(),correct:right.length,wrong:wrong.length,negativeMarks:wrong.length*neg,questions:rows}));$('.stats').closest('section').after(panel)}
function weakRank(g){let c=coverage(g.questions),a=aggregate(g.questions);return {g,c,a,rank:c.w*3+(a.n?Math.max(0,a.n-a.r)*.2:0),accuracy:c.answered?c.r/c.answered:null}}
function ranked(){return [...groups.values()].map(weakRank).sort((a,b)=>b.rank-a.rank||b.c.w-a.c.w||b.g.questions.length-a.g.questions.length)}
function analytics(){let[d,b]=dialog('Performance intelligence','Question coverage uses the latest recorded answer (including earlier versions). Response time, first-response accuracy, confidence and elimination statistics begin with V2.1. No predictive scores.');let filters=row(b),output=row(b,'');
let sub=select(filters,'Subject',['All subjects',...bySub.keys()],'All subjects',draw),order=select(filters,'Rank topics by',['Incorrect answers','Question frequency','Lowest accuracy','Unanswered questions'],'Incorrect answers',draw);
function draw(){output.replaceChildren();let items=sub.value==='All subjects'?eligible:bySub.get(sub.value),c=coverage(items),a=aggregate(items),g=row(output,'p21-grid');stat(g,percent(c.r,c.answered),'Latest-answer accuracy');stat(g,percent(c.answered,c.n),'Eligible PYQ coverage');stat(g,String(a.n),'V2.1 recorded responses');stat(g,a.timed?fmt(a.sec/a.timed):'—','Average active question time');stat(g,percent(a.sureWrong,a.sure),'Sure but wrong');stat(g,percent(a.guessRight,a.guess),'Guess accuracy');stat(g,String(a.cross),'Responses with correct option eliminated');stat(g,String(a.elim),'Responses using elimination');add(output,'p','Elimination counts are response-level observations, not proof that elimination caused the outcome. Timing pauses when hidden or inactive.','p21-muted');
add(output,'h3','Topic priorities');let all=ranked().filter(x=>sub.value==='All subjects'||x.g.subject===sub.value);if(order.value==='Question frequency')all.sort((a,b)=>b.c.n-a.c.n);if(order.value==='Lowest accuracy')all.sort((a,b)=>(a.c.answered>=3?a.accuracy:2)-(b.c.answered>=3?b.accuracy:2)||b.c.answered-a.c.answered);if(order.value==='Unanswered questions')all.sort((a,b)=>(b.c.n-b.c.answered)-(a.c.n-a.c.answered));all.slice(0,40).forEach(x=>{let item=row(output,'p21-item p21-topic'),info=row(item,'');add(info,'strong',x.g.subject+' · '+x.g.topic);add(info,'p',x.c.n+' eligible PYQs · '+x.c.answered+' answered · '+x.c.w+' wrong · '+percent(x.c.r,x.c.answered)+' accuracy');meter(info,x.c.answered,x.c.n,'Question exposure');let pool=x.g.questions.filter(q=>safeQuestion(q)&&existingStatus(q)==='wrong');if(!pool.length)pool=x.g.questions.filter(q=>safeQuestion(q)&&!['right','wrong'].includes(existingStatus(q)));if(!pool.length)pool=x.g.questions.filter(safeQuestion);btn(item,'Practice '+Math.min(25,pool.length),()=>launch(d,shuffled(pool).slice(0,25)))});
if(sub.value==='All subjects'){add(output,'h3','Recent submitted PYQ tests');if(!summary.length)add(output,'p','No V2.1 test submissions yet. Previous analytics are still available in the original dashboard.','p21-muted');else {const recent=summary.slice(-10).reverse();for(const s of recent){let x=row(output,'p21-item');add(x,'strong',s.score.toFixed(2)+' / '+s.n+' · '+s.date);add(x,'p',s.r+' correct · '+s.w+' wrong · '+s.skipped+' unanswered · '+(s.w*s.penalty).toFixed(2)+' marks lost');meter(x,s.r,s.n,'Correct answers')}}}
if(storageWarning)add(output,'p','Browser storage is full or unavailable; some recent V2.1 statistics may not persist. Export your progress backup.','p21-muted')}
draw()}

/* Chapter progress is explicitly checked by the student, never assumed from merely opening notes. */
function setChapter(s,n,v){const k=chapterKey(s,n);chapters[k]??={};chapters[k].done=!!v;chapters[k].visit=day();write('chapters',chapters)}
function syllabus(){let[d,b]=dialog('Study coverage tracker','Coverage of the existing Edutech chapters, daily material and eligible PYQ questions. This is not a claim that the entire official BPSC syllabus is covered. Opening a chapter does not mark it complete.');
let c=chapterStats(generalNotes),p=chapterStats(pyqNotes),g=row(b,'p21-grid');stat(g,percent(c.done,c.total),'General study chapters');stat(g,percent(p.done,p.total),'PYQ conclusion chapters');const ds=dailyStats();stat(g,ds.done+'/'+ds.total,'Daily study items');let es=window.Endgame72?.tests||[],ep={};try{ep=JSON.parse(localStorage.getItem('pe.endgame72.completed.v1')||'{}')}catch{}stat(g,es.filter(t=>ep[t.id]===true).length+'/'+es.length,'Original targets marked');add(b,'h3','Chapter checklist');let controls=row(b),out=row(b,'');
let group=select(controls,'Chapter library',['General notes','PYQ conclusion notes'],'General notes',()=>{refreshSubject();draw()}),subject=select(controls,'Chapter subject',['All subjects',...Object.keys(generalNotes)],'All subjects',draw),statusFilter=select(controls,'Show chapters',['All chapters','Pending','Completed'],'All chapters',draw),search=input(controls,'Find chapter','search','',draw);search.onchange=null;search.oninput=draw;
function refreshSubject(){let arr=group.value==='General notes'?generalNotes:pyqNotes;subject.replaceChildren(new Option('All subjects','All subjects'));for(const s of Object.keys(arr))subject.add(new Option(s,s))}
function draw(){out.replaceChildren();let source=group.value==='General notes'?generalNotes:pyqNotes;for(const [s,items] of Object.entries(source)){if(subject.value!=='All subjects'&&subject.value!==s)continue;let matched=items.filter(n=>n.title.toLowerCase().includes(search.value.trim().toLowerCase())&&(statusFilter.value==='All chapters'||(statusFilter.value==='Completed')===!!chapters[chapterKey(s,n)]?.done));if(!matched.length)continue;add(out,'h3',s);meter(out,items.filter(n=>chapters[chapterKey(s,n)]?.done).length,items.length,'Chapters completed');for(let n of matched){let it=row(out,'p21-item p21-topic'),a=row(it,'');check(a,n.n+'. '+n.title,chapters[chapterKey(s,n)]?.done,v=>{setChapter(s,n,v);draw();let newC=chapterStats(generalNotes),newP=chapterStats(pyqNotes);g.children[0].querySelector('strong').textContent=percent(newC.done,newC.total);g.children[1].querySelector('strong').textContent=percent(newP.done,newP.total)});btn(it,'Read chapter',()=>jump(d,()=>{openNotes(s);notePage(items.indexOf(n))}))}}}
draw()}
function nextDaily(){const progress=dailyProgress(),endgame=window.Endgame72?.tests||[];let ep={};try{ep=JSON.parse(localStorage.getItem('pe.endgame72.completed.v1')||'{}')}catch{}for(let n=1;n<=28;n++){let available=(DAILY28[n]||[]).length,tests=endgame.filter(t=>t.day===n),pending=available&&DAILY28[n].some((x,i)=>!progress[n+':'+i]);if(pending||tests.some(t=>!ep[t.id]))return n}return null}
function nextChapter(){let choices=Object.entries(generalNotes);for(const [s,a] of choices){let j=a.findIndex(n=>!chapters[chapterKey(s,n)]?.done);if(j>=0)return {s,j,n:a[j]}}return null}
function dueQuestions(){let obj={};try{obj=JSON.parse(localStorage.getItem('pe.v2.review')||'{}')}catch{}return Object.entries(obj).filter(([k,m])=>m?.due<=day()&&validSet.has(k)).sort((a,b)=>a[1].due.localeCompare(b[1].due)).map(([k])=>qsById.get(k))}
function recommendations(){let due=dueQuestions().filter(safeQuestion),weak=ranked().filter(x=>x.c.w>0&&x.g.questions.some(q=>safeQuestion(q)&&existingStatus(q)==='wrong')),unseen=eligible.filter(q=>safeQuestion(q)&&!['right','wrong'].includes(existingStatus(q)));return {due,weak,unseen}}
function planner(){let[d,b]=dialog('Personal study planner','Set a realistic daily goal. Recommended tasks are based on actual local progress, not a prediction. All task ticks are manual; original progress and test scores stay separate.');let r=row(b),out=row(b,'');const mins=input(r,'Daily study minutes','number',prefs.minutes,v=>{prefs.minutes=Math.max(15,Math.min(720,Number(v)||90));mins.value=prefs.minutes;write('prefs',prefs);draw()},15,720),qn=input(r,'Daily PYQ goal','number',prefs.questions,v=>{prefs.questions=Math.max(5,Math.min(300,Number(v)||30));qn.value=prefs.questions;write('prefs',prefs);draw()},5,300);let plans=plan[day()]??={};mins.oninput=()=>{let v=+mins.value;if(v>=15&&v<=720){prefs.minutes=v;write('prefs',prefs);draw()}};qn.oninput=()=>{let v=+qn.value;if(v>=5&&v<=300){prefs.questions=v;write('prefs',prefs);draw()}};mins.onchange=()=>{mins.value=prefs.minutes};qn.onchange=()=>{qn.value=prefs.questions};
function draw(){out.replaceChildren();let days={};try{days=JSON.parse(localStorage.getItem('pe.v2.days')||'{}')}catch{}const today=days[day()]||{},m=Math.floor((today.sec||0)/60),n=today.n||0;meter(out,Math.min(m,prefs.minutes),prefs.minutes,'Active study minutes ('+m+' recorded)');meter(out,Math.min(n,prefs.questions),prefs.questions,'PYQ responses ('+n+' recorded)');let rec=recommendations(),next=nextDaily(),ch=nextChapter(),w=rec.weak[0],targets=[];
if(rec.due.length)targets.push({id:'due',title:'Spaced revision',desc:Math.min(rec.due.length,20)+' of '+rec.due.length+' due questions',action:()=>launch(d,rec.due.slice(0,20))});
if(next)targets.push({id:'daily:'+next,title:'Continue Day '+String(next).padStart(2,'0'),desc:'Original notes and verified Endgame tests',action:()=>jump(d,()=>dailyDay(next))});
if(w)targets.push({id:'weak:'+w.g.subject+'|'+w.g.topic,title:'Focus on '+w.g.topic,desc:w.g.subject+' · '+w.c.w+' latest incorrect answers',action:()=>launch(d,shuffled(w.g.questions.filter(q=>safeQuestion(q)&&existingStatus(q)==='wrong')).slice(0,25))});
if(ch)targets.push({id:'chapter:'+ch.s+'|'+ch.j,title:'Read '+ch.n.title,desc:ch.s+' · next unchecked chapter',action:()=>jump(d,()=>{openNotes(ch.s);notePage(ch.j)})});
if(rec.unseen.length)targets.push({id:'new',title:'New PYQ practice',desc:Math.min(prefs.questions,rec.unseen.length)+' eligible questions not yet correctly/incorrectly answered',action:()=>launch(d,shuffled(rec.unseen).slice(0,prefs.questions))});
add(out,'h3','Recommended tasks for '+day());let done=targets.filter(t=>plans[t.id]).length;add(out,'p',done+' of '+targets.length+' tasks manually checked','p21-muted');targets.forEach(t=>{let it=row(out,'p21-item p21-topic'),x=row(it,'');check(x,t.title,plans[t.id],v=>{plans[t.id]=v;write('plan',plan);draw()});add(x,'p',t.desc);btn(it,'Start',t.action)});add(out,'h3','Upcoming spaced revision');let review={};try{review=JSON.parse(localStorage.getItem('pe.v2.review')||'{}')}catch{}for(let i=0;i<7;i++){let date=day(i),count=Object.entries(review).filter(([k,v])=>validSet.has(k)&&(i===0?v.due<=date:v.due===date)).length;let x=row(out,'p21-item p21-topic');add(x,'span',date+(i===0?' · due or overdue':''));add(x,'strong',count+' questions')}if(!targets.length)add(out,'p','All tracked tasks are up to date.');}
draw()}

/* Non-destructive question integrity checks. Repeated PYQs may intentionally originate from separate exams. */
const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase().replace(/[\p{P}\p{S}\s]+/gu,' ').trim();
function fingerprint(q){return norm(q.question)+'\u001e'+Object.values(q.options||{}).map(norm).sort().join('\u001f')}
let auditCache=null;
// A numeric answer code alone cannot establish that both matching lists survived extraction.
// Hold only the reviewed text and options. A repaired source automatically leaves this queue.
const repairStems=new Map([
 [
  "E27-013",
  [
   "The nuclear energy in nuclear reactor is produced by",
   {
    "A": "Air pollution",
    "B": "Water Pollution",
    "C": "Thermal Pollution",
    "D": "Noise Pollution"
   }
  ]
 ],
 [
  "G15-039",
  [
   "Match List-I with List-II and select the correct answer from the codes given below the lists:\nList-I List-II (Projects) (Rivers)",
   {
    "A": "4 1 2 3",
    "B": "4 1 3 2",
    "C": "1 3 4 2",
    "D": "3 4 2 1"
   }
  ]
 ],
 [
  "G15-041",
  [
   "Match the following and select the correct answer from the codes given below :",
   {
    "A": "2 1 3 4",
    "B": "1 2 4 3",
    "C": "2 1 4 3",
    "D": "1 2 3 4"
   }
  ]
 ],
 [
  "G15-044",
  [
   "Match List-I and List-II and select the correct answer from the code given below :\nList- I List -II (Project) (Location)",
   {
    "A": "1 2 3 4",
    "B": "4 3 2 1",
    "C": "3 4 1 2",
    "D": "4 1 3 2"
   }
  ]
 ],
 [
  "G15-048",
  [
   "Match List–I with List–II and select the correct answer using the code given below the lists.\nList– I (Rivers) List– II (Dams)",
   {
    "A": "1 4 2 3",
    "B": "2 1 4 3",
    "C": "2 1 3 4",
    "D": "1 3 4 2"
   }
  ]
 ],
 [
  "G15-051",
  [
   "Match list I with list II and select the correct answer from the codes given below the lists :\nList- I List- II (Multipurpose Projects) (Rivers)",
   {
    "A": "4 2 3 1",
    "B": "2 1 3 4",
    "C": "4 1 3 2",
    "D": "1 3 4 2"
   }
  ]
 ],
 [
  "G15-057",
  [
   "Match the following :\nList I (Dams) List II (States)",
   {
    "A": "1 4 2 3",
    "B": "2 4 3 1",
    "C": "4 3 2 1",
    "D": "1 2 3 4"
   }
  ]
 ],
 [
  "G15-079",
  [
   "Match List-I and List-II and select the correct answer by using the codes given below:\nList-I List-II Multipurpose Project Related river",
   {
    "A": "3 2 1 4",
    "B": "1 2 3 4",
    "C": "3 4 2 1",
    "D": "4 3 2 1"
   }
  ]
 ],
 [
  "G15-083",
  [
   "Match List-I with List-II and select the correct answer by using the codes given below the lists :\nList-I List-II (Reservoir) (State)",
   {
    "A": "3 4 2 1",
    "B": "1 2 3 4",
    "C": "4 2 1 3",
    "D": "1 4 2 3"
   }
  ]
 ],
 [
  "G15-088",
  [
   "Match item of List-I with those of List-II and select your correct answer from the codes given below the\nlists :\nList-I List-II (Rivers) (Dams)",
   {
    "A": "3 4 1 2",
    "B": "2 1 4 3",
    "C": "1 2 3 4",
    "D": "4 3 2 1"
   }
  ]
 ],
 [
  "G15-092",
  [
   "Match List-I with the List-II and select the correct answer from the codes given below:\nList - I List - II (River Valley Project) (River)",
   {
    "A": "3 1 2 4",
    "B": "2 3 4 1",
    "C": "1 2 3 4",
    "D": "4 1 2 3"
   }
  ]
 ],
 [
  "G15-093",
  [
   "Match List-I with List-II and select the correct answer from the codes given below the lists:\nList-I List-II (River Valley Project) (River)",
   {
    "A": "1 4 3 2",
    "B": "3 2 4 1",
    "C": "3 1 2 4",
    "D": "3 4 1 2"
   }
  ]
 ],
 [
  "G15-096",
  [
   "Match List-I with List-II and select the correct answer using the codes given below the lists :\nList-I List-II (Dam) (River)",
   {
    "A": "1 2 3 4",
    "B": "3 2 1 4",
    "C": "2 3 1 4",
    "D": "2 1 3 4"
   }
  ]
 ],
 [
  "G15-100",
  [
   "Match the following :\nList-I (Major List - II (Beneficiary irrigation project) districts of irrigation projects)",
   {
    "A": "4 1 2 3",
    "B": "1 4 2 3",
    "C": "4 1 3 2",
    "D": "1 2 3 4"
   }
  ]
 ],
 [
  "G15-105",
  [
   "Match List-I with List-II and choose the correct answer from the code given below :\nList-I List-II (Interstate Water (No. of States Disputes) involved)",
   {
    "A": "(i) (ii) (iii) (iv)",
    "B": "(iii) (ii) (i) (iv)",
    "C": "(ii) (iii) (i) (iv)",
    "D": "(iii) (ii) (iv) (i)"
   }
  ]
 ]
]);
function repairReason(q){
 const previous=repairStems.get(q.id);
 if(!previous||q.question!==previous[0]||JSON.stringify(q.options)!==JSON.stringify(previous[1]))return '';
 return q.id==='E27-013'?'The question asks about energy production but every option describes pollution. Check the original paper.':'The two matching lists are incomplete. Check the original source and restore both lists before scoring.';
}
function audit(){if(auditCache)return auditCache;let byFingerprint=new Map(),byStem=new Map(),issues=[],seen=new Set(),ids=0,missing=0,disputed=0,noExplanation=0,duplicateOptions=0,malformed=0;
for(const q of BANK){let id=key(q),opt=Object.entries(q.options||{}),normalized=opt.map(([,v])=>norm(v)),unique=new Set(normalized);if(seen.has(id)){ids++;issues.push({type:'Duplicate ID',id})}seen.add(id);const reason=repairReason(q);if(reason)issues.push({type:"Source repair",id,reason});if(!q.question?.trim()||!q.subject||!q.topic||!q.id||opt.length<2||opt.some(([,v])=>!String(v).trim())){missing++;issues.push({type:'Missing content',id})}if(!valid(q)){disputed++;issues.push({type:'Disputed/unscored key',id,answer:q.answer})}if(!q.explanation?.trim()){noExplanation++;issues.push({type:'Missing explanation',id})}if(unique.size<opt.length){duplicateOptions++;issues.push({type:'Repeated option text',id})}if(opt.length<4||opt.some(([k])=>!['A','B','C','D','E'].includes(k))){malformed++;issues.push({type:'Unusual option structure',id})}let stem=norm(q.question),f=stem+'\u001e'+normalized.sort().join('\u001f'),a=byFingerprint.get(f)||[];a.push(q);byFingerprint.set(f,a);let items=byStem.get(stem)||[];items.push(q);byStem.set(stem,items)}
const duplicates=[...byFingerprint.values()].filter(a=>a.length>1),repeatedStems=[...byStem.values()].filter(a=>a.length>1),conflicts=duplicates.filter(a=>new Set(a.filter(valid).map(q=>norm(q.options[q.answer]))).size>1);
auditCache={total:BANK.length,eligible:eligible.length,ids,missing,disputed,noExplanation,duplicateOptions,malformed,duplicates,repeatedStems,conflicts,issues,byFingerprint};return auditCache}
let heldCache4;function heldIds(){if(heldCache4)return heldCache4;const a=audit();if(!a.held){a.held=new Set([...a.issues.filter(x=>['Source repair','Duplicate ID','Missing content','Repeated option text','Unusual option structure'].includes(x.type)).map(x=>x.id),...a.conflicts.flatMap(g=>g.map(key))]);}return heldCache4=a.held}
function safeQuestion(q){return valid(q)&&!heldIds().has(key(q))}
function uniquePool(pool){let by=new Map();for(const q of pool){let f=fingerprint(q);if(!by.has(f))by.set(f,q)}return [...by.values()]}
function quality(){let[d,b]=dialog('Question bank quality audit','Structural audit of every current bank record. Repeated exam questions and disputed answer keys are retained. A flagged item is a prompt for human verification, not a factual correction.');const a=audit(),g=row(b,'p21-grid');
for(let [v,t] of [[a.total,'Bank records'],[evidenceById.size,'Source-linked PYQs'],[a.eligible,'Eligible answer keys'],[a.disputed,'Existing disputed keys'],[a.ids,'Duplicate IDs'],[a.missing,'Missing required content'],[a.issues.filter(i=>i.type==='Source repair').length,'Source repair queue'],[a.noExplanation,'Missing explanations'],[a.duplicateOptions,'Repeated option text'],[a.malformed,'Unusual option structure'],[a.duplicates.length,'Same stem + option groups'],[a.repeatedStems.length,'Repeated-stem groups'],[a.conflicts.length,'Conflicting eligible keys in same item'],[eligible.filter(q=>heldIds().has(key(q))).length,'Held from new V2.1 sessions'],[Object.values(flagged).filter(Boolean).length,'Manually flagged']])stat(g,String(v),t);
let controls=row(b),out=row(b,'');let type=select(controls,'Review category',['Conflicting keys','Source repair queue','Exact repeated questions','Disputed keys','Source-linked PYQs','Missing explanations','Other structural issues','My flags'],'Conflicting keys',draw);
btn(controls,'Export full audit IDs',()=>download('Edutech-question-integrity-'+day()+'.json',{checked:day(),counts:{total:a.total,sourceRepair:a.issues.filter(i=>i.type==='Source repair').length,sourceLinked:evidenceById.size,eligible:a.eligible,ids:a.ids,missing:a.missing,disputed:a.disputed,noExplanation:a.noExplanation,duplicateOptions:a.duplicateOptions,malformed:a.malformed,duplicateGroups:a.duplicates.length,repeatedStemGroups:a.repeatedStems.length,conflictGroups:a.conflicts.length,heldEligible:eligible.filter(q=>heldIds().has(key(q))).length},heldIDs:[...heldIds()],issues:a.issues,repeated:a.duplicates.map(g=>g.map(key)),conflicts:a.conflicts.map(g=>g.map(q=>({id:key(q),answer:q.answer,answerText:q.options[q.answer]}))),flags:flagged,warning:'Structural checks only; repeated past exam questions may be intentional.'}));
function display(q,host){let item=row(host,'p21-item');add(item,'small',key(q)+' · '+q.exam+' · '+q.topic);add(item,'strong',q.question);if(repairReason(q))add(item,'p',repairReason(q));add(item,'p',valid(q)?'Recorded answer: '+q.answer+' · '+q.options[q.answer]:'Original answer key: '+q.answer+' (not scored)');if(['Polity:P10-050','Modern History:O92-025'].includes(key(q))){add(item,'p','Source check: MPPSC 2019 final key (Set A, Q2) accepts C and D. The single-key source records are retained for historical traceability but held from new sessions.');let link=add(item,'a','Official final answer key ↗');link.href='https://mppsc.mp.gov.in/uploads/answer/SSE_Pre_2019_Final_Answer_Key_06_02_2020.pdf';link.target='_blank';link.rel='noopener noreferrer'}if(evidenceById.has(q.id)){add(item,'p',q.explanation);evidenceLinks(item,q)}check(item,'Flag for manual verification',flagged[key(q)],v=>{flagged[key(q)]=v;write('qualityFlags',flagged)})}
function draw(){out.replaceChildren();let arr=type.value==='Conflicting keys'?a.conflicts:type.value==='Exact repeated questions'?a.duplicates:null;
if(arr){add(out,'p',arr.length+' groups; grouped by normalized stem and option texts, regardless of choice order.','p21-muted');let j=0;function more(){for(const group of arr.slice(j,j+15)){let item=row(out,'p21-item');add(item,'strong',group.length+' source records');group.forEach(q=>display(q,item))}j+=15;if(j<arr.length){let b=btn(out,'More groups',()=>{b.remove();more()})}}more()}
else{let pool=type.value==='Source repair queue'?BANK.filter(repairReason):type.value==='Source-linked PYQs'?BANK.filter(q=>evidenceById.has(q.id)):type.value==='My flags'?BANK.filter(q=>flagged[key(q)]):type.value==='Disputed keys'?BANK.filter(q=>!valid(q)):type.value==='Missing explanations'?BANK.filter(q=>!q.explanation?.trim()):[...new Set(a.issues.filter(x=>!['Disputed/unscored key','Missing explanation'].includes(x.type)).map(x=>qsById.get(x.id)).filter(Boolean))];add(out,'p',pool.length+' records','p21-muted');let j=0;function more(){pool.slice(j,j+30).forEach(q=>display(q,out));j+=30;if(j<pool.length){let b=btn(out,'More records',()=>{b.remove();more()})}}more()}}
draw()}
function customTest(){let[d,b]=dialog('Custom practice & mock centre','Build a session from eligible existing PYQs. Structurally incomplete records, repeated option text and directly conflicting keys are held out of new V2.1 sessions pending source review. Optional deduplication affects only this session; originals remain intact.');
let r=row(b),out=row(b,''),sub=select(r,'Subject',['All subjects',...bySub.keys()],'All subjects',reloadTopic),topic=select(r,'Topic',['All topics'],'All topics',draw),scope=select(r,'Question selection',['All eligible','Latest wrong','Unanswered','Bookmarked','Due revision'],'All eligible',draw),year=select(r,'Exam year',['All years',...Array.from(new Set(eligible.map(q=>analyticsYear(q)))).filter(x=>/^\d{4}$/.test(x)).sort().reverse()],'All years',draw);
const count=input(r,'Questions','number',150,draw,1,500),mins=input(r,'Minutes','number',120,draw,1,600),penalty=select(r,'Negative marking',[['0.3333333333333333','−1/3'],['0.25','−1/4'],['0','None']],'0.3333333333333333',draw),sort=select(r,'Question order',['Shuffled','Original'],'Shuffled',draw);
count.onchange=null;mins.onchange=null;count.oninput=draw;mins.oninput=draw;let duplicate=false,bpscOnly=false;check(b,'Avoid repeating the same normalized question and choices within this session',false,v=>{duplicate=v;draw()});check(b,'BPSC exam sources only',false,v=>{bpscOnly=v;draw()});
function reloadTopic(){let pool=sub.value==='All subjects'?eligible:bySub.get(sub.value);topic.replaceChildren(new Option('All topics','All topics'));for(const t of [...new Set(pool.map(q=>q.topic))].sort())topic.add(new Option(t,t));draw()}
function getPool(){let pool=sub.value==='All subjects'?eligible:bySub.get(sub.value);const due=new Set(scope.value==='Due revision'?dueQuestions().map(key):[]);pool=pool.filter(q=>safeQuestion(q)&&(topic.value==='All topics'||q.topic===topic.value)&&(year.value==='All years'||analyticsYear(q)===year.value)&&(!bpscOnly||/B\s*\.?\s*P\s*\.?\s*S\s*\.?\s*C/i.test(q.exam))&&(scope.value==='All eligible'||scope.value==='Latest wrong'&&existingStatus(q)==='wrong'||scope.value==='Unanswered'&&!['right','wrong'].includes(existingStatus(q))||scope.value==='Bookmarked'&&marks[key(q)]||scope.value==='Due revision'&&due.has(key(q))));if(duplicate)pool=uniquePool(pool);return pool}
function draw(){out.replaceChildren();let pool=getPool(),n=Math.max(1,Math.min(500,Math.floor(+count.value||1))),m=Math.max(1,Math.min(600,+mins.value||1));add(out,'h3',pool.length.toLocaleString()+' eligible questions available');add(out,'p','Session size '+Math.min(n,pool.length)+' · '+m+' minute timed option.','p21-muted');let bar=row(out);for(let [label,kind,timed] of [['Start practice','practice',false],['Timed practice','practice',true],['Start mock test','test',true]])btn(bar,label,()=>launch(d,(sort.value==='Shuffled'?shuffled(pool):pool).slice(0,n),kind,timed?m:0,+penalty.value)).disabled=!pool.length}
reloadTopic()}

/* Built-in source search (chapter titles, day labels, original tests and PYQs); no external network search. */
function globalSearch(){let[d,b]=dialog('Find anything in Edutech','Search current chapter titles, daily materials, original test titles and the question bank.');let r=row(b),out=row(b,''),field=input(r,'Find study material','search','',draw),filter=select(r,'Content type',['All content','Chapters','Daily study','Endgame originals','PYQs'],'All content',draw),token;field.onchange=null;field.oninput=()=>{clearTimeout(token);token=setTimeout(draw,180)};
function draw(){out.replaceChildren();let q=field.value.trim().toLowerCase();if(q.length<2){add(out,'p','Enter at least two characters.','p21-muted');return}const f=filter.value,match=v=>v.toLowerCase().includes(q);let matches=[];
if(f==='All content'||f==='Chapters')for(let [s,a] of Object.entries(notes))a.forEach((n,j)=>{if(match(s+' '+n.title))matches.push({title:n.title,meta:s+' · Chapter '+n.n,fn:()=>jump(d,()=>{openNotes(s);notePage(j)})})});
if(f==='All content'||f==='Daily study')for(let n=1;n<=28;n++)for(let x of DAILY28[n]||[])if(x.title&&match('Day '+n+' '+x.subject+' '+x.title))matches.push({title:x.title,meta:'Day '+n+' · '+x.subject,fn:()=>jump(d,()=>dailyDay(n))});
if(f==='All content'||f==='Endgame originals')for(let t of window.Endgame72?.tests||[])if(match('Day '+t.day+' '+t.subjectName+' '+t.title))matches.push({title:t.title,meta:'Original online test · Day '+t.day+' · '+t.session,fn:()=>jump(d,()=>dailyDay(t.day))});
if(f==='All content'||f==='PYQs')for(let question of BANK)if(match(question.subject+' '+question.topic+' '+question.question))matches.push({title:question.question,meta:question.subject+' · '+question.topic+' · '+question.id,fn:()=>launch(d,[question]),disabled:!safeQuestion(question)});
add(out,'p',matches.length+' matches · first 60 displayed','p21-muted');for(let m of matches.slice(0,60)){let it=row(out,'p21-item p21-topic'),a=row(it,'');add(a,'small',m.meta);add(a,'strong',m.title);btn(it,m.disabled?'Needs source review':'Open',m.fn).disabled=!!m.disabled}}
draw();field.focus()}

/* Bundled audio continues across site views. The established inline/local-file reader is retained. */
const audioFiles=Object.entries(window.peBundledAudio||{}).map(([id,path])=>{let [d,j]=id.split('-').map(Number),x=DAILY28[d]?.[j];return{id,path,d,j,label:'Day '+String(d).padStart(2,'0')+' · '+(x?.subject||path.split('/').pop()),title:x?.title||''}}).filter(t=>DAILY28[t.d]?.[t.j]).sort((a,b)=>a.d-b.d||a.j-b.j);
let mini=null,player=null,track=null,playlist=null,trackOutput=null,speedSelect=null,autoNext=null,miniStatus=null,lastSave=0,playingId='',pendingSeek=null;const audioPrefs=read('audio',{rate:1,auto:false,id:''});
function audioKey(t){return 'pe2:time:'+t.id+':'+t.path+':0'}
function getResume(t){try{return Number(JSON.parse(localStorage.getItem(audioKey(t))||'0'))||0}catch{return 0}}
function saveAudio(){if(!track||!player||!Number.isFinite(player.currentTime)||!player.currentSrc||new URL(player.currentSrc).pathname!==new URL(track.path,location.href).pathname||player.readyState===0)return;try{localStorage.setItem(audioKey(track),JSON.stringify(player.ended?0:player.currentTime))}catch{}}
function pauseOthers(except){document.querySelectorAll('audio').forEach(a=>{if(a!==except&&!a.paused)a.pause()})}
function initMini(){if(mini)return;mini=el('aside','p21-mini');mini.hidden=true;mini.setAttribute('aria-label','Continuous lecture player');let h=row(mini);add(h,'strong','Lecture mini player');btn(h,'Close',()=>{saveAudio();player.pause();mini.hidden=true});trackOutput=add(mini,'p','Select lecture','p21-muted');
let r=row(mini);playlist=select(r,'Bundled lecture',audioFiles.map(t=>[t.id,t.label]),audioPrefs.id||audioFiles[0]?.id,v=>loadTrack(v,false));speedSelect=select(r,'Playback speed',[['0.75','0.75×'],['1','1×'],['1.25','1.25×'],['1.5','1.5×'],['1.75','1.75×'],['2','2×']],String(audioPrefs.rate||1),v=>{audioPrefs.rate=+v;player.playbackRate=+v;write('audio',audioPrefs)});
player=el('audio');player.controls=true;player.preload='metadata';mini.append(player);let controls=row(mini);btn(controls,'−10s',()=>{if(track)player.currentTime=Math.max(0,player.currentTime-10)});btn(controls,'+10s',()=>{if(Number.isFinite(player.duration))player.currentTime=Math.min(player.duration,player.currentTime+10)});btn(controls,'Next lecture',()=>nextAudio(!player.paused));autoNext=check(controls,'Auto-next',audioPrefs.auto,v=>{audioPrefs.auto=v;write('audio',audioPrefs)});miniStatus=add(mini,'output','Online or saved offline audio.');document.body.append(mini);
player.addEventListener('loadedmetadata',()=>{if(!track)return;let v=pendingSeek??getResume(track);pendingSeek=null;if(Number.isFinite(player.duration)&&v>0&&v<player.duration-1)player.currentTime=v;player.playbackRate=+speedSelect.value||1;miniStatus.textContent='Resume position · '+fmt(player.currentTime)+' / '+fmt(player.duration)});
player.addEventListener('timeupdate',()=>{if(Date.now()-lastSave>5000){lastSave=Date.now();saveAudio()}if(Number.isFinite(player.duration))miniStatus.textContent=fmt(player.currentTime)+' / '+fmt(player.duration)});
player.addEventListener('play',()=>{pauseOthers(player);miniStatus.textContent='Playing · '+track.label});
player.addEventListener('pause',saveAudio);player.addEventListener('ended',()=>{saveAudio();if(audioPrefs.auto)nextAudio(true);else miniStatus.textContent='Lecture finished.'});
player.addEventListener('error',()=>{miniStatus.textContent='Audio unavailable. Connect to the internet or save this day offline.'});
document.addEventListener('play',e=>{if(e.target instanceof HTMLAudioElement&&e.target!==player&&!player.paused)player.pause()},true);
window.addEventListener('pagehide',saveAudio)}
function loadTrack(id,play=false,seek=null){initMini();let t=audioFiles.find(x=>x.id===id);if(!t)return;mini.hidden=false;if(track?.id!==id){saveAudio();player.pause();track=t;playlist.value=id;trackOutput.textContent=t.label+' · '+t.title;audioPrefs.id=id;write('audio',audioPrefs);pendingSeek=seek;player.src=t.path;player.load()}else if(seek!==null&&Number.isFinite(player.duration))player.currentTime=Math.min(seek,player.duration);
if(play){pauseOthers(player);player.play().catch(()=>{miniStatus.textContent='Press Play to continue; browser autoplay rules may apply.'})}}
function nextAudio(play){let j=audioFiles.findIndex(t=>t.id===track?.id);if(j+1>=audioFiles.length){miniStatus.textContent='End of available playlist.';return}loadTrack(audioFiles[j+1].id,play)}
function openMini(){if(!audioFiles.length)return;loadTrack(track?.id||audioPrefs.id||audioFiles[0].id,false)}
dailyRead=function(n,j){write("lastPDF8",{n,j});let re=originalDailyRead.apply(this,arguments),box=$('.peAudio'),id=n+'-'+j,t=audioFiles.find(x=>x.id===id);
if($('.daily-readerbar'))btn($('.daily-readerbar'),'Reader tools',async()=>{
 const host=$('.daily-pages'),imgs=[...host.querySelectorAll('figure img')];
 const go=p=>imgs[p-1].scrollIntoView({block:'start'});
 const current=()=>Math.max(1,imgs.findIndex(x=>x.getBoundingClientRect().bottom>innerHeight*.33)+1);
 const page=async p=>{const img=imgs[p-1];img.loading='eager';await img.decode();const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);return cv};
 const m=await import('./readerPlus.js?v=3');if(host.isConnected)m.reader({host,current,go,page,count:imgs.length,name:'BPSC',title:'Day '+n+' · '+DAILY28[n][j].subject})
});if($('.daily-readerbar'))btn($('.daily-readerbar'),'Flashcards',()=>dailyCards(n,j),'primary');if(t&&box&&!box.querySelector('.p21-open-mini'))btn(box,'Continue in floating player',()=>{let a=box.querySelector('audio'),same=a?.getAttribute('src')===t.path;loadTrack(id,true,same&&Number.isFinite(a.currentTime)?a.currentTime:null)},'p21-open-mini');return re};

/* In-reader controls use original chapters/PYQs; self-check does not replace an existing scored session. */
let speechToken=0;
function stopSpeech(){speechToken++;if('speechSynthesis'in window)window.speechSynthesis.cancel()}
function speak(textValue,lang){if(!('speechSynthesis'in window)){alert('Text to speech is unavailable in this browser.');return}stopSpeech();let token=speechToken,chunks=String(textValue).slice(0,15000).match(/.{1,230}(?:\s|$)|\S{1,230}/gs)||[],j=0;
function next(){if(token!==speechToken||j>=chunks.length)return;let u=new SpeechSynthesisUtterance(chunks[j++].trim());u.lang=lang;let voices=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)));let voice=voices.find(v=>v.localService)||voices[0];if(voice)u.voice=voice;u.rate=1;u.onend=next;u.onerror=()=>{};window.speechSynthesis.speak(u)}next()}
function chapterQuestions(s,n){if(s.startsWith('BPSC PYQ ')){try{return conclusionQuestions(n,'all').filter(valid)}catch{return []}}let sub=['Physics','Chemistry','Biology'].includes(s)?'Science':s==='World Geography'?'Geography':s;return (bySub.get(sub)||[]).filter(q=>(n.topics||[n.topic]).includes(q.topic))}
function splitReader(host,s,n,control){let prior=$('.p21-splitwrap');if(prior){let content=prior.querySelector('#noteContent');prior.before(content);prior.remove();control.textContent='Split-screen self-check';return}let pool=chapterQuestions(s,n).filter(safeQuestion);if(!pool.length){alert('No eligible linked PYQs for this chapter.');return}let wrap=el('div','p21-splitwrap'),panel=el('aside','p21-split');host.before(wrap);wrap.append(host,panel);control.textContent='Close split-screen';let pos=0,selected=null,items=shuffled(pool).slice(0,25);
function draw(){panel.replaceChildren();let q=items[pos];add(panel,'strong','Self-check '+(pos+1)+'/'+items.length);add(panel,'p','Read notes alongside questions. This self-check is not a scored session.','p21-muted');add(panel,'p',q.question);for(let [id,v] of Object.entries(q.options)){let b=btn(panel,id+'. '+v,()=>{selected=id;draw()});if(selected!==null){b.disabled=true;if(id===q.answer)b.classList.add('correctOption');else if(id===selected)b.classList.add('wrongOption')}}if(selected!==null)add(panel,'p','Answer: '+q.answer+' · '+(q.explanation||'No explanation provided.'));if(selected!==null)evidenceLinks(panel,q);let r=row(panel);btn(r,'Previous',()=>{pos--;selected=null;draw()}).disabled=pos===0;btn(r,'Next',()=>{pos++;selected=null;draw()}).disabled=pos===items.length-1;btn(r,'Scored chapter practice',()=>launch(null,pool))}draw()}
let lastSelection='';
document.addEventListener('selectionchange',()=>{const s=window.getSelection(),h=$('#noteContent');if(h&&s?.anchorNode&&h.contains(s.anchorNode)&&h.contains(s.focusNode)&&s.toString().trim())lastSelection=s.toString().trim()});
// Locally packaged translations. Reject changed sources even when IDs stay the same.
const hindi=window.PEHindi;
function chapterHindi(s,n){
 const entry=hindi?.titles[s]?.[n.n];
 if(!entry||entry[0]!==n.title)return;
 if(entry[2]&&JSON.stringify(entry[2])===JSON.stringify(n.lines.map(l=>l.rows||l.text)))return entry;
 return entry.slice(0,2);
}
function showHindi(node,text,lang,prefix=''){
 if(lang==='hi'){node.textContent=prefix+text;node.lang='hi'}
 else if(lang==='bilingual'){const line=add(node,'span',text,'noteTranslation');line.lang='hi';line.style.display='block'}
}
const sourceHTML=noteHTML;
noteHTML=function(n){
 const out=sourceHTML(n);
 if(noteLang==='en'&&!hindi?.review?.[noteSubject]?.[n.n])return out;
 const hi=chapterHindi(noteSubject,n)?.[3];
 if(!hi)return out;
 const t=document.createElement('template');t.innerHTML=out;
 const lines=t.content.querySelectorAll('.noteLine');
 if(lines.length!==hi.length)return out;
 lines.forEach((l,j)=>{
  if(Array.isArray(hi[j]))hi[j].forEach((v,k)=>showHindi(l.cells[k],v,noteLang));
  else showHindi(l.matches('.studyPoint')?l.lastElementChild:l,hi[j],noteLang);
 });
 t.content.querySelectorAll('.instrumentTable th').forEach((x,j)=>showHindi(x,['उपकरण','उपयोग'][j],noteLang));
 t.content.querySelector('.translationNotice')?.remove();
 const check=hindi.review?.[noteSubject]?.[n.n];
 if(check&&chapterHindi(noteSubject,n)?.[3]){
  const box=el('aside','p21-muted');
  box.style.cssText='border-inline-start:4px solid #139987;padding:10px 14px;margin-block:12px;overflow-wrap:anywhere';
  if(noteLang!=='hi')add(box,'div','Source check · '+check[0]);
  if(noteLang!=='en')add(box,'div','तथ्य जाँच · '+check[1]).lang='hi';
  check[2].forEach((url,k)=>{
   const link=add(box,'a',(noteLang==='en'?'Source ':'स्रोत ')+(k+1)+' ↗');
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';
   link.style.cssText='display:inline-block;padding:8px 12px 8px 0;color:inherit;text-decoration:underline';
   link.title=new URL(url).hostname;
  });
  t.content.prepend(box);
 }
 return t.innerHTML;
};
function translated(s,n){return (s==='Ancient History'&&n.n===1)||!!chapterHindi(s,n)?.[3]}
function localTitles(s,n){
 if(!hindi?.titles[s])return;
 const hint=$('.noteLanguages small');
 if(hint)hint.textContent=translated(s,n)?'हिंदी और द्विभाषी नोट्स उपलब्ध · इस डिवाइस पर':'English notes · हिंदी में केवल शीर्षक';
 root.querySelectorAll('.noteslayout .noteNav').forEach((button,j)=>{
  const ch=NOTES[j],title=chapterHindi(s,ch)?.[1];
  if(title&&noteLang!=='en')showHindi(button,title,noteLang,ch.n+'. ');
  if(translated(s,ch))add(button,'small',' · हिंदी उपलब्ध').lang='hi';
 });
 const title=chapterHindi(s,n)?.[1],heading=$('.noteslayout article h2');
 if(title&&heading)showHindi(heading,title,noteLang,n.n+'. ');
}
function pyqHindi(q){
 const item=hindi?.questions[q?.id];
 return item&&JSON.stringify(item[0])===JSON.stringify([q.subject,q.question,q.options,q.answer,evidenceById.get(q.id)?.original??q.explanation])?item[1]:null;
}
const languageChoices=[['bilingual','English + हिंदी'],['hi','हिंदी'],['en','English']];
function questionLanguage(){
 const q=list[i],hi=pyqHindi(q),question=$('.question');
 if(!question||!hi)return;
 const lang=read('pyqLang','bilingual');
 showHindi(question,hi[0],lang,(i+1)+'. ');
 root.querySelectorAll('.option button:first-child').forEach((b,j)=>showHindi(b,hi[j+1],lang,'ABCD'[j]+'. '));
 const explanation=$('.explain');
 if(explanation)showHindi(explanation,hi[5],lang,'स्रोत के अनुसार सही उत्तर '+q.answer+'। ');
 const host=$('.v2-quiz');
 if(host)select(host,'PYQ language',languageChoices,lang,v=>{if(write('pyqLang',v))render()});
}
const hindiSubject={'Ancient History':'प्राचीन इतिहास','Medieval History':'मध्यकालीन इतिहास','Modern History':'आधुनिक इतिहास',Physics:'भौतिकी',Chemistry:'रसायन विज्ञान',Biology:'जीवविज्ञान',Polity:'राजव्यवस्था','Indian Geography':'भारत का भूगोल','World Geography':'विश्व भूगोल',Science:'विज्ञान',Environment:'पर्यावरण',Geography:'भूगोल'};
function hindiHub(){
 const [d,b]=dialog('हिंदी अध्ययन','यहाँ केवल उपलब्ध अध्याय और प्रश्न दिखते हैं। बाकी सामग्री मूल भाषा में मिलेगी।');
 const l=select(b,'भाषा',languageChoices,noteLang==='hi'?'hi':'bilingual',()=>{});
 const pool=BANK.filter(q=>pyqHindi(q)&&safeQuestion(q));
 add(b,'h3','पिछले वर्षों के प्रश्न · '+pool.length);
 const r=row(b);
 function start(items,mode){write('pyqLang',l.value);launch(d,items,mode,mode==='test'?items.length:0)}
 if(pool.length){
  btn(r,'सभी प्रश्नों का अभ्यास',()=>start(pool,'practice'),'primary');
  btn(r,'टेस्ट · '+pool.length+' मिनट',()=>start(pool,'test'));
  const subjects=row(b);
  for(const s of new Set(pool.map(q=>q.subject))){
   const items=pool.filter(q=>q.subject===s);
   btn(subjects,hindiSubject[s]+' · '+items.length,()=>start(items,'practice'));
  }
 }
 add(b,'h3','अध्यायवार नोट्स');
 for(const s of Object.keys(hindi.titles)){
  const available=generalNotes[s]?.filter(n=>chapterHindi(s,n)&&translated(s,n));
  if(!available?.length)continue;
  add(b,'strong',hindiSubject[s]+' · '+s);
  const line=row(b);
  for(const n of available)btn(line,n.n+'. '+chapterHindi(s,n)[1],()=>jump(d,()=>{
   noteLang=l.value;
   try{localStorage.setItem('bpscNoteLang',noteLang)}catch{}
   openNotes(s);notePage(generalNotes[s].indexOf(n));
  }));
 }
 btn(b,'Economy · अर्थव्यवस्था (अलग भाषा विकल्प)',()=>location.assign('economy/'));
}

notePage=function(...a){stopSpeech();lastSelection='';let re=originalNotePage.apply(this,a),h=$('#noteContent'),s=noteSubject,n=NOTES[noteIndex];if(!h||!n||!notes[s])return re;let k=chapterKey(s,n);chapters[k]??={};chapters[k].visit=day();write('chapters',chapters);let tools=el('div','p21-row p21-chaptertools');h.before(tools);btn(tools,'Flashcards',()=>bCards(pyqNotes[s]?'PYQ notes':'Study notes',s,n.n+'. '+n.title),'primary');btn(tools,'Reader tools',async()=>{const m=await import('./readerPlus.js?v=3');if(h.isConnected)m.reader({host:h,text:()=>h.innerText})});
hub98(null).then(fn=>{if(tools.isConnected)fn(tools,s,n,k,h)})
btn(tools,'Quick revision test',()=>{
 const linked=uniquePool(chapterQuestions(s,n).filter(safeQuestion)).slice(0,10)
 if(linked.length)launch(null,linked,'test',linked.length)
 else alert('No screened PYQs for this chapter. Use its study flashcards.')
})
btn(tools,'Highlight review',()=>{
 const [d,b]=dialog('Highlighted passages',s+' · '+n.title)
 const passages=[...new Set([...h.querySelectorAll('.annMark')].map(x=>x.textContent.trim()).filter(Boolean))]
 if(!passages.length)add(b,'p','Highlight text in this chapter to collect revision notes here.')
 for(const answer of passages){
  add(b,'p',answer);btn(b,'Make flashcard',async()=>{(await import('./flashcards.js?v=2')).createCard('BPSC',{group:s,part:n.title,answer})})
 }
})
btn(tools,'Selection → card',async()=>{
 const text=lastSelection.trim()||h.querySelector('.annMark')?.textContent;
 if(!text){alert('Select a passage in the chapter or highlight it first.');return}
 (await import('./flashcards.js?v=2')).createCard('BPSC',{group:s,part:n.title,answer:text},()=>alert('Saved in Flashcards → My cards'))
});
study3(tools,k,s);localTitles(s,n);reading31(h,tools);
check(tools,'Mark chapter complete',chapters[k]?.done,v=>setChapter(s,n,v));let part=btn(tools,'Split-screen self-check',()=>splitReader(h,s,n,part));part.disabled=!chapterQuestions(s,n).length;
if('speechSynthesis'in window){let language=select(tools,'Read aloud voice',[['en-IN','English'],['hi-IN','Hindi']],'en-IN',()=>{});btn(tools,'Read selection / chapter aloud',()=>speak(lastSelection||h.innerText,language.value));btn(tools,'Stop reading',stopSpeech)}
btn(tools,'Dictionary lookup',()=>{let word=lastSelection.trim();if(!word||word.length>80||word.split(/\s+/).length>5){alert('Select a word or short term in the chapter first.');return}let a=el('a');a.href='https://en.wiktionary.org/wiki/Special:Search?search='+encodeURIComponent(word);a.target='_blank';a.rel='noopener noreferrer';a.click()});return re};
let previousReader=false;new MutationObserver(()=>{let now=!!$('#noteContent');if(previousReader&&!now){stopSpeech();lastSelection=''}previousReader=now}).observe(root,{childList:true,subtree:false});

/* A compact overview on the original dashboard; no fake percentages or duplicate progress totals. */
const get3=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const v3css=el('style');v3css.textContent=`
@media screen{
 #app:has(.v2-quiz) .layout.v31-focus{grid-template-columns:minmax(0,1fr);max-width:920px;margin-inline:auto}
 .v31-focus>aside,body:has(.v31-focus)>header,body:has(.v31-focus)>.pe-exam-switch{display:none!important}
}
.v31-today{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;background:var(--bg);border:1px solid var(--line);border-inline-start:4px solid #0c9988;border-radius:13px;margin:14px 0;padding:12px 16px}
.v31-copy{display:grid;gap:3px;min-width:0;overflow-wrap:anywhere}
.v31-copy small{color:var(--muted)}
.v31-details{border:1px solid var(--line);padding:10px 14px;border-radius:12px;margin:14px 0;min-width:0}
.v31-details summary{cursor:pointer;font-weight:700;padding:6px 0}
.v31-grid{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:5px}
.p21-dialog .v31-grid button{padding:0;min-width:0;min-height:34px;border:1px solid var(--line);border-radius:7px;font-size:12px;background:var(--bg);color:var(--ink);font-variant-numeric:tabular-nums}
.p21-dialog .v31-grid button[data-level="1"]{background:#bcf1e3;color:#133748}
.p21-dialog .v31-grid button[data-level="2"]{background:#11776d;color:white}
.p21-dialog .v31-grid button[data-level="3"]{background:#104b49;color:white}
.p21-dialog .v31-grid button:focus{outline:3px solid var(--blue);outline-offset:1px}
.v31-output:not(:empty){background:var(--bg);padding:12px;border-radius:10px;margin:12px 0;overflow-wrap:anywhere}
.v31-output [lang=hi]{line-height:1.85;font-size:1.08em}
.v3-quiz{max-width:100%;min-width:0}
@media screen{#app #noteContent .noteLine{line-height:var(--leading31,1.65)}}
@media(max-width:650px){.v31-grid{grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.p21-dialog .v31-grid button{min-height:40px}.v31-today button{width:100%}.v31-calendar,.v31-details{overflow-wrap:anywhere}}
@media print{.v31-output,.v31-today{display:none}}
.p21-dialog .v3-bars{display:flex;align-items:stretch;gap:3px;height:145px;margin:14px 0}
.v3-bars div{display:flex;flex:1;min-width:0;flex-direction:column;justify-content:end;text-align:center;font-size:12px}
.v3-bars i{background:#148a82;display:block;border-radius:4px 4px 0 0;margin:3px auto;width:85%;max-width:38px}
.v3-bars small{font-size:11px;white-space:nowrap}
.v3-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.v3-bar button,.v3-quiz button{min-height:42px}
.v3-area{display:block;width:100%;min-height:100px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:12px;font:inherit}
.v3-quiz{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
@media(max-width:700px){.v3-bar button{flex:auto}.p21-dialog .v3-bars{gap:1px}.v3-bars small{font-size:9px}}
@media print{.v3-bar,.v3-quiz{display:none}}
`;document.head.append(v3css);
// V3.1 • derived views only. Keep existing scores and scheduler authoritative.
function calendar31(b,ds){
 const wrap=row(b,'v31-calendar');
 const dates=Array.from({length:84},(_,j)=>day(j-83));
 const activity=k=>ds[k]?.sec>0||ds[k]?.n>0;
 add(wrap,'h3','Study calendar · '+dates.filter(activity).length+' active days in 12 weeks');
 const grid=row(wrap,'v31-grid'),info=add(wrap,'p','','p21-muted');
 info.setAttribute('role','status');
 grid.setAttribute('aria-label','Study activity, oldest week first');
 const show=k=>{
  const x=ds[k]||{};
  info.textContent=k+' · '+Math.floor((x.sec||0)/60)+' min · '+(x.n||0)+' attempts · '+percent(x.right||0,x.n||0)+' accuracy';
 };
 for(const k of dates){
  const x=ds[k]||{},m=(x.sec||0)/60;
  const cell=btn(grid,k.slice(-2),()=>show(k));
  cell.onfocus=()=>show(k);
  cell.dataset.level=m>=60?3:m>=20?2:activity(k)?1:0;
  cell.title=k+' · '+Math.floor(m)+' min · '+(x.n||0)+' attempts';
  cell.setAttribute('aria-label',cell.title);
 }
 add(wrap,'small','Grey = inactive · Green = activity, 20+ or 60+ minutes. Select a date for details.');
 show(day());
}
function next31(host){
 const actions=row(host,'v31-today'),copy=row(actions,'v31-copy');
 const goal=get3('pe.v5.BPSC.exam',get3('pe.v2.prefs',{}).goal);
 const days=Math.round((Date.parse(goal)-Date.parse(day()))/86400000);
 const due=dueQuestions(),next=nextDaily();
 add(copy,'small',Number.isFinite(days)&&days>=0?(days?days+' days to exam':'Exam today')+' · '+goal:'Today · '+day());
 const title=add(copy,'strong','');
 const review=due.length>0;
 title.textContent=review?due.length+' due for revision':next?'Day '+String(next).padStart(2,'0')+' · Continue your study plan':'Choose your next study goal';
 btn(actions,review?'Review now':next?'Open daily target':'Study planner',()=>{
  if(!review)return next?dailyDay(next):planner();
  const items=dueQuestions().filter(safeQuestion).slice(0,10);
  if(items.length)launch(null,items);
  else ready3();
 },'primary');
}
document.addEventListener('change',event=>{
 if(!event.target.matches('input[aria-label="Exam target date"]'))return;
 try{localStorage.setItem('pe.v5.BPSC.exam',JSON.stringify(event.target.value))}catch{}
 const old=$('.v31-today');
 if(old){const holder=document.createDocumentFragment();next31(holder);old.replaceWith(holder)}
});
function priorities31(d,b){
 const wrap=add(b,'details','', 'v31-details');
 add(wrap,'summary','Subject accuracy & weak topics');
 wrap.ontoggle=()=>{
  if(!wrap.open||wrap.children.length>1)return;
  add(wrap,'p','Latest correct / attempted PYQs. Retry sets include up to 10 screened mistakes per topic.','p21-muted');
  const g=row(wrap,'p21-grid');
  for(const [s,qs] of bySub){
   const c=coverage(qs);
   stat(g,percent(c.r,c.answered),s+' · '+c.r+'/'+c.answered);
  }
  const weak=ranked().filter(x=>x.c.w).slice(0,5);
  if(!weak.length)add(wrap,'p','No incorrect answers recorded yet.');
  for(const {g,c} of weak){
   const line=row(wrap,'p21-item p21-topic');
   add(line,'strong',g.subject+' · '+g.topic+' · '+c.w+' incorrect');
   const pool=g.questions.filter(q=>existingStatus(q)==='wrong'&&safeQuestion(q)).slice(0,10);
   btn(line,'Retry '+pool.length,()=>launch(d,pool)).disabled=!pool.length;
  }
 };
}
function confidence31(panel,e){
 const group=add(panel,'details','','v31-details');
 add(group,'summary','Confidence & negative marks');
 add(group,'p','Final confidence labels on attempted questions. Penalty per wrong answer: '+Number(neg).toFixed(3)+'.','p21-muted');
 for(const name of ['Sure','Doubtful','Guess','Unrated']){
  const pool=e.filter(q=>['right','wrong'].includes(status(q))&&(run?.q?.[key(q)]?.conf||'Unrated')===name);
  if(!pool.length)continue;
  const miss=pool.filter(q=>status(q)==='wrong'),r=pool.length-miss.length;
  const line=row(group,'p21-item p21-topic');
  const detail=row(line,'');
  add(detail,'strong',name+' · '+r+'/'+pool.length+' correct');
  add(detail,'small',(miss.length*neg).toFixed(2)+' marks lost · '+(r-miss.length*neg).toFixed(2)+' net');
  const retry=miss.filter(safeQuestion);
  if(retry.length)btn(line,'Retry '+name.toLowerCase()+' errors',()=>launch(null,retry));
 }
 if(!e.some(q=>['right','wrong'].includes(status(q))))add(group,'p','No scored attempts in this session.');
}
function gestures31(bar){
 check(bar,'Focus mode',!!prefs.focusQuiz,v=>{
  prefs.focusQuiz=v;write('prefs',prefs);
  $('.layout')?.classList.toggle('v31-focus',v);
 });
 $('.layout')?.classList.toggle('v31-focus',!!prefs.focusQuiz);
 const panel=$('.layout section');
 if(!panel)return;
 check(bar,'Swipe questions',!!prefs.swipe,v=>{prefs.swipe=v;write('prefs',prefs)});
 let start;
 panel.addEventListener('touchstart',e=>{
  start=null;
  if(!prefs.swipe||e.touches.length!==1||e.target.closest('button,input,select,textarea,a,label,summary'))return;
  const t=e.touches[0];
  if(t.clientX>26&&t.clientX<innerWidth-26)start={x:t.clientX,y:t.clientY,time:Date.now()};
 },{passive:true});
 panel.addEventListener('touchcancel',()=>start=null);
 panel.addEventListener('touchend',e=>{
  const a=start;start=null;
  if(!a||e.touches.length||Date.now()-a.time>700||!getSelection().isCollapsed||!panel.isConnected)return;
  const t=e.changedTouches[0],dx=t.clientX-a.x,dy=t.clientY-a.y;
  if(Math.abs(dx)<65||Math.abs(dx)<2*Math.abs(dy))return;
  const j=i+(dx<0?1:-1);
  if(j>=0&&j<list.length){go(j);$('.layout section')?.scrollIntoView({block:'start'})}
 },{passive:true});
}
// Optional translation is kept apart from annotated source text and answer handlers.
let translator31;
async function bounded31(task,ms){
 let timer;
 try{return await Promise.race([task,new Promise((_,reject)=>{
  timer=setTimeout(()=>reject(new Error('Translation timed out')),ms);
 })])}finally{clearTimeout(timer)}
}
async function translate31(button,box,lines,replace=false){
 if(!window.Translator?.create){
  box.textContent='On-device Hindi translation is unavailable here. English remains available.';
  return;
 }
 button.disabled=true;
 box.replaceChildren();
 const statusLine=add(box,'small','Preparing on-device translation…');
 statusLine.setAttribute('role','status');
 try{
  const tr=translator31??=await bounded31(window.Translator.create({sourceLanguage:'en',targetLanguage:'hi'}),90000);
  const output=document.createDocumentFragment();
  let j=0;
  for(const [label,en] of lines){
   if(!box.isConnected)return;
   const hi=/[a-z]/i.test(en)?await bounded31(tr.translate(en),30000):en;
   if(!hi.trim())throw Error('Empty translation');
   const item=row(output,'p21-item');
   if(label)add(item,'strong',label);
   if(!replace&&hi!==en)add(item,'p',en);
   add(item,'p',hi).lang='hi';
   j++;
   if(j%10===0)statusLine.textContent='Translating '+j+' / '+lines.length;
  }
  statusLine.textContent='Machine translation · Check names, numbers and terms against the original.';
  box.append(output);
  button.textContent='Hide translation';
  button.disabled=false;
  button.onclick=()=>{box.hidden=!box.hidden;button.textContent=box.hidden?'Show translation':'Hide translation'};
 }catch{
  translator31=null;
  button.disabled=false;
  statusLine.textContent='Translation unavailable. Check device language support or retry online.';
 }
}
function reading31(h,tools){
 const spacing=select(tools,'Line spacing',[['1.5','Compact'],['1.75','Comfortable'],['2','Wide']],prefs.leading||'1.75',v=>{
  prefs.leading=v;write('prefs',prefs);h.style.setProperty('--leading31',v);
 });
 h.style.setProperty('--leading31',spacing.value);
 const notice=h.querySelector('.translationNotice');
 if(!notice)return;
 const hint=$('.noteLanguages small');
 if(hint)hint.textContent='English source · Optional on-device Hindi where supported';
 if(!window.Translator?.create){
  notice.textContent='On-device translation unavailable in this browser. Original English shown.';
  return;
 }
 notice.textContent='Optional machine translation. The browser may download language data. Your original notes and annotations stay below.';
 const box=el('div','v31-output');
 notice.after(box);
 const t=btn(notice,noteLang==='hi'?'Read Hindi translation':'Read bilingual translation',()=>{
  const lines=Array.from(h.querySelectorAll('.noteLine')).filter(x=>!x.hidden&&!box.contains(x)).map(x=>['',x.tagName==='TR'?[...x.cells].map(c=>c.innerText).join(' · '):x.innerText]).filter(x=>x[1].trim());
  if(!lines.length){box.textContent='No visible text. Clear the chapter search first.';return}
  translate31(t,box,lines,noteLang==='hi');
 });
}
function quiz31(bar){
 const q=list[i];
 if(!q||pyqHindi(q)||!window.Translator?.create)return;
 const box=el('div','v31-output');
 $('.question').after(box);
 const t=btn(bar,'हिन्दी सहायता',()=>{
  const lines=[['Question',q.question],...Object.entries(q.options)];
  if($('.explain')&&q.explanation)lines.push(['Explanation',q.explanation]);
  translate31(t,box,lines,true);
 });
}

function hub98(nav){
 return import('./studyHub.js').then(m=>m.install({nav,dialog,btn,row,day,add,get:get3,read,write,notes,entry:entries4,questions:questions4,
  open:(s,j)=>{openNotes(s);notePage(j)},launch:(d,items)=>launch(d,items.map(x=>qsById.get(x.id))),goDaily:n=>dailyDay(n)}))
}
function ready3(){
 const [d,b]=dialog('BPSC Exam Command Centre · My Exam Readiness','BPSC · Recorded on this device. Coverage refers to the Edutech library. No selection prediction.');
 const ds=get3('pe.v2.days',{}),x=ds[day()]||{},ch=chapterStats(generalNotes),c=coverage(eligible),due=dueQuestions().filter(safeQuestion);
 const latest=summary.at(-1),goal=get3('pe.v5.BPSC.exam',get3('pe.v2.prefs',{}).goal);
 const daysLeft=goal?Math.round((Date.parse(goal)-Date.parse(day()))/86400000):NaN;
 if(Number.isFinite(daysLeft))add(b,'strong',daysLeft>=0?daysLeft+' days to exam · '+goal:'Exam date passed · '+goal);
 const cards=row(b,'p21-grid');
 stat(cards,percent(ch.done,ch.total),'General chapters · '+ch.done+'/'+ch.total);
 stat(cards,percent(c.r,c.answered),'PYQ accuracy · '+c.answered+' answered');
 stat(cards,String(due.length),'Due for revision · screened PYQs');
 stat(cards,latest?Number(latest.score).toFixed(2)+' / '+latest.n:'—',latest?'Latest mock · '+latest.date:'No completed mock yet');
 meter(b,Math.floor((x.sec||0)/60),prefs.minutes||90,'Study minutes today');
 meter(b,x.n||0,prefs.questions||30,'PYQ attempts today');
 const wrong=eligible.filter(q=>existingStatus(q)==='wrong'&&safeQuestion(q)),repeat=wrong.filter(q=>{let a=attempts[key(q)];return a&&a.n-a.r>=2});
 const rec=due.length?due:repeat.length?repeat:wrong.length?wrong:eligible.filter(q=>!existingStatus(q)&&safeQuestion(q));
 const actions=row(b,'v3-bar');
 btn(actions,due.length?'Review due questions':repeat.length?'Retry repeated mistakes':wrong.length?'Retry mistakes':'Practice new PYQs',()=>launch(d,rec.slice(0,10)),'primary').disabled=!rec.length;
 btn(actions,'Study goals',()=>jump(d,planner));btn(actions,'Exam date',()=>jump(d,()=>document.querySelector('.v2-dashboard button[data-insights]')?.click()));
 btn(actions,'Revision cards',()=>jump(d,()=>cards3([...new Set([...due,...wrong])]))).disabled=!wrong.length&&!due.length;
 btn(actions,'PYQ trends',()=>jump(d,trends3));
 const screened=eligible.filter(safeQuestion)
 const mastered=screened.filter(q=>attempts[key(q)]?.r>=2&&existingStatus(q)==='right').length
 meter(b,mastered,screened.length,'PYQ mastery · at least two correct attempts and latest correct')
 const getReview=get3("pe.v2.review",{});const active=screened.filter(q=>getReview[key(q)])
 if(active.length)meter(b,active.length-due.length,active.length,'Scheduled reviews not yet due')
 const score=100*(ch.done/ch.total+mastered/Math.max(1,screened.length)+c.r/Math.max(1,c.answered))/3
 add(b,'p','Study readiness · '+Math.round(score)+'/100 · Mean of chapter coverage, mastery and latest PYQ accuracy. Unattempted metrics count as zero.')
 btn(actions,'Backlog & focus',()=>jump(d,()=>[...root.querySelectorAll('button')].find(x=>x.textContent==='Today & focus')?.click()))
 const weak=ranked().filter(x=>x.c.w).slice(0,3)
 if(weak.length)add(b,'p','Priority topics · '+weak.map(x=>x.g.topic+' ('+x.c.w+' wrong)').join(' · '))
 priorities31(d,b);
 const chart=row(b,''),opts=row(b);
 function draw(n){
  chart.replaceChildren();const series=Array.from({length:n},(_,i)=>day(i+1-n)),mins=series.map(k=>Math.floor((ds[k]?.sec||0)/60)),max=Math.max(...mins,1);
  add(chart,'h3',n+' days · '+mins.reduce((s,v)=>s+v,0)+' study minutes');
  const bars=row(chart,'v3-bars');series.forEach((k,i)=>{let bar=add(bars,'div',''),v=mins[i];bar.title=k+' · '+v+' min';bar.setAttribute('aria-label',bar.title);
   if(n===7)add(bar,'small',v+'m');add(bar,'i','').style.height=(v?Math.max(3,100*v/max):1)+'px';add(bar,'small',n===7||i%5===0?k.slice(-2):'')});
  const total=series.reduce((sum,k)=>sum+(ds[k]?.n||0),0),right=series.reduce((sum,k)=>sum+(ds[k]?.right||0),0);
  add(chart,'p',series[0]+' to '+day()+' · '+total+' attempts · '+percent(right,total)+' accuracy');
 }
 btn(opts,'7 days',()=>draw(7));btn(opts,'15 days',()=>draw(15));btn(opts,'30 days',()=>draw(30));draw(7);
 btn(opts,'12 weeks',()=>{chart.replaceChildren();calendar31(chart,ds)});
 add(b,'h3','Study coverage');for(const [s,ns] of Object.entries(generalNotes))meter(b,ns.filter(n=>chapters[chapterKey(s,n)]?.done).length,ns.length,s);
 const econ=get3('economyRevisionChecksV1',{});meter(b,Object.values(econ).filter(Boolean).length,360,'Economy · revision points');
 btn(b,'Open Economy',()=>location.assign('economy/'));
 add(b,'h3','Mock history');if(!latest)add(b,'p','Complete a timed BPSC test to see your score here.');
 for(const m of summary.slice(-5).reverse())add(b,'p',m.date+' · '+m.r+' correct · '+m.w+' wrong · '+m.skipped+' skipped · '+Number(m.score).toFixed(2)+' / '+m.n);
 if(latest)btn(b,'Download mock history',()=>download('BPSC-mocks.json',summary));
 window.peSummaryTools?.(b,'BPSC',{completed:ch.done,total:ch.total,correct:c.r,answered:c.answered});
}
function cards3(items){
 if(!items.length)return;const [d,b]=dialog('Revision cards','Reveal the answer for recall. Practice to update your revision schedule.');let pos=0;
 function draw(){b.replaceChildren();const q=items[pos];add(b,'small',(pos+1)+' / '+items.length+' · '+q.topic);add(b,'h3',q.question);
 const r=row(b);btn(r,'Reveal answer',ev=>{ev.currentTarget.disabled=true;add(b,'p',q.options[q.answer]);if(q.explanation)add(b,'p',q.explanation);evidenceLinks(b,q)});
 btn(r,'Next card',()=>{pos=(pos+1)%items.length;draw()});btn(r,'Practice',()=>launch(d,items.slice(pos,pos+10)))}
 draw()
}
function trends3(){
 const [d,b]=dialog('PYQ trends','Frequency in eligible bank records. Years come from exam labels.');const f=row(b),out=row(b,'');
 const sub=select(f,'Subject',[...bySub.keys()].map(s=>[s,s]),[...bySub.keys()][0],draw);
 function draw(){
  out.replaceChildren();const items=bySub.get(sub.value),years=new Map(),topics=new Map();
  for(const q of items){const y=String(q.exam).match(/\b(?:19|20)\d{2}\b/)?.[0]||'Year unavailable';years.set(y,(years.get(y)||0)+1);if(!topics.has(q.topic))topics.set(q.topic,[]);topics.get(q.topic).push(q)}
  add(out,'h3',items.length+' records');add(out,'p',[...years].sort().map(([y,n])=>y+' · '+n).join('  /  '));
  const linked=new Map();for(const [s,ns] of Object.entries(generalNotes))ns.forEach((n,j)=>{for(const q of chapterQuestions(s,n))if(q.subject===sub.value&&!linked.has(q.topic))linked.set(q.topic,[s,j])});
  for(const [t,a] of [...topics].sort((a,b)=>b[1].length-a[1].length)){const r=row(out,'p21-item');add(r,'strong',t+' · '+a.length+' PYQs');const c=coverage(a);add(r,'small',c.answered+' answered · '+c.w+' incorrect');let bar=row(r);
   btn(bar,'Practice',()=>launch(d,a.filter(safeQuestion).slice(0,25))).disabled=!a.some(safeQuestion);if(linked.has(t))btn(bar,'Read notes',()=>jump(d,()=>{let [s,j]=linked.get(t);openNotes(s);notePage(j)}))
  }
 }draw()
}
async function bCards(initial='Study notes',subject,chapter,extra){
 const fc=await import('./flashcards.js?v=2');
 function noteDeck(pool){
  const out=[];
  for(const [s,arr] of Object.entries(pool))arr.forEach((n,j)=>{
   const part=n.n+'. '+n.title,group=s,id=s+'|'+n.n+'|',go=()=>{openNotes(s);notePage(j)};
   const hi=noteLang==='en'?null:chapterHindi(s,n)?.[3]||(s==='Ancient History'&&n.n===1?HINDI:null);
   const correction=hindi?.review?.[s]?.[n.n];
   let heading='',before=out.length;
   n.lines.forEach((l,k)=>{
    const text=fc.clean(l.text),translated=hi?.[k];
    if(l.rows?.length){
     const instruments=l.kind==='instrumentTable';
     l.rows.forEach((r,z)=>{
      const cells=r.map(fc.clean).filter(Boolean);
      if(!cells.length)return;
      if(!instruments&&!z&&l.rows.length>1&&['auditTable','docTable','chemTable','derivedTable'].includes(l.kind)){heading=cells.join(' · ');return}
      const title=heading;
      out.push({group,part,id:id+k+'.'+z,label:title||'Table · row '+(z+1),go,get:()=>{
       const a=instruments&&hi?.[z+1];
       const offset=cells.length>2&&/^\d+[.)]?$/.test(cells[0])?1:0;
       if(cells.length===1)return fc.recall(cells[0]);
       const pair=[cells[offset],cells.slice(offset+1).join(' · ')];
       return {front:a&&noteLang==='hi'?a[0]:pair[0],answer:a&&noteLang==='hi'?a[1]:pair[1],detail:a&&noteLang==='bilingual'?a.join(' — '):''}
      }})
     });return
    }
    if(!text||/^(?:Structured and fact.checked notes|note on method|source note|editorial note|based on (?:the )?uploaded|prepared by|fact.checked notes)/i.test(text))return;
    if(/^\d+\.\s/.test(text)&&l.indent===0&&text.length<74&&!/[.:;!?]$/.test(text)&&n.lines[k+1]?.indent>0){heading=text;return}
    if(l.kind==='heading'&&text.length<100){heading=text;return}
    const title=heading;
    out.push({group,part,id:id+k,label:title||'Recall · '+(k+1),go,get:()=>{
     const lang=typeof translated==='string'?translated:'';
     const card=fc.recall(noteLang==='hi'&&lang?lang:text);
     if(lang&&noteLang==='bilingual')card.detail=[card.detail,lang].filter(Boolean).join('\n');
     if(correction)card.detail=[card.detail,'Source check · '+correction[noteLang==='hi'?1:0]].filter(Boolean).join('\n');
     return card
    }})
   });
   if(out.length===before&&heading)out.push({group,part,id:id+'title',go,get:()=>fc.recall(heading)})
  });
  return out
 }
 function pyqs(){
  const held=heldIds();
  return BANK.map(q=>({bankKey:key(q),group:q.subject,part:q.topic||'General',label:q.exam+' · '+q.id,id:q.id,get:()=>{
   const hi=pyqHindi(q),lang=read('pyqLang','bilingual');
   const pair=(en,h)=>!h||lang==='en'?en:lang==='hi'?h:en+'\n'+h;
   const opts=Object.fromEntries(Object.entries(q.options||{}).map(([k,v],j)=>[k,pair(v,hi?.[j+1])]));
   const card=fc.mcq(pair(q.question,hi?.[0]),opts,q.answer,pair(q.explanation,hi?.[5]));
   if(!valid(q)||held.has(key(q))){
    card.reference=true;card.warning='Reference only · disputed, unscored or flagged source';
    card.answer='Source key (unverified) · '+(q.answer||'Unavailable')
   }
   return card
  }}))
 }
 const collections={'Study notes':()=>noteDeck(generalNotes),'PYQ notes':()=>noteDeck(pyqNotes),'All PYQs':pyqs,
 'Daily practice':()=>Object.entries(window.dailyQuestions||{}).flatMap(([k,items])=>{
  const [day,idx]=k.split('-').map(Number);
  return items.map(([q,o,a,p,e],j)=>({id:k+'-'+j,group:'Day '+day,part:'Set '+(idx+1),label:'Q'+(j+1)+' · p. '+p,get:()=>fc.indexed(q,o,a,e)}))
 })};
 const selected=predicate=>pyqs().filter((x,n)=>predicate(BANK[n])&&safeQuestion(BANK[n]))
 collections.Mistakes=()=>selected(q=>existingStatus(q)==='wrong')
 collections['Hindi + English']=()=>selected(q=>!!pyqHindi(q)).map(x=>({...x,get:()=>{
  const q=qsById.get(x.bankKey),hi=pyqHindi(q),c=fc.mcq(q.question,q.options,q.answer,q.explanation)
  const n=Object.keys(q.options).indexOf(q.answer)
  c.answer+=' · '+hi[n+1];c.detail=[hi[0],hi[5],q.explanation].filter(Boolean).join('\n');return c
 }}))
 collections['Daily 20']=()=>{
  const ids=read('focusDeck',{}),ratings=get3('pe.v4.cards.BPSC.Daily 20',{}),pool=pyqs()
  if(ids.date===day()){
   const map=new Map(ids.keys.map((k,j)=>[k,j]))
   return pool.filter((x,n)=>map.has(key(BANK[n]))&&safeQuestion(BANK[n])).sort((x,y)=>map.get(x.bankKey)-map.get(y.bankKey))
  }
  const due=new Set(dueQuestions().map(key)),seed=Number(day().replaceAll('-',''))
  const items=pool.map((x,n)=>{
   const q=BANK[n],r=ratings[x.id]
   const priority=r?.due<=day()?4:r?.due>day()?-1:due.has(key(q))?3:existingStatus(q)==='wrong'?2:!existingStatus(q)?1:0
   return {x,n,priority,tie:((n+1)*2654435761^seed*48271)>>>0}
  }).filter(v=>safeQuestion(BANK[v.n])).sort((a,b)=>b.priority-a.priority||a.tie-b.tie).slice(0,20)
  write('focusDeck',{date:day(),keys:items.map(v=>key(BANK[v.n]))})
  return items.map(v=>v.x)
 }
 if(extra)collections['Daily notes']=extra;
 fc.open({name:'BPSC',collections,initial,subject,chapter})
}
function dailyCards(n,j){
 const data=DAILY28[n][j],k=n+'-'+j;
 const questions=window.dailyQuestions?.[k];
 const extra=()=>data.pages.map((src,p)=>({id:k+'-'+p,group:data.subject,part:data.title,label:'Day '+n+' · Page '+(p+1),
  get:()=>({front:'Which key points do you remember from this page?',answer:'Check against the source page',image:host=>{const img=document.createElement('img');img.alt='Source page '+(p+1);img.src=src;host.append(img)}}),
  go:()=>document.getElementById('daily-page-'+p)?.scrollIntoView()}));
 bCards(questions?'Daily practice':'Daily notes',questions?'Day '+n:data.subject,questions?'Set '+(j+1):data.title,extra)
}

let loading4;
async function study4(){
 if(!loading4)loading4=import('./study4.js?v=4').catch(e=>{loading4=null;alert('Study tools could not load. Reconnect and try again.');throw e});
 await loading4;
 return window.PEStudy4
}
function questions4(){
 const due=get3('pe.v2.review',{});
 return eligible.filter(safeQuestion).map(q=>{
  const id=key(q),a=attempts[id],state=existingStatus(q),rev=due[id];
  return {id,subject:q.subject,title:q.subject+' · '+q.topic,exam:q.exam,text:q.question,pyq:true,
   seconds:a?.sec||0,timed:a?.timed||0,graded:['right','wrong'].includes(state),wrong:state==='wrong',repeat:a&&a.n-a.r>=2,
   lucky:a?.lastConfidence==='Guess'?a.lastRight:(!a?.lastConfidence&&a?.guessRight>0&&state==='right'),
   sureWrong:a?.lastConfidence==='Sure'&&!a.lastRight,due:rev?.due<=day(),reason:state==='wrong'&&rev?.reason!=='Unclassified'?rev?.reason:''}
 })
}
function entries4(){
 const out=[],stored=new Set();
 try{for(let i=0;i<localStorage.length;i++)stored.add(localStorage.key(i))}catch{}
 for(const [s,chapters] of Object.entries(notes))chapters.forEach((n,j)=>{
  const title=s+' · '+n.title,go=()=>{openNotes(s);notePage(j)};
  const mk='memo:'+chapterKey(s,n),text=stored.has(P+mk)?read(mk,''):'';
  if(text.trim())out.push({title,text,go,type:'Chapter note'});
  const prefix=conclusionNewKeys[s]||({'Ancient History':'','Medieval History':'medieval:','Modern History':'modern:',Physics:'physics:',Chemistry:'chemistry:',Biology:'biology:',Polity:'polity:','Indian Geography':'geography:','World Geography':'worldgeography:'})[s];
  if(prefix===undefined)return;
  for(const lang of ['en','hi','bilingual']){
   let html;
   const ak='bpscAnnotationV1:'+prefix+n.n+':'+lang;if(!stored.has(ak))continue;try{html=localStorage.getItem(ak)}catch{}
   if(!html?.includes('annMark'))continue;
   const template=document.createElement('template');template.innerHTML=html;
   const lines=[...template.content.querySelectorAll('.annMark')].map(x=>x.textContent.trim()).filter(Boolean);
   if(lines.length)out.push({type:'Highlights',title:title+' · '+lang,text:lines.join('\n'),go:()=>{noteLang=lang;go()}})
  }
 });
 for(const x of get3('pe.v2.excerpts',[]))out.push({title:x.source,text:x.text,type:'Excerpt'});
 for(const id of Object.keys(marks)){
  const q=qsById.get(id);if(!marks[id]||!q)continue;
  out.push({id:safeQuestion(q)?id:null,type:'Bookmark',title:q.subject+' · '+q.topic,text:q.question})
 }
 return out
}
async function show4(mode){
 (await study4()).open({label:'BPSC',hint:'Screened PYQs by topic. Shares use the filtered bank. Accuracy uses the latest graded answers. Exam labels are not a prediction.',questions:questions4,entries:entries4,reason:window.peStudyReason4,start:(d,ids)=>launch(d,ids.map(id=>qsById.get(id)))},mode)
}
async function pad4(h,s,n,k){
 const api=await study4();if(!h.isConnected)return;
 const go=()=>noteQuiz('practice');
 api.workspace(h,{name:s+' · '+n.title,value:read('memo:'+k,''),save:value=>write('memo:'+k,value),book:()=>show4(),practice:chapterQuestions(s,n).length?go:null})
}

function study3(tools,k,s){
 write('lastChapter',{s,j:noteIndex});
 btn(tools,'Study workspace',()=>pad4($('#noteContent'),s,NOTES[noteIndex],k),'primary');
 btn(tools,'My chapter notes',()=>{const[d,b]=dialog('My chapter notes',s+' · '+NOTES[noteIndex].title);const field=add(b,'textarea','','v3-area');field.setAttribute('aria-label','Personal chapter notes');field.value=read('memo:'+k,'');const msg=add(b,'p','');btn(b,'Save notes',()=>{const saved=write('memo:'+k,field.value);msg.textContent=saved?'Saved on this device':'Storage unavailable. Copy your text before closing.';if(saved&&$('.s4pad textarea'))$('.s4pad textarea').value=field.value})})
}
// V7 · local BPSC preparation. Reuse the source keys and existing screened pool.
function warRoom(){
 const [d,b]=dialog('BPSC Exam War Room','Your personal target date. Change it to match your exam. Countdown runs to the start of that day in India.')
 const dateKey='pe.v5.BPSC.exam'
 let target=get3(dateKey,'')||get3('pe.v2.prefs',{}).goal||'2027-01-17'
 const r=row(b),out=add(b,'section',''),clock=add(out,'h3'),body=add(out,'div')
 const field=input(r,'Target date','date',target,v=>{if(!v)return;target=v;try{localStorage.setItem(dateKey,JSON.stringify(v))}catch{alert('Date is temporary. Storage unavailable.')}draw()})
 const period=select(r,'Revision mode',['Auto','15 days','7 days','24 hours'],'Auto',()=>draw())
 function tick(){
  const t=Math.ceil((Date.parse(target+'T00:00:00+05:30')-Date.now())/1000)
  clock.textContent=t>0?Math.floor(t/86400)+' days · '+[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')).join(':'):t>-86400?'Exam day':'Update your target date'
 }
 const timer=setInterval(tick,1000);d.addEventListener('close',()=>clearInterval(timer))
 function draw(){
  tick();body.replaceChildren()
  const days=Math.max(1,Math.ceil((Date.parse(target)-Date.parse(day()))/86400000))
  const span=Math.min(days,period.value==='Auto'?days:period.value==='24 hours'?1:parseInt(period.value))
  const ch=chapterStats(generalNotes),left=Math.max(0,ch.total-ch.done),today=get3('pe.v2.days',{})[day()]||{}
  const weak=ranked().filter(x=>x.c.w>0),due=dueQuestions().filter(safeQuestion)
  const pack=uniquePool([...due,...weak.flatMap(x=>x.g.questions.filter(q=>existingStatus(q)==='wrong')),...eligible.filter(q=>!existingStatus(q))].filter(safeQuestion))
  const quota=Math.min(Number(prefs.questions)||30,span===1?10:span<=7?20:50),mins=Number(prefs.minutes)||90
  const log=get3('pe.v4.cards.day.BPSC',{}),cards=log.day===day()?Object.keys(log.ids||{}).length:0
  add(body,'strong',span===1?'Last 24 hours · short recall':span<=7?'Final week · repeat errors':span<=15?'Final fortnight · targeted review':'Cover remaining chapters')
  add(body,'p',left+' of '+ch.total+' study chapters left · '+(span===1?'Review marked material':Math.ceil(left/span)+' chapters per day at this pace')+' · '+due.length+' questions due')
  meter(body,today.n||0,quota,'PYQs today');meter(body,Math.floor((today.sec||0)/60),mins,'Minutes today');meter(body,cards,20,'Distinct cards today')
  if(today.n>=quota&&today.sec>=mins*60&&cards>=20)add(body,'h3','🏆 Daily goal achieved · '+day())
  const bar=row(body)
  btn(bar,'Start priority practice',()=>launch(d,pack.slice(0,Math.max(1,quota-(today.n||0)))),'primary').disabled=!pack.length||today.n>=quota
  btn(bar,'Daily 20 cards',()=>jump(d,()=>bCards('Daily 20')))
  btn(bar,'Wrong answer cards',()=>jump(d,()=>bCards('Mistakes')))
  btn(bar,'Score simulator',()=>jump(d,scoreLab))
  add(body,'h3','Weak topics · latest responses')
  if(!weak.length)add(body,'p','No recorded errors yet. Complete practice to build a priority list.')
  for(const {g,c} of weak.slice(0,5)){
   const line=row(body,'p21-item');add(line,'strong',g.subject+' · '+g.topic);add(line,'p',c.w+' wrong of '+c.answered+' attempted')
   btn(line,'Review topic',()=>launch(d,g.questions.filter(safeQuestion).sort((a,b)=>Number(existingStatus(b)==='wrong')-Number(existingStatus(a)==='wrong')).slice(0,10)))
  }
 }
 draw()
}
function scoreLab(){
 const [d,b]=dialog('Score simulator','Practice estimates for 150 questions. +1 correct, −⅓ wrong, 0 skipped. No official cutoff or selection forecast.')
 const last=summary.filter(t=>t.n>0&&Number.isFinite(t.score)).slice(-5),a=aggregate(eligible)
 const stats=row(b,'p21-grid')
 stat(stats,last.length?(150*last.reduce((s,t)=>s+t.score/t.n,0)/last.length).toFixed(1)+' / 150':'—','Normalised mean · last '+last.length+' timed tests')
 stat(stats,percent(a.guessRight,a.guess),'Guess accuracy · '+a.guess+' guesses')
 stat(stats,last.reduce((sum,t)=>sum+t.w*t.penalty,0).toFixed(2),'Penalty marks · recent tests')
 const archive=read('papers7',[])
 if(archive.length){
  add(b,'h3','Recent test sets')
  for(const paper of archive){
   const items=paper.ids.map(id=>qsById.get(id)).filter(q=>q&&safeQuestion(q))
   btn(b,'Reattempt · '+paper.date+' · '+items.length+' questions',()=>launch(d,items,'test',paper.mins,paper.neg)).disabled=!items.length
  }
 }
 const errors=questions4().filter(q=>q.reason==='Careless error')
 stat(stats,errors.length,'Careless errors · tagged')
 if(errors.length)btn(b,'Retry careless errors',()=>launch(d,errors.map(q=>qsById.get(q.id))))
 const r=row(b),attempt=input(r,'Attempts','number',120,draw,0,150),accuracy=input(r,'Accuracy (%)','number',75,draw,0,100),goal=input(r,'Target marks','number',95,draw,0,150)
 const result=add(b,'section')
 function draw(){
  result.replaceChildren()
  if([attempt,accuracy,goal].some(x=>!x.value||!x.validity.valid))return add(result,'p','Enter whole numbers within the displayed limits.')
  const gain=(4*accuracy.valueAsNumber/100-1)/3,need=goal.valueAsNumber===0?0:gain>0?Math.ceil(goal.valueAsNumber/gain-1e-9):Infinity
  add(result,'h2',(attempt.valueAsNumber*gain).toFixed(2)+' expected marks')
  add(result,'p',need<=150?need+' attempts to reach the target in expectation at this accuracy.':'Target out of reach at this accuracy.')
  for(const n of [90,110,130,150])add(result,'p',n+' attempts · '+(n*gain).toFixed(2)+' expected marks')
 }
 for(const x of [attempt,accuracy,goal])x.oninput=draw
 draw()
}
function liveSheet(){
 const [d,b]=dialog('Live OMR','Changes are saved immediately. Select a number to return to the question. The exam timer continues.')
 const count=add(b,'strong'),timer=add(b,'span'),area=add(b,'div')
 const sync=()=>{if(done||!list.length){d.close();return}timer.textContent=deadline?'Time left · '+fmt(Math.max(0,Math.ceil((deadline-Date.now())/1000))):'Untimed'}
 const id=setInterval(sync,500);d.addEventListener('close',()=>clearInterval(id));sync()
 const flagged=get3('pe.v2.attempt',{})
 let offset=Math.floor(i/25)*25
 function fill(){
  area.replaceChildren()
  const n=list.filter(q=>answers[key(q)]).length
  count.textContent=n+' answered · '+(list.length-n)+' remaining'
  const r=row(area)
  btn(r,'Previous 25',()=>{offset-=25;fill();d.scrollTop=0}).disabled=!offset
  btn(r,'Next 25',()=>{offset+=25;fill();d.scrollTop=0}).disabled=offset+25>=list.length
  list.slice(offset,offset+25).forEach((q,j)=>{
   const k=key(q),line=row(area),num=offset+j
   btn(line,(flagged[k]?.flag?'⚑ ':'')+'Q'+(num+1),()=>jump(d,()=>go(num)))
   for(const option of Object.keys(q.options)){
    const chosen=answers[k]===option
    const x=btn(line,option,()=>{
     if(done||deadline&&Date.now()>=deadline){d.close();tick();return}
     const previous=i;tickFocus();if(num!==i)go(num)
     if(chosen)clearAnswer();else pick(option)
     go(previous);fill()
    },chosen?'primary':'')
    x.disabled=!!elims[k]?.includes(option);x.setAttribute('aria-pressed',String(chosen));x.setAttribute('aria-label','Q'+(num+1)+' '+option)
   }
  })
 }
 fill()
}
function printReview(){
 const host=document.getElementById('print');host.replaceChildren()
 add(host,'h1','Priyadarshi Edutech · Session report')
 const graded=list.filter(valid),w=graded.filter(q=>status(q)==='wrong').length,c=graded.filter(q=>status(q)==='right').length
 add(host,'p',day()+' · '+c+' correct · '+w+' wrong · '+(graded.length-w-c)+' skipped · '+(c-w*neg).toFixed(2)+' marks')
 for(const [n,q] of list.entries()){
  const k=key(q),line=add(host,'section');line.style.breakInside='avoid'
  add(line,'strong',(n+1)+'. '+q.question)
  add(line,'p','Your response: '+(answers[k]||'—')+' · Key: '+(valid(q)?q.answer:'Unscored')+' · '+status(q)+' · '+Math.round(run?.q?.[k]?.sec||0)+'s')
  if(q.explanation)add(line,'p',q.explanation);evidenceLinks(line,q)
 }
 window.print()
}

function tools3(){
 const host=$('.v2-quiz');if(!host||done||$('.v3-quiz'))return;
 const bar=row(host,'v3-quiz');if(mode==='test')btn(bar,'Live OMR',liveSheet,'primary');gestures31(bar);quiz31(bar);
 if(document.fullscreenEnabled)btn(bar,'Toggle fullscreen',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{add(bar,'small','Fullscreen unavailable')}});
 if(!deadline)btn(bar,'Pause practice',()=>{persist();renderHome()});
}
function challenges3(){
 const[d,b]=dialog('Exam challenges','Daily sets use the local date. Weekly mocks use the week beginning Monday.');const pool=uniquePool(eligible.filter(safeQuestion));
 const now=new Date(),offset=(now.getDay()+6)%7;
 function set(label,stamp,n,mins){let seed=Number(stamp.replaceAll('-',''));const copy=pool.slice();
 for(let j=0;j<n;j++){seed=(seed*16807)%2147483647;const k=j+seed%(copy.length-j);[copy[j],copy[k]]=[copy[k],copy[j]]}
 btn(b,label,()=>launch(d,copy.slice(0,n),mins?'test':'practice',mins),'primary')}
 set('Daily 10 · practice',day(),10,0);set('Weekly 50 · 40 min',day(-offset),50,40);
 const wrong=pool.filter(q=>existingStatus(q)==='wrong');btn(b,'Retry mistakes · '+wrong.length,()=>launch(d,wrong.slice(0,20))).disabled=!wrong.length;
 add(b,'h3','Personal bests by test length');const best=new Map();for(const m of summary)if(!best.has(m.n)||best.get(m.n).score<m.score)best.set(m.n,m);
 if(!best.size)add(b,'p','Complete a mock to record a personal best.');for(const m of best.values())add(b,'p',m.n+' questions · '+Number(m.score).toFixed(2)+' marks · '+m.date);
}

function arrangeHome(){const hero=$(':scope > .hero'),arena=$(':scope > .mb-home'),study=$(':scope > .v2-dashboard'),prep=$(':scope > .p21-overview');if(!hero||!arena||!study||!prep)return;if(hero.nextElementSibling!==arena)hero.after(arena);if(arena.nextElementSibling!==study)arena.after(study);if(study.nextElementSibling!==prep)study.after(prep)}
const planModule=()=>import('./studyPlan.js?v=2');
if(get3('pe.v5.BPSC.theme',null))planModule().then(x=>x.palette('BPSC'));
async function strategy5(){
 const m=await planModule(),ch=chapterStats(generalNotes);
 m.plan({name:'BPSC',activity:get3('pe.v2.days',{}),questions:questions4(),chapters:ch.total,completed:ch.done,
 date:get3('pe.v2.prefs',{}).goal,tests:summary.map(s=>({...s,skip:s.skipped,loss:s.penalty*s.w})),
 start:(d,items)=>launch(d,items.map(x=>qsById.get(x.id))),cards:()=>bCards(),offline:window.peOffline})
}
function homeCoverage4(){
 let answered=0,r=0;
 for(const id of Object.keys(history)){
  if(!validSet.has(id))continue;
  if(history[id]==='right'){r++;answered++}else if(history[id]==='wrong')answered++;
 }
 return {answered,r,n:eligible.length}
}
function dashboard(){if($('.p21-overview')){arrangeHome();return}if(!$('.v2-dashboard'))return;let box=el('section','p21-panel p21-overview');let h=row(box,'p21-head');add(h,'h2','Preparation centre');add(h,'span','V9.0','p21-pill');add(box,'p','Your actual study progress, personalized priorities and exam practice. This device only.','p21-muted');let ch=chapterStats(generalNotes),c=homeCoverage4(),g=row(box,'p21-grid'),due=dueQuestions();stat(g,ch.done+'/'+ch.total,'Study chapters completed');stat(g,c.answered.toLocaleString()+'/'+c.n.toLocaleString(),'Eligible PYQs answered');stat(g,percent(c.r,c.answered),'Latest recorded accuracy');stat(g,String(due.length),'Revision due');
next31(box);let nav=row(box);hub98(nav);
 btn(nav,'Today & focus',async()=>{
  const {openStudy}=await import('./focus96.js')
  const [d,b]=dialog('Today & focus')
  d.addEventListener('close',()=>{
   const old=$('.v31-today')
   if(old){const holder=document.createDocumentFragment();next31(holder);old.replaceWith(holder)}
  },{once:true})
  openStudy({d,b,day,add,btn,row,read,write,get:get3,questions:questions4,summary,progress:dailyProgress,days:DAILY28,tests:window.Endgame72?.tests||[],daily:dailyDay,
   start:(dlg,items,mode)=>launch(dlg,items.map(x=>qsById.get(x.id)),mode,mode==='test'?items.length:0),
   chapters:()=>Object.entries(generalNotes).flatMap(([s,ns])=>ns.map((n,j)=>({title:s+' · '+n.title,ids:chapterQuestions(s,n).filter(safeQuestion).map(key),open:()=>{d.close();openNotes(s);notePage(j)}})))})
 },'primary')
 btn(nav,'BPSC Exam War Room',warRoom,'primary');btn(nav,'Score simulator',scoreLab);btn(nav,'Flashcards',()=>bCards(),'primary');btn(nav,'Exam strategy',strategy5);
 const insight=[...root.querySelectorAll('.v2-dashboard button')].find(x=>x.textContent==='Study insights');if(insight)insight.dataset.insights='1';
 btn(nav,'Exam Command Centre · My Exam Readiness',ready3,'primary');btn(nav,'Exam challenges',challenges3);for(const name of ['Revision book','Mistake notebook','PYQ trends'])btn(nav,name,()=>show4(name));if(hindi)btn(nav,'हिंदी अध्ययन',hindiHub);
 const last=read('lastChapter',null);if(last&&notes[last.s]?.[last.j])btn(nav,'Continue reading · '+last.s,()=>{openNotes(last.s);notePage(last.j)});
 btn(nav,'Study planner',planner,'primary');btn(nav,'Performance intelligence',analytics);btn(nav,'Syllabus tracker',syllabus);btn(nav,'Custom mock & practice',customTest);btn(nav,'Question bank audit',quality);btn(nav,'Explanation centre',explanationCentre);btn(nav,'Global content search',globalSearch);btn(nav,'Lecture mini player',openMini);let next=nextDaily();if(next)btn(nav,'Continue Day '+String(next).padStart(2,'0'),()=>dailyDay(next));$('.v2-dashboard').after(box);arrangeHome();
 const hero=root.querySelector(':scope > .hero');
 import('./dashboard8.js').then(({mount})=>{
  if(!hero?.isConnected)return;
  const subjects=Object.keys(generalNotes).map(title=>({title,open:()=>openNotes(title)}));
  subjects.push({title:'Economy',open:()=>location.assign('economy/')},{title:'History & Culture',open:()=>location.assign('history/')});
  const actions=[],pdf=read('lastPDF8',null);
  if(session?.ids?.length&&!session.done)actions.push(['Resume PYQs →',()=>resume()]);
  if(last&&notes[last.s]?.[last.j])actions.push(['Read on · '+last.s,()=>{openNotes(last.s);notePage(last.j)}]);
  if(pdf&&DAILY28[pdf.n]?.[pdf.j])actions.push(['Reopen Day '+pdf.n+' PDF',async()=>{await dailyDay(pdf.n);root.querySelector('button[onclick="dailyRead('+pdf.n+','+pdf.j+')"]')?.click()}]);
  if(next)actions.push(['Open Day '+String(next).padStart(2,'0')+' →',()=>dailyDay(next)]);
  if(!actions.length)actions.push(['Plan today →',planner]);
  actions.push(['Personal library',async()=>{
   try{
    const {library}=await import('./library9.js');
    library('BPSC',()=>{
     const held=heldIds();
     return eligible.filter(q=>!held.has(key(q))&&q.options?.[q.answer]).map(q=>({
      group:q.subject,label:q.exam+' · '+q.topic,text:q.question,options:Object.values(q.options),
      answer:Object.keys(q.options).indexOf(String(q.answer)),detail:q.explanation
     }))
    })
   }catch(e){alert('Library unavailable. Reconnect and reload.')}
  }]);
  mount(hero,{portal:'bpsc',actions,subjects})
 }).catch(e=>console.warn('Dashboard preferences unavailable',e))
}
renderHome=function(...a){tickFocus();flushRun();stopSpeech();let re=originalHome.apply(this,a);dashboard();return re};
dashboard();
const dock=row(document.body,'v3-dock');
btn(dock,'Readiness',ready3);btn(dock,'Plan',planner);btn(dock,'Practice',customTest);btn(dock,'Revision',()=>[...root.querySelectorAll('.v2-dashboard button')].find(x=>x.textContent.startsWith('Revision due'))?.click());
v3css.textContent+=`
.v3-dock{display:none}
@media screen and (max-width:760px){
body:has(.p21-overview){padding-bottom:calc(72px + env(safe-area-inset-bottom))}
body:has(.p21-overview):not(:has(.p21-mini:not([hidden]))) .v3-dock{position:fixed;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));bottom:0;left:0;right:0;background:var(--paper);border-top:1px solid var(--line);z-index:40;padding:6px 3px calc(6px + env(safe-area-inset-bottom));gap:3px}
.v3-dock button{padding:4px 1px;font-size:12px;min-height:44px}
}`;
window.PriyadarshiV21=Object.freeze({version:'2.1',auditSummary:()=>{const a=audit();return{sourceLinked:evidenceById.size,heldEligible:eligible.filter(q=>heldIds().has(key(q))).length,total:a.total,eligible:a.eligible,duplicateIds:a.ids,missingContent:a.missing,disputed:a.disputed,missingExplanations:a.noExplanation,repeatedOptions:a.duplicateOptions,unusualOptions:a.malformed,exactGroups:a.duplicates.length,repeatedStemGroups:a.repeatedStems.length,conflictingGroups:a.conflicts.length}},chapterCounts:()=>({general:chapterStats(generalNotes),pyq:chapterStats(pyqNotes)}),audioCount:audioFiles.length});
})();
