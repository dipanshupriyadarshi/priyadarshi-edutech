/* Publisher links and separately supplied local question papers. */
(()=>{
'use strict';
const config=window.Endgame72Config;
if(!config||!Array.isArray(config.tests))return;
const allowed=new Set(['H','S','G','CA','BSH','BSG','BS','BSE','P','H+BSH','S+G']),seen=new Set(),seenUrls=new Set();
const tests=config.tests.filter(t=>{
 if(t.availability!=='available'||!(t.verification.includes('destination HTTP 200')||t.embedStatus==='rendered'&&t.verification.startsWith('Embedded quiz opened and title verified'))||!allowed.has(t.subjectCode)||!['subject-wise','combined'].includes(t.testType)||!Number.isInteger(t.day)||t.day<1||t.day>28||!t.title||seen.has(t.id)||seenUrls.has(t.url))return false;
 let u;try{u=new URL(t.url)}catch{return false}
 if(u.protocol!=='https:'||u.host!=='sites.google.com'||!u.pathname.startsWith('/view/endgame72/subject-')||u.search||u.hash||!u.pathname.endsWith('/'+t.session.toLowerCase()+'-day-'+String(t.day).padStart(2,'0')))return false;
 seen.add(t.id);seenUrls.add(t.url);return true;
});
for(const paper of config.papers||[]){
 if(paper.availability!=='available'||paper.testType!=='combined'||!Number.isInteger(paper.day)||paper.day<1||paper.day>28||!/^Endgame72-[a-z0-9-]+\.pdf$/i.test(paper.url)||seen.has(paper.id)||seenUrls.has(paper.url))continue;
 tests.push({...paper,pdf:true});seen.add(paper.id);seenUrls.add(paper.url);
}
const byDay=n=>tests.filter(t=>t.day===Number(n));
const key='pe.endgame72.completed.v1';
function read(){try{let v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
let progress=read(),saved=true;
const count=ts=>ts.filter(t=>progress[t.id]===true).length;
const nameCode={'history':'H','general history':'H','science':'S','geography':'G','current affairs':'CA','bihar special':'BSH','bihar special history':'BSH','bihar history':'BSH'};
const node=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const css=node('style');css.textContent=`
.eg-summary{border:1px solid var(--line);border-radius:14px;background:var(--paper);padding:14px 18px;margin:14px 0;color:var(--ink)}
.eg-summary strong{font-size:1.1em}.eg-summary p{margin:4px 0;color:var(--muted);font-size:.88em}
.eg-target{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid var(--line);padding:12px 0 0;margin:12px 0 0;min-width:0}
.eg-target .eg-info{flex:1 1 220px;min-width:0;overflow-wrap:anywhere}.eg-info b{display:block;font-size:.9em}.eg-info small{display:block;color:var(--muted);font-size:.78em}
.eg-link{display:inline-flex;align-items:center;justify-content:center;text-align:center;gap:5px;min-height:44px;padding:10px 14px;background:#087968;border:1px solid #07695c;color:#fff;border-radius:9px;text-decoration:none;font-weight:700;font-size:14px;max-width:100%;white-space:normal}
.eg-link:hover{background:#065f54}.eg-target label{display:flex;align-items:center;gap:6px;font-size:.86em;min-height:44px;cursor:pointer}.eg-target input{width:18px;height:18px;accent-color:#087968}
.eg-combined,.eg-extra{border:1px solid var(--line);background:var(--paper);padding:16px;border-radius:14px;margin:14px 0}.eg-combined{border-left:4px solid #c39338}.eg-extra h3,.eg-combined h3{margin:0}.eg-combined>p,.eg-extra>p{margin:6px 0;color:var(--muted);font-size:.9em}
.eg-tile{display:block;font-size:11px!important;margin-top:5px;color:var(--muted)}.eg-tile.eg-test-only{color:#087968;font-weight:700}body.dark .eg-tile.eg-test-only{color:#75e7cd}
@media(max-width:620px){.eg-target .eg-info{flex-basis:100%}.eg-link{flex:1 1 170px}.eg-target label{flex:0 1 auto}.eg-summary{padding:12px}}
@media print{.eg-link,.eg-target input,.eg-summary button{display:none!important}}
`;document.head.append(css);
let renderSeq=0;
function update(n){
 const host=document.querySelector('.daily-shell:not(.test-split-shell)');
 if(!host)return;
 const ts=n?byDay(n):tests,box=host.querySelector('.eg-summary');
 if(box){box.querySelector('strong').textContent=(n?'Original target tests · ':'Endgame 72 · ')+count(ts)+' / '+ts.length+' completed';box.querySelector('p').textContent=saved?'Manual completion • external scores are not synced':'Progress could not be saved. Changes are temporary.'}
 host.querySelectorAll('[data-eg-id]').forEach(r=>{let ok=progress[r.dataset.egId]===true;r.querySelector('input').checked=ok;r.querySelector('.eg-state').textContent=ok?'Completed':'Pending'});
}
function set(t,v,n){progress[t.id]=v===true;try{localStorage.setItem(key,JSON.stringify(progress));saved=true}catch{saved=false}update(n)}
function bar(n,host){
 const ts=n?byDay(n):tests;if(!ts.length)return;
 const box=node('section','eg-summary');box.append(node('strong'),node('p'));
 const hero=host.querySelector('.daily-hero');if(hero)hero.after(box);else host.prepend(box);update(n);
}
function testLine(t,host,n){
 const r=node('div','eg-target');r.dataset.egId=t.id;
 const info=node('div','eg-info');info.append(node('b','',t.title),node('small','',t.pdf?t.details:t.session+' · '+t.subjectName+' · Online'),node('small','eg-state','Pending'));
 const a=node('a','eg-link',t.testType==='combined'?'Attempt Combined Target Test ↗':'Endgame '+t.subjectName+' Target Test ↗');a.href=t.url;a.target='_blank';a.rel='noopener noreferrer';a.title=t.title;
 const label=node('label');const check=node('input');check.type='checkbox';check.checked=progress[t.id]===true;check.setAttribute('aria-label','Mark '+t.session+' '+t.subjectName+' target test completed');check.addEventListener('change',()=>set(t,check.checked,n));label.append(check,node('span','','Completed'));
 r.append(info,a);
 if(t.pdf){
  a.textContent='Open PDF ↗';
  const download=node('a','eg-link','↓ Question paper PDF');download.href=t.url;download.download=t.url;r.append(download);
  if(t.id==='eg72-d18-test3-c'){const omr=node('button','primary','Start timed test · Digital OMR');omr.onclick=()=>import('./omr.js').then(m=>m.openPaper(t)).catch(()=>alert('OMR unavailable. Reconnect and try again.'));r.append(omr)
   if(t.solutions){
    const answers=node('a','eg-link','↓ English solutions PDF')
    answers.href=t.solutions;answers.download=t.solutions;omr.before(answers)
   }
  }
 }
 r.append(label);host.append(r);
}
function mount(n){
 const host=document.querySelector('.daily-shell:not(.test-split-shell)');if(!host||host.querySelector('.eg-summary'))return;
 const heading=host.querySelector('.daily-hero h2');if(!heading||!new RegExp('^Day\\s+'+n+'(?:\\D|$)').test(heading.textContent))return;
 if([6,12].includes(n)&&TESTDAYS[n]?.docs){
  const open=node('button','primary','Digital OMR · Review & scan')
  open.onclick=async()=>{
   const x=TESTDAYS[n]
   const api=await import('./omr.js')
   api.openPaper({day:n,id:'day'+n+'-A',answerKey:x.key.join(''),pdfData:x.docs[0].pdf})
  }
  host.querySelector('[onclick^="testStart"]')?.after(open)
 }
 const ts=byDay(n);if(!ts.length)return;
 bar(n,host);
 const papers=ts.filter(t=>t.pdf);
 if(papers.length){
  const panel=node('section','eg-combined eg-paper');panel.append(node('h3','','Endgame 72 · Combined question paper'));
  for(const t of papers)testLine(t,panel,n);
  host.querySelector('.eg-summary').after(panel);
 }
 const actual=new Map();
 for(const card of host.querySelectorAll('.daily-subject')){
  const b=card.querySelector('button[onclick^="dailyRead"]'),m=b?.getAttribute('onclick')?.match(/^dailyRead\((\d+),(\d+)\)$/);
  if(!m||+m[1]!==n)continue;
  const subject=DAILY28[n]?.[+m[2]]?.subject;
  const normalized=String(subject).trim().toLowerCase();
  const code=normalized==='bihar special'?({19:'BSG',20:'BSG',21:'BS',22:'BSE'}[n]||'BSH'):normalized==='polity'?'P':nameCode[normalized];
  if(code&&!actual.has(code))actual.set(code,card);
 }
 const extra=new Map();
 for(const t of ts.filter(x=>x.testType==='subject-wise')){
  let card=actual.get(t.subjectCode)||extra.get(t.subjectCode);
  if(!card){card=node('article','daily-subject eg-extra');card.append(node('h3','',t.subjectName),node('p','','Original Endgame target test only'));host.append(card);extra.set(t.subjectCode,card)}
  testLine(t,card,n);
 }
 const combined=ts.filter(x=>!x.pdf&&x.testType==='combined');
 if(combined.length){const section=node('section','eg-combined');section.append(node('h3','','ENDGAME 72 — COMBINED TARGET TEST'),node('p','','Original cumulative sets • each completed independently'));for(const t of combined)testLine(t,section,n);host.append(section)}
 update(n);
}
const oldDay=dailyDay,oldHome=dailyHome;
dailyDay=function(n){n=Number(n);const seq=++renderSeq,result=oldDay(n);return Promise.resolve(result).then(()=>{if(seq===renderSeq)mount(n)})};
dailyHome=function(...args){++renderSeq;const res=oldHome.apply(this,args),host=document.querySelector('.daily-shell');if(!host)return res;
 bar(null,host);
 host.querySelectorAll('.daily-tile').forEach(b=>{
  const n=Number(b.getAttribute('onclick')?.match(/dailyDay\((\d+)\)/)?.[1]),ts=byDay(n);if(!ts.length)return;
  const label=node('small','eg-tile','Endgame '+count(ts)+'/'+ts.length+' tests');if(!DAILY28[n]?.length){label.classList.add('eg-test-only');b.classList.remove('awaited');label.textContent+=' available'}b.append(label);
 });return res
};
/* Keep note completion distinct, preserve old localStorage indices and old metrics. */
window.addEventListener('storage',e=>{if(e.key===key){progress=read();const h=document.querySelector('.daily-hero h2')?.textContent,m=h?.match(/^Day (\d+)/);if(m)update(+m[1]);else if(document.querySelector('.daily-grid'))dailyHome()}});
window.Endgame72={tests,byDay,completed:()=>count(tests)};
})();
