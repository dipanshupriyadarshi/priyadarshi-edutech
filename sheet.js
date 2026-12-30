// Template coordinates in a 900 x 1200 printable area.
function point(i,j){return [Math.floor(i/50)*300+78+j*46,40+i%50*23]}
export function printSheet(name){
 const w=window.open('','_blank');if(!w)return alert('Allow a print window to continue.')
 const doc=w.document;doc.title=name
 const canvas=doc.createElement('canvas');canvas.width=1800;canvas.height=2400
 const g=canvas.getContext('2d');g.scale(2,2);g.fillStyle='white';g.fillRect(0,0,900,1200)
 g.fillStyle='#111';g.font='15px sans-serif';g.textAlign='center'
 for(let i=0;i<150;i++){
  const [x,y]=point(i,0);g.fillText(i+1,x-42,y+5)
  for(let j=0;j<5;j++){
   const [u]=point(i,j);if(i%50===0)g.fillText('ABCDE'[j],u,21)
   g.beginPath();g.arc(u,y,8,0,2*Math.PI);g.stroke()
  }
 }
 for(const x of [8,892])for(const y of [8,1192])g.fillRect(x-6,y-6,12,12)
 g.fillText('Priyadarshi Edutech · '+name+' · Fill one circle per row in black. Mark E to skip.',450,1194)
 const style=doc.createElement('style');style.textContent='@page{size:A4 portrait;margin:10mm}body{margin:0}canvas{display:block;width:100%;max-height:275mm}';doc.head.append(style)
 doc.body.append(canvas);w.print()
}
export async function scan(parent,file,apply){
 const d=document.createElement('dialog');parent.append(d)
 d.style.cssText='max-width:95vw;width:610px;max-height:94dvh;overflow:auto;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:14px'
 function el(tag,text){const e=document.createElement(tag);e.textContent=text;d.append(e);return e}
 el('button','Cancel').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()
 const label=el('p','Loading photo…'),canvas=el('canvas','')
 canvas.style.cssText='width:100%;height:auto;cursor:crosshair'
 let image
 try{image=await createImageBitmap(file)}catch{label.textContent='Choose a clear JPEG or PNG.';return}
 const scale=Math.min(1,2200/Math.max(image.width,image.height));canvas.width=image.width*scale;canvas.height=image.height*scale
 const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0,canvas.width,canvas.height);image.close()
 const points=[],corners=['top left','top right','bottom right','bottom left']
 function ask(){label.textContent='Use a straight-on photo of this app’s blank template after filling. Tap the centre of the '+corners[points.length]+' black square.'}
 ask()
 canvas.onclick=e=>{
  const b=canvas.getBoundingClientRect();points.push([(e.clientX-b.left)*canvas.width/b.width,(e.clientY-b.top)*canvas.height/b.height])
  if(points.length<4)return ask()
  canvas.onclick=null
  const [a,b1,c,d1]=points
  const answers=[]
  const r=Math.max(1,Math.round(Math.hypot(a[0]-b1[0],a[1]-b1[1])*3/884))
  for(let i=0;i<150;i++){
   let marks=''
   for(let j=0;j<5;j++){
    const [x,y]=point(i,j),u=(x-8)/884,v=(y-8)/1184
    const [cx,cy]=[0,1].map(k=>Math.round((1-v)*((1-u)*a[k]+u*b1[k])+v*((1-u)*d1[k]+u*c[k])))
    const data=g.getImageData(cx-r,cy-r,2*r+1,2*r+1).data
    let dark=0;for(let z=0;z<data.length;z+=4)if(data[z+3]&&data[z]+data[z+1]+data[z+2]<390)dark++
    if(dark>data.length/8)marks+='ABCDE'[j]
   }
   answers.push(marks.length===1?marks:'')
  }
  canvas.hidden=true
  label.textContent='Experimental scan · '+answers.filter(Boolean).length+' single marks. Check every row before saving. Blank or multiple marks count as blank.'
  const grid=el('div','');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:6px'
  answers.forEach((value,i)=>{
   const l=document.createElement('label');l.textContent=i+1+' ';grid.append(l)
   const s=document.createElement('select');l.append(s)
   for(const x of ['','A','B','C','D','E'])s.add(new Option(x||'—',x))
   s.value=value;s.onchange=()=>answers[i]=s.value
  })
  el('button','Save as new attempt and score').onclick=()=>{if(confirm('Save the reviewed answers as a new finished attempt?')){d.close();apply(answers)}}
 }
}
