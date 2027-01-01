// Road to Success • isolated presentation. Never write to the study record.
const cities=['Patna','Rajgir','Nalanda','Sasaram','Vaishali','Muzaffarpur','Darbhanga','Bhagalpur','Bodh Gaya','Vishnupad Temple, Gaya','BIPARD'];
// Keep the original finish and last three milestones. Bhagalpur is a midway stop.
const marks=[0,15000,30000,45000,60000,75000,90000,97500,105000,120000,135000];
function route(total){
 const level=marks.filter(n=>n<=total).length-1;
 const finish=level===marks.length-1;
 const span=finish?1:marks[level+1]-marks[level];
 return {level,finish,span,earned:finish?span:total-marks[level]};
}
const finishCount=marks[marks.length-1],fmt=n=>n.toLocaleString('en-IN'),dayMs=86400000;
function dayStamp(s){
 if(!/^\d{4}-\d\d-\d\d$/.test(s))return NaN;
 const v=Date.parse(s);
 return Number.isFinite(v)&&new Date(v).toISOString().startsWith(s)?v/dayMs:NaN
}
function studyPlan(state,date,goal,p,reserve){
 const now=dayStamp(date),end=dayStamp(goal),days=end-now;
 const remain=Math.max(0,finishCount-p.total);
 let week=0;
 for(const [k,d] of Object.entries(state.days||{})){
  const age=now-dayStamp(k);
  if(age>=1&&age<=7)week+=Math.max(0,(d.archive?.attempted||0)-(d.archive?.mastery?.['BPSC Mock Test']?.n||0))+Object.keys(d.q||{}).filter(id=>!id.startsWith('daily-test:')).length;
 }
 const pace=week/7,studyDays=days-reserve;
 const need=studyDays>0?Math.ceil(remain/studyDays):null;
 const eta=pace&&remain?new Date((now+Math.ceil(remain/pace)-1)*dayMs).toISOString().slice(0,10):'';
 return {remain,days,studyDays,need,eta,pace,buffer:studyDays*500-remain}
}
// Schematic, with separated Gaya stops for touch access.
const stops=[[140,133],[193,174],[266,197],[54,232],[83,93],[157,63],[250,53],[410,139],[145,264],[250,268],[384,239]];
function drawRoute(get,p,selected){
 const {level,finish,earned,span}=route(p.total);
 const a=stops[level],b=stops[level+1]||a;
 const pos=a.map((n,i)=>n+(b[i]-n)*earned/span);
 const map=get('#map'),coords=points=>points.map(v=>v.join(',')).join(' ');
 map.innerHTML='<svg viewBox="0 0 470 314" aria-hidden="true"><path fill="#163f4a" stroke="#47767b" stroke-width="2" d="M18 84L46 16 95 46 126 28 183 41 238 15 303 34 350 24 382 47 456 40 439 107 463 140 415 179 425 260 351 266 315 243 277 290 185 288 133 304 112 272 29 267 12 214 38 173 9 144Z"/><path stroke="#328db4" stroke-width="9" fill="none" d="M12 145 Q88 108 160 142 T303 147 T460 133"/><polyline fill="none" stroke="#9cb8c6" stroke-width="3" stroke-dasharray="5 6" points="'+coords(stops)+'"/><polyline fill="none" stroke="#5eecd1" stroke-width="5" points="'+coords([...stops.slice(0,level+1),pos])+'"/><circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="22" stroke="#ffdb7a" fill="#ffc55c38" stroke-width="3"/></svg>';
 stops.forEach(([x,y],i)=>{
  const button=document.createElement('button');button.textContent=i+1;button.title=cities[i];button.setAttribute('aria-label','View '+cities[i]);
  button.style.left=x/4.7+'%';button.style.top=y/3.14+'%';
  button.className=i<=level?'earned':'';
  button.onclick=()=>pick(i);map.append(button)
 });
 const list=get('ol');list.replaceChildren();
 cities.forEach((name,i)=>{
  const li=document.createElement('li'),button=document.createElement('button');
  button.textContent=(i<=level?'✓ ':'')+(i+1)+'. '+name;button.onclick=()=>pick(i);li.append(button);list.append(li)
 });
 function pick(i){
  for(const parent of [map,list])parent.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
  const left=Math.max(0,marks[i]-p.total);
  get('#pin').textContent=cities[i]+' · '+fmt(marks[i]/10)+' km · '+(left?fmt(left)+' PYQs remaining · '+Math.ceil(left/500)+' days at 500/day':'Reached');
  get('#pin').dataset.index=i
 }
 pick(Number.isInteger(selected)?selected:finish?level:level+1)
}
const garage='pe.road.v1', clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
function progress(state,date){
 let target=0,total=0,run=0,best=0,prev,today=0,right=0,check=0;
 const days=state.days||{};
 for(const k of Object.keys(days).sort()){
  if(k>date)continue;
  const d=days[k],a=d.archive||{};
  total+=Math.max(0,(a.attempted||0)-(a.mastery?.['BPSC Mock Test']?.n||0));
  for(const [id,v] of Object.entries(d.q||{})){
   if(id.startsWith('daily-test:'))continue;
   total++;
   if(k===date){today++;right+=v&1}
  }
  if(d.qualified){
   const gap=(Date.parse(k)-Date.parse(prev))/86400000;
   run=(gap===1||gap===2&&state.frozen?.includes(new Date(Date.parse(k)-86400000).toISOString().slice(0,10)))?run+1:1;
   best=Math.max(run,best);prev=k;
  }
 }
 const plan=state.arena?.plan;
 if(plan?.date===date)for(const t of Object.values(plan.subjects||{})){
  const ids=Array.isArray(t.ids)?t.ids:[];
  check+=ids.filter(id=>typeof t.answers?.[id]==='boolean').length;target+=ids.length
 }
 const mocks=new Set(Object.keys(state.bosses||{}).map(x=>x.slice(-10)));
 for(const [k,d] of Object.entries(days))if(k<=date&&Object.values(d.tests||{}).some(t=>t.total===50&&t.attempted===50)){
  const day=new Date(k+'T00:00:00Z');day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);mocks.add(day.toISOString().slice(0,10))
 }
 const {level}=route(total);
 return {total,today,right,check,target,nitro:today>0&&right/today>=.9,best,level,boost:today>0&&right/today>.8,mocks:mocks.size,fuel:target?Math.floor(100*check/target):0};
}
function repairs(date){
 if(typeof BANK==='undefined'||typeof key!=='function')return 0;
 const records=read('pe.v21.attempts'),groups=new Map(),cut=new Date(Date.parse(date)-29*86400000).toISOString().slice(0,10);
 for(const q of BANK){
  const a=records[key(q)],f=a?.first117?.find?.(x=>x.slice(0,10)>=cut&&x.slice(0,10)<=date);
  if(!f)continue;
  const id=q.subject+' '+q.topic,g=groups.get(id)||[0,0,0];
  g[0]++;g[1]+=Number(f.endsWith('+'));g[2]+=Number(!!a.lastRight);groups.set(id,g);
 }
 return [...groups.values()].filter(([n,r,last])=>n>=10&&r/n<.6&&last>r).length
}
// Perspective renderer, one dynamic triangle buffer per frame. The 2D road stays available on low-power devices.
function highway(surface){
 const gl=surface.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);gl.deleteShader(s)
 }
 shader(gl.VERTEX_SHADER,`attribute vec3 pos;attribute vec3 rgb;uniform vec3 camera;uniform float bend;varying vec3 color;
 void main(){
 float z=pos.z;
 float x=pos.x+max(0.,z-10.)*bend*sin(z*.021)-camera.z;
 gl_Position=vec4(x*camera.x,(pos.y-camera.y)*1.84+.22*z,.999*z-.25,z);
 color=rgb;}`);
 shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 color;uniform vec3 fog;uniform float light;
 void main(){vec3 c=color*mix(light,1.,step(1.01,max(color.x,max(color.y,color.z))));
 gl_FragColor=vec4(mix(c,fog,smoothstep(33.,145.,1./gl_FragCoord.w)),1.);}`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Highway shaders');
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 for(const [name,offset] of [['pos',0],['rgb',12]]){
  const k=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,3,gl.FLOAT,false,24,offset)
 }
 const loc=name=>gl.getUniformLocation(program,name),cam=loc('camera'),fog=loc('fog'),bend=loc('bend'),light=loc('light');
 const data=new Float32Array(360000),cache=new Map();let n=0;
 function tint(hex){if(!cache.has(hex))cache.set(hex,[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255));return cache.get(hex)}
 function tri(a,b,c,color,s){
  const v=tint(color);
  for(const p of [a,b,c]){data[n++]=p[0];data[n++]=p[1];data[n++]=p[2];data[n++]=v[0]*s;data[n++]=v[1]*s;data[n++]=v[2]*s}
 }
 function quad(a,b,c,d,col,s=1){tri(a,b,c,col,s);tri(c,d,a,col,s)}
 function rings(x,y,z,w,h,d,top,col,s=1){
  const a=[x-w,y,z-d],b=[x+w,y,z-d],c=[x+w,y,z+d],e=[x-w,y,z+d];
  const f=[x-top,y+h,z-d],g=[x+top,y+h,z-d],i=[x+top,y+h,z+d],j=[x-top,y+h,z+d];
  quad(a,b,g,f,col,s*.84);quad(b,c,i,g,col,s*.62);quad(a,e,j,f,col,s*.97);quad(f,g,i,j,col,s*1.12)
 }
 function block(x,y,z,w,h,d,col,s=1){rings(x,y,z,w,h,d,w,col,s)}
 function deck(a,b,z,d,y,col){quad([a,y,z],[b,y,z],[b,y,d],[a,y,d],col)}
 function car(x,z,col,kind,hero,t,kit,upgrade){
  const suv=kind===2,sport=kind===1||kind===3,w=suv?1.05:1,h=suv?1.05:sport?.73:.86,roof=suv?.78:sport?.48:.61;
  deck(x-w-.14,x+w+.14,z-.29,z+4.36,.024,'#161f2b');
  rings(x,.21,z+2,w*.94,h-.21,2,w,col);
  rings(x,h,z+1.93,w*.94,roof,suv?1.57:1.25,w*.75,'#243e59');
  block(x,h+roof,z+1.93,w*.76,.056,suv?1.58:1.26,col);
  block(x,h+.04,z+(suv?.35:.67),w*.88,.06,.026,'#7090a2');
  block(x,.23,z-.015,w*.97,.14,.028,'#131d29');
  block(x,h-.28,z-.02,w*.99,.205,.03,'#131d29');
  if(hero&&kit.stripe)deck(x-.14,x+.14,z+.69,z+3.17,h+roof+.06,'#172335');
  for(const s of [-1,1]){
   const sx=x+s*w;
   block(sx,h+.11,z+2.9,.16,.11,.08,col);
   block(x+s*w*.687,h-.2,z-.06,.266,.077,.027,'#ff201d',1.5);
   block(x+s*w*.687,h-.16,z-.09,.238,.025,.018,'#ff9c62',1.6);
   block(x+s*.68,.263,z-.06,.124,.054,.042,'#b1c6d8');
   for(const axle of [z+.64,z+3.36]){
    const spoke=(a,r,off)=>[sx+off*s,.34+Math.sin(a)*r,axle+Math.cos(a)*r];
    const count=hero?16:8;
    for(let i=0;i<count;i++){
     const a=i*Math.PI*2/count+t/.34,b=a+Math.PI*2/count;
     quad(spoke(a,.34,-.22),spoke(a,.34,.05),spoke(b,.34,.05),spoke(b,.34,-.22),'#0a1018');
     tri(spoke(a,.34,.05),spoke(b,.34,.05),spoke(0,0,.05),'#0d1522',1);
     if(hero)tri(spoke(a,.24,.06),spoke(b,.24,.06),spoke(0,0,.06),i%2?kit.rims:'#243245',1)
    }
   }
  }
  block(x,.39,z-.082,.27,.14,.028,'#fff3c7');
  if(sport||upgrade)block(x,h+.055,z+.16,w+.12,.054,.136,upgrade?'#ffcf62':'#111f2c')
 }
 return {
  destroy(){gl.deleteBuffer(buf);gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()},
  draw(w,h,t,lane,paint,level,upgrade,night,rain,kit){
   if(gl.isContextLost())return false;
   n=0;gl.viewport(0,0,surface.width,surface.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3f(cam,Math.min(1.29,1.84*h/w),kit.cockpit?1.44:2.32,lane*(kit.cockpit?2.45:.72));
   gl.uniform1f(bend,.32*Math.sin(t*.007+level*.64));
   gl.uniform3fv(fog,night?[.13,.21,.34]:rain?[.54,.66,.72]:[.64,.76,.79]);gl.uniform1f(light,night?.44:rain?.78:1);
   for(let i=0;i<52;i++){
    const z=i*3-t%3,d=z+3,k=i+Math.floor(t/3),water=(Math.floor(k/24)+level)%4===1;
    deck(-600,600,z,d,-.09,water?'#3d95a9':k%2?'#638d49':'#69974d');
    deck(-6,6,z,d,0,k%2?'#e95442':'#fff1d4');
    deck(-5.65,5.65,z,d,.004,rain?'#496070':k%2?'#34404f':'#364350');
    for(const s of [-1,1]){
     deck(s*5.36,s*5.47,z,d,.009,'#f4eed8');
     if(k%3===0)deck(s*1.74,s*1.85,z,d,.01,'#fff8df');
     if(water||k%5===0)block(s*6.14,0,d,.08,1,.09,'#b5c7c9');
     if(water)block(s*6.14,.8,z+1.5,.13,.25,1.52,'#dce2e1');
     if(!water&&k%3===0){
      const x=s*(9+k%7),size=1.4+k%4*.28;
      block(x,0,d,.19,2,.19,'#674c39');rings(x,1.4,d,size,3.4,1.24,.23,'#236245');rings(x,3,d,size*.82,2.8,1,.12,'#4a9554')
     }
     if(k%6===0){
      block(s*6.6,0,d,.06,5,.07,'#526679');block(s*5.95,5,d,.72,.08,.09,'#4e5863');
      block(s*5.35,4.9,d,.3,.07,.14,'#ffe3a3',night?1.7:1)
     }
    }
    if(k%43===22){
     for(const s of [-1,1])block(s*6.45,0,d,.38,6.7,.65,'#a7afb1');
     block(0,6.42,d,12,.82,2,'#c2ccd2');block(0,5.14,d-.6,2.3,1.26,.08,'#076a5c');
     for(const x of [-1.4,0,1.4]){block(x,5.38,d-.7,.048,.66,.02,'#f4fcfa');tri([x-.25,5.83,d-.74],[x+.25,5.83,d-.74],[x,6.2,d-.74],'#ffffff',1)}
    }
   }
   if(night){
    const offset=lane*2.45;
    for(const s of [-1,1]){
     quad([offset+s*.6,.032,8.7],[offset+s*1.08,.032,8.7],[offset+s*3.2,.032,24],[offset,.032,24],'#9ba492',.95)
    }
   }
   if(kit.race){for(const [x,z,,kind,col] of kit.refs)car(x,z,col,kind,false,t,kit,false)}
   else for(const [i,x] of [-3.6,3.6,0].entries()){
    const z=10+((i*22+9-t*(.26+.05*i))%77+77)%77;
    if(z<16&&Math.abs(x-lane*2.45)<2.3)continue;
    car(x,z,['#75a3cb','#e5aa40','#dddeda'][i],i,false,t,kit,false)
   }
   if(!kit.cockpit)car(lane*2.45,5.35,paint,kit.model,true,t,kit,upgrade);
   if(n>data.length)return false;
   gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,n),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,n/6);return true
  }
 }
}

const places=['Gandhi Maidan','Glass Bridge','Nalanda University','Sher Shah Suri Tomb','Ashoka Pillar','Litchi Garden','Raj Fort','Vikramshila','Mahabodhi Temple','Vishnupad Temple','BIPARD'];
function arrival(get,i,name,reduced){
 const box=get('#arrival');
 box.replaceChildren();
 const stage=document.createElement('div');stage.className='stage';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 let art='',stone=['#fff0c0','#b6f3ee','#d88050','#e2ad68','#fae2aa','#659355','#f5d59d','#c58058','#e5b469','#ddb38b','#f6e4bd'][i];
 function tower(x,y,w,h){
  let a=rect(x,y,w,h,stone)+rect(x-3,y,w+6,4,'#713f39');
  for(let j=x+7;j<x+w-6;j+=14)a+=rect(j,y+9,6,h-9,'#472e3d');
  return a
 }
 if(i===0||i===4){
  art=rect(193,55,14,95,stone)+rect(172,145,56,7,stone)+rect(183,51,34,8,stone);
  if(i===4)for(let x=189;x<=211;x+=11)art+=circle(x,45,7,stone);
  else art+='<path fill="#f29f42" d="M200 16l62 7-5 12-57-6Z"/><path fill="white" d="M200 29l57 6-4 12-53-6Z"/>'+rect(199,16,2,40,stone)
 }else if(i===1){
  art='<path stroke="#e1fafa" fill="none" stroke-width="3" d="M38 48 Q200 160 362 48M38 124H362"/>';
  for(let x=40;x<=360;x+=20)art+=rect(x,103-(x-200)**2/470,2,21+(x-200)**2/470,stone);
  art+=rect(42,48,8,108,stone)+rect(350,48,8,108,stone)
 }else if(i===5){
  for(let x=90;x<=330;x+=56){art+=rect(x-4,98,8,56,'#623d2a')+circle(x,90,38,stone);for(let j=0;j<12;j++)art+=circle(x+Math.cos(j*3)*j*2,90+Math.sin(j*3)*24,4,'#c42b45')}
 }else if(i===8||i===9){
  for(const x of [145,200,255]){
   const n=x===200?13:6;for(let k=0;k<n;k++)art+=rect(x-27+k*1.6,136-k*8,54-k*3.2,7,stone);
   art+=circle(x,136-n*8,5,'#ffd052')+rect(x-7,118,14,32,'#522c32')
  }
 }else if(i===2||i===7){
  for(let j=0;j<6;j++)art+=tower(88+j*15,134-j*12,224-j*30,14);
  art+=tower(i===2?165:115,47,58,28)
 }else{
  for(const x of [96,200,304]){
   if(i!==10)art+=circle(x,x===200?80:98,x===200?41:24,stone);
   art+=tower(x-39,x===200?80:98,78,x===200?70:52)
  }
  art+=tower(70,111,260,39);
  if(i===10)art+=rect(129,72,142,29,'#172f45')+'<text x="200" y="93" text-anchor="middle" fill="#ffdf90" font-size="19" font-weight="bold">BIPARD</text>'+rect(180,112,40,38,'#192636')
 }
 stage.innerHTML='<svg viewBox="0 0 400 190" aria-hidden="true">'+circle(295,51,27,'#ffdb88')+'<path fill="#597582" d="M0 70L70 119 133 59 269 140 321 84 400 119V170H0Z"/>'+rect(0,148,400,42,'#18423f')+'<g class="rise">'+art+'</g><path fill="#33394c" d="M180 150h40l70 40H110Z"/><g class="entry">'+rect(184,162,32,12,'#fb6046')+rect(189,156,22,8,'#263644')+rect(187,166,6,3,'#ffdc8b')+rect(207,166,6,3,'#ffdc8b')+'</g></svg>';
 if(!reduced&&i===10)for(let n=0;n<36;n++){
  const flower=document.createElement('span');flower.textContent='✿';flower.style.cssText='left:'+n*37%100+'%;animation-delay:'+n*.075+'s;color:'+['#ffd56a','#ffc2d9','#fff'][n%3];stage.append(flower)
 }
 const title=document.createElement('h3');title.textContent=i===10?'Mission accomplished · Welcome to BIPARD, '+(name||'Aspirant'):cities[i]+' · '+places[i];
 box.append(stage,title);
 if(i===10){const line=document.createElement('p');line.textContent='From Aspirant to Officer · रुक जाना नहीं · Virtual journey completed';box.append(line)}
}

// Use the existing question engine for every drive challenge.
function missionStats(state,date,p){
 const allowed=window.PriyadarshiV21?.canReview;
 const skip=new Set(["G07-009","G07-057","G08-059","G08-076","G08-110","G08-111","G08-118","G08-120","G08-122","G08-123","G08-134","G09-008","G09-011","G09-015","G09-019","G09-048","G09-053","G09-062"]);
 const bank=allowed&&typeof BANK!=='undefined'&&typeof key==='function'?
 [...new Map(BANK.filter(q=>!skip.has(q.id)&&allowed(key(q))).map(q=>[key(q),q])).values()]:[];
 const attempts=read('pe.v21.attempts'),queue=read('pe.v2.review'),master=read('pe.v2.mastery117');
 const sessions=read('pe.v21.sessions'),tests=Array.isArray(sessions)?sessions.filter(x=>x.n>=50&&x.date<=date).slice(-5):[];
 const groups=new Map(),due=[],miss=[],fresh=[],rest=[];
 let count=0,answers=0,right=0,timed=0,sec=0,tracked=0,complete=0;
 const today=dayStamp(date);
 for(const q of bank){
  const id=key(q),a=attempts[id],r=queue[id];
  if(r||master[id])tracked++;
  if(!r&&master[id])complete++;
  if(r?.due<=date)due.push(q);
  if(!a?.n){fresh.push(q);continue}
  count++;answers+=a.n;right+=a.r;timed+=a.timed||0;sec+=a.sec||0;
  if(a.n-a.r>=2&&!a.lastRight)miss.push(q);
  rest.push(q);
  const first=a.first117?.find(x=>{const age=today-dayStamp(x.slice(0,10));return age>=0&&age<30});
  if(!first)continue;
  const title=q.subject+' · '+(q.topic||'General'),g=groups.get(title)||{title,n:0,ok:0,items:[]};
  g.n++;g.ok+=Number(first.endsWith('+'));if(first.endsWith('-'))g.items.push(q);groups.set(title,g)
 }
 const weak=[...groups.values()].filter(g=>g.n>=10&&g.ok/g.n<.6).sort((a,b)=>a.ok/a.n-b.ok/b.n)[0];
 const days=state.days||{},yesterday=new Date((today-1)*dayMs).toISOString().slice(0,10);
 const prior=progress({days:{[yesterday]:days[yesterday]||{}}},yesterday).today;
 let active=0;
 for(const [k,d] of Object.entries(days))if(today-dayStamp(k)>=0&&today-dayStamp(k)<7&&d.qualified)active++;
 const marks=[
 ['Coverage',25,bank.length?count/bank.length:null],
 ['Accuracy',25,answers?right/answers:null],
 ['Mastery',20,tracked?complete/tracked:null],
 ['Mock accuracy',15,tests.length?tests.reduce((a,b)=>a+b.r,0)/tests.reduce((a,b)=>a+b.n,0):null],
 ['Consistency',10,answers?active/7:null],
 ['Pace',5,timed>=10&&sec>0?Math.min(1,48*timed/sec):null]
 ];
 const weight=marks.reduce((a,[,w,r])=>a+(r==null?0:w),0);
 const score=weight&&count>=30&&tests.length?Math.round(100*marks.reduce((a,[,w,r])=>a+w*(r||0),0)/weight):null;
 const sunday=new Date(date+'T00:00:00Z').getUTCDay()===0;
 let seed=today,all=[...fresh,...rest];
 for(let i=0;i<Math.min(120,all.length);i++){
  seed=seed*16807%2147483647;
  const k=i+Math.floor((all.length-i)*seed/2147483647);
  [all[i],all[k]]=[all[k],all[i]]
 }
 const tasks=[];
 function offer(label,items,size,mins=0){
  const qs=items.slice(0,size);
  if(qs.length)tasks.push({label,qs,mins})
 }
 if(sunday&&all.length>=50&&!tests.some(t=>t.date===date))offer('Sunday boss',all,50,40);
 offer('Revision stop',due,20);
 offer('Speed breaker',miss,10);
 if(weak)offer('Weak topic',weak.items,10);
 if(days[yesterday]&&prior<500)offer('Comeback',all.slice(50),Math.min(20,500-prior));
 offer('Rapid fire',all,10,8);
 offer('Fuel stop',all.slice(10),10);
 if(all.length>=50&&!sunday)offer('Weekly mock',all,50,40);
 const recent=Object.entries(days[date]?.q||{}).filter(([k])=>!k.startsWith('daily-test:'));
 let chain=0;
 for(const [,v] of recent)chain=v&1?chain+1:0;
 return {prior,weak,marks,score,weight,count,active,tasks,due:due.length,chain,tests:tests.length,hasPrior:!!days[yesterday]}
}
function scoreLabel(s){
 if(!s.count)return 'Awaiting practice';
 if(s.score==null)return 'Building evidence · '+s.count+' distinct PYQs · '+s.tests+' mocks. Needs 30 PYQs and one submitted mock of 50+ questions.';
 return (s.count<100||s.tests<3||s.weight<100?'Provisional · ':'')+s.score+'/100 · '+s.count+' distinct PYQs · '+s.tests+' mocks · '+s.weight+'% of weights available'
}
export function studyIndicator(){
 const date=localDate(),state=read('priyadarshiMissionBPSC.v1'),p=progress(state,date);
 return {label:scoreLabel(missionStats(state,date,p)),daily:assignedLabel(p)}
}
function assignedLabel(p){return p.target?'Daily Challenge · '+p.check+'/'+p.target+(p.check===p.target?' · Complete':''):'Open Mission Arena for today’s assignment'}
function rivals(p,stats){
 // Green compares assigned work. White compares total distance with yesterday.
 const refs=[];
 if(p.target)refs.push([-3.62,5.35+26*(1-p.check/p.target),0,0,'#31ee9a']);
 if(stats.hasPrior)refs.push([3.62,5.35+Math.max(-2.5,26*(stats.prior-p.today)/Math.max(1,p.today,stats.prior)),0,1,'#f8faff']);
 return refs
}
function racers(get,p,stats){
 const goal=p.target,prior=stats.prior,max=Math.max(goal,p.today,prior,1);
 get('#raceText').textContent=assignedLabel(p)+(goal&&p.check<goal?' · '+fmt(goal-p.check)+' remaining':'')+
 (stats.hasPrior?' · All practice '+(p.today>=prior?'+':'')+fmt(p.today-prior)+' vs yesterday':' · No record yesterday');
 const lanes=get('#lanes');lanes.replaceChildren();
 for(const [label,n,color] of [['Assigned',p.check,'#ff735e'],['Target',goal,'#52e6b0'],['All today',p.today,'#ffbf68'],['Yesterday',prior,'#eef6ff']]){
  const row=document.createElement('div');row.className='track';
  row.innerHTML='<span>'+label+'</span><div><i></i></div><b>'+fmt(n)+'</b>';
  const car=row.querySelector('i');car.style.color=color;car.style.left='calc('+n/max*100+'% - '+n/max*32+'px)';lanes.append(row)
 }
}
function adviser(get,stats,p,exit){
 const out=get('#ratings');out.replaceChildren();
 for(const [label,w,v] of stats.marks){
  const row=document.createElement('div');row.className='rating';
  row.innerHTML='<span>'+label+' · '+w+'%</span><progress max="100" value="'+Math.round((v||0)*100)+'"></progress><b>'+(v==null?'—':Math.round(v*100)+'%')+'</b>';out.append(row)
 }
 get('#score').textContent=scoreLabel(stats);
 const weak=stats.weak;
 get('#coach').textContent=[stats.due?stats.due+(stats.due===1?' review due.':' reviews due.'):'',weak?'Focus on '+weak.title+' ('+weak.ok+'/'+weak.n+' first answers correct).':'Weak topics appear after 10 distinct answers in a topic.',stats.active+' of 7 daily targets complete.',stats.tests?'':'Take a 50-question mock for mock accuracy.'].filter(Boolean).join(' ');
 const buttons=get('#runs');buttons.replaceChildren();
 for(const task of stats.tasks){
  const button=document.createElement('button');
  button.textContent=task.label+' · '+task.qs.length+(task.mins?' / '+task.mins+' min':'');
  if(!buttons.children.length)button.className='primary';
  button.onclick=async()=>{
   if(typeof begin!=='function')return;
   if(typeof session!=='undefined'&&session?.ids?.length&&!session.done&&!confirm('Replace the unfinished session? Your saved question history stays available.'))return;
   await exit();
   begin(task.mins?'test':'practice',task.qs,task.mins,1/3,false);window.scrollTo(0,0)
  };buttons.append(button)
 }
 if(!stats.tasks.length)buttons.textContent='Open Mission Arena to start practice.';
 get('#chain').textContent='Correct streak today · '+stats.chain+(stats.chain>=20?' · Nitro unlocked':' / 20 for nitro')
}

const style=`
:host{display:block;order:-1;min-width:0;color:#edf6ff;font:14px/1.45 system-ui,sans-serif;--gold:#ffda87}
*{box-sizing:border-box}article{overflow:hidden;background:#0c1d32;border:1px solid #30455c;border-radius:19px;box-shadow:0 10px 26px #06101e20}
header,footer,.row,.tools{display:flex;align-items:center;flex-wrap:wrap;gap:9px}
header,footer,.info,details{padding:15px clamp(14px,2vw,28px)} header,.row{justify-content:space-between}
small,label{font-size:11px;letter-spacing:1.5px;font-weight:750;color:var(--gold);text-transform:uppercase}
h2{font-size:clamp(19px,2vw,27px);margin:1px 0;line-height:1.18}button,select{background:#19334e;border:1px solid #46647d;border-radius:10px;color:white;font:600 13px system-ui;padding:9px 13px;min-height:42px;cursor:pointer;touch-action:manipulation}
button:hover,select:hover{border-color:var(--gold)}button:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #61e6ef}
.primary{background:var(--gold);color:#101f34;border-color:transparent} .scene{position:relative;background:#172d48}
canvas{display:block;width:100%;height:clamp(265px,24vw,410px)}
.hud,.speed{position:absolute;bottom:12px;background:#09182de8;border:1px solid #ffffff38;border-radius:14px;padding:9px 14px;box-shadow:0 4px 16px #09172933}
.hud{left:14px}.speed{right:14px;text-align:right}strong{font-size:21px;font-variant-numeric:tabular-nums}
.hud span,.speed span{display:block;font-size:11px;color:#c3d9ea}
progress{display:block;accent-color:#55e2cc;width:100%;height:10px;margin:8px 0}
.info{background:#122840}.row span,p,li{color:#c4d7e9;font-size:13px}footer{padding-block:12px}footer .primary{margin-left:auto}
summary{cursor:pointer;font-weight:700;color:var(--gold)}details{border-top:1px solid #32475e}ol{display:grid;grid-template-columns:repeat(auto-fit,minmax(137px,1fr));padding:0;gap:6px;list-style:none}
li{padding:9px;background:#172e48;border-radius:8px}li.current{color:#ffda87;border:1px solid}li.done{color:#66e3ce}
:host(:fullscreen),:host(.wide){background:#081a30;overflow:auto;overscroll-behavior:contain}
:host(.wide){position:fixed;inset:0;z-index:2147483646}
:host(:fullscreen) canvas,:host(.wide) canvas{height:clamp(265px,55dvh,820px)}
@media(max-width:620px){header{gap:12px}.hud,.speed{padding:5px 8px;bottom:auto;top:7px}.hud{left:5px}.speed{right:5px}strong{font-size:16px}button,select{padding:7px 10px}footer .primary{margin:0;flex:1}canvas{height:293px}.info{padding-block:11px}.row{gap:4px}}

.instruments{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(148px,100%),1fr));gap:1px;background:#294158}
.instruments div{padding:14px;background:linear-gradient(130deg,#102941,#0a1e32);display:grid;gap:5px;align-content:start}
.instruments small{color:#a4c5dc;font-size:10px}.instruments b{font-size:19px;font-variant-numeric:tabular-nums}.instruments span{font-size:12px;color:#96e8d7}
meter{width:100%;height:12px;accent-color:#53dfbc}meter::-webkit-meter-optimum-value{background:#51dac2}
.guide{padding:10px 16px;color:#87f2dc}.guide b{flex:1 1 170px}summary{padding:4px 0}details[open] summary{margin-bottom:12px}
input:not([type=checkbox]){background:#132e49;color:#fff;border:1px solid #546f8b;border-radius:8px;min-height:42px;font-size:14px;padding:7px;color-scheme:dark;max-width:100%}
label{max-width:100%}label select,label input:not([type=checkbox]){display:block;margin-top:5px}
#map{position:relative;width:100%;aspect-ratio:470/314;background:radial-gradient(#1b394d,#07192d);border-radius:16px;overflow:hidden}
#map svg{display:block;width:100%}#map button{position:absolute;transform:translate(-50%,-50%);width:clamp(28px,7.5%,42px);aspect-ratio:1;padding:0;min-height:0;border-radius:50%;border:1px solid #a5c4d6}
#map .earned{background:#5ae7ce;color:#062436}
.route{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center}ol{grid-template-columns:1fr 1fr;margin:0}li{padding:0}li button{width:100%;height:100%;text-align:left;font-size:12px;padding:6px}
.route button[aria-pressed=true]{border:2px solid #ffd887;background:#303850;color:white}
#pin,#forecast,#perks{padding:13px;background:#16334a;border-radius:12px;color:#ffdfa0;margin:10px 0;line-height:1.7}
#perks{display:flex;gap:8px;flex-wrap:wrap}#perks span{border-radius:7px;padding:5px 9px;background:#0a2036;font-size:12px}#perks .on{color:#78f2d4}
@media(max-width:830px){.route{grid-template-columns:1fr}.instruments{grid-template-columns:1fr 1fr}.instruments div:last-child{grid-column:1/-1}.instruments b{font-size:16px}}
.grid3{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 16px;background:#081829}
.grid3 section{min-width:0;padding:16px;background:linear-gradient(120deg,#132e47,#10243b);border-radius:14px;border:1px solid #2b4862}
.grid3 h3,#arrival h3{margin:4px 0 10px;font-size:17px;overflow-wrap:anywhere}
#coach{margin:8px 0 12px}#runs{display:flex;gap:6px;flex-wrap:wrap}#runs button{font-size:12px;min-height:38px}
.track,.rating{display:grid;grid-template-columns:78px 1fr 54px;align-items:center;font-size:12px;gap:6px;margin:9px 0}
.rating{grid-template-columns:minmax(100px,155px) 1fr 45px}.rating progress{min-width:0}
.track b,.rating b{text-align:right}.track>div{background:repeating-linear-gradient(90deg,#496078 0 8px,transparent 8px 15px) center/100% 2px no-repeat,#06131f;border-radius:9px;height:32px;position:relative}
.track i{display:block;position:absolute;top:9px;width:32px;height:14px;background:currentColor;border-radius:4px 8px 8px 4px;box-shadow:0 0 10px currentColor;animation:drivein .9s ease-out}
.track i:before{content:"";position:absolute;inset:2px 9px 2px 6px;background:#163142;border-radius:3px 6px 6px 3px;border-left:4px solid #426682}
#chain,#raceText{color:#89e3d4;font-size:12px}
.stage{position:relative;overflow:hidden;background:linear-gradient(#1e4668,#f8ae77);border-radius:14px}
.stage svg{display:block;width:100%;height:clamp(150px,22vw,295px)}.stage span{position:absolute;top:-30px;animation:petals 3s linear 2;font-size:19px}
.rise{animation:rise .95s ease-out}.entry{transform-origin:200px 158px;animation:arrive 2.1s ease-out}
#arrival{text-align:center;max-width:720px;margin:10px auto}#arrival h3{margin-top:12px;color:#ffdc90}
#engine{font-size:11px;color:#8fe2d5}#score{font-variant-numeric:tabular-nums}
@keyframes petals{to{top:110%;transform:rotate(470deg)}}@keyframes drivein{from{left:0}}@keyframes rise{from{opacity:0;transform:translateY(25px)}}@keyframes arrive{from{transform:translateY(44px) scale(2)}}
@media(max-width:860px){.grid3{grid-template-columns:1fr;padding:9px}.grid3 section{padding:12px}}
@media(prefers-reduced-motion:reduce){.stage *,.track i{animation:none}}
@media print{:host{display:none}}
`;

// Pinhole projection, with world distances measured in metres.
function landscape(c,w,h,t,lane,paint,sport,level,upgrade,night,rain,kit){
 const H=h*.39,F=h*.91,X=w/2-(kit.cockpit?lane*h*.15:0),scale=Math.min(1,w/h/1.65),yaw=Math.sin(t*.006)*.35;
 function grad(y,b,a,z){let g=c.createLinearGradient(0,y,0,b);g.addColorStop(0,a);g.addColorStop(1,z);return g}
 function poly(fill,...pts){c.fillStyle=fill;c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.fill()}
 function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(x,y,a,b)}
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const sky=night?['#061128','#566ba0']:rain?['#547793','#d4e0de']:['#348ac5','#ffdfa5'];
 box(0,0,w,H+2,grad(0,H,...sky));
 if(night)for(let i=1;i<75;i++)disc(w*(i*.618%1),H*(i*.783%1),.85,'#fff9');
 const sx=w*.68+yaw*20;
 disc(sx,H*.52,h*.103,'#ffdd9430');disc(sx,H*.52,h*.068,night?'#fcffeb':'#fff7cc');
 for(let i=0;i<3;i++){
  c.beginPath();c.moveTo(0,H);
  for(let x=0;x<=w+6;x+=5){
   let u=x/h+level+12*i+yaw*.1;
   c.lineTo(x,H*(.84+.084*i)-h*(.085*Math.sin(4*u)+.046*Math.cos(11*u)+.013*Math.sin(45*u)))
  }
  c.lineTo(w,H);c.fillStyle=(night?['#43557c','#2c4363','#192e49']:['#96a5ad','#678993','#366a70'])[i];c.fill()
 }
 for(let i=0;i<w/13;i++){
  const x=i*13,y=H-h*(.025+.13*(.5+.5*Math.cos(i*.16+level))*(i*1.781%1));
  box(x,y,14,H-y,night?'#152239':'#486371');
  for(let j=y+3;j<H;j+=6)if(Math.sin(i+j)>0)box(x+3,j,6,2,night?'#ffd389':'#9ebaba')
 }
 box(0,H,w,h-H,night?'#142c39':'#78a764');
 let rendered=false;
 if(kit.draw3&&!kit.display)rendered=kit.draw3(c,w,h,t,lane,paint,level,upgrade,night,rain,kit);
 if(!rendered){
 const curve=z=>yaw*z*z/(z+65);
 const point=(x,z,y=0)=>[X+F*scale*(x+curve(z))/z,H+F*(2.25-y)/z];
 function strip(a,b,z,d,color){poly(color,point(a,z),point(b,z),point(b,d),point(a,d))}
 const shift=t%3;
 const asphalt=c.createLinearGradient(0,0,w,0);
 [night?'#0c172b':'#293440',rain?'#768a99':night?'#324056':'#525d68',night?'#0c172b':'#293440'].forEach((s,i)=>asphalt.addColorStop(i/2,s));
 for(let i=75;i>=1;i--){
  const z=3*i-shift,d=z+3,k=i+Math.floor(t/3);
  if(d<3.2)continue;
  const near=Math.max(2.9,z),bridge=(Math.floor(k/30)+level)%3===1;
  strip(-500,500,near,d,bridge?(night?'#16435c':'#57aeba'):(night?['#183b39','#143636']:['#80ac5b','#78a34e'])[k%2]);
  strip(-6,6,near,d,k%2?'#f1dfbb':'#da5348');
  strip(-5.65,5.65,near,d,asphalt);
  for(const s of [-1,1]){
   strip(s*5.3,s*5.43,near,d,'#faf6df');
   if(k%3===0)strip(s*1.69,s*1.83,near,d,'#fff7df');
   const [x,y]=point(s*6.45,d),u=F/d;
   if(bridge||k%3===0){
    box(x-.085*u,y-u,.17*u,u,'#d4dfe0');box(x-.1*u,y-u,.2*u,.22*u,'#ffad51');
    if(bridge)poly('#d6e1ec',point(s*6.45,d,1),point(s*6.45,near,1),point(s*6.45,near,.82),point(s*6.45,d,.82))
   }
   if(!bridge&&k%3===0){
    const [tx,ty]=point(s*(8+Math.abs(k%7)),d),r=u*(1.1+(k%5)*.13);
    box(tx-r*.1,ty-2*r,r*.2,2*r,'#533f37');
    disc(tx,ty-2*r,r,night?'#0a272e':'#165441');disc(tx-r*.27,ty-2.5*r,.74*r,night?'#10393a':'#328555');
    disc(tx+.35*r,ty-2.3*r,.55*r,night?'#1b4641':'#659c48')
   }
   if(k%7===0){
    if(night||rain)strip(s*4.65,s*4.88,near,d,'#ffdc9060');
    box(x-u*.05,y-5*u,.1*u,5*u,'#324359');box(x-(s>0?u:0),y-5*u,u,.12*u,'#38475b');
    disc(x-s*u*.87,y-u*4.88,u*.13,'#fff3b0');if(night)disc(x-s*u*.87,y-u*4.88,u*.4,'#ffdb782f')
   }
  }
 }
 // Cars use longitudinal body sections in world coordinates. Render far faces first.
 function vehicle(cx,z,kind,color,hero=false){
  const high=kind===2,fast=kind===1||kind===3,wide=kind===3?1.12:high?1.08:1;
  const roof=high?1.84:fast?1.23:1.49,top=high?.99:fast?.76:.88,back=high?.62:fast?2:1.65;
  const v=(x,d,y)=>{
   if(!kit.display)return point(cx+x*wide,z+d,y);
   const a=kit.angle,xx=x*wide*Math.cos(a)+(d-2)*Math.sin(a),zz=(d-2)*Math.cos(a)-x*wide*Math.sin(a);
   const s=Math.min(w/6.25,h/3.2)*12/(12+zz);
   return [w/2+xx*s,h*.68-(y+zz*.18)*s]
  };
  const face=(fill,...pts)=>poly(fill,...pts.map(a=>v(...a)));
  const panel=(fill,a,b)=>face(fill,[-a[0],a[1],a[2]],a,b,[-b[0],b[1],b[2]]);
  const glass=grad(v(0,back,roof)[1],v(0,0,top)[1],night?'#497494':'#afdbef','#0c2236');
  const shell=grad(v(0,0,top)[1],v(0,0,.16)[1],color,'#101a29');
  panel('#0006',[1.24,-.27,0],[1.17,4.6,0]);
  for(const s of [-1,1]){
   for(const axle of [.68,3.58]){
    const r=high?.39:.34;
    face('#080f1b',[s*.68,axle-.3,.01],[s*1.02,axle-.3,.01],[s*1.02,axle-.3,.62],[s*.68,axle-.3,.62]);
    if(hero){
     const rim=(a,radius)=>v(s*1.032,axle+Math.cos(a)*radius,r+Math.sin(a)*radius);
     for(const [radius,fill] of [[r,'#111821'],[r*.69,'#a9b8bf'],[r*.55,'#263546']])poly(fill,...Array.from({length:16},(_,i)=>rim(i*Math.PI/8,radius)));
     for(let i=0;i<6;i++){const a=i*Math.PI/3+t/r;poly(kit.rims,rim(a,0),rim(a,r*.65),rim(a+.3,r*.65))}
    }
   }
   face(shell,[s*1,.04,.28],[s*1.02,3.8,.32],[s*.97,4.18,top],[s*1.06,.4,top]);
   face(glass,[s*1,.42,top],[s*.8,back,roof],[s*.73,3.1,roof],[s*.98,3.96,top]);
   face(color,[s*.97,2.8,top],[s*1.26,2.68,top+.16],[s*1.19,2.78,top+.26],[s*.93,2.94,top+.24])
  }
  panel(color,[.96,4.25,top],[.74,3.05,roof]);
  panel(color,[.74,3.05,roof],[.81,back,roof]);
  panel('#ffffff59',[.74,3.05,roof],[.78,2.82,roof]);
  if(hero&&kit.stripe)panel('#112231',[.15,3.04,roof+.005],[.15,back,roof+.005]);
  panel(color,[.81,back,roof],[1.06,.25,top]);
  panel(glass,[.75,back-.035,roof-.055],[.927,.39,top+.055]);
  panel('#fff3',[.75,back-.045,roof-.09],[.79,back*.82,roof-.15]);
  for(const s of [-1,1])face('#fff5',[s*.81,back,roof],[s*.77,back,roof],[s*.95,.37,top],[s*1.05,.28,top]);
  panel(color,[1.06,.28,top],[1.02,0,top-.045]);
  panel(shell,[1.02,0,top-.045],[.95,0,.18]);
  panel('#111925',[1.01,-.015,top-.1],[.995,-.015,top-.325]);
  panel('#0b1521',[.99,-.04,.32],[.94,-.04,.12]);
  panel('#586477',[.92,-.06,.18],[.85,-.06,.135]);
  for(const s of [-1,1]){
   if(night)disc(...v(s*.77,0,top-.2),F*.32/z,'#ff282435');
   for(const [dy,tint] of [[.135,'#ff303d'],[.22,'#ff5553']])
    face(tint,[s*.98,-.04,top-dy],[s*(fast?.07:.44),-.04,top-dy],[s*(fast?.1:.5),-.04,top-dy-.045],[s*.92,-.04,top-dy-.056]);
   disc(...v(s*.76,-.08,.23),F*.069/z,hero?kit.rims:'#9ba9bd');
   disc(...v(s*.76,-.08,.23),F*.048/z,'#030812')
  }
  if(!hero)return;
  if(kit.display){
   const side=1;
   face(shell,[side,.08,.28],[side,4.18,.28],[side,4.24,top],[side,.16,top]);
   face('#ffffff77',[side,.13,top-.07],[side,4.2,top-.03],[side,4.2,top],[side,.13,top]);
   face(color,[side,.26,top],[side,back,roof],[side,3.02,roof],[side,4.12,top]);
   face(glass,[side,.54,top+.025],[side,back+.08,roof-.075],[side,2.94,roof-.075],[side,3.88,top+.025]);
   face('#132439',[side,2.15,top],[side,2.2,roof],[side,2.32,roof],[side,2.28,top]);
   for(const axle of [.72,3.5]){
    const ring=(a,r)=>v(1.045,axle+Math.cos(a)*r,.39+Math.sin(a)*r);
    for(const [radius,tint] of [[.457,'#111820'],[.4,'#080d13'],[.314,kit.rims],[.275,'#19232d']])poly(tint,...Array.from({length:32},(_,j)=>ring(j*Math.PI/16,radius)));
    for(let j=0;j<8;j++)poly(kit.rims,ring(0,.01),ring(j*Math.PI/4,.29),ring(j*Math.PI/4+.19,.29));
    disc(...v(1.045,axle,.39),h*.02,'#efbf62')
   }
  }
  if(fast||upgrade){
   for(const s of [-1,1])face('#202735',[s*.71,.18,top],[s*.76,.18,top],[s*.76,.18,top+.14],[s*.71,.18,top+.14]);
   panel(upgrade?'#ffd263':'#142537',[1.1,.28,top+.16],[1.1,.07,top+.12])
  }
  panel('#fff4d5',[.34,-.08,.53],[.34,-.08,.32]);
  c.fillStyle='#0a1726';c.font='bold '+Math.max(7,F*.135/z)+'px system-ui';c.textAlign='center';c.fillText(kit.plate,...v(0,-.1,.375),F*scale*.61/z)
 }
 if(kit.display){
  box(0,0,w,h,grad(0,h,'#1e415c','#091624'));
  for(let i=-6;i<=6;i++)poly('#ffffff0d',[w/2+i*48,h*.6],[w/2+i*86,h],[w/2+i*86+2,h]);
  vehicle(0,3,kit.model,paint,true);
  return
 }
 const cars=[[-3.55,22,.26,2,'#68a8cb'],[3.55,41,.42,0,'#fbd071'],[0,62,.2,1,'#e4edef']];
 const traffic=(kit.race?kit.refs:cars.map(([x,d,s,k,col])=>[x,8+((d-t*s)%76+76)%76,k,col])).sort((a,b)=>b[1]-a[1]);
 for(const [x,z,k,col] of traffic){
  if(!kit.race&&z<13&&Math.abs(x-lane*2.5)<2.5)continue;
  vehicle(x,z,k,col)
 }
 if(!kit.cockpit)vehicle(lane*2.5,5.15,kit.model,paint,true);
 }
 if(kit.cockpit){
  const y=h*.89;
  poly(paint,[0,h],[w*.17,y],[w*.83,y],[w,h]);
  poly('#0d1725',[0,h],[0,h*.945],[w*.35,h*.918],[w,h*.945],[w,h]);
  c.strokeStyle='#162235';c.lineWidth=h*.049;c.beginPath();c.arc(X,h*1.08,h*.24,0,Math.PI*2);c.stroke();
  c.strokeStyle='#ffda78';c.lineWidth=h*.012;c.beginPath();c.arc(X,h*1.08,h*.24,4.64+lane*.42,4.78+lane*.42);c.stroke()
 }else if(rendered){
  const size=Math.min(w*.7,h)*.17;
  const cx=w/2+Math.min(1.29*w/2,.92*h)*lane*1.73/5.28,cy=h*(.39+.92*(2.32-.46)/5.28);
  box(cx-size*.26,cy-size*.065,size*.52,size*.135,'#fff2cc');
  c.textAlign='center';c.fillStyle='#0b1f33';c.font='bold '+Math.max(6,size*.095)+'px system-ui';c.fillText(kit.plate,cx,cy+size*.036,size*.49)
 }
 if(rain)for(let i=1;i<95;i++)box((i*.618%1)*w,((i*.819+t*.035)%1)*h,1,8,'#d5ecff75')
}

function localDate(){const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
export function mountRoad(host){
 const arena=host.querySelector(':scope > .mb-home');
 if(!arena||host.querySelector('pe-road'))return;
 const el=document.createElement('pe-road'),root=el.attachShadow({mode:'open'});
 const prefs={...read(garage)},get=s=>root.querySelector(s);
 const colors=['#ff543c','#ffbf35','#00cfbd','#4199ff','#edeff4'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let snapshot,due,date,p,upgrade,trophy,paint=colors.includes(prefs.paint)?prefs.paint:colors[0],sport=false,frame,visible=false;
 let lane=0,x=0,travel=0,last=0,drive=0,night,rain,scene='auto',seen=-1;
 function save(){try{localStorage.setItem(garage,JSON.stringify({...prefs,paint,sport}))}catch{get('#notice').textContent='Garage preferences are temporary on this device.'}}
 root.innerHTML='<style>'+style+'</style>'+ `
 <article aria-label="Road to Success">
 <header><div><small>Mission BPSC &nbsp; / &nbsp; Road to Success 3.1</small><h2 id="city"></h2></div>
 <div class="tools"><span id="engine"></span><button id="play"></button><button id="full">Full screen</button></div></header>
 <div class="row guide" id="shortcuts"><b id="assigned"></b><div class="tools"><button id="arena4" class="primary">Daily Challenge →</button><button id="rev4">Revision</button><button id="toggle4" aria-expanded="true">Collapse game</button></div></div>
 <div id="game4"><div class="scene"><canvas aria-label="Bihar highway with your car"></canvas>
 <div class="hud"><small>Journey</small><div><strong id="km"></strong> km</div><span id="week"></span></div>
 <div class="speed"><small id="turbo">Parked</small><div><strong id="mph">0</strong> km/h</div><span id="fuel"></span></div></div>
 <div class="info"><div class="row"><b id="daily"></b><span id="next"></span></div>
 <progress aria-label="City progress" max="15000"></progress>
 <div class="row"><span id="status"></span><span id="awards"></span></div></div>
 <footer><button id="left" aria-label="Steer left">←</button><button id="right" aria-label="Steer right">→</button>
 <select aria-label="Car model" id="model"><option>Tourer</option><option>GT</option><option>Trail SUV</option><option>Apex</option></select>
 <select aria-label="Car colour" id="color"><option>Coral</option><option>Gold</option><option>Jade</option><option>Blue</option><option>Pearl</option></select>
 <select id="mode" aria-label="Drive mode"><option>Traffic</option><option>Self race</option></select>
 <select id="camera" aria-label="Camera"><option>Chase</option><option>Cockpit</option></select>
 <select aria-label="Scenery" id="weather"><option value="auto">Auto sky</option><option value="day">Day</option><option value="night">Night</option><option value="rain">Rain</option></select>
 <button class="primary" id="study">Open Mission Arena →</button></footer>
 <div class="instruments" aria-label="Study performance">
 <div><small>Accuracy</small><b id="acc"></b><meter min="0" max="100" id="am"></meter></div>
 <div><small>Daily fuel</small><b id="tank"></b><meter min="0" max="100" id="tm"></meter></div>
 <div><small>Revision health</small><b id="health"></b><meter min="0" max="100" id="hm"></meter></div>
 <div><small>Odometer</small><b id="odo"></b><span>Lifetime PYQs</span></div>
 <div><small>Exam clock</small><b id="clock"></b><span id="pace"></span></div>
 </div>
 <div class="row guide"><b id="gps"></b><button id="go">Plan journey</button></div>
 <details id="coaching"><summary>Self race · Exam readiness · Study co-pilot</summary><div class="grid3">
 <section><small>Race against yourself</small><h3>Today’s PYQs</h3><div id="lanes"></div><div id="raceText"></div><p>Choose Self race for a green target car and a white car for yesterday when available. Your car holds the centre lane. Green uses assigned answers only. White compares all distinct attempts. Extra practice adds distance, never challenge credit.</p><p id="chain"></p>
 <details><summary>Exam readiness</summary><h3 id="score"></h3><div id="ratings"></div>
 <p>Practice indicator only. Scores start after 30 distinct PYQs and one 50+ question mock. Provisional until 100 PYQs, three mocks and all measures. Missing measures are excluded and available weights are rescaled. Coverage and accuracy use recorded eligible attempts. Mastery uses tracked revision items. Mock accuracy uses up to five recent tests of at least 50 questions. Consistency counts completed targets over seven days. Pace compares average active time with 48 seconds after 10 timed attempts.</p></details></section>
 <section><small>Study co-pilot</small><h3>Next challenge</h3><p id="coach"></p><div id="runs"></div><p>Gold suggests the next session. Timed sets use test mode. Other challenges open practice. Replays earn no extra distance for the same PYQ today.</p></section>
 </div>
 </details><details id="stops"><summary>Destination scenes · Bihar</summary><div class="tools"><select aria-label="Reached destination" id="place"></select><button id="replay">Replay arrival</button></div><div id="arrival"></div><p>Original illustrations of the journey. Reach each stop to unlock its scene.</p></details>
 <details id="journey"><summary>Bihar journey map</summary>
 <div class="route"><div><div id="map" aria-label="Bihar route"></div><p>Illustrative route · Gold ring marks your position. Select a stop to check the distance.</p></div>
 <div><p id="pin" aria-live="polite"></p><ol></ol></div></div></details>
 <details id="calendar"><summary>Exam date &amp; daily plan</summary>
 <div class="tools"><label>Target exam date <input type="date" id="exam" min="2000-01-01" max="2100-12-31"></label>
 <label>Revision buffer <select id="buffer"><option value="0">None</option><option value="7">7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label>
 <button id="resetDate">Use saved study date</button></div>
 <p id="source"></p><div id="forecast" aria-live="polite"></div>
 <p>The exam day and revision buffer are excluded. Forecasts use the last 7 complete days, including days off. These targets leave the Daily Challenge unchanged.</p></details>
 <details id="workshop"><summary>Personal garage &amp; rewards</summary>
 <canvas id="studio" aria-label="Garage car preview" style="height:205px;border-radius:14px"></canvas>
 <label>Rotate preview <input id="turn" type="range" min="10" max="75" value="48"></label>
 <div class="tools"><label>Number plate <input id="plate" maxlength="12" placeholder="BR 01 BPSC" autocomplete="off"></label>
 <label>Alloys <select id="rim"><option>Silver</option><option>Graphite</option><option>Gold</option></select></label>
 <label><input type="checkbox" id="stripe"> Racing stripe</label></div>
 <div id="perks"></div><p id="balance"></p>
 <p>Road credits unlock equipment automatically. Each 100 lifetime PYQs earns one credit. Your Mission coins stay in the Arena. Model and paint controls are beside the steering buttons.</p></details>
 <details><summary>How the journey works</summary>
 <p>Today’s first answer per PYQ sets accuracy. Fuel measures assigned answers divided by today’s target. All distinct Mission practice adds distance. Revision health is the share of tracked questions mastered or scheduled for later. Due questions lower it until reviewed.</p>
 <p>Every distinct Mission PYQ answered today adds 0.1 km. Repeat it tomorrow for fresh credit. Daily test papers are excluded. Driving replays your progress without adding distance. Your car parks on days without answers.</p>
 <p>500 PYQs = 50 km · 350 km per checkpoint. Bhagalpur is halfway between Darbhanga and Bodh Gaya. Reaching BIPARD at 13,500 km is a game milestone. A 7-day Mission streak unlocks the GT. A 30-day streak opens the monsoon night drive.</p>
 <p>Above 80% today unlocks turbo. Completed 50-question mocks and Boss Battles earn a weekly badge. Improving on first attempts in a weak topic earns the gold spoiler. Complete a Smart Revision cycle for a trophy.</p>
 <p id="notice"></p></details></div></article>`;
 get('#coaching').open=!matchMedia('(max-width:760px)').matches;
 const canvas=get('canvas'),c=canvas.getContext('2d'),model=get('#model'),weather=get('#weather');
 get('#color').selectedIndex=colors.indexOf(paint);
 const kit={model:0,plate:'BR 01 BPSC',rims:'#d4e8ef',stripe:false,cockpit:false};
 const exam=get('#exam'),buffer=get('#buffer'),rim=get('#rim'),plate=get('#plate'),stripe=get('#stripe');
 let graphics,stats;
 const surface=document.createElement('canvas');
 kit.draw3=(ctx,w,h,...args)=>{
  try{
   if(graphics===undefined)graphics=highway(surface);
   if(graphics){
    if(surface.width!==canvas.width||surface.height!==canvas.height){surface.width=canvas.width;surface.height=canvas.height}
    if(graphics.draw(w,h,...args)){
     ctx.drawImage(surface,0,0,w,h);
     if(get('#engine').textContent!=='WebGL 3D')get('#engine').textContent='WebGL 3D';
     return true
    }
   }
  }catch{graphics?.destroy();graphics=null}
  get('#engine').textContent='Canvas mode';return false
 };
 const place=get('#place');
 function celebrate(){arrival(get,Number(place.value),snapshot.name,reduced)}
 place.onchange=celebrate;get('#replay').onclick=celebrate;
 function expedition(){
  stats=missionStats(snapshot,date,p);
  p.nitro=p.nitro||stats.chain>=20;
  kit.refs=rivals(p,stats);racers(get,p,stats);adviser(get,stats,p,exit);
  place.replaceChildren(...cities.map((name,i)=>{const opt=new Option(name,String(i));opt.disabled=i>p.level;return opt}));
  place.value=String(p.level);celebrate();
  if(p.level>0&&prefs.arrived!==p.level){
   get('#stops').open=true;prefs.arrived=p.level;save()
  }
 }
 function planning(){
  const saved=read('pe.v5.BPSC.exam'),fallback=typeof saved==='string'?saved:read('pe.v2.prefs').goal;
  const goal=prefs.exam||fallback||'';
  exam.value=Number.isFinite(dayStamp(goal))?goal:'';
  buffer.value=String([7,14,30].includes(prefs.reserve)?prefs.reserve:0);
  get('#source').textContent=prefs.exam?'Custom date for this journey':exam.value?'Using your saved study date':'Choose a date to calculate your daily pace.';
  const {remain,days,studyDays,need,eta,pace,buffer:margin}=studyPlan(snapshot,date,exam.value,p,+buffer.value);
  const done=remain===0,valid=Number.isFinite(days);
  get('#clock').textContent=!valid?'Set date':days<0?'Date passed':days===0?'Exam today':fmt(days)+' days';
  get('#pace').textContent=done?'BIPARD reached':need?fmt(need)+' PYQs per study day':'7-day pace · '+Math.round(pace)+'/day';
  const msg=done?'BIPARD reached. Keep revising.':!valid?'Choose your exam date.':days<0?'This exam date has passed. Choose another date.':days===0?'Exam day · No new distance scheduled.':studyDays<=0?'Final revision window · '+fmt(remain)+' PYQs still on the route.':fmt(studyDays)+' study days · '+fmt(need)+' PYQs per day · '+(margin<0?fmt(-margin)+' PYQs above a 500/day schedule. Add '+fmt(need-500)+' per day to close the gap.':fmt(margin)+' PYQs of spare capacity at 500/day.');
  get('#forecast').textContent=msg+' Last 7 days · '+Math.round(pace)+' PYQs/day.'+(done?'':eta?' Estimated finish · '+eta+'.':' A finish estimate needs completed study days.');
  const left=Math.max(0,p.target-p.check);
  get('#gps').textContent=valid&&days>=0&&studyDays<=0?'Final revision · '+due+' due':due?'Review '+due+' due first':left?'Next · '+left+' daily challenge PYQs left':done?'BIPARD reached':p.target?'Daily target done · '+cities[p.level+1]+' ahead':'Next stop · '+cities[p.level+1]+' · Open Mission Arena';
 }
 function instruments(){
  const reviews=Object.values(read('pe.v2.review'));
  due=reviews.filter(r=>r?.due<=date).length;
  const tracked=trophy+reviews.length;
  for(const [id,m,value] of [['acc','am',p.today?100*p.right/p.today:null],['tank','tm',p.fuel],['health','hm',tracked?100*(tracked-due)/tracked:null]]){
   get('#'+id).textContent=value===null?'No data':Math.round(value)+'%';get('#'+m).value=value||0
  }
  get('#odo').textContent=fmt(p.total);
  drawRoute(get,p,Number(get('#pin').dataset.index));planning()
 }
 function customize(){
  const credits=Math.floor(p.total/100),access=[true,p.best>=7,credits>=5,p.best>=30];
  const labels=['Tourer','GT','Trail SUV','Apex'];
  const limits=['','7-day streak','5 credits','30-day streak'];
  labels.forEach((name,i)=>{model.options[i].disabled=!access[i];model.options[i].textContent=name+(access[i]?'':' · '+limits[i])});
  const chosen=prefs.model??(prefs.sport?1:0);
  model.selectedIndex=kit.model=Number.isInteger(chosen)&&access[chosen]?chosen:0;
  sport=kit.model===1||kit.model===3;
  rim.options[2].disabled=credits<10;
  rim.selectedIndex=[0,1,2].includes(prefs.rim)&&!(prefs.rim===2&&credits<10)?prefs.rim:0;
  kit.rims=['#d4e8ef','#647c94','#ffcd55'][rim.selectedIndex];
  stripe.disabled=credits<1;kit.stripe=stripe.checked=credits>=1&&!!prefs.stripe;
  plate.value=String(prefs.plate||'').toUpperCase().replace(/[^A-Z0-9 -]/g,'').slice(0,12);kit.plate=plate.value.trim()||'BR 01 BPSC';
  get('#balance').textContent=fmt(credits)+' road credits · '+fmt(snapshot.coins||0)+' Arena coins · '+fmt(trophy)+' revision trophies';
  const perks=get('#perks');perks.replaceChildren();
  for(const [name,active] of [['Stripe · 1 credit',credits>=1],['SUV · 5 credits',access[2]],['Gold alloys · 10 credits',credits>=10],['GT · 7 days',access[1]],['Apex & monsoon · 30 days',access[3]],['Gold spoiler · improve weak topics',upgrade],['Nitro · 90%+ accuracy',p.nitro]]){
   const tag=document.createElement('span');tag.className=active?'on':'';tag.textContent=(active?'✓ ':'○ ')+name;perks.append(tag)
  }
 }
 function studio(){
  const surface=get('#studio'),w=surface.clientWidth,h=surface.clientHeight;
  if(!w||!h)return;
  surface.width=w*2;surface.height=h*2;const ctx=surface.getContext('2d');ctx.scale(2,2);
  landscape(ctx,w,h,0,0,paint,sport,0,upgrade,false,false,{...kit,display:true,angle:Number(get('#turn').value)*Math.PI/180})
 }
 get('#turn').oninput=studio;get('#workshop').ontoggle=studio;
 function showroom(){customize();save();render();studio()}
 plate.oninput=()=>{prefs.plate=plate.value.toUpperCase().replace(/[^A-Z0-9 -]/g,'');showroom()};
 rim.onchange=()=>{prefs.rim=rim.selectedIndex;showroom()};
 stripe.onchange=()=>{prefs.stripe=stripe.checked;showroom()};
 get('#mode').onchange=e=>{
  kit.race=e.target.selectedIndex===1;
  get('#left').disabled=get('#right').disabled=kit.race;
  x=lane=0;render()
 };
 get('#camera').onchange=e=>{kit.cockpit=e.target.selectedIndex===1;render()};
 get('#go').onclick=()=>{get('#calendar').open=true;exam.focus()};
 exam.onchange=()=>{if(exam.value&&!exam.validity.valid){exam.reportValidity();return}prefs.exam=exam.value;save();planning()};
 get('#resetDate').onclick=()=>{prefs.exam='';save();planning()};
 buffer.onchange=()=>{prefs.reserve=+buffer.value;save();planning()};
 function refresh(){
  date=localDate();const state=snapshot=read('priyadarshiMissionBPSC.v1');
  p=progress(state,date);upgrade=repairs(date);trophy=Object.keys(read('pe.v2.mastery117')).length;
  const {total,today,level,best,boost}=p,{finish,span,earned}=route(total);
  get('#assigned').textContent=assignedLabel(p);customize();instruments();expedition();
  if(best>=30&&weather.options.length===4)weather.add(new Option('Monsoon night','storm'));
  get('#city').textContent=finish?'🏆 '+cities[level]+' · Finish':cities[level]+' → '+cities[level+1];
  get('#km').textContent=(total/10).toLocaleString('en-IN',{maximumFractionDigits:1});
  get('#week').textContent='Checkpoint '+Math.floor(total/3500);
  get('#fuel').textContent='Fuel '+Math.floor(p.fuel)+'%';
  get('#daily').textContent='All practice · '+today+' PYQs  /  '+(today/10).toFixed(1)+' km';
  get('#next').textContent=finish?'BIPARD reached':((span-earned)/10).toLocaleString('en-IN')+' km to '+cities[level+1];
  get('progress').max=span;get('progress').value=earned;
  get('#status').textContent=(today?Math.round(100*p.right/today)+'% accuracy · ':'')+assignedLabel(p)+' · Best streak '+best+' days'+(p.nitro?' · Nitro unlocked':boost?' · Turbo unlocked':'');
  get('#awards').textContent=(upgrade?'Gold spoiler · ':'')+'🏆 '+trophy+' mastered · '+p.mocks+' mock weeks';

  if(total!==seen){drive=today&&!reduced&&!prefs.paused?12:0;seen=total}
  update()
 }
 function update(){
  const hour=new Date().getHours();
  night=scene==='auto'?hour<6||hour>=18:scene==='night'||scene==='storm';
  rain=scene==='rain'||scene==='storm'||scene==='auto'&&(p.level+Number(date.slice(-2)))%5===0;
  get('#play').textContent=drive?'Pause':p.today?'Replay drive':'Preview drive';
  get('#play').disabled=false;
  get('#mph').textContent=drive?(p.nitro?145:p.boost?120:80):0;
  get('#turbo').textContent=drive?!p.today?'Preview':p.nitro?'Nitro':p.boost?'Turbo':'Cruise':'Parked';
  render()
 }
 function render(){
  cancelAnimationFrame(frame);
  if(!visible||!el.isConnected||document.hidden||get('#game4').hidden)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=Math.min(devicePixelRatio||1,1.75);
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  }
  c.setTransform(ratio,0,0,ratio,0,0);
  landscape(c,w,h,travel,x,paint,sport,p.level,upgrade,night,rain,kit);
  if(drive||x!==lane)frame=requestAnimationFrame(step)
 }
 function step(now){
  if(now-last<32){frame=requestAnimationFrame(step);return}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  x+=clamp(lane-x,-dt*3,dt*3);
  if(drive){travel+=dt*(p.nitro?145:p.boost?120:80)/3.6;drive=Math.max(0,drive-dt);if(!drive){update();return}}
  render()
 }
 function steer(dir){if(kit.race)return;lane=clamp(lane+dir,-1,1);if(reduced)x=lane;render()}
 get('#left').onclick=()=>steer(-1);get('#right').onclick=()=>steer(1);
 root.onkeydown=e=>{if(!['SELECT','INPUT'].includes(e.target.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();steer(e.key==='ArrowLeft'?-1:1)}};
 get('#play').onclick=()=>{fold(false);drive=drive?0:12;prefs.paused=!drive;save();update()};
 get('#color').onchange=e=>{paint=colors[e.target.selectedIndex];save();render();studio()};
 model.onchange=()=>{prefs.model=model.selectedIndex;showroom()};
 weather.onchange=()=>{scene=weather.value;update()};
 function fold(flag){
  get('#game4').hidden=flag;get('#toggle4').textContent=flag?'Show game':'Collapse game';
  get('#toggle4').setAttribute('aria-expanded',String(!flag));if(flag)cancelAnimationFrame(frame);else render()
 }
 get('#toggle4').onclick=()=>{prefs.folded=!get('#game4').hidden;fold(prefs.folded);save()};
 get('#arena4').onclick=()=>get('#study').click();
 get('#rev4').onclick=async()=>{await exit();[...host.querySelectorAll('button')].find(b=>b.textContent.trim()==='Smart revision & mastery')?.click()};
 function full(){get('#full').textContent=document.fullscreenElement===el||el.classList.contains('wide')?'Exit full screen':'Full screen'}
 async function exit(){el.classList.remove('wide');if(document.fullscreenElement===el)await document.exitFullscreen();full()}
 get('#full').onclick=async()=>{
  if(document.fullscreenElement===el||el.classList.contains('wide'))return exit();
  fold(false);
  try{await el.requestFullscreen()}catch{el.classList.add('wide')}full()
 };
 el.onfullscreenchange=full;
 root.addEventListener('keydown',e=>{if(e.key==='Escape')exit()});
 get('#study').onclick=async()=>{await exit();arena.querySelector('.mb-open')?.click()};
 refresh();arena.after(el);fold(!!prefs.folded);
 const resize=new ResizeObserver(render);resize.observe(canvas);const fit=new ResizeObserver(studio);fit.observe(get("#studio"));
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&date!==localDate())refresh();else render()});io.observe(el);
 function wake(){if(document.hidden)cancelAnimationFrame(frame);else refresh()}
 document.addEventListener('visibilitychange',wake);
 const clock=setInterval(()=>{if(!document.hidden){if(date!==localDate())refresh();else if(visible)update()}},60000);
 function sync(e){if(['pe.v2.review','pe.v2.mastery117','pe.v2.prefs','priyadarshiMissionBPSC.v1'].includes(e.key))refresh()}
 window.addEventListener('storage',sync);
 const cleanup=new MutationObserver(()=>{if(!el.isConnected){
  graphics?.destroy();cleanup.disconnect();fit.disconnect();resize.disconnect();io.disconnect();cancelAnimationFrame(frame);clearInterval(clock);document.removeEventListener('visibilitychange',wake)
 }});
 cleanup.observe(host,{childList:true})
}
