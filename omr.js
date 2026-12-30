// Practice sheet only. No transmission to the test publisher.
const style=document.createElement('style')
style.textContent=`
dialog.omr6{box-sizing:border-box;width:min(98vw,1550px);max-width:100vw;height:96dvh;max-height:100dvh;background:var(--bg);color:var(--ink);padding:10px;border:none;border-radius:14px;overscroll-behavior:contain}
.omr6[open]{display:flex;flex-direction:column;gap:8px}.omr6::backdrop{background:#09192bdd}
.omr6 header,.omr6 nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap;position:static;padding:8px;border-radius:10px}
.omr6 header{background:#132541;color:white}.omr6 nav,.omr6 aside{background:var(--paper);color:var(--ink)}
.omr6 :is(button,select,input){background:var(--paper);color:var(--ink);border:1px solid var(--line);min-height:40px;border-radius:9px;font:600 14px system-ui;padding:6px 10px;max-width:100%}
.omr6 input{width:65px}.omr6 button:disabled{opacity:.55}
.omr6 button.primary,.omr6 button[aria-pressed=true]{background:#2563eb;color:white}
.omr6 .top6{max-height:48%;overflow:auto}.omr6 .split6{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,32%);min-height:0;flex:1;gap:10px}
.omr6 .sheet6,.omr6 aside{overflow:auto;overscroll-behavior:contain;border-radius:10px}
.omr6 .sheet6 canvas{display:block;margin:auto;width:100%;max-width:none}
.omr6 aside{padding:10px;font:14px/1.55 system-ui}
.omr6 .line6{display:flex;gap:4px;align-items:center;border-bottom:1px solid var(--line);padding:5px 0}
.omr6 .line6 b{width:30px}.omr6 .line6 button{padding:0;flex:1;min-width:0}
.omr6 .line6 button:last-child[aria-pressed=true]{background:#f8bb47;color:#132541}
.omr6 .top6{position:sticky;top:-10px;background:var(--paper);padding:6px 0;z-index:1}
.omr6 .top6>*{margin:2px}.omr6 .top6>strong{display:block;font-size:17px;line-height:1.5}.omr6 .top6>.eg-link{min-height:36px;padding:6px 9px}
@media(max-width:760px){.omr6[open]{padding:4px;height:100dvh;width:100vw;gap:4px}.omr6 .split6{display:flex;flex-direction:column;gap:4px}.omr6 .sheet6{flex:1}.omr6 aside{height:42%;padding:5px}.omr6 nav,.omr6 header{padding:4px;gap:3px;font-size:12px}.omr6 :is(button,input,select){padding:4px 6px;font-size:13px}.omr6 .top6{top:-5px}}
`
document.head.append(style)
function add(h,t,txt='',cls=''){let x=document.createElement(t);x.className=cls;x.textContent=txt;h.append(x);return x}
function btn(h,t,fn,c){const x=add(h,'button',t,c);x.onclick=fn;return x}
async function script(path,global){
 if(window[global])return
 await new Promise((yes,no)=>{const s=add(document.head,'script');s.onload=yes;s.onerror=no;s.src='history/'+path})
}
export async function openPaper(t){
 if(document.querySelector('.omr6'))return
 const key='pe.omr.'+t.id,d=add(document.body,'dialog','','omr6'),head=add(d,'header')
 let records=[],state,timer,doc,job,gen=0,scale=1,filter='All',saved=true
 try{records=JSON.parse(localStorage.getItem(key)||'[]');state=records.at(-1)}catch{saved=false}
 const series=t.day===18?'C':'A',title='Day '+t.day+' · Test '+t.day/6+' · '+series,total=t.day===12?68:62
 let last=Date.now()
 add(head,'b',title)
 const clock=add(head,'strong','2:00:00');clock.style.marginRight='auto'
 btn(head,'Close',()=>d.close())
 const nav=add(d,'nav'),split=add(d,'div','','split6'),paper=add(split,'div','Loading paper…','sheet6'),side=add(split,'aside')
 d.showModal()
 const external=e=>{if(e.key===key||e.key===null){d.close();alert('Answers changed in another window. Reopen the sheet to load the latest answers.')}}
 window.addEventListener('storage',external)
 d.onclose=()=>{window.removeEventListener('storage',external);clearInterval(timer);gen++;job?.cancel();doc?.destroy();d.remove()}
 let page=state?.page||1
 btn(nav,'←',()=>render(page-1));const input=add(nav,'input');input.type='number';input.min=1;input.max=total;input.value=page;input.setAttribute('aria-label','Booklet page')
 input.onchange=()=>render(+input.value);input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
 add(nav,'span','/ '+total);btn(nav,'→',()=>render(page+1))
 for(const [label,n] of [['−',-.25],['Fit',0],['+',.25]])btn(nav,label,()=>{scale=n?Math.max(.75,Math.min(3,scale+n)):1;if(paper.firstChild?.style)paper.firstChild.style.width=scale*100+'%'})
 const full=btn(nav,'Paper only',()=>{side.hidden=!side.hidden;split.style.gridTemplateColumns=side.hidden?'1fr':'';full.textContent=side.hidden?'Show OMR':'Paper only'})
 const options=add(nav,'details'),tools=add(options,'summary','OMR tools')
 tools.style.cursor='pointer'
 const ratio=add(options,'input');ratio.type='range';ratio.min=25;ratio.max=70;ratio.value=40;ratio.setAttribute('aria-label','OMR panel size')
 ratio.oninput=()=>{if(innerWidth<=760)side.style.height=ratio.value+'%';else split.style.gridTemplateColumns='minmax(0,1fr) minmax(260px,'+ratio.value+'%)'}
 const zoom=add(options,'select');zoom.setAttribute('aria-label','OMR zoom')
 for(const n of [90,100,110,125])zoom.add(new Option(n+'%',n,false,n===100))
 zoom.onchange=()=>side.style.zoom=zoom.value+'%'
 btn(options,'Print blank OMR',async()=>{(await import('./sheet.js')).printSheet(title)})
 const photo=add(options,'input');photo.type='file';photo.accept='image/*';photo.hidden=true
 btn(options,'Scan filled photo',()=>{if(state&&!state.end)return alert('Finish the active attempt first.');photo.click()})
 photo.onchange=async()=>{
  const file=photo.files[0];photo.value='';if(!file)return
  const api=await import('./sheet.js');api.scan(d,file,a=>{state={start:Date.now(),a,flags:[],page:1,photo:true};records.push(state);finish()})
 }
 const warning=add(nav,'span');warning.role='status'
 function save(){
  try{localStorage.setItem(key,JSON.stringify(records));saved=true;warning.textContent='Saved on device'}catch{saved=false;warning.textContent='Storage full · changes not saved'}
 }
 async function render(n){
  page=Math.min(total,Math.max(1,Math.round(n)||1));input.value=page
  if(state&&!state.end){state.page=page;save()}
  if(!doc)return
  const v=++gen;job?.cancel()
  try{
   const pg=await doc.getPage(page);if(v!==gen)return
   const cv=document.createElement('canvas'),viewport=pg.getViewport({scale:2.5})
   cv.width=viewport.width;cv.height=viewport.height;cv.style.width=scale*100+'%'
   job=pg.render({canvasContext:cv.getContext('2d'),viewport});await job.promise
   if(v===gen){paper.replaceChildren(cv);paper.scrollTo(0,0);pg.cleanup()}
  }catch{if(v===gen)paper.textContent='Could not render this page. Try another page or open the original PDF.'}
 }
 function counts(){
  const blank=state.a.filter(x=>!x).length,skip=state.a.filter(x=>x==='E').length
  return (150-blank-skip)+' answered · '+skip+' E · '+blank+' blank · '+state.flags.length+' flagged'
 }
 function tick(){
  if(!state||state.end)return
  const secs=Math.max(0,Math.ceil((state.start+7200000-Date.now())/1000))
  clock.textContent=new Date(secs*1000).toISOString().slice(11,19)
  if(!secs){finish();return true}
 }
 function finish(){state.end=Math.min(Date.now(),state.start+7200000);save()
  if([6,12,18].includes(t.day)){
   const p=dailyProgress();p[t.day+':0']=true
   try{localStorage.setItem('priyadarshiDaily28Progress',JSON.stringify(p))
    const status=t.day===18?document.getElementById('day18status'):document.querySelector('.daily-shell > p:last-child');if(status)status.textContent='✓ Test completed'
   }catch{warning.textContent='Could not save completion'}
  }
  filter='All';draw()}
 function start(){
  last=Date.now();state={start:last,a:Array(150).fill(''),flags:[],page:1}
  records.push(state);save();render(1);draw();tick()
 }
 function draw(){
  side.replaceChildren();side.scrollTop=0
  if(!state){
   add(side,'h2','Digital OMR · Practice')
   add(side,'p','150 questions · 120 minutes. Closing this window does not pause the clock. Answers save on this browser.')
   add(side,'p','A–D: choose one. E: not attempted, no penalty. A wrong answer or blank costs ⅓ mark. You can edit until you finish.')
   add(side,'p','Scores are calculated on this device after Finish. Nothing is submitted to PCS Valley.')
   btn(side,'Start 120-minute test',start,'primary');return
  }
  const top=add(side,'div','','top6'),summary=add(top,'div',counts())
  if(state.end){
   clock.textContent='Finished'
   if(t.answerKey?.length===150){
    const right=state.a.filter((v,i)=>v===t.answerKey[i]).length
    const blank=state.a.filter(v=>!v).length,skip=state.a.filter(v=>v==='E').length
    const wrong=150-right-blank-skip
    summary.textContent=right+' correct · '+wrong+' wrong · '+skip+' E · '+blank+' blank'
    add(top,'strong','Result: '+(right-(wrong+blank)/3).toFixed(2)+' / 150')
    if(t.solutions){const pdf=add(top,'a','↓ English explanations PDF','eg-link')
    pdf.href=t.solutions;pdf.download=t.solutions}
    else btn(top,'English solutions',()=>testPDF(t.day,1))
    btn(top,'Detailed report',async()=>{const api=await import('./testReview.js');api.report(d,t,state,records,render)},'primary')
   }else add(top,'small','Reload online for automatic scoring.')
   const attempts=add(top,'select');attempts.setAttribute('aria-label','Attempt')
   records.forEach((r,i)=>attempts.add(new Option('Attempt '+(i+1),i,false,r===state)))
   attempts.onchange=()=>{state=records[+attempts.value];filter='All';draw()}
   btn(top,'Retry',start)
   btn(top,'Check with key',()=>{
    const box=add(d,'dialog','','key6')
    box.style.cssText='background:var(--paper);color:var(--ink);padding:18px;border:1px solid var(--line);border-radius:14px;width:min(460px,90vw);max-height:85dvh;overflow:auto'
    add(box,'h3','Compare with your Booklet '+series+' key')
    add(box,'p','Enter all 150 answers in order, A–D only, separated by spaces or commas. For a standard key with no cancelled questions. This comparison is local and unofficial.')
    const field=add(box,'textarea');field.rows=5;field.style.cssText='width:100%;color:inherit;background:var(--bg)';field.setAttribute('aria-label','Booklet '+series+' key')
    const result=add(box,'div');result.role='status'
    field.oninput=()=>result.replaceChildren()
    btn(box,'Compare',()=>{
     result.replaceChildren()
     const k=field.value.toUpperCase().replace(/[\s,]/g,'')
     if(!/^[A-D]{150}$/.test(k)){result.textContent='Expected exactly 150 answers (A–D).';return}
     let right=0,wrong=0,skip=0,blank=0
     const missed=[]
     state.a.forEach((x,i)=>{
      if(x===k[i]){right++;return}
      if(!x)blank++;else if(x==='E')skip++;else wrong++
      missed.push('Q'+(i+1)+' · '+(x||'Blank')+' → '+k[i])
     })
     add(result,'b','Your key · '+(right-(wrong+blank)/3).toFixed(2)+' / 150')
     add(result,'p',right+' correct · '+wrong+' wrong · '+skip+' E · '+blank+' blank')
     const details=add(result,'details');add(details,'summary','Review missed questions ('+missed.length+')')
     missed.forEach(x=>add(details,'div',x))
    },'primary')
    btn(box,'Back',()=>box.close());box.onclose=()=>box.remove();box.showModal()
   })
   btn(top,'Export CSV',()=>{
    const data=['Question,Response,Review,Correct answer',...state.a.map((x,i)=>[i+1,x||'Blank',state.flags.includes(i)?'Yes':'No',t.answerKey?.[i]||''].join(','))].join('\n')
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));a.download='Test'+t.day/6+'-'+series+'-'+state.start+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
   })
  }else btn(top,'Finish',()=>{if(!tick()&&confirm(counts()+'\nBlank answers carry a penalty. Finish and lock this practice sheet?'))finish()},'primary')
  const pick=add(top,'select');pick.setAttribute('aria-label','Filter answers')
  for(const f of ['All','Blank','Flagged','E'])pick.add(new Option(f,f,false,f===filter))
  pick.onchange=()=>{filter=pick.value;draw()}
  const jump=add(top,'input');jump.type='number';jump.min=1;jump.max=150;jump.placeholder='Q #';jump.setAttribute('aria-label','Question number')
  function go(){const r=side.querySelector('[data-q="'+Number(jump.value)+'"]');if(r)side.scrollTop+=r.getBoundingClientRect().top-top.getBoundingClientRect().bottom}
  jump.onkeydown=e=>{if(e.key==='Enter')go()};btn(top,'Go',go)
  state.a.forEach((value,i)=>{
   const flagged=()=>state.flags.includes(i)
   if(filter==='Blank'&&value||filter==='E'&&value!=='E'||filter==='Flagged'&&!flagged())return
   const line=add(side,'div','','line6');line.dataset.q=i+1;add(line,'b',i+1)
   for(const x of 'ABCDE★'){
    const b=btn(line,x,()=>{
     if(state.end||tick())return
     if(x==='★')state.flags=flagged()?state.flags.filter(n=>n!==i):[...state.flags,i]
     else {
      const now=Date.now();state.times??={};state.times[i]=(state.times[i]||0)+Math.max(1,Math.round((now-last)/1000));last=now
      state.a[i]=state.a[i]===x?'':x
     }
     save();summary.textContent=counts();paint()
     if(filter!=='All'&&((filter==='Flagged'&&!flagged())||(filter==='Blank'&&state.a[i])||(filter==='E'&&state.a[i]!=='E')))line.remove()
    })
    b.disabled=!!state.end;b.setAttribute('aria-label','Q'+(i+1)+' '+(x==='★'?'Review':x))
   }
   function paint(){for(const b of line.querySelectorAll('button'))b.setAttribute('aria-pressed',b.textContent==='★'?flagged():state.a[i]===b.textContent)}
   paint()
   if(state.end&&t.answerKey?.[i]){
    const correct=t.answerKey[i],match=correct===value
    const answer=add(side,'div','Q'+(i+1)+' · Your answer: '+(value||'Blank')+' · Correct answer: '+correct)
    answer.style.cssText='font-size:13px;padding:4px 8px;border-left:4px solid '+(match?'#149573':value==='E'?'#6788ac':'#db8542')
   }
  })
 }
 if(!saved)warning.textContent='Storage unavailable'
 draw();tick();timer=setInterval(tick,500)
 try{
  await Promise.all([script('pdf.js','pdfjsLib'),script('worker.js','pdfjsWorker')])
  if(!d.open)return
  doc=await window.pdfjsLib.getDocument({...(t.pdfData?{data:new Uint8Array(await sourcePDFBlob(t.pdfData).arrayBuffer())}:{url:new URL(t.url,document.baseURI).href}),isEvalSupported:false,useSystemFonts:true,useWasm:false}).promise
  if(!d.open){doc.destroy();return}render(page)
 }catch{paper.textContent='Booklet unavailable here. Use the question paper link or save the day offline.'}
}
