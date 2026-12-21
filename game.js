"use strict";
const $=id=>document.getElementById(id);
const modal=$('modal'),panel=$('heroes'),key='wilcze.doly.rpg.3';
const pic=id=>'assets/'+id+'.webp?v=3';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const dice='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1 29 9v14l-13 8L3 23V9ZM3 9l13-1 13 1-4 12-9 10-9-10ZM7 21l9-13 9 13Zm9-20v7M3 23l4-2m22 2-4-2"/></svg>';
const signed=n=>n>0?'+'+n:String(n);
const labels=['CHA','INT','SIŁ','ZRĘ','PER'];
const escapeHTML=val=>String(val).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let s=null,seen=[],writable=true,selected=0,lastAction=-1000,timer;
const hero=()=>RPG.heroes.find(h=>h.id===s?.hero);
try{
 s=JSON.parse(localStorage.getItem(key));
 if(!hero()||!Object.hasOwn(scenes,s.node)||!Array.isArray(s.log)||!Array.isArray(s.items)||!['choice','result','recap','end'].includes(s.phase))s=null;
 seen=JSON.parse(localStorage.getItem(key+'.ends'))||[];
 if(!Array.isArray(seen))seen=[];
}catch{s=null}
function save(){
 if(s?.phase==='end'&&!seen.includes(s.ending))seen.push(s.ending);
 try{
  if(s)localStorage.setItem(key,JSON.stringify(s));else localStorage.removeItem(key);
  localStorage.setItem(key+'.ends',JSON.stringify(seen));
 }catch{writable=false}
}
function statrow(h){
 return '<span class="statrow">'+h.stats.map((v,i)=>'<span title="'+RPG.stats[i]+' ('+signed(RPG.mod(v))+')" class="'+(v===Math.max(...h.stats)?'best':'')+'">'+labels[i]+'<strong>'+v+'</strong></span>').join('')+'</span>';
}
function health(hp,san){
 return '<span class="life"><span style="--tint:var(--hp)" title="Punkty życia">'+icon('heart')+hp+'</span><span style="--tint:var(--san)" title="Poczytalność">'+icon('eye')+san+'</span></span>';
}
const action=(text,target)=>'<button class="action solo" data-act="'+target+'"><i></i>'+text+'<i></i></button>';
panel.innerHTML=RPG.heroes.map((h,i)=>'<button class="hero" aria-pressed="false" data-hero="'+i+'"><span class="seal"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></span><span class="paint"><img src="'+pic(portraits[h.id])+'" alt="" draggable="false"></span><span class="about"><span class="role"><i></i>'+h.role+'<i></i></span><strong class="heroName">'+h.name+'</strong><span class="flavor">'+shortBio[h.id]+'</span>'+statrow(h)+health(h.maxHp,h.maxSan)+'</span></button>').join('');
const narrow=matchMedia('(max-width:860px)');
function select(index,scroll=true){
 selected=(index+3)%3;
 [...panel.children].forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
 $('dots').innerHTML=RPG.heroes.map((h,i)=>'<span class="'+(i===selected?'lit':'')+'"></span>').join('');
 $('start').ariaLabel='Rozpocznij grę – '+RPG.heroes[selected].name;
 if(narrow.matches&&scroll){
  const el=panel.children[selected];
  panel.scrollTo({left:el.offsetLeft-panel.offsetLeft+(el.offsetWidth-panel.clientWidth)/2,behavior:'instant'});
 }
}
panel.addEventListener('scroll',()=>{
 if(!narrow.matches||s)return;
 clearTimeout(timer);
 timer=setTimeout(()=>{
  const mid=panel.getBoundingClientRect().left+panel.clientWidth/2;
  const ds=[...panel.children].map(c=>Math.abs(c.getBoundingClientRect().left+c.offsetWidth/2-mid));
  select(ds.indexOf(Math.min(...ds)),false);
 },35);
});
window.addEventListener('resize',()=>{if(!s)select(selected)});
panel.onclick=e=>{const el=e.target.closest('.hero');if(el)select(Number(el.dataset.hero))};
$('prev').onclick=()=>select(selected-1);$('after').onclick=()=>select(selected+1);
$('start').onclick=()=>{if(!s){s=RPG.start(RPG.heroes[selected].id);lastAction=performance.now();save();draw();chime(220)}};
function meter(title,v,max,sym,tint){
 return '<div class="readout '+(v<=3?'low':'')+'" style="--tint:var(--'+tint+');--value:'+100*v/max+'%">'+icon(sym)+'<span><small>'+title+'</small>'+v+'/'+max+'<i><b></b></i></span></div>';
}
const sceneName=(node)=>chapter(node)===4?'IV · '+routeNames[route(s)]:chapterNames[chapter(node)];
function options(event){
 return event.choices.map((c,i)=>{
  const t=c.test,bonus=t&&owns(s,t[2]),chance=t?RPG.chance(s,t):0;
  let info=t?'<span class="choiceInfo" title="'+RPG.stats[t[0]]+' · próg '+t[1]+(bonus?' · '+t[2]+' +3':'')+'">'+dice+'<span>'+labels[t[0]]+' '+chance+'%</span></span>':'';
  return '<button class="action" data-act="'+i+'"><i></i><span class="num">'+(i+1)+'</span><span>'+c.label+'</span>'+info+'<i></i></button>';
 }).join('');
}
function rollInfo(c){
 if(!c)return '';
 return '<div class="odds">'+dice+'<strong class="'+(c.success?'good':'bad')+'">'+(c.success?'Sukces':'Porażka')+'</strong><small>'+RPG.stats[c.stat]+' · '+c.roll+(c.mod<0?' − ':' + ')+Math.abs(c.mod)+' = '+(c.mod+c.roll)+' · próg '+c.dc+(c.roll===1||c.roll===20?' · rzut naturalny':'')+'</small></div>';
}
function changes(l){
 let rows=[];
 function delta(name,value){if(value)rows.push('<span class="'+(value>0?'good':'bad')+'">'+escapeHTML(name)+' '+signed(Number(value))+'</span>')}
 delta('Życie',l.hp);delta('Poczytalność',l.san);
 l.added.forEach(x=>rows.push('<span class="good">+ '+escapeHTML(x)+'</span>'));
 l.removed.forEach(x=>rows.push('<span class="bad">− '+escapeHTML(x)+'</span>'));
 Object.entries(l.relations).forEach(([name,n])=>delta(name,n));
 return rows.length?'<div class="results">'+rows.join('')+'</div>':'';
}
function spread(r){
 const h=hero();
 const para=t=>'<p>'+escapeHTML(t)+'</p>';
 const delta=x=>x?' <em class="'+(x>0?'good':'bad')+'">('+signed(Number(x))+')</em>':'';
 const picture=(face,title)=>'<div class="stamp"><img alt="" src="'+pic(face)+'"><h3>'+escapeHTML(title)+'</h3></div>';
 const rel=Object.entries(r.relations).filter(([k,v])=>v).map(([k,v])=>escapeHTML(k)+' '+signed(Number(v))).join(' · ');
 return '<div class="record"><div class="eyebrow">'+dates[r.n]+' 1927</div>'+
  '<h2>'+(r.n?'Kronika rozdziału':'Kronika prologu')+'</h2><div class="theme">'+para(r.theme)+'</div>'+
  '<div class="columns"><section>'+picture(22,'Wilcze Doły')+r.village.map(para).join('')+'</section>'+
  '<section>'+picture(portraits[h.id],h.name)+r.self.map(para).join('')+
  '<div class="condition">Życie '+r.hp+'/'+h.maxHp+delta(r.dh)+' · Poczytalność '+r.san+'/'+h.maxSan+delta(r.ds)+'</div></section></div>'+
  '<div class="footnote">'+(rel?'<b>Relacje</b> '+rel+'<br>':'')+'<b>Ekwipunek</b> '+(r.items.map(escapeHTML).join(' · ')||'Puste kieszenie')+'</div></div>';
}
function draw(){
 const picking=!s;
 document.body.classList.toggle('picking',picking);
 $('picker').hidden=!picking;$('play').hidden=picking;
 window.scrollTo(0,0);
 if(picking){select(selected);return}
 const h=hero(),e=scenes[s.node](s),l=s.log.at(-1),end=s.phase==='end',result=s.phase==='result';
 $('profile').innerHTML='<img alt="" src="'+pic(portraits[s.hero])+'"><div><strong>'+h.name+'</strong><small>'+h.role+'</small></div>';
 $('meters').innerHTML=meter('Życie',s.hp,h.maxHp,'heart','hp')+meter('Poczytalność',s.san,h.maxSan,'eye','san');
 $('meters').ariaLabel='Życie '+s.hp+' z '+h.maxHp+', poczytalność '+s.san+' z '+h.maxSan+'. Zasady';
 $('day').textContent=end?'Epilog':sceneName(s.node);
 const recap=s.phase==='recap';
 $('scene').hidden=recap;$('recap').hidden=!recap;
 if(recap){
  $('recap').innerHTML=spread(s.chapters.at(-1))+action(sceneName(s.pending),'next');
  return;
 }
 const face=end?portraits[s.hero]:e.face;
 if($('face').getAttribute('src')!==pic(face)){
  $('face').src=pic(face);$('card').classList.remove('enter');void $('card').offsetWidth;$('card').classList.add('enter');
 }
 $('who').textContent=end?h.name:result?'Twój wybór':captions[face];
 $('speaker').textContent=end?endings[s.ending][0]:result?l.choice:e.title;
 $('speech').innerHTML=end?endings[s.ending][1]+'<div class="trail">Odkryte zakończenia · '+seen.length+' / '+Object.keys(endings).length+'</div>':result?rollInfo(l.check)+escapeHTML(l.result)+changes(l):escapeHTML(e.text);
 $('choices').innerHTML=end?action('Wybierz nową postać','reset')+action('Dziennik','journal'):!result&&!e.next?options(e):action(s.ending?'Zakończenie':(result?l.next:e.next).startsWith('end:')?'Zakończenie':chapter(result?l.next:e.next)!==chapter(s.node)?'Kronika rozdziału':'Dalej','next');
 $('speech').classList.remove('enter');void $('speech').offsetWidth;$('speech').classList.add('enter');
}
function play(a){
 if(!s||performance.now()-lastAction<230)return;
 if(a==='next'&&s.phase!=='end'){RPG.advance(s)}
 else if(s.phase==='choice'&&/^[0-4]$/.test(a)){
  let e=scenes[s.node](s);
  if(!e.choices[+a])return;
  RPG.choose(s,e,+a);
 }else return;
 lastAction=performance.now();save();draw();chime(s.ending?98:s.phase==='result'?164.81:246.94);
}
function show(page){
 const heading=t=>'<h2 id="modalHeading">'+t+'</h2>';
 let body='';
 if(page==='profile'&&s){
  const h=hero();
  body='<img alt="" class="bio" src="'+pic(portraits[s.hero])+'">'+heading(h.name)+'<div class="eyebrow">'+h.role+'</div><p>'+bios[s.hero]+'</p>'+statrow(h)+health(s.hp+'/'+h.maxHp,s.san+'/'+h.maxSan)+'<h3>Ekwipunek</h3><p class="item">'+(s.items.length?s.items.map(escapeHTML).join(' · '):'Puste kieszenie')+'</p>';
  if(Object.keys(s.relations).length)body+='<h3>Relacje</h3>'+Object.entries(s.relations).map(([k,v])=>'<div class="row">'+escapeHTML(k)+'<span>'+signed(Number(v))+'</span></div>').join('');
  body+=action('Wróć do gry','close');
 }else if(page==='journal'&&s){
  body=heading('Dziennik')+'<div class="eyebrow">'+hero().name+' · Wybory i ich skutki</div>';
  if(s.chapters.length)body+='<h3>Kronika rozdziałów</h3>'+s.chapters.map(r=>'<details><summary>'+(r.n===4?'IV · '+routeNames[route(s)]:chapterNames[r.n])+'</summary>'+spread(r)+'</details>').join('')+'<h3>Ostatnie decyzje</h3>';
  if(!s.log.length)body+='<p>Tu zapiszą się twoje wybory i ich skutki.</p>';
  body+=[...s.log].reverse().map(l=>'<section class="entry"><div class="eyebrow">'+sceneName(l.node)+'</div><h3>'+escapeHTML(l.title)+'</h3><p>'+escapeHTML(l.text)+'</p><h3>'+escapeHTML(l.choice)+'</h3>'+rollInfo(l.check)+'<p>'+escapeHTML(l.result)+'</p>'+changes(l)+'</section>').join('');
 }else if(page==='rules'){
  const h=s?hero():RPG.heroes[selected];
  body=heading('Jak grać')+'<p>Decyzje zmieniają przebieg kolejnych rozdziałów. Po każdym rozdziale w dzienniku znajdziesz opis losów wsi i swojej postaci. Gdy życie lub poczytalność spadnie do zera, historia postaci się kończy.</p><h3>'+h.name+'</h3>'+health(h.maxHp,h.maxSan)+RPG.stats.map((v,i)=>'<div class="row">'+labels[i]+' · '+v+'<span>'+h.stats[i]+' ('+signed(RPG.mod(h.stats[i]))+')</span></div>').join('')+'<p>Przy wyborze z kością zobaczysz cechę i szansę sukcesu. Do rzutu k20 dodajesz modyfikator cechy z nawiasu oraz 3 za pasujący przedmiot. Wynik musi osiągnąć próg testu. Naturalne 1 oznacza porażkę, a 20 sukces.</p><p>Karta postaci pokazuje ekwipunek i relacje. Możesz wybierać klawiszami 1–5, a spacją przejść dalej.</p>'+action('Wróć','close');
 }else if(page==='confirm'){
  body=heading('Zacząć od nowa?')+'<p>Utracisz bieżący zapis. Odkryte zakończenia pozostaną w kronice.</p>'+action('Wybierz postać','reset')+action('Wróć do gry','close');
 }else if(page==='ends'){
  body=heading('Kronika wsi')+'<p class="eyebrow">Odkryte zakończenia · '+seen.length+' / '+Object.keys(endings).length+'</p>'+Object.entries(endings).map(([id,end],i)=>'<div class="entry">'+(seen.includes(id)?'<h3>'+end[0]+'</h3><p>'+end[1]+'</p>':'<span class="eyebrow">'+(i+1)+' · Nieodkryte</span>')+'</div>').join('');
 }else{
  body=heading('Wilcze Doły')+'<div class="eyebrow">Podlasie · 1927</div>'+action(s?'Wróć do gry':'Wybór postaci','close')+(s?action('Karta postaci','profile'):'')+action('Jak grać','rules')+action('Kronika wsi','ends')+(s?action('Nowa gra',s.phase==='end'?'reset':'confirm'):'')+'<p>'+(writable?'Gra zapisuje się automatycznie w tej przeglądarce.':'Zapis w tej przeglądarce jest niedostępny.')+'</p>';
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
 const a=e.target.closest('[data-act]')?.dataset.act;
 if(!a)return;
 if(a==='close')modal.close();
 else if(a==='reset'){modal.close();s=null;save();draw()}
 else if(a==='next'||/^[0-4]$/.test(a))play(a);
 else show(a);
});
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(e.key==='Escape'){show('menu');return}
 if(!s){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(selected+(e.key==='ArrowLeft'?-1:1))}
  if(/^[123]$/.test(e.key))select(+e.key-1);
  return;
 }
 if(e.key.toLowerCase()==='d')show('journal');
 if(/^[12345]$/.test(e.key))play(String(+e.key-1));
 else if((e.key===' '||e.key==='Enter')&&(s.phase==='result'||s.phase==='recap'||(s.phase==='choice'&&scenes[s.node](s).next))&&e.target.tagName!=='BUTTON'){
  e.preventDefault();play('next');
 }
});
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
audioIcon();draw();
