const pages={"6": [2, 2, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 6, 8, 8, 8, 8, 10, 10, 10, 10, 12, 12, 12, 12, 12, 12, 14, 14, 14, 14, 14, 16, 16, 16, 16, 16, 18, 18, 18, 18, 18, 18, 20, 20, 20, 20, 20, 20, 20, 22, 22, 22, 22, 22, 22, 24, 24, 24, 24, 24, 26, 26, 26, 26, 28, 28, 28, 28, 28, 30, 30, 30, 30, 30, 30, 32, 32, 32, 32, 32, 34, 34, 34, 34, 34, 34, 34, 36, 36, 36, 36, 36, 36, 38, 38, 38, 38, 40, 40, 40, 40, 40, 42, 42, 42, 42, 42, 44, 44, 44, 44, 44, 46, 46, 46, 46, 46, 48, 48, 48, 48, 50, 50, 52, 52, 52, 52, 54, 54, 54, 54, 54, 54, 54, 54, 56, 56, 56, 56, 56, 56, 56, 56, 58, 58, 58], "12": [2, 2, 2, 2, 2, 4, 4, 4, 4, 6, 6, 6, 6, 8, 8, 8, 8, 10, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 16, 16, 16, 16, 18, 18, 18, 18, 20, 20, 20, 20, 20, 22, 22, 22, 24, 24, 24, 24, 26, 26, 26, 26, 26, 28, 28, 28, 28, 28, 30, 30, 30, 30, 30, 32, 32, 32, 32, 32, 34, 34, 34, 34, 36, 36, 36, 36, 36, 38, 38, 38, 38, 38, 40, 40, 40, 40, 42, 42, 42, 42, 42, 44, 44, 44, 44, 44, 46, 46, 46, 46, 48, 48, 48, 48, 48, 50, 50, 50, 50, 52, 52, 52, 52, 54, 54, 54, 54, 54, 56, 56, 56, 56, 56, 58, 58, 58, 58, 60, 60, 60, 60, 60, 60, 60, 60, 62, 62, 62, 62, 62, 62, 64, 64, 64, 64, 64, 64], "18": [2, 2, 2, 2, 4, 4, 4, 6, 6, 6, 6, 8, 8, 8, 8, 8, 8, 8, 10, 10, 10, 10, 10, 12, 12, 12, 12, 12, 14, 14, 14, 14, 16, 16, 16, 16, 16, 18, 18, 18, 18, 18, 20, 20, 20, 20, 20, 22, 22, 22, 22, 22, 22, 24, 24, 24, 24, 24, 24, 24, 26, 26, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 30, 30, 30, 32, 32, 32, 32, 32, 32, 34, 34, 34, 34, 34, 34, 36, 36, 36, 36, 36, 36, 38, 38, 38, 38, 38, 40, 40, 40, 40, 40, 42, 42, 42, 42, 42, 44, 44, 44, 44, 44, 44, 46, 46, 46, 46, 46, 48, 48, 48, 48, 48, 48, 50, 50, 50, 50, 50, 52, 52, 52, 52, 52, 52, 54, 54, 54, 54, 54, 56, 56, 56, 56, 56, 58, 58, 58, 58]}
// Editorial study groups, not publisher categories. All indices are 1-based.
function tag(day,n){
 const has=(...list)=>list.includes(n)
 if(day===18){
  if(n<=20)return has(1,3,4,9,12,16)?'Science · Physics':n===5?'Science · Chemistry':'Science · Life science'
  if(n<=50)return has(27,30,35,40,48,49)?'Current affairs · Bihar':'Current affairs · General'
  if(n<=70)return has(54,60,65,67)?'Reasoning · Family':has(58,68,70)?'Reasoning · Directions':'Reasoning · Mixed'
  if(n<=115)return has(87,88,95,99,114)?'History · Ancient':has(89,100,108)?'History · Medieval':has(72,77,86,90,92,101,102,103,104,106,107,109,111,113,115)?'History · Bihar':'History · Modern'
  return has(116,119,120,122,124,129,130,131,134,135,137,142,144,148,149)?'Geography · Human and economic':'Geography · Physical and regional'
 }
 if(n<=50){
  if(day===12)return has(9,20,31,32)?'History · Ancient':has(4,5,6,7,18,24,26)?'History · Medieval':'History · Modern'
  return has(1,2,3,10,18,19,20,33,34,35,36,42,45,46,50)?'History · Ancient':has(7,17,21,24,25,26,31,32,37,43)?'History · Modern':'History · Medieval and culture'
 }
 if(n<=100){
  if(day===6)return has(58,59,62,63,64,67,68,69,70,75,80,81,85,86,89,91,92,96,97,100)?'Science · Chemistry':'Science · Physics'
  return has(58,62,68,72,83,88)?'Science · Physics':has(55,57,63,64,69,70,71,75,77,78,79,80,81,85,87,92,93,94,95,96,97,98)?'Science · Life science':'Science · Chemistry'
 }
 if(n<=130)return (day===6?has(103,111,112,115,119,126):has(102,108,119,126))?'Current affairs · Bihar':'Current affairs · General'
 return (day===6?has(135,138,144,149):has(131,135,137,138,141,149,150))?'Reasoning · Coding':'Reasoning · Mixed'
}
const add=(h,tag,t='')=>{const e=document.createElement(tag);e.textContent=t;h.append(e);return e}
function button(h,t,f){const e=add(h,'button',t);e.onclick=f;return e}
export function printText(title,lines){
 const w=window.open('','_blank')
 if(!w)return alert('Allow a print window for this site.')
 const doc=w.document;doc.title=title
 add(doc.head,'style','body{font:14px/1.55 system-ui;color:#102748;margin:5%}p{white-space:pre-wrap;overflow-wrap:anywhere}h3{break-after:avoid}footer{position:fixed;top:42%;left:15%;font:bold 6vw system-ui;opacity:.09;transform:rotate(-28deg)}img{height:1em}')
 const mark=add(doc.body,'footer',' Priyadarshi Edutech'),img=add(mark,'img');img.src=new URL('favicon.svg',location.href);mark.prepend(img)
 add(doc.body,'h2',title);for(const line of lines)add(doc.body,'p',line)
 img.decode().catch(()=>{}).then(()=>w.print())
}
export function report(parent,t,state,records,render){
 const day=t.day,k=t.answerKey,name='Day '+day+' · Test '+day/6+' · Series '+(day===18?'C':'A')
 const data=state.a.map((x,i)=>({i,x,key:k[i],topic:tag(day,i+1),page:pages[day][i],kind:!x?'Blank':x==='E'?'Skipped':x===k[i]?'Correct':'Wrong'}))
 function stats(q){
  const count=v=>q.filter(x=>x.kind===v).length,r=count('Correct'),w=count('Wrong'),b=count('Blank'),e=count('Skipped')
  return {r,w,b,e,score:r-(w+b)/3}
 }
 const result=stats(data),wrong=data.filter(x=>x.kind==='Wrong'||x.kind==='Blank')
 const d=add(parent,'dialog');d.className='review98'
 add(d,'style','.review98{width:min(780px,94vw);max-height:86dvh;overflow:auto;border:1px solid var(--line);border-radius:16px;background:var(--paper);color:var(--ink);padding:16px}.review98 button{margin:4px}.review98 progress{display:block;width:100%;accent-color:#138474}.review98 p{overflow-wrap:anywhere}')
 button(d,'Close',()=>d.close());add(d,'h2',name+' · '+result.score.toFixed(2)+' / 150')
 const lines=[]
 function line(s){lines.push(s);add(d,'p',s)}
 line(result.r+' correct · '+result.w+' wrong · '+result.b+' blank · '+result.e+' E · '+((result.w+result.b)/3).toFixed(2)+' marks lost')
 const bar=add(d,'div');bar.style.cssText='display:flex;height:14px;border-radius:8px;overflow:hidden'
 for(const [num,color] of [[result.r,'#149573'],[result.w,'#df514d'],[result.b,'#e19b26'],[result.e,'#8a9aae']])add(bar,'span').style.cssText='flex:'+num+';background:'+color
 button(d,'Print / Save PDF',()=>printText(name,lines))
 function round(cards){
  d.close();const pane=parent.querySelector('aside');pane.hidden=false;parent.querySelector('.split6').style.gridTemplateColumns=''
  if(pane.querySelector('.round98'))return
  const before=[...pane.children];before.forEach(x=>x.hidden=true)
  const stop=()=>{box.remove();before.forEach(x=>x.hidden=false)}
  const box=add(pane,'div');box.className='round98';box.style.cssText='position:sticky;top:0;background:var(--paper);padding:8px;z-index:3'
  pane.prepend(box);pane.scrollTop=0
  let i=0,right=0
  function draw(){
   box.replaceChildren();button(box,'End review',stop)
   const q=wrong[i];if(!q){add(box,'strong',cards?'Cards complete':right+' / '+i+' correct');return}
   render(q.page);add(box,'p','Q'+(q.i+1)+' · Read the original paper · '+(i+1)+' / '+wrong.length)
   function reveal(v){
    box.replaceChildren();if(v===q.key)right++
    add(box,'b','Q'+(q.i+1)+' · '+(v?'You chose '+v+' · ':'')+'Answer '+q.key)
    button(box,'Next',()=>{i++;draw()});button(box,'End review',stop)
   }
   if(cards)button(box,'Flip card',()=>reveal(''))
   else for(const v of 'ABCD')button(box,v,()=>reveal(v))
  }
  draw()
 }
 if(wrong.length){button(d,'Retry mistakes',()=>round(false));button(d,'Mistake flashcards',()=>round(true))}
 add(d,'h3','Previous attempts')
 for(const a of records.filter(a=>a.end).slice(-10)){
  const s=stats(a.a.map((x,i)=>({kind:!x?'Blank':x==='E'?'Skipped':x===k[i]?'Correct':'Wrong'})))
  line(new Date(a.start).toLocaleString()+' · '+s.score.toFixed(2)+' / 150')
 }
 for(const type of ['Subject','Topic']){
  add(d,'h3',type+' · editorial grouping')
  const group=x=>type==='Subject'?x.topic.split(' · ')[0]:x.topic
  for(const title of new Set(data.map(group))){
   const rows=data.filter(x=>group(x)===title),s=stats(rows)
   line(title+' · '+s.r+'/'+rows.length+' correct · '+s.score.toFixed(2)+' marks')
   const p=add(d,'progress');p.max=rows.length;p.value=s.r
  }
 }
 add(d,'h3','Answer review')
 line('Time estimates measure the interval between response clicks, including reading time. Dashes indicate missing timing.')
 for(const q of data)line('Q'+(q.i+1)+' · '+q.kind+' · '+(q.x||'—')+' → '+q.key+' · p. '+q.page+' · '+(state.times?.[q.i]?state.times[q.i]+'s':'—'))
 d.onclose=()=>d.remove();d.showModal()
}
