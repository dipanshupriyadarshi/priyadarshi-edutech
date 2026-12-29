// Computed views over the existing BPSC records. No parallel attempt or completion history.
export function openStudy(o){
 const {d,b,day,add,btn,row,read,write,get}=o
 d.classList.add('focus96')
 add(d,'style',`
 .focus96 [hidden]{display:none!important}
 .focus96 .unit{margin:14px 0;padding:16px;border:1px solid var(--line);border-radius:14px;overflow-wrap:anywhere}
 .focus96 .unit h3{margin:0 0 12px;font-size:17px}
 .focus96 .clock{background:linear-gradient(110deg,#132948,#105957);color:white}
 .focus96 .clock output{font-size:clamp(34px,6vw,60px);font-weight:700;font-variant-numeric:tabular-nums}
 .focus96 .clock button{background:#defbf6;color:#102d42;border:0}
 .focus96 button[aria-pressed=true]{background:#195bcc;color:white}
 .focus96 input{width:auto;max-width:100%;min-height:42px}
 .focus96 .map96{display:grid;grid-template-rows:repeat(7,11px);grid-auto-flow:column;gap:3px;grid-auto-columns:11px;width:max-content}
 .focus96 .map96 i{border-radius:3px}
 .focus96 .track96{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
 .focus96 .track96 button{max-width:34vw}
 .focus96 .track96 progress{height:7px;margin:6px 0;accent-color:#119787}
 .focus96 .p21-body{display:block}
 `)
 const nav=row(b),view=add(b,'div','')
 function unit(title){const x=add(view,'section','','unit');add(x,'h3',title);return x}
 function line(h,t){const r=add(h,'div','','track96');add(r,'span',t);return r}
 function input(h,title,type,val,save){
  const l=add(h,'label',title+' '),i=add(l,'input','')
  i.type=type;i.value=val;i.onchange=()=>{if(i.validity.valid)save(i.value)};return i
 }
 function store(k,v){if(!write(k,v))alert('Could not save. Check available browser storage.')}
 let tick=()=>{},pool
 const questions=()=>pool??=o.questions()
 function today(){
  view.replaceChildren()
  const exam=unit('Exam countdown'),fields=row(exam)
  let date=get('pe.v5.BPSC.exam',get('pe.v2.prefs',{}).goal||''),time=read('examTime','')
  input(fields,'Exam date','date',date,v=>{
   try{localStorage.setItem('pe.v5.BPSC.exam',JSON.stringify(v));date=v;today()}catch{alert('Could not save date')}
  })
  input(fields,'Local time','time',time,v=>{store('examTime',v);time=v;tick()})
  const count=add(exam,'h3','');count.style.marginTop='12px'
  const focus=unit('Focus timer');focus.classList.add('clock')
  const display=add(focus,'output',''),state=add(focus,'p',''),actions=row(focus)
  let clock=read('clock96',{seconds:1500,mode:'Focus',length:1500})
  function persist(){store('clock96',clock)}
  const remaining=()=>clock.end?Math.max(0,Math.ceil((clock.end-Date.now())/1000)):clock.seconds
  const run=btn(actions,'Start',()=>{
   if(clock.end){clock.seconds=remaining();clock.end=0}
   else clock.end=Date.now()+(clock.seconds||clock.length)*1000
   persist();tick()
  })
  function reset(seconds,mode){
   if(clock.end&&!confirm('Replace the running timer?'))return
   clock={seconds,mode,length:seconds};persist();tick()
  }
  for(const n of [25,50,5,10])btn(actions,(n<20?'Break ':'Focus ')+n+'m',()=>reset(n*60,n<20?'Break':'Focus'))
  btn(actions,'Reset timer',()=>reset(clock.length,clock.mode))
  const pad=n=>String(n).padStart(2,'0')
  tick=()=>{
   const diff=Date.parse(date+'T'+(time||'00:00'))-Date.now()
   count.textContent=!date?'Set your exam date to start.':!time?date===day()?'Exam today':date<day()?'Exam date passed':Math.round((Date.parse(date)-Date.parse(day()))/86400000)+' days remaining':diff<=0?'Exam time reached':Math.floor(diff/86400000)+'d '+Math.floor(diff/3600000%24)+'h '+pad(Math.floor(diff/60000%60))+'m '+pad(Math.floor(diff/1000%60))+'s'
   const s=remaining()
   if(!s&&clock.end){clock.end=0;clock.seconds=0;persist()}
   const value=pad(Math.floor(s/60))+':'+pad(s%60)
   if(display.textContent!==value)display.textContent=value
   state.textContent=clock.mode+(s?clock.end?' · Running even when you close this panel':' · Ready or paused':' · Complete')
   run.textContent=clock.end?'Pause':!s?'Restart':s===clock.length?'Start':'Resume'
  };tick()
  btn(actions,'Focus screen',()=>{
   const hide=!nav.hidden;nav.hidden=hide;exam.hidden=hide;plan.hidden=hide
   actions.lastChild.textContent=hide?'Show planner':'Focus screen'
  })
  const plan=unit('28-day plan · carry forward'),config=row(plan)
  let start=read('start96','')
  input(config,'Day 01 date','date',start,v=>{store('start96',v);today()})
  if(!start){add(plan,'p','Set the first day to include unfinished targets in today’s plan.');return}
  const elapsed=Math.round((Date.parse(day())-Date.parse(start))/86400000)
  const done=o.progress(),tests=get('pe.endgame72.completed.v1',{}),items=[]
  for(let n=1;n<=28;n++){
   const tasks=(o.days[n]||[]).filter((x,i)=>!done[n+':'+i]).map(x=>x.subject)
   for(const test of o.tests.filter(t=>t.day===n&&!tests[t.id]))tasks.push(test.title||test.id)
   if(tasks.length)items.push({n,tasks})
  }
  const due=items.filter(x=>x.n<=elapsed+1),overdue=due.filter(x=>x.n<=elapsed)
  add(plan,'p',overdue.length+' overdue days · '+due.reduce((s,x)=>s+x.tasks.length,0)+' pending study and Endgame targets through today.')
  const limit=date&&date>=day()?Math.max(1,Math.round((Date.parse(date)-Date.parse(day()))/86400000)):Math.max(1,28-elapsed)
  add(plan,'p','Plan days to finish · '+items.length+' in '+limit+' days. Aim for '+Math.ceil(items.length/limit)+' per day. Complete tasks on their original pages.')
  for(const {n,tasks} of items){
   const label=n<=elapsed?'Carry forward':n===elapsed+1?'Today':'Upcoming'
   btn(line(plan,label+' · '+tasks.join(' · ')),'Day '+String(n).padStart(2,'0'),()=>{d.close();o.daily(n)})
  }
 }
 function revise(){
  const q=questions(),box=unit('Recall queue · 1, 3, 7, 15, 30 days')
  add(box,'p','Sorted by repeated mistakes, then due reviews. A question appears once per round.')
  const red=q.filter(x=>x.wrong&&x.repeat),amber=q.filter(x=>x.wrong&&!x.repeat||x.due&&!x.wrong),green=q.filter(x=>x.graded&&!x.wrong&&!x.due)
  for(const [title,set] of [['🔴 Repeated errors',red],['🟡 Review now',amber],['🟢 Correct · not due',green],['Careless errors',q.filter(x=>x.reason==='Careless error')],['Correct guesses',q.filter(x=>x.lucky)]]){
   const r=line(box,title+' · '+set.length)
   if(set.length)btn(r,'Practise '+Math.min(20,set.length),()=>o.start(d,set.slice(0,20)))
  }
  const round=[...red,...amber].slice(0,20)
  if(round.length)btn(box,'Start priority round · '+round.length,()=>o.start(d,round),'primary')
  const errors=[...red,...amber.filter(x=>x.wrong)]
  if(errors.length)btn(box,'Timed mistakes test · '+Math.min(30,errors.length),()=>o.start(d,errors.slice(0,30),'test'),'primary')
  const chapters=unit('Chapter revision · linked PYQs')
  const toggle=btn(chapters,'Show chapter percentages',()=>{
   toggle.remove()
   const known=new Set(green.map(x=>x.id))
   for(const c of o.chapters()){
    const n=c.ids.length,r=c.ids.filter(id=>known.has(id)).length
    btn(line(chapters,c.title+' · '+(n?Math.round(100*r/n)+'% correct and not due · '+r+'/'+n:'No linked PYQs')),'Read',c.open)
   }
  })
  const topics=unit('Revision by PYQ topic'),groups=new Map()
  for(const x of q){if(!groups.has(x.title))groups.set(x.title,[]);groups.get(x.title).push(x)}
  const search=input(topics,'Filter topics','search','',()=>{}),out=add(topics,'div','')
  function draw(){
   out.replaceChildren()
   for(const [title,set] of [...groups].filter(([k])=>k.toLowerCase().includes(search.value.toLowerCase()))){
    const correct=set.filter(x=>x.graded&&!x.wrong&&!x.due).length
    const pending=set.filter(x=>x.wrong||x.due)
    const r=line(out,title+' · '+correct+'/'+set.length+' correct and not due ('+Math.round(100*correct/set.length)+'%)')
    const progress=add(r.firstChild,'progress','');progress.max=set.length;progress.value=correct
    btn(r,pending.length?'Retry '+Math.min(30,pending.length):'Practice',()=>o.start(d,(pending.length?pending:set).slice(0,30)))
   }
  }search.oninput=draw;draw()
 }
 function analysis(){
  const tests=o.summary.filter(s=>s.n>0).slice(-10),box=unit('Last 10 timed tests')
  if(!tests.length)add(box,'p','Complete a timed PYQ test to see the comparison.')
  else {
   add(box,'p','Total penalty · '+tests.reduce((a,t)=>a+t.penalty*t.w,0).toFixed(2)+' marks. Bars show correct answers as a share of all questions.')
   for(const t of tests.slice().reverse()){
    const r=line(box,t.date+' · '+t.r+' right · '+t.w+' wrong · '+t.skipped+' skipped · penalty '+(t.penalty*t.w).toFixed(2))
    add(r,'strong',t.score.toFixed(2)+' / '+t.n)
    const p=add(r.firstChild,'progress','');p.max=t.n;p.value=t.r
   }
  }
  const topics=unit('Subject accuracy · lowest first'),groups=new Map()
  for(const x of questions()){
   if(!groups.has(x.subject))groups.set(x.subject,{n:0,w:0,total:0,guess:0})
   const a=groups.get(x.subject);a.total++;if(x.graded)a.n++;if(x.wrong)a.w++;if(x.lucky)a.guess++
  }
  for(const [name,a] of [...groups].sort(([,x],[,y])=>(y.w/y.n||0)-(x.w/x.n||0))){
   add(line(topics,name+' · '+a.n+'/'+a.total+' attempted · '+a.guess+' correct guesses'),'strong',a.n?Math.round(100*(a.n-a.w)/a.n)+'%':'—')
  }
 }
 function calendar(){
  const days=get('pe.v2.days',{}),box=unit('Study activity · last 365 days')
  const dates=Array.from({length:365},(_,i)=>day(i-364))
  const active=dates.filter(k=>days[k]?.n||days[k]?.sec)
  add(box,'p',active.length+' active days · '+active.reduce((s,k)=>s+(days[k].n||0),0)+' attempts. Darker cells indicate more study minutes.')
  const wrap=add(box,'div','');wrap.style.overflowX='auto'
  const map=add(wrap,'div','','map96'),detail=add(box,'p','Select a day to see the details.')
  for(const k of dates){
   const a=days[k]||{},m=Math.floor((a.sec||0)/60),cell=add(map,'i','')
   cell.style.background=m>=90?'#03665f':m>=45?'#0a9d87':m>=15?'#39c9ac':a.n||a.sec?'#9ce9d9':'#869ab345'
   cell.title=k+' · '+m+' min · '+(a.n||0)+' PYQs';cell.onclick=()=>detail.textContent=cell.title
  }
  const pick=input(box,'Inspect date','date',day(),v=>{const i=dates.indexOf(v);if(i>=0)map.children[i].click()})
  pick.min=dates[0];pick.max=day();map.lastChild.click();requestAnimationFrame(()=>wrap.scrollLeft=wrap.scrollWidth)
 }
 for(const [label,fn] of [['Today',today],['Revision',revise],['Test comparison',analysis],['Year view',calendar]]){
  const tab=btn(nav,label,()=>{for(const a of nav.children)a.setAttribute('aria-pressed',a===tab);tick=()=>{};view.replaceChildren();fn()})
 }
 nav.firstChild.click()
 const timer=setInterval(()=>tick(),1000);d.addEventListener('close',()=>clearInterval(timer),{once:true})
}
