/* V2 study features, layered on existing application. No previous storage keys are migrated. */
(()=>{
'use strict';
const root=document.getElementById('app'),$s=(s,h=root)=>h.querySelector(s);
const node=(tag,cls='',txt='')=>{let el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
function button(h,t,f,cls=''){let b=node('button',cls,t);b.type='button';b.onclick=f;h.append(b);return b}
function text(h,t,tag='p',cls=''){let a=node(tag,cls,t);h.append(a);return a}
function row(h,cls='v2-row'){let a=node('div',cls);h.append(a);return a}
function select(h,label,opts,initial,fn){let s=node('select');s.setAttribute('aria-label',label);for(let x of opts)s.add(new Option(x,x));s.value=initial;s.onchange=()=>fn(s.value);h.append(s);return s}
const css=node('style');css.textContent=`
@media screen{
#app:has(.v2-dashboard),#app:has(.v2-quiz){width:97%;max-width:1570px;padding:clamp(8px,1.6vw,24px) 0}
.v2-dashboard{background:linear-gradient(115deg,#102747,#173d67 68%,#105952);border-radius:18px;padding:clamp(16px,2vw,30px);color:#fff;margin:0 0 18px;box-shadow:0 8px 30px #102a4825}
.v2-dashboard p,.v2-dashboard small{color:#ccdaec;margin:3px 0}.v2-dashboard h2{margin:0 0 6px;font-size:clamp(22px,2.6vw,34px);letter-spacing:-.025em}
.v2-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.v2-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}
.v2-metrics div{border-left:1px solid #ffffff55;padding-left:12px}.v2-metrics strong{display:block;font-size:clamp(20px,2vw,30px);line-height:1.25}.v2-metrics small{font-size:12px}
#app label{min-width:0}#app select{max-width:100%;min-width:0}#app #topic{width:100%}.v2-dashboard button{background:#ffffff17;border-color:#ffffff46;color:white;font-size:14px}.v2-dashboard button:first-child{background:#91f1d9;color:#102b3a}
.v2-dlg{width:min(780px,96vw);max-height:90dvh;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:0}.v2-dlg::backdrop{background:#07172eb0}
.v2-dlg>div{padding:16px}.v2-dlg>.v2-row{position:sticky;top:0;z-index:3;background:var(--paper);border-bottom:1px solid var(--line);justify-content:space-between}.v2-dlg h2{font-size:21px;margin:0}
.v2-dlg input,.v2-dlg select{max-width:100%;min-width:0}.v2-item{border-bottom:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.v2-item p{margin:6px 0}.v2-item button{white-space:normal;text-align:left}
.v2-row button,.v2-row select{min-height:40px;font-size:13px;padding:8px 11px}.v2-row button[aria-pressed=true]{background:#2462b8;color:#fff}
.v2-quiz{border-block:1px solid var(--line);margin:10px 0;padding:10px 0}
#app:has(.v2-quiz) .layout{grid-template-columns:minmax(0,1fr) minmax(265px,25%);gap:18px;align-items:start}
#app:has(.v2-quiz) .question{font-size:clamp(18px,1.45vw,22px);line-height:1.6}
#app:has(.v2-quiz) .palette{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;max-height:50vh;overflow:auto;padding:4px}
#app:has(.v2-quiz) .palette button{min-width:0;padding:8px 0}.v2-mark{outline:2px solid #a855f7;outline-offset:1px}
.v2-heat{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:4px;margin:10px 0}.v2-heat span{aspect-ratio:1;display:grid;place-items:center;font-size:12px;background:var(--bg);border-radius:5px}
.v2-reader-tools{margin:12px 0}.v2-ruler{position:fixed;z-index:998;pointer-events:none;left:0;width:100%;height:36px;background:#fec13535;border-block:1px solid #c89c34}
body.v2-sepia{--bg:#f3e9d3;--paper:#fff7e6;--ink:#352b20;--muted:#69553b;--line:#e1d1b5}
body.v2-amoled{--bg:#000;--paper:#101010;--ink:#fafafa;--muted:#cbd5e1;--line:#494949}
.v2-audio-stick{position:sticky;top:6px;z-index:5;box-shadow:0 5px 16px #1024432b}
@media(max-width:850px){#app:has(.v2-quiz) .layout{grid-template-columns:minmax(0,1fr)}.v2-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.v2-heat{grid-template-columns:repeat(7,1fr)}}
}
@media print{.v2-dashboard,.v2-quiz,.v2-dlg,.v2-reader-tools,.v2-ruler{display:none!important}}`;document.head.append(css);
const prefix='pe.v2.',get=(k,d)=>{try{return JSON.parse(localStorage.getItem(prefix+k)||'null')??d}catch{return d}};
let warning=false;
function put(k,v){try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{if(!warning){warning=true;console.warn('V2 browser storage unavailable; temporary progress only')}return false}}
const date=(j=0)=>{let d=new Date();d.setDate(d.getDate()+j);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pct=(r,n)=>n?Math.round(100*r/n)+'%':'—',clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const questions=new Map(BANK.map(q=>[key(q),q])),days=get('days',{}),review=get('review',{}),prefs=get('prefs',{}),positions=get('positions',{}),audioMarks=get('audioMarks',{}),mockHistory=get('mockHistory',[]),excerpts=get('excerpts',[]);
let selectedExcerpt='',attempt=get('attempt',{}),inputAt=Date.now(),readKey=null,lastPosition=0,dirty=false;
document.addEventListener('selectionchange',()=>{let s=window.getSelection();if(s?.toString().trim()&&$s('#noteContent')?.contains(s.anchorNode)&&$s('#noteContent')?.contains(s.focusNode))selectedExcerpt=s.toString().trim()});
function today(){return days[date()]??={sec:0,n:0,right:0}}
function flush(){if(dirty){put('days',days);put('attempt',attempt);put('positions',positions);dirty=false}}
for(let e of ['pointerdown','keydown','scroll','touchstart'])document.addEventListener(e,()=>inputAt=Date.now(),{passive:true,capture:true});
window.addEventListener('pagehide',flush);document.addEventListener('visibilitychange',flush);
const intervals=[1,3,7,15,30],reasons=['Unclassified','Conceptual mistake','Careless error','Elimination mistake','Two close options','Missing fact','Incorrect guess'];
function details(q){return attempt[key(q)]??={sec:0}}
function due(){return Object.entries(review).filter(([k,v])=>questions.has(k)&&v.due<=date()&&(!window.PriyadarshiV21?.canReview||window.PriyadarshiV21.canReview(k))).sort((a,b)=>a[1].due.localeCompare(b[1].due)).map(([k])=>questions.get(k))}
const mastery117=get('mastery117',{});
function schedule(q,weak,m){
 const k=key(q),old=review[k],todayKey=date();
 if(weak&&mastery117[k]){delete mastery117[k];put('mastery117',mastery117)}
 if(!weak&&!old)return;
 if(!weak&&old.due>todayKey)return;
 const step=weak?0:(old.step??0)+1;
 if(step>=intervals.length){
  mastery117[k]=todayKey;put('mastery117',mastery117);delete review[k];return
 }
 const anchor=weak?todayKey:old.anchor;
 let due=date(intervals[step]-(!weak?intervals[step-1]:0));
 if(anchor){
  const d=new Date(anchor+'T00:00:00Z');
  if(Number.isFinite(d.getTime())){
   d.setUTCDate(d.getUTCDate()+intervals[step]);
   due=d.toISOString().slice(0,10);
  }
 }
 // A late review can earn one checkpoint per calendar day.
 if(due<=todayKey)due=date(1);
 review[k]={step,anchor,due,reason:old?.reason||'Unclassified'};
 if(m?.conf==='Guess'&&answers[k]!==q.answer&&!old?.reason)review[k].reason='Incorrect guess';
}
window.PEQueueReview117=k=>{
 if(!questions.has(k)||review[k]||mastery117[k]||!window.PriyadarshiV21?.canReview(k))return false;
 review[k]={step:0,anchor:date(),due:date(1),reason:'Unclassified'};
 if(put('review',review))return true;
 delete review[k];return false;
};
function record(q){
 let k=key(q),m=details(q),a=answers[k];if(!valid(q)||!a||m.logged)return;
 m.logged=true;let correct=a===q.answer,x=today();x.n++;if(x.restart)x.afterReset=true;if(correct)x.right++;
 schedule(q,!correct||m.conf==='Guess'||m.conf==='Doubtful'||m.flag,m);put('review',review);dirty=true;flush()
}
setInterval(()=>{
 if(document.hidden||Date.now()-inputAt>90000&&!Array.from(root.querySelectorAll('audio')).some(a=>!a.paused))return;
 let qtime=$s('#v2-qtime');if(qtime&&!done&&list[i])qtime.textContent=clock(++details(list[i]).sec);
 else if(!$s('.daily-reader,#noteContent,.daily-shell,.test-split-shell')&&!document.querySelector('.peDialog'))return;
 today().sec++;if(today().restart)today().afterReset=true;dirty=true;if(today().sec%15===0)flush()
},1000);
window.addEventListener('scroll',()=>{if(readKey&&($s('.daily-reader')||$s('#noteContent'))){positions[readKey]=window.scrollY;dirty=true}},{passive:true});
function dialog(title){let d=node('dialog','v2-dlg'),h=row(d);text(h,title,'h2');button(h,'Close',()=>d.close());let body=row(d,'v2-body');document.body.append(d);d.onclose=()=>d.remove();d.showModal();return [d,body]}
function launch(d,qs,test=false){if(window.PriyadarshiV21?.canReview)qs=qs.filter(q=>window.PriyadarshiV21.canReview(key(q)));if(!qs.length){alert('No eligible questions for practice.');return}if(session?.ids?.length&&!session.done&&!confirm('Replace the unfinished PYQ session? Existing bookmarks, progress and history stay saved.'))return;d.close();begin(test?'test':'practice',qs,test?Math.max(1,Math.ceil(qs.length*.8)):0,1/3);window.scrollTo(0,0)}
window.peStudyReason4=(k,reason)=>{
 if(!questions.has(k)||!reasons.includes(reason))return;
 review[k]??={step:0,due:date(1)};
 review[k].reason=reason;return put('review',review)
};
function reasonControl(h,q){let k=key(q);select(h,'Mistake type',reasons,review[k]?.reason||reasons[0],v=>{review[k]??={step:0,due:date(1),reason:'Unclassified'};review[k].reason=v;put('review',review)})}
const baseBegin=begin,basePick=pick,baseFinish=finish,baseRender=render,baseHome=renderHome;
begin=function(...a){if(a[1]?.length){attempt={};put('attempt',attempt)}return baseBegin.apply(this,a)};
pick=function(a){let q=list[i],eligible=q&&!done&&mode==='practice'&&valid(q)&&Object.hasOwn(q.options,a)&&!(elims[key(q)]||[]).includes(a);let res=basePick(a);if(eligible)record(q);return res};
finish=function(...a){let wasActive=!done,res=baseFinish.apply(this,a);if(wasActive&&done){if(mode==='test'){list.forEach(record);let eligible=list.filter(valid),r=eligible.filter(q=>status(q)==='right').length,w=eligible.filter(q=>status(q)==='wrong').length;if(eligible.length){mockHistory.push({date:date(),n:eligible.length,right:r,wrong:w,penalty:neg,score:r-neg*w});if(mockHistory.length>100)mockHistory.shift();put('mockHistory',mockHistory)}}dirty=true;flush()}return res};
render=function(){
 readKey=null;const res=baseRender();let panel=$s('.layout section'),q=list[i];if(!panel||!q||!$s('.question',panel))return res;
 const m=details(q),bar=node('div','v2-row v2-quiz');$s('.question',panel).before(bar);
 const time=text(bar,clock(m.sec),'strong');time.id='v2-qtime';time.title='Active time on this question';
 if(!done){
  for(let c of ['Sure','Doubtful','Guess'])button(bar,c,()=>{m.conf=m.conf===c?'':c;if(m.logged&&m.conf&&m.conf!=='Sure'){schedule(q,true,m);put('review',review)}put('attempt',attempt);render()}).setAttribute('aria-pressed',String(m.conf===c));
  button(bar,m.flag?'⚑ Review marked':'⚐ Mark for review',()=>{m.flag=!m.flag;if(m.flag&&m.logged){schedule(q,true,m);put('review',review)}put('attempt',attempt);render()}).setAttribute('aria-pressed',String(!!m.flag));
  button(bar,'Full screen',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{alert('Fullscreen unavailable')}})
 }else text(bar,m.conf||'Confidence not set','small');
 if((done||mode==='practice')&&status(q)==='wrong')reasonControl(bar,q);
 const palette=$s('.palette');if(palette){let flags=[];list.forEach((x,j)=>{if(attempt[key(x)]?.flag){flags.push(j);palette.children[j]?.classList.add('v2-mark')}});if(flags.length){let b=node('button','','⚑ Next marked · '+flags.length);b.onclick=()=>go(flags.find(j=>j>i)??flags[0]);palette.before(b)}if(list.length>80&&palette.children[i])palette.scrollTop=Math.max(0,palette.children[i].offsetTop-palette.offsetTop-100)}
 if(done){let x=row(panel);for(let c of ['Sure','Doubtful','Guess']){let a=list.filter(q=>attempt[key(q)]?.conf===c&&valid(q)&&answers[key(q)]);if(a.length)text(x,c+' · '+a.filter(q=>status(q)==='right').length+'/'+a.length+' correct','small')}}
 return res
};
function notebook(){
 let [d,body]=dialog('Smart revision & mistake notebook'),all=[...new Set([...due(),...library('wrong'),...Object.keys(review).map(k=>questions.get(k)).filter(Boolean)])],controls=row(body);
 text(body,'Review on days 1, 3, 7, 15 and 30 after a miss, guess or doubtful answer. Late reviews advance once a day.');
 button(controls,'Revise due · '+due().length,()=>launch(d,due()),'primary').disabled=!due().length;
 button(controls,'Retry wrong · '+library('wrong').length,()=>launch(d,library('wrong'))).disabled=!library('wrong').length;
 let output=row(body,'');function draw(f){output.replaceChildren();let q=all.filter(x=>f==='All mistakes'||(review[key(x)]?.reason||'Unclassified')===f);if(!q.length){text(output,'Nothing in this category yet.');return}let j=0;function more(){q.slice(j,j+20).forEach(x=>{let item=row(output,'v2-item');text(item,x.subject+' · '+x.topic+' · '+(review[key(x)]?.due?'Due '+review[key(x)].due:'Earlier mistake'),'small');text(item,x.question);let r=row(item);reasonControl(r,x);button(r,'Retry',()=>launch(d,[x]))});j+=20;if(j<q.length){let b=button(output,'More',()=>{b.remove();more()})}}more()}
 select(controls,'Mistake filter',['All mistakes',...reasons],'All mistakes',draw);draw('All mistakes');
}
function insights(){
 let [d,body]=dialog('Performance & PYQ priorities'),r=row(body);text(r,'Exam date','strong');let goal=node('input');goal.type='date';goal.value=prefs.goal||'';goal.setAttribute('aria-label','Exam target date');r.append(goal);let c=text(r,'','span');goal.onchange=()=>{prefs.goal=goal.value;put('prefs',prefs);c.textContent=goal.value?Math.round((Date.parse(goal.value)-Date.parse(date()))/86400000)+' days to target':''};goal.onchange();
 text(body,'Last 28 days · active study minutes','h3');let heat=row(body,'v2-heat');for(let i=-27;i<=0;i++){let a=days[date(i)],x=text(heat,date(i).slice(8),'span');x.title=date(i)+' · '+Math.floor((a?.sec||0)/60)+' min';if(a?.sec||a?.n){x.style.background=a.sec>1800?'#087968':'#b2e8d5';x.style.color=a.sec>1800?'white':'#163341'}}
 for(let n of [1,7,30]){let values=Array.from({length:n},(_,i)=>days[date(-i)]).filter(Boolean),sum=k=>values.reduce((s,x)=>s+(x[k]||0),0);text(body,n+'d · '+Math.floor(sum('sec')/60)+' min · '+sum('n')+' PYQ attempts · '+pct(sum('right'),sum('n'))+' accuracy')}
 if(mockHistory.length){let recent=mockHistory.slice(-5),mean=recent.reduce((s,x)=>s+150*x.score/x.n,0)/recent.length;text(body,'Recent test mean (normalized to 150 marks): '+mean.toFixed(2)+' · '+recent.length+' submitted tests. An observed score trend, not an exam prediction.');}text(body,'PYQ priorities','h3');text(body,'Ranking considers question frequency and incorrect answers. Undated papers are excluded only when a year filter is selected.');
 let filters=row(body),out=row(body,'');const maxYear=BANK.reduce((m,q)=>Math.max(m,parseInt(analyticsYear(q))||0),0);
 function draw(){let m=new Map(),y=parseInt(year.value)||0;for(let q of BANK){if(!valid(q)||(sub.value!=='All subjects'&&q.subject!==sub.value)||(y&&!(parseInt(analyticsYear(q))>maxYear-y)))continue;let k=q.subject+' · '+q.topic,a=m.get(k)||{qs:[],r:0,w:0};a.qs.push(q);if(history[key(q)]==='right')a.r++;if(history[key(q)]==='wrong')a.w++;m.set(k,a)}
 out.replaceChildren();if(y)text(out,'Dated records '+(maxYear-y+1)+'–'+maxYear,'small');for(let [k,a] of [...m].sort((a,b)=>(b[1].w*10+b[1].qs.length-b[1].r)-(a[1].w*10+a[1].qs.length-a[1].r)).slice(0,15)){let x=row(out,'v2-item');text(x,k,'strong');text(x,a.qs.length+' valid PYQs · '+a.w+' wrong · '+pct(a.r,a.r+a.w)+' accuracy');button(x,'Timed test (up to 25)',()=>launch(d,a.qs.slice(0,25),true))}}
 let sub=select(filters,'Subject',['All subjects',...new Set(BANK.map(q=>q.subject))],'All subjects',draw),year=select(filters,'Years',['All years','5 years','10 years','15 years'],'All years',draw);draw();
}
function flashcards(n,i){
 const qs=window.dailyQuestions?.[n+'-'+i]||[];if(!qs.length)return;
 let [d,b]=dialog('Quick revision · '+DAILY28[n][i].subject),pos=0;
 function draw(){b.replaceChildren();text(b,'Card '+(pos+1)+' of '+qs.length,'small');let [q,opts,a,page,exp]=qs[pos];text(b,q,'h3');let answer=text(b,'Answer: '+opts[a]+' — '+exp);answer.hidden=true;let r=row(b);
 button(r,'Reveal answer',()=>{answer.hidden=false});button(r,'Previous',()=>{pos=(pos+qs.length-1)%qs.length;draw()});button(r,'Next',()=>{pos=(pos+1)%qs.length;draw()});
 button(r,'Read source page '+page,()=>{d.close();dailyRead(n,i);requestAnimationFrame(()=>document.getElementById('daily-page-'+(page-1))?.scrollIntoView({block:'start'}))})}draw()
}
function studyNotebook(){let [d,b]=dialog('Reading notebook');if(!excerpts.length){text(b,'Select text in a chapter and choose Save selected text. Existing annotations remain in their original reader.');return}excerpts.forEach((x,i)=>{let el=row(b,'v2-item');text(el,x.source,'small');text(el,x.text);button(el,'Remove excerpt',()=>{if(!confirm('Remove this saved excerpt? Notes are unchanged.'))return;excerpts.splice(i,1);put('excerpts',excerpts);d.close();studyNotebook()})})}
const prevDay=dailyDay;
dailyDay=function(n){return Promise.resolve(prevDay(n)).then(()=>{
 let shell=$s('.daily-shell:not(.test-split-shell)');if(!shell||!new RegExp('^Day\\s+'+n+'(?:\\D|$)').test(shell.querySelector('.daily-hero h2')?.textContent||''))return;
 let total=0,completed=0,correct=0;
 shell.querySelectorAll('.daily-subject').forEach(card=>{let match=card.querySelector('button[onclick^="dailyRead"]')?.getAttribute('onclick').match(/dailyRead\((\d+),(\d+)\)/);if(!match||+match[1]!==+n)return;let i=+match[2],qs=window.dailyQuestions?.[n+'-'+i];if(!qs?.length)return;let answers=[];try{answers=JSON.parse(localStorage.getItem('pe2:quiz:'+n+'-'+i)||'[]')}catch{}if(!Array.isArray(answers))answers=[];total+=qs.length;completed+=Math.min(answers.length,qs.length);correct+=answers.slice(0,qs.length).filter((a,j)=>a===qs[j][2]).length;
 if(!card.querySelector('.v2-flash'))button(card.querySelector('button[onclick^="dailyRead"]').parentNode,'Quick revision',()=>flashcards(n,i),'v2-flash');
 });if(total&&!shell.querySelector('.v2-day-practice')){let status=node('p','v2-day-practice','Local practice · '+completed+'/'+total+' answered · '+pct(correct,completed)+' accuracy');shell.querySelector('.daily-hero').append(status)}
})};
function search(){
 let [d,body]=dialog('Search study material & PYQs'),input=node('input');input.type='search';input.placeholder='Search a topic, question or daily notes';input.style.width='100%';body.append(input);const out=row(body,'');let timeout;
 function run(){out.replaceChildren();let q=input.value.trim().toLowerCase();if(q.length<2){text(out,'Enter at least two characters.');return}
 for(let n=1;n<=28;n++)for(let [i,x] of (DAILY28[n]||[]).entries())if(x.title&&[x.title,x.subject,'day '+n].join(' ').toLowerCase().includes(q)){let e=row(out,'v2-item');text(e,'Day '+n+' · '+x.subject+' — '+x.title,'strong');button(e,'Open day',()=>{d.close();dailyDay(n)})}
 let matches=BANK.filter(x=>(x.subject+' '+x.topic+' '+x.question).toLowerCase().includes(q));text(out,matches.length+' PYQ matches (first 30 shown)','small');
 matches.slice(0,30).forEach(x=>{let e=row(out,'v2-item');text(e,x.subject+' · '+x.topic,'small');text(e,x.question);button(e,'Practice',()=>launch(d,[x]))})}
 input.oninput=()=>{clearTimeout(timeout);timeout=setTimeout(run,170)};run();input.focus();
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();search()}});
function showPreferences(){let [d,b]=dialog('Reading preferences'),r=row(b);text(r,'Theme','strong');select(r,'Theme',['Default','Sepia','AMOLED'],prefs.theme||'Default',v=>{prefs.theme=v;put('prefs',prefs);applyTheme()});text(b,'Settings are stored on this device. Existing theme and blue light filter remain available.')}
function applyTheme(){document.body.classList.toggle('v2-sepia',prefs.theme==='Sepia');document.body.classList.toggle('v2-amoled',prefs.theme==='AMOLED')};applyTheme();
function readerTools(host,k,textReader){
 readKey=k;selectedExcerpt='';lastPosition=positions[k]||0;const bar=node('div','v2-row v2-reader-tools');host.after(bar);
 if(lastPosition>100)button(bar,'Resume reading',()=>window.scrollTo(0,lastPosition));
 if(textReader){button(bar,'A−',()=>{let v=Math.max(13,(prefs.font||17)-1);prefs.font=v;put('prefs',prefs);$s('#noteContent').style.fontSize=v+'px'});button(bar,'A+',()=>{let v=Math.min(28,(prefs.font||17)+1);prefs.font=v;put('prefs',prefs);$s('#noteContent').style.fontSize=v+'px'});if(prefs.font)$s('#noteContent').style.fontSize=prefs.font+'px'}
 let ruler=null;const move=e=>{if(ruler)ruler.style.top=Math.max(0,e.clientY-18)+'px'};button(bar,'Reading ruler',()=>{if(ruler){ruler.remove();ruler=null;document.removeEventListener('pointermove',move)}else{ruler=node('div','v2-ruler');ruler.style.top='45vh';root.append(ruler);document.addEventListener('pointermove',move)}});button(bar,'Theme options',showPreferences);
 if(textReader)button(bar,'Save selected text',()=>{const v=selectedExcerpt;if(!v){alert('Select text inside the notes first.');return}if(v.length>3000){alert('Select up to 3,000 characters.');return}excerpts.push({text:v,source:noteSubject+' · '+NOTES[noteIndex]?.title});put('excerpts',excerpts);alert('Saved to reading notebook.')});
}
const oldRead=dailyRead;dailyRead=function(n,i){let res=oldRead(n,i),h=$s('.daily-readerbar');if(h)readerTools(h,'day:'+n+':'+i,false);const box=$s('.peAudio');if(box)audioTools(box,n,i);return res};
const oldNote=notePage;notePage=function(j){let res=oldNote(j),host=$s('#noteContent');if(host)readerTools(host.parentNode.querySelector('.noteLang')||host,'note:'+noteSubject+':'+noteIndex,true);return res};
function audioTools(box,n,i){
 const a=box.querySelector('audio');if(!a)return;let r=row(box),k=n+':'+i,sleep=null;
 button(r,'−10s',()=>{a.currentTime=Math.max(0,a.currentTime-10)});
 button(r,'+10s',()=>{if(Number.isFinite(a.duration))a.currentTime=Math.min(a.duration,a.currentTime+10)});
 button(r,'Pin player',()=>box.classList.toggle('v2-audio-stick'));
 button(r,'Bookmark time',()=>{if(!Number.isFinite(a.duration))return;(audioMarks[k]??=[]).push(Math.floor(a.currentTime));audioMarks[k]=[...new Set(audioMarks[k])].sort((a,b)=>a-b);put('audioMarks',audioMarks);refresh()});
 let bookmarks=row(r,'v2-row');function refresh(){bookmarks.replaceChildren();for(let t of audioMarks[k]||[]){button(bookmarks,clock(t),()=>{a.currentTime=t});button(bookmarks,'×',()=>{audioMarks[k]=audioMarks[k].filter(x=>x!==t);put('audioMarks',audioMarks);refresh()}).setAttribute('aria-label','Remove '+clock(t)+' bookmark')}}refresh();
 select(r,'Sleep timer',['Sleep off','15 min','30 min','60 min'],'Sleep off',v=>{clearTimeout(sleep);if(parseInt(v))sleep=setTimeout(()=>{if(box.isConnected)a.pause()},parseInt(v)*60000)})
}
function streak(){
 let n=0;
 for(let i=0;i<366;i++){
  const a=days[date(-i)];
  if(a?.restart){if(a.afterReset)n++;break}
  if(a?.sec||a?.n||a?.studied)n++;else if(i)break;
 }
 return n
}
function drawMetrics(m){
 const x=today();m.replaceChildren();
 for(const [v,l] of [[Math.floor(x.sec/60)+'m','Study today'],[String(x.n),'PYQs attempted'],[pct(x.right,x.n),'Today’s accuracy'],[String(streak()),'Day streak']]){
  const q=row(m,'');text(q,v,'strong');text(q,l,'small')
 }
}
function replaceDays(next){
 for(const k of Object.keys(days))delete days[k];
 Object.assign(days,next);
 const m=$s('.v2-dashboard .v2-metrics');if(m)drawMetrics(m)
}
window.addEventListener('storage',e=>{
 if(e.key===prefix+'days'&&e.newValue){
  const next=get('days',null);
  if(next&&next._resetId!==days._resetId)replaceDays(next)
 }
});
function resetDashboard(){
 const [d,b]=dialog('Reset dashboard');
 d.setAttribute('aria-label','Reset dashboard');d.style.maxWidth='min(94vw,540px)';
 const choices=[
  ['Reset today’s activity','Clear today’s time, attempts and accuracy. Earlier days remain.'],
  ['Reset study time','Clear only today’s study time. Keep attempts, accuracy and streak.'],
  ['Reset performance','Clear only today’s PYQ attempts and accuracy. Keep study time and streak.'],
  ['Reset day streak','Start at zero. Your next recorded activity starts a new streak. Keep all daily records.'],
  ['Reset all dashboard statistics','Erase daily time, PYQ counts, accuracy and streak for all dates, including the Study insights activity chart.']
 ];
 function menu(){
  b.replaceChildren();text(b,'Choose what to reset on this device. Notes, bookmarks, highlights, test results and revision history stay saved.');
  for(const [i,[label,info]] of choices.entries()){
   const item=row(b,'v2-item');button(item,label,()=>confirmReset(i)).style.minHeight='44px';text(item,info,'p')
  }
 }
 function confirmReset(i){
  const [label,info]=choices[i];b.replaceChildren();text(b,label+'?','h3');text(b,info);text(b,'This cannot be undone. Only this device is affected.');
  const actions=row(b);button(actions,'Cancel',()=>d.close()).focus();
  const confirm=button(actions,'Confirm reset',()=>{
   flush();
   const day=date(),next=i===4?{}:{...days},a={...today()};
   if(i===0){next[day]={sec:0,n:0,right:0,restart:!!a.restart}}
   if(i===1||i===2){
    a.studied=!!(a.studied||a.sec||a.n);
    if(i===1)a.sec=0;else a.n=a.right=0;
    next[day]=a
   }
   if(i===3)next[day]={...a,restart:true,afterReset:false};
   next._resetId=String(Date.now());
   if(!put('days',next)){text(b,'Could not save. Check browser storage and try again.');return}
   replaceDays(next);d.close()
  });confirm.style.cssText='background:#b42318;color:white;min-height:44px'
 }
 menu()
}
function dashboard(){
 if($s('.v2-dashboard'))return;const hero=$s('.hero');if(!hero)return;let x=today(),box=node('section','v2-dashboard');
 text(box,'Your study dashboard','h2');text(box,'Activity recorded on this device from V2 onward. Existing revision history is preserved.');
 drawMetrics(row(box,'v2-metrics'));
 let bar=row(box);button(bar,'Daily targets',()=>dailyHome());button(bar,'Revision due · '+due().length,notebook);button(bar,'Study insights',insights);button(bar,'Search · Ctrl+K',search);button(bar,'Reading preferences',showPreferences);button(bar,'Reading notebook',studyNotebook);button(bar,'Backup & restore',()=>location.assign('reset.html'));if(window.peOffline)button(bar,'Offline & install',()=>window.peOffline());
 button(bar,'Reset dashboard',resetDashboard);
 button(bar,'Master Reset',()=>location.assign('reset.html#danger')).style.borderColor='#fb998b';
 hero.after(box)
}
renderHome=function(...args){readKey=null;flush();let res=baseHome.apply(this,args);dashboard();return res};
dashboard();
})();
;(()=>{try{const stamp=sessionStorage.getItem('pe.resetAt');window.addEventListener('pageshow',e=>{if(e.persisted&&stamp!==sessionStorage.getItem('pe.resetAt'))location.reload()})}catch{}})();