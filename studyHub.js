import {printText} from './testReview.js'
const labels=['What I studied','What I missed','Mistakes and lessons','Plan for tomorrow','Self-rating']
const glossary={'revenue':'राजस्व','tax':'कर','empire':'साम्राज्य','dynasty':'राजवंश','emperor':'सम्राट','constitution':'संविधान','parliament':'संसद','assembly':'सभा','revolution':'क्रांति','movement':'आंदोलन','freedom':'स्वतंत्रता','independence':'स्वाधीनता','treaty':'संधि','inscription':'अभिलेख','civilization':'सभ्यता','king':'राजा','kingdom':'राज्य','trade':'व्यापार','agriculture':'कृषि','river':'नदी','forest':'वन','climate':'जलवायु','mineral':'खनिज','mountain':'पर्वत','drought':'सूखा','soil':'मिट्टी','energy':'ऊर्जा','force':'बल','pressure':'दाब','motion':'गति','velocity':'वेग','cell':'कोशिका','tissue':'ऊतक','element':'तत्व','acid':'अम्ल','inflation':'मुद्रास्फीति','population':'जनसंख्या','density':'घनत्व','citizen':'नागरिक','rights':'अधिकार','justice':'न्याय','election':'चुनाव','government':'सरकार','democracy':'लोकतंत्र','law':'कानून','culture':'संस्कृति','ancient':'प्राचीन','modern':'आधुनिक','medieval':'मध्यकालीन'}
const content=n=>(n.lines||[]).map(l=>[l.text,...(l.rows||[]).flat()].filter(Boolean).join(' ')).join('\n')
export function install(o){
 const {dialog,btn,row,add,day,get,read,write,notes,entry,questions,open,launch,goDaily,nav}=o
 if(!document.querySelector('.hubStyle98'))add(document.head,'style',`
 .hub98 .p21-body{display:block;overflow-wrap:anywhere}
 .hub98 input,.hub98 textarea,.hub98 select{font:inherit;background:var(--paper);color:var(--ink);border:1px solid var(--line);padding:10px;border-radius:10px;max-width:100%;min-width:0}
 .hub98 textarea{width:100%;min-height:90px;display:block;resize:vertical;margin-top:6px}
 .hub98 label{display:block;font-weight:600;margin:12px 0}
 .hub98 article{border:1px solid var(--line);border-radius:14px;padding:14px;margin:10px 0;white-space:pre-wrap;overflow-wrap:anywhere}
 .hub98 article button{margin:5px}.hub98 .compare98{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .compare98 article{max-height:54vh;overflow:auto;line-height:1.7}
 .hub98 .p21-row{margin:8px 0}
 @media(max-width:650px){.hub98 .compare98{grid-template-columns:minmax(0,1fr)}.compare98 article{max-height:28vh}}
 `,'hubStyle98')
 function panel(title,description){const [d,b]=dialog(title,description);d.classList.add('hub98');return [d,b]}
 function field(h,label,type='text'){
  const l=add(h,'label',label),x=add(l,type==='area'?'textarea':'input','')
  if(type!=='area')x.type=type
  x.setAttribute('aria-label',label);return x
 }
 function diary(){
  const [d,b]=panel('Study diary','Private to this browser. Changes save as you type.')
  const date=field(b,'Entry date','date');date.value=day()
  const log=read('journal98',{}),r=row(b),status=add(b,'small',''),edit=add(b,'div','')
  const list=add(r,'select','');list.setAttribute('aria-label','Saved dates')
  function menu(){list.replaceChildren(new Option('Saved dates',''));for(const k of Object.keys(log).sort().reverse())list.add(new Option(k,k))}
  list.onchange=()=>{if(list.value){date.value=list.value;draw()}}
  btn(r,'Print month / PDF',()=>{
   const month=date.value.slice(0,7),keys=Object.keys(log).filter(k=>k.startsWith(month)).sort()
   if(!keys.length){status.textContent='No entries for this month.';return}
   printText('Study diary · '+month,keys.flatMap(k=>[k,...log[k].map((v,i)=>labels[i]+' · '+(v||'—'))]))
  })
  function draw(){
   edit.replaceChildren();status.textContent='';const key=date.value;if(!key)return
   const inputs=labels.map((label,i)=>{
    const x=field(edit,label,i===4?'range':'area')
    if(i===4){x.min=1;x.max=5;x.step=1}
    x.value=log[key]?.[i]??(i===4?'3':'');return x
   })
   const value=add(edit,'strong',inputs[4].value+' / 5')
   edit.oninput=()=>{value.textContent=inputs[4].value+' / 5';log[key]=inputs.map(x=>x.value);status.textContent=write('journal98',log)?'Saved · '+key:'Storage full. Print a copy before closing.';menu()}
  }
  date.onchange=draw;menu();draw()
 }
 async function search(){
  const [d,b]=panel('Universal search','Search this device. PDF search reads the text layer of saved Personal library books, one page at a time.')
  const input=field(b,'Search all study material','search'),r=row(b),kind=add(r,'select','')
  for(const v of ['All','Chapters','PYQs','Mistakes','Notes & highlights','Flashcards','Daily MCQs','Diary','Library PDF'])kind.add(new Option(v,v))
  kind.setAttribute('aria-label','Search category')
  const msg=add(b,'p',''),results=add(b,'div','')
  let version=0
  d.addEventListener('close',()=>version++)
  async function run(){
   const id=++version,q=input.value.toLowerCase().trim(),filter=kind.value
   results.replaceChildren();if(q.length<2){msg.textContent='Enter at least two characters.';return}
   msg.textContent='Searching…';let count=0,failed=0
   function hit(group,title,text,action){
    if(count>=80||version!==id||filter!=='All'&&filter!==group)return
    const all=title+' '+text,i=all.toLowerCase().indexOf(q);if(i<0)return
    count++;const card=add(results,'article','');add(card,'strong',group+' · '+title)
    add(card,'p',all.slice(Math.max(0,i-50),i+145))
    if(action)btn(card,'Open',()=>{d.close();action()})
   }
   const need=g=>filter==='All'||filter===g
   if(need('Chapters'))for(const [s,arr] of Object.entries(notes))arr.forEach((n,j)=>hit('Chapters',s+' · '+n.title,content(n),()=>open(s,j)))
   if(need('Notes & highlights'))for(const x of entry())hit('Notes & highlights',x.title,x.text,x.go)
   if(need('Flashcards'))for(const c of get('pe.v4.cards.mine.BPSC',[]))hit('Flashcards',c.group,c.front+' · '+c.answer)
   if(need('Daily MCQs'))for(const [k,items] of Object.entries(window.dailyQuestions||{})){
    const [n,i]=k.split('-').map(Number)
    items.forEach(([t,a],j)=>hit('Daily MCQs','Day '+n+' · '+DAILY28[n]?.[i]?.subject+' · Q'+(j+1),t+' '+a.join(' '),()=>goDaily(n)))
   }
   if(need('Diary'))for(const [k,a] of Object.entries(read('journal98',{})))hit('Diary',k,a.join(' '))
   if(need('PYQs')||need('Mistakes'))for(const x of questions()){
    if(filter==='Mistakes'&&!x.wrong)continue
    hit(filter==='Mistakes'?'Mistakes':'PYQs',x.title+' · '+x.exam,x.text,()=>launch(null,[x]))
    if(count>=80)break
   }
   if(need('Library PDF')||need('Notes & highlights')){
    try{
     const lib=await import('./library9.js')
     await lib.findBooks((title,text,page)=>{
      msg.textContent='Searching '+title+' · '+page
      hit('Library PDF',title+' · p. '+page,text)
     },(title,text)=>hit('Notes & highlights',title,text),()=>id!==version||count>=80,need('Library PDF'))
    }catch{failed++}
   }
   if(id===version)msg.textContent=count+' results'+(count===80?' · refine your search to see more':'')+(failed?' · Some PDFs could not be searched.':'')
  }
  btn(r,'Search',run,'primary');btn(r,'Stop',()=>{version++;msg.textContent='Search stopped.'})
  input.onkeydown=e=>{if(e.key==='Enter')run()};input.focus()
 }
 if(nav){btn(nav,'Study diary',diary);btn(nav,'Universal search',search)}
 return function chapter(tools,s,n,k,h){
  const selected=()=>window.getSelection()?.toString().trim()
  let word=''
  h.addEventListener('mouseup',()=>{if(selected())word=selected()})
  const lookup=()=>{
   const term=(selected()||word).trim().toLowerCase()
   const [,body]=panel('Hindi meaning','Select an English word or double-click it in a chapter.')
   const box=field(body,'English term'),value=add(body,'h2','')
   box.value=term;box.oninput=()=>{const w=box.value.trim().toLowerCase()
    value.textContent=Object.hasOwn(glossary,w)?glossary[w]:'Not in the offline glossary.'
   };box.oninput()
   const link=add(body,'a','Look up online ↗');link.target='_blank';link.rel='noopener noreferrer'
   link.onclick=()=>{link.href='https://translate.google.com/?sl=en&tl=hi&text='+encodeURIComponent(box.value.trim())+'&op=translate'}
  }
  h.addEventListener('dblclick',()=>{if(selected()&&!h.querySelector('[contenteditable=true]'))lookup()})
  btn(tools,'Hindi meaning',lookup)
  btn(tools,'Compare chapters',()=>{
   const [,b]=panel('Compare chapters','Text view · scroll each chapter independently.')
   const grid=add(b,'div','','compare98')
   const arr=Object.entries(notes).flatMap(([s,a])=>a.map(x=>[s+' · '+x.title,x]))
   for(const offset of [0,1]){
    const col=add(grid,'div',''),pick=add(col,'select',''),body=add(col,'article','')
    pick.setAttribute('aria-label','Chapter '+(offset+1))
    arr.forEach(([title,x],i)=>pick.add(new Option(title,i)))
    pick.selectedIndex=(arr.findIndex(a=>a[1]===n)+offset)%arr.length
    pick.onchange=()=>{body.textContent=content(arr[pick.selectedIndex][1]);body.scrollTop=0};pick.onchange()
   }
  })
  btn(tools,'Photo notes',()=>{
   const [,b]=panel('Handwritten notes',s+' · '+n.title+' · Compressed photos on this browser only.')
   const input=field(b,'Add photo','file');input.accept='image/*'
   const msg=add(b,'p',''),out=add(b,'div',''),key='photo98:'+k
   const photos=read(key,[])
   function draw(){out.replaceChildren();photos.forEach((src,i)=>{
    const image=add(out,'img','');image.alt='Note '+(i+1);image.style.width='100%';image.src=src
    btn(out,'Remove photo '+(i+1),()=>{if(confirm('Remove this photo?')){photos.splice(i,1);if(write(key,photos))draw();else msg.textContent='Could not save changes.'}})
   })}
   input.onchange=async()=>{
    try{
     const x=await createImageBitmap(input.files[0]),c=document.createElement('canvas'),scale=Math.min(1,1440/Math.max(x.width,x.height))
     c.width=x.width*scale;c.height=x.height*scale;c.getContext('2d').drawImage(x,0,0,c.width,c.height);x.close()
     const src=c.toDataURL('image/jpeg',.78)
     if(src.length>620000||!write(key,[...photos,src])){msg.textContent='Not saved. Crop the image or free browser space.';return}
     photos.push(src);draw();msg.textContent='Saved locally.'
    }catch{msg.textContent='Choose a supported photo.'}
   };draw()
  })
 }
}
