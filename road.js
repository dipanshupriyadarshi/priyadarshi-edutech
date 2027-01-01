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
const garage='pe.road.v1', clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
function progress(state,date){
 let total=0,run=0,best=0,prev,today=0,right=0,check=0;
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
 if(plan?.date===date)for(const t of Object.values(plan.subjects))check+=Object.keys(t.answers).length;
 const mocks=new Set(Object.keys(state.bosses||{}).map(x=>x.slice(-10)));
 for(const [k,d] of Object.entries(days))if(k<=date&&Object.values(d.tests||{}).some(t=>t.total===50&&t.attempted===50)){
  const day=new Date(k+'T00:00:00Z');day.setUTCDate(day.getUTCDate()-(day.getUTCDay()+6)%7);mocks.add(day.toISOString().slice(0,10))
 }
 const {level}=route(total);
 return {total,today,right,check,best,level,boost:today>0&&right/today>.8,mocks:mocks.size,fuel:Math.min(100,today/5+20*mocks.size)};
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
@media print{:host{display:none}}
`;

// Pinhole projection, with world distances measured in metres.
function landscape(c,w,h,t,lane,paint,sport,level,upgrade,night,rain){
 const H=h*.39,F=h*.91,X=w/2,scale=Math.min(1,w/h/1.65),yaw=Math.sin(t*.006)*.35;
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
 const curve=z=>yaw*z*z/(z+65);
 const point=(x,z,y=0)=>[X+F*scale*(x+curve(z))/z,H+F*(2.25-y)/z];
 function strip(a,b,z,d,color){poly(color,point(a,z),point(b,z),point(b,d),point(a,d))}
 const shift=t%3;
 for(let i=75;i>=1;i--){
  const z=3*i-shift,d=z+3,k=i+Math.floor(t/3);
  if(d<3.2)continue;
  const near=Math.max(2.9,z),bridge=(Math.floor(k/30)+level)%3===1;
  strip(-500,500,near,d,bridge?(night?'#16435c':'#57aeba'):(night?['#183b39','#143636']:['#80ac5b','#78a34e'])[k%2]);
  strip(-6,6,near,d,k%2?'#f1dfbb':'#da5348');
  strip(-5.65,5.65,near,d,night?'#1b283a':rain?'#435467':'#3a4555');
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
    box(x-u*.05,y-5*u,.1*u,5*u,'#324359');box(x-(s>0?u:0),y-5*u,u,.12*u,'#38475b');
    disc(x-s*u*.87,y-u*4.88,u*.13,'#fff3b0');if(night)disc(x-s*u*.87,y-u*4.88,u*.4,'#ffdb782f')
   }
  }
 }
 // Rear chase camera. Each cross-section defines a pair of body vertices.
 const cx=lane*2.05,base=5.1;
 const v=(x,z,y)=>point(cx+x,z+base,y),face=(color,...p)=>poly(color,...p.map(q=>v(...q)));
 const band=(color,a,b)=>face(color,[-a[0],a[1],a[2]],[...a],[...b],[-b[0],b[1],b[2]]);
 if(night)for(let s of [-1,1])face('#fff5bc25',[s*.4,3,.05],[s*1,3,.05],[s*3,15,.05],[0,15,.05]);
 band('#0007',[1.28,-.4,0],[1.25,4,0]);
 for(let s of [-1,1])face('#080f18',[s*.68,0,0],[s*1.03,0,0],[s*1.03,0,.56],[s*.68,0,.56]);
 const roof=sport?1.32:1.56;
 band(paint,[.75,3,roof],[.83,1.95,roof]);band('#ffffff55',[.75,3,roof],[.8,2.8,roof]);
 band(paint,[.83,1.95,roof],[1.07,.36,.98]);band(grad(h*.48,h*.65,'#9ec6dd','#142236'),[.75,1.92,roof-.04],[.93,.56,1.02]);
 band('#e8fbff40',[.75,1.78,roof-.07],[.8,1.56,roof-.13]);
 band(paint,[1.07,.38,1],[1.1,0,.86]);band('#fff8',[1.07,.38,1],[1.1,.3,.97]);
 band(paint,[1.1,0,.86],[1,0,.19]);band('#0004',[1.1,0,.86],[1,0,.19]);
 band('#0e1725',[1.08,-.02,.79],[1.03,-.02,.52]);band('#131b28',[1,-.04,.32],[.95,-.04,.14]);
 for(let s of [-1,1]){
  const [x,y]=v(s*.72,-.06,.67);disc(x,y,h*.064,'#ff293638');
  face('#ff3047',[s*.99,-.04,.74],[s*.36,-.04,.74],[s*.47,-.04,.61],[s*.94,-.04,.61]);
  face('#ffbf96',[s*.93,-.06,.73],[s*.42,-.06,.73],[s*.47,-.06,.69],[s*.94,-.06,.69]);
  const e=v(s*.76,-.05,.23);disc(...e,h*.013,upgrade?'#62ebff':'#adbdc9');disc(...e,h*.008,'#0b1323')
 }
 if(sport||upgrade)band(upgrade?'#ffcc62':'#182032',[1.17,.25,1.08],[1.17,.1,1.02]);
 band('#fff1bd',[.31,-.05,.54],[.31,-.05,.32]);c.fillStyle='#101829';c.font='bold '+h*.028*scale+'px system-ui';c.textAlign='center';c.fillText('BPSC',...v(0,-.08,.37));
 if(rain)for(let i=1;i<95;i++)box((i*.618%1)*w,((i*.819+t*.035)%1)*h,1,8,'#d5ecff75')
}

function localDate(){const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
export function mountRoad(host){
 const arena=host.querySelector(':scope > .mb-home');
 if(!arena||host.querySelector('pe-road'))return;
 const el=document.createElement('pe-road'),root=el.attachShadow({mode:'open'});
 const prefs=read(garage),get=s=>root.querySelector(s);
 const colors=['#ff543c','#ffbf35','#00cfbd','#4199ff','#edeff4'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let date,p,upgrade,trophy,paint=colors.includes(prefs.paint)?prefs.paint:colors[0],sport=false,frame,visible=false;
 let lane=0,x=0,travel=0,last=0,drive=0,night,rain,scene='auto',seen=-1;
 function save(){try{localStorage.setItem(garage,JSON.stringify({paint,sport,paused:prefs.paused}))}catch{get('#notice').textContent='Garage preferences are temporary on this device.'}}
 root.innerHTML='<style>'+style+'</style>'+ `
 <article aria-label="Road to Success">
 <header><div><small>Mission BPSC &nbsp; / &nbsp; Road to Success</small><h2 id="city"></h2></div>
 <div class="tools"><button id="play"></button><button id="full">Full screen</button></div></header>
 <div class="scene"><canvas aria-label="Bihar highway with your car"></canvas>
 <div class="hud"><small>Journey</small><div><strong id="km"></strong> km</div><span id="week"></span></div>
 <div class="speed"><small id="turbo">Parked</small><div><strong id="mph">0</strong> km/h</div><span id="fuel"></span></div></div>
 <div class="info"><div class="row"><b id="daily"></b><span id="next"></span></div>
 <progress aria-label="City progress" max="15000"></progress>
 <div class="row"><span id="status"></span><span id="awards"></span></div></div>
 <footer><button id="left" aria-label="Steer left">←</button><button id="right" aria-label="Steer right">→</button>
 <select aria-label="Car model" id="model"><option>Tourer</option><option>GT</option></select>
 <select aria-label="Car colour" id="color"><option>Coral</option><option>Gold</option><option>Jade</option><option>Blue</option><option>Pearl</option></select>
 <select aria-label="Scenery" id="weather"><option value="auto">Auto sky</option><option value="day">Day</option><option value="night">Night</option><option value="rain">Rain</option></select>
 <button class="primary" id="study">Open Mission Arena →</button></footer>
 <details><summary>Route map &amp; rewards</summary><ol></ol>
 <p>Every distinct Mission PYQ answered today adds 0.1 km. Repeat it tomorrow for fresh credit. Daily test papers are excluded. Driving replays your progress without adding distance. Your car parks on days without answers.</p>
 <p>500 PYQs = 50 km · 350 km per checkpoint. Bhagalpur is halfway between Darbhanga and Bodh Gaya. Reaching BIPARD at 13,500 km is a game milestone. A 7-day Mission streak unlocks the GT. A 30-day streak opens the monsoon night drive.</p>
 <p>Above 80% today unlocks turbo. Each week with a completed 50-question mock or Boss Battle adds 20 fuel points, capped at 100. Improving on first attempts in a weak topic earns the gold spoiler. Complete a Smart Revision cycle for a trophy.</p>
 <p id="notice"></p></details></article>`;
 const canvas=get('canvas'),c=canvas.getContext('2d'),model=get('#model'),weather=get('#weather');
 get('#color').selectedIndex=colors.indexOf(paint);
 function refresh(){
  date=localDate();const state=read('priyadarshiMissionBPSC.v1');
  p=progress(state,date);upgrade=repairs(date);trophy=Object.keys(read('pe.v2.mastery117')).length;
  const {total,today,level,best,boost}=p,{finish,span,earned}=route(total);
  sport=best>=7&&!!prefs.sport;model.selectedIndex=+sport;model.options[1].disabled=best<7;model.options[1].textContent=best<7?'GT · 7-day streak':'GT';
  if(best>=30&&weather.options.length===4)weather.add(new Option('Monsoon night','storm'));
  get('#city').textContent=finish?'🏆 '+cities[level]+' · Finish':cities[level]+' → '+cities[level+1];
  get('#km').textContent=(total/10).toLocaleString('en-IN',{maximumFractionDigits:1});
  get('#week').textContent='Checkpoint '+Math.floor(total/3500);
  get('#fuel').textContent='Fuel '+Math.floor(p.fuel)+'%';
  get('#daily').textContent='Today · '+today+' PYQs  /  '+(today/10).toFixed(1)+' km';
  get('#next').textContent=finish?'BIPARD reached':((span-earned)/10).toLocaleString('en-IN')+' km to '+cities[level+1];
  get('progress').max=span;get('progress').value=earned;
  get('#status').textContent=(today?Math.round(100*p.right/today)+'% accuracy · ':'')+'Daily challenge '+p.check+' · Best streak '+best+' days'+(boost?' · Turbo unlocked':'');
  get('#awards').textContent=(upgrade?'Gold spoiler · ':'')+'🏆 '+trophy+' mastered · '+p.mocks+' mock weeks';
  get('ol').innerHTML=cities.map((name,i)=>'<li class="'+(i===level?'current':i<level?'done':'')+'">'+(i<level?'✓ ':i===level?'◆ ':'')+name+'<br>'+(marks[i]/10).toLocaleString('en-IN')+' km</li>').join('');
  if(total!==seen){drive=today&&!reduced&&!prefs.paused?12:0;seen=total}
  update()
 }
 function update(){
  const hour=new Date().getHours();
  night=scene==='auto'?hour<6||hour>=18:scene==='night'||scene==='storm';
  rain=scene==='rain'||scene==='storm'||scene==='auto'&&(p.level+Number(date.slice(-2)))%5===0;
  get('#play').textContent=drive?'Pause':p.today?'Replay drive':'Parked';
  get('#play').disabled=!p.today;
  get('#mph').textContent=drive?(p.boost?120:80):0;
  get('#turbo').textContent=drive?p.boost?'Turbo':'Cruise':'Parked';
  render()
 }
 function render(){
  cancelAnimationFrame(frame);
  if(!visible||!el.isConnected||document.hidden)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const ratio=Math.min(devicePixelRatio||1,1.75);
  if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  }
  c.setTransform(ratio,0,0,ratio,0,0);
  landscape(c,w,h,travel,x,paint,sport,p.level,upgrade,night,rain);
  if(drive||x!==lane)frame=requestAnimationFrame(step)
 }
 function step(now){
  if(now-last<32){frame=requestAnimationFrame(step);return}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  x+=clamp(lane-x,-dt*3,dt*3);
  if(drive){travel+=dt*(p.boost?120:80)/3.6;drive=Math.max(0,drive-dt);if(!drive){update();return}}
  render()
 }
 function steer(dir){lane=clamp(lane+dir,-1,1);if(reduced)x=lane;render()}
 get('#left').onclick=()=>steer(-1);get('#right').onclick=()=>steer(1);
 root.onkeydown=e=>{if(e.target.tagName!=='SELECT'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();steer(e.key==='ArrowLeft'?-1:1)}};
 get('#play').onclick=()=>{drive=drive?0:12;prefs.paused=!drive;save();update()};
 get('#color').onchange=e=>{paint=colors[e.target.selectedIndex];save();render()};
 model.onchange=()=>{prefs.sport=sport=model.selectedIndex===1;save();render()};
 weather.onchange=()=>{scene=weather.value;update()};
 function full(){get('#full').textContent=document.fullscreenElement===el||el.classList.contains('wide')?'Exit full screen':'Full screen'}
 async function exit(){el.classList.remove('wide');if(document.fullscreenElement===el)await document.exitFullscreen();full()}
 get('#full').onclick=async()=>{
  if(document.fullscreenElement===el||el.classList.contains('wide'))return exit();
  try{await el.requestFullscreen()}catch{el.classList.add('wide')}full()
 };
 el.onfullscreenchange=full;
 root.addEventListener('keydown',e=>{if(e.key==='Escape')exit()});
 get('#study').onclick=async()=>{await exit();arena.querySelector('.mb-open')?.click()};
 refresh();arena.after(el);
 const resize=new ResizeObserver(render);resize.observe(canvas);
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;render()});io.observe(el);
 function wake(){if(document.hidden)cancelAnimationFrame(frame);else refresh()}
 document.addEventListener('visibilitychange',wake);
 const clock=setInterval(()=>{if(!document.hidden){if(date!==localDate())refresh();else update()}},60000);
 const cleanup=new MutationObserver(()=>{if(!el.isConnected){
  cleanup.disconnect();resize.disconnect();io.disconnect();cancelAnimationFrame(frame);clearInterval(clock);document.removeEventListener('visibilitychange',wake)
 }});
 cleanup.observe(host,{childList:true})
}
