"use strict";
const $=id=>document.getElementById(id);
const symbols=['heart','money','people','eye'];
const colors=['#ed7969','#f3c364','#95c6a3','#b7a3e6'];
const details=['Skończą się siły, a z nimi twoje życie.','Bez grosza stracisz dom i ruszysz w świat.','Kiedy stracisz zaufanie wsi, sąsiedzi cię przepędzą.','Jeśli stracisz rozum, usłyszysz głos pól.'];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const pic=id=>'assets/'+id+'.webp';
const key='wilcze.doly.game.v1';
let s,seen=[],writable=true;
try{
 s=JSON.parse(localStorage.getItem(key));seen=JSON.parse(localStorage.getItem(key+'.seen'))||[];
 if(!s?.values||s.day<1||s.day>21||!Array.isArray(s.log)||!scene(s))s=null;
}catch{s=null}
if(!s)s=start();
function save(){
 if(s.phase==='end'&&!seen.includes(s.ending))seen.push(s.ending);
 try{localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(key+'.seen',JSON.stringify(seen))}
 catch{writable=false}
}
const modal=$('modal');
const trade=()=>jobs[s.job][Number(s.face>=10)];
const age=()=>s.age+([2,3,4].includes(s.age%10)?' lata':' lat');
const date=d=> d<20?(12+d)+' października 1927':(d-19)+' listopada 1927';
const button=(txt,act,symbol)=>'<button class="action" data-act="'+act+'"><i></i>'+(symbol?icon(symbol):'')+'<span>'+txt+'</span><i></i></button>';
function effects(arr){
 return '<div class="diff">'+arr.map((v,i)=>!v?'':'<span class="'+(v<0?'bad':'')+'" style="--tint:'+colors[i]+'" title="'+stats[i]+'" aria-label="'+stats[i]+' '+v+'">'+icon(symbols[i])+(v>0?'+':'')+v+'</span>').join('')+'</div>';
}
function draw(){
 const event=scene(s),last=s.log.at(-1),ask=s.phase==='choice',end=s.phase==='end';
 $('profile').innerHTML='<img alt="" src="'+pic(s.face)+'"><div><strong>'+s.name+'</strong><small>'+trade()+' · '+age()+'</small></div>';
 $('meters').innerHTML=stats.map((name,i)=>'<span class="meter '+(s.values[i]<=20?'low':'')+'" style="--tint:'+colors[i]+'" title="'+name+' · '+s.values[i]+'/100">'+icon(symbols[i])+'<b>'+s.values[i]+'</b><span class="track"><i style="width:'+s.values[i]+'%"></i></span><em></em></span>').join('');
 $('meters').ariaLabel=stats.map((name,i)=>name+' '+s.values[i]).join(', ')+'. Zasady gry';
 $('day').innerHTML='Dzień '+s.day+'<b></b>'+date(s.day);
 const face=end?s.face:event.person;
 if($('face').getAttribute('src')!==pic(face)){
  $('face').src=pic(face);
  $('card').classList.remove('enter');
  void $('card').offsetWidth;
  $('card').classList.add('enter');
 }
 $('card').style.cursor=ask?'grab':'default';
 $('speaker').textContent=end?endings[s.ending][0]:ask?speakers[event.person]:last.choice;
 $('speech').innerHTML=ask?'<div>'+event.text+'</div>':'<div>'+last.result+'</div>'+(end?'<div class="eyebrow">Odkryte zakończenia · '+seen.length+' / '+endings.length+'</div>':effects(last.diff));
 $('choices').innerHTML=ask?event.choices.map((a,i)=>button(a.label,i,a.icon)).join(''):end?button('Nowe życie','new','star')+button('Dziennik','journal','book'):button('Następny dzień','next','star');
 const speech=$('speech');
 speech.classList.remove('enter');void speech.offsetWidth;speech.classList.add('enter');
 if(ask){
  Array.from($('choices').children).forEach((el,i)=>{
   const preview=()=>showChanges(event.choices[i].effects);
   el.onpointerenter=ev=>{if(ev.pointerType==='mouse')preview()};
   el.onfocus=preview;
   el.onblur=el.onpointerleave=()=>showChanges([]);
  })
 }
 if(s.day<21&&!end){const pre=new Image();pre.src=pic(scene({...s,day:s.day+1}).person)}
}
function showChanges(changes){
 document.querySelectorAll('.meter em').forEach((em,i)=>{
  const n=changes[i];em.textContent=n?(n>0?'+':'')+n:'';
  em.style.color=n>0?'#abdfb1':'#ff9883';
 });
}
let lastTime=-1000;
function play(act){
 const now=performance.now();
 if(now-lastTime<250)return;
 if(act==='new'){
  let old=s.name;do{s=start()}while(s.name===old);
  modal.close();
 }else if(act==='next'&&s.phase==='result')advance(s);
 else if((act==='0'||act==='1')&&s.phase==='choice')decide(s,Number(act));
 else return;
 lastTime=now;save();draw();chime(s.phase==='end'?98:s.phase==='result'?164.81:246.94);
 window.scrollTo(0,0);
}
function show(page){
 const heading=t=>'<h2 id="modalHeading">'+t+'</h2>';
 let body='';
 if(page==='profile'){
  body='<img alt="" class="bio" src="'+pic(s.face)+'">'+heading(s.name)+'<div class="eyebrow">'+trade()+' · '+age()+'</div><p>'+jobs[s.job][2]+'</p><p>'+past[s.history]+'</p><p class="eyebrow">Wilcze Doły · powiat łomżyński</p>'+button('Wróć do gry','close');
 }else if(page==='journal'){
  body=heading('Dziennik')+'<div class="eyebrow">'+s.name+' · Dzień '+s.day+' z 21</div>';
  if(!s.log.length)body+='<p>13 października 1927</p><p>We wsi mówią, że w Zaduszki żniwiarz wróci po swoich. Zostały trzy tygodnie.</p><p>Tu zapiszą się twoje decyzje i ich skutki.</p>';
  body+=[...s.log].reverse().map(l=>'<section class="entry"><div class="eyebrow">'+date(l.day)+'</div><h3>'+speakers[l.person]+'</h3><p>'+l.text+'</p><h3>'+l.choice+'</h3><p>'+l.result+'</p>'+effects(l.diff)+'</section>').join('');
 }else if(page==='rules'){
  body=heading('Jak grać')+'<p>Przetrwaj do Zaduszek i zdecyduj o losie wsi. Każdego dnia wybierz jedną odpowiedź. Jeśli którykolwiek wskaźnik spadnie do zera, twoja historia dobiegnie końca.</p>'+
  stats.map((name,i)=>'<div class="rule" style="--tint:'+colors[i]+'">'+icon(symbols[i])+'<div><strong>'+name+' · '+s.values[i]+'/100</strong>'+details[i]+'</div></div>').join('')+
  '<p>Wybierz przycisk, przeciągnij portret w lewo lub w prawo albo użyj strzałek. Przytrzymaj i przeciągnij portret, by podejrzeć zmiany. Spacją przejdziesz do następnego dnia.</p>'+button('Wróć do gry','close');
 }else if(page==='confirm'){
  body=heading('Zacząć od nowa?')+'<p>Stracisz bieżący zapis. Nowa postać otrzyma losowy życiorys. Odkryte zakończenia pozostaną w kronice.</p>'+button('Losuj nową postać','new')+button('Wróć do gry','close');
 }else if(page==='ends'){
  body=heading('Kronika wsi')+'<p class="eyebrow">Odkryte zakończenia · '+seen.length+' / '+endings.length+'</p>'+endings.map((end,i)=>'<div class="entry">'+(seen.includes(i)?'<h3>'+end[0]+'</h3><p>'+end[1]+'</p>':'<span class="eyebrow">'+(i+1)+' · Nieodkryte</span>')+'</div>').join('');
 }else{
  body=heading('Wilcze Doły')+'<div class="eyebrow">Dzień '+s.day+' z 21</div>'+button('Wróć do gry','close')+button('Twój życiorys','profile')+button('Jak grać','rules')+button('Kronika wsi','ends')+button('Nowe życie',s.phase==='end'?'new':'confirm')+'<p>'+(writable?'Gra zapisuje się automatycznie w tej przeglądarce.':'Zapis w tej przeglądarce jest niedostępny.')+'</p>';
 }
 $('content').innerHTML=body;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('close').focus({preventScroll:true});
}
$('profile').onclick=()=>show('profile');
$('journal').onclick=()=>show('journal');
$('meters').onclick=()=>show('rules');
$('settings').onclick=()=>show('menu');
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-act]')?.dataset.act;
 if(!action)return;
 if(action==='close')modal.close();
 else if(['new','next','0','1'].includes(action))play(action);
 else show(action);
});
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(e.key==='Escape')show('menu');
 if(e.key.toLowerCase()==='d')show('journal');
 if(['ArrowLeft','ArrowRight','1','2'].includes(e.key)){
  e.preventDefault();play(['1','ArrowLeft'].includes(e.key)?'0':'1');
 }else if((e.key===' '||e.key==='Enter')&&s.phase==='result'&&e.target.tagName!=='BUTTON'){
  e.preventDefault();play('next');
 }
});
const card=$('card');
let drag=null;
card.onpointerdown=e=>{
 if(s.phase!=='choice'||!e.isPrimary||e.button!==0)return;
 card.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,dist:0};
 card.style.transition='none';
};
card.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const x=drag.dist=Math.min(135,Math.max(-135,e.clientX-drag.x));
 card.style.transform='translateX('+x+'px) rotate('+x/11+'deg)';
 const selected=Math.abs(x)<20?-1:x<0?0:1;
 [...$('choices').children].forEach((b,i)=>b.classList.toggle('selected',selected===i));
 showChanges(scene(s).choices[selected]?.effects||[]);
};
card.onpointerup=card.onpointercancel=card.onlostpointercapture=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const x=drag.dist;drag=null;
 card.style.transition='transform .25s ease';card.style.transform='';
 showChanges([]);document.querySelectorAll('.selected').forEach(b=>b.classList.remove('selected'));
 if(e.type==='pointerup'&&Math.abs(x)>62)play(x<0?'0':'1');
};
let ctx,master,sound=false;
function tone(freq,volume,at,duration){
 const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+at;
 osc.type='sine';osc.frequency.value=freq;osc.connect(gain);gain.connect(master);
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+Math.min(.15,duration*.08));gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.start(t);osc.stop(t+duration+.01);
}
function chime(base){
 if(!sound)return;
 tone(base,.115,0,1.8);tone(base*2.002,.035,0,1.5);tone(base*1.5,.04,.18,2.1);
}
function atmosphere(){
 if(!sound||document.hidden)return;
 tone(73.42,.09,0,10);tone(110,.055,.5,10);tone(pick([146.83,164.81,174.61,220]),.04,2,7);
 tone(pick([220,293.66,349.23]),.024,4,5);
}
function audioIcon(){
 $('audio').innerHTML=icon(sound?'on':'off');
 $('audio').title=$('audio').ariaLabel=sound?'Wycisz dźwięk':'Włącz dźwięk';
 $('audio').setAttribute('aria-pressed',String(sound));
}
$('audio').onclick=async()=>{
 if(!ctx){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  master=ctx.createGain();master.connect(ctx.destination);
 }
 sound=!sound;audioIcon();
 if(sound){await ctx.resume();atmosphere();chime(220)}else await ctx.suspend();
};
document.addEventListener('visibilitychange',()=>{if(sound){if(document.hidden)ctx.suspend();else ctx.resume()}});
setInterval(atmosphere,7500);
for(let i=0;i<36;i++){
 const mote=document.createElement('b'),size=1+Math.random()*2;
 mote.style.cssText='left:'+Math.random()*100+'%;top:'+(47+Math.random()*52)+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(5+Math.random()*9)+'s';
 $('sparks').append(mote);
}
save();audioIcon();draw();
