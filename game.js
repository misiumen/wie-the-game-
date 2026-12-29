"use strict";
const $=id=>document.getElementById(id);
const testMode=new URLSearchParams(location.search).get('test')==='1';
const modal=$('modal'),panel=$('heroes'),key=testMode?'wilcze.doly.test.1':'wilcze.doly.demo.5';
// Numery rozmówców w zapisach i dzienniku pozostają stałe.
const artwork={2:78,3:80,9:79};
function pic(face){
 const id=artwork[face]??face;
 if(id>=81)return 'assets/'+id+'.png';
 if(id===78||id===79)return 'assets/'+id+'.jpg?v=art2';
 return 'assets/'+id+(id>=50?'.jpg':id===24||id===25||id>=38?'.png':'.webp?v=3');
}
function portraitStyle(id){
 if(id<26||id>=38)return 'background-image:url('+pic(id)+')';
 const cell=id-26;
 return 'background-image:url(assets/sasiedzi.png);background-size:400% 300%;background-position:'+(cell%4)*100/3+'% '+Math.floor(cell/4)*50+'%';
}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const dice='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 1 29 9v14l-13 8L3 23V9ZM3 9l13-1 13 1-4 12-9 10-9-10ZM7 21l9-13 9 13Zm9-20v7M3 23l4-2m22 2-4-2"/></svg>';
const signed=n=>n>0?'+'+n:String(n);
const labels=['CHA','INT','SIŁ','ZRĘ','PER'];
const escapeHTML=val=>String(val).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let s=null,writable=true,selected=0,lastAction=-1000,timer;
const hero=()=>({...RPG.heroes.find(h=>h.id===s.hero),stats:s.stats,...(s.flags.impostor?{name:'Wacław Radecki',role:'Pod nazwiskiem Lisa'}:{})});
const heroFace=()=>s.flags.impostor?36:portraits[s.hero];
const speakerName=face=>(face===36||face===77)&&(s.flags.prMeet||s.flags.prSurety)?'Wacław Radecki':captions[face];
const faceStyle=id=>'<span class="mini" aria-hidden="true" style="'+portraitStyle(id)+'"></span>';
let invalid=false;
try{
 const raw=localStorage.getItem(key)??(testMode?null:localStorage.getItem('wilcze.doly.demo.4')??localStorage.getItem('wilcze.doly.demo.3')??localStorage.getItem('wilcze.doly.demo.2'));
 if(raw!==null&&raw!=='null'){
  s=RPG.restore(JSON.parse(raw));
  if(s&&!testMode)delete s.forceSuccess;
  invalid=!s;
 }
}catch(error){
 if(error instanceof SyntaxError)invalid=true;
 else writable=false;
}
function save(){
 if(invalid)return;
 try{
  localStorage.setItem(key,JSON.stringify(s));
  writable=true;
 }catch{
  if(writable)show('saveError');
  writable=false;
 }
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
 $('start').ariaLabel='Rozpocznij grę - '+RPG.heroes[selected].name;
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
$('start').onclick=()=>{
 if(invalid)return show('invalid');
 if(!s){
  s=startPrologue(RPG.heroes[selected].id);
  if(testMode)s.forceSuccess=true;
  lastAction=performance.now();draw();
 }
};
function meter(title,v,max,sym,tint){
 return '<div class="readout '+(v<=3?'low':'')+'" style="--tint:var(--'+tint+');--value:'+100*v/max+'%">'+icon(sym)+'<span><small>'+title+'</small>'+v+'/'+max+'<i><b></b></i></span></div>';
}
const sceneName=node=>chapterNames[chapter(node)];
const duration=n=>[n>=60?Math.floor(n/60)+' godz.':'',n%60?n%60+' min':''].filter(Boolean).join(' ');
function drawClock(){
 const bar=$('clock');
 bar.hidden=s.phase==='end'||s.phase==='recap';
 if(bar.hidden)return;
 bar.innerHTML='<span>'+RPG.date(s.time)+'</span><strong>'+RPG.clock(s.time)+' · '+RPG.periods[s.period]+'</strong>'+
  '<span class="reserve">Do '+RPG.clock(s.time+s.left)+' · '+duration(s.left)+'</span>'+
  '<span class="purse">W kieszeni '+zl(s.money)+'</span>'+reserves(s)+
  debtLabels(s)+(s.tired?'<span class="bad">Zmęczenie −2</span>':'');
}
function options(event){
 return event.choices.map((c,i)=>{
  const t=c.test,bonus=t&&owns(s,t[2]),chance=t?RPG.chance(s,t):0;
  let info=t?'<span class="oddsTag" title="'+RPG.stats[t[0]]+' · próg '+t[1]+(bonus?' · '+escapeHTML(t[2])+' +3':'')+'">'+dice+labels[t[0]]+' '+chance+'%</span>':'';
  if(c.cost)info+='<span>'+duration(c.cost)+(t&&!s.forceSuccess&&c.failCost!=null&&c.failCost!==c.cost?' · porażka '+duration(c.failCost):'')+'</span>';
  if(c.used)info='✓';
  const visited=RPG.visitStatus(s,c);
  const note=visited===undefined?'':visited?'<span class="visit seen">Odwiedzono</span>':'<span class="visit">Jeszcze nie odwiedzono</span>';
  return '<button class="action" '+(c.used||c.locked?'disabled ':'')+'data-act="'+i+'"><i></i><span class="num">'+(i+1)+'</span><span>'+escapeHTML(c.label)+note+(c.locked&&!c.used?'<span class="reason">'+escapeHTML(c.locked)+'</span>':'')+'</span>'+(info?'<span class="choiceInfo">'+info+'</span>':'')+'<i></i></button>';
 }).join('');
}
function rollInfo(c){
 if(!c)return '';
 return '<div class="odds">'+dice+'<strong class="'+(c.success?'good':'bad')+'">'+(c.success?'Sukces':'Porażka')+'</strong><small>'+RPG.stats[c.stat]+' · '+c.roll+(c.mod<0?' − ':' + ')+Math.abs(c.mod)+' = '+(c.mod+c.roll)+' · próg '+c.dc+(c.forced?' · wymuszony sukces':c.roll===1||c.roll===20?' · rzut naturalny':'')+'</small></div>';
}
function changes(l){
 let rows=[];
 function delta(name,value){if(value)rows.push('<span class="'+(value>0?'good':'bad')+'">'+escapeHTML(name)+' '+signed(Number(value))+'</span>')}
 delta('Życie',l.hp);delta('Poczytalność',l.san);
 if(l.cost)rows.push('<span>'+duration(l.cost)+'</span>');
 if(!['prWar','prField','prConfession'].includes(l.node)){
  for(const [stat,n] of Object.entries(l.stats||{}))delta(labels[stat],n);
 }
 for(const [name,n] of [['Gotówka ',l.money],['Dług ',l.debt],['Dla domu ',l.held],['Stawka ',l.stake]]){
  if(n)rows.push('<span class="'+(l.held||l.stake?'':(name==='Dług '?n<0:n>0)?'good':'bad')+'">'+name+
   (name==='Dług '?(l.account==='Kulesza'?'u Kuleszy ':l.account==='Walek'?'u Walka ':'u Bolka '):'')+(n>0?'+':'−')+zl(Math.abs(n))+'</span>');
 }
 if(l.remitted)rows.push('<span>U Bronisławy na przekaz '+zl(l.remitted)+'</span>');
 if(l.stake<0)rows.push('<span>Wynik gry '+(l.money+l.stake>0?'+':'−')+zl(Math.abs(l.money+l.stake))+'</span>');
 l.added.forEach(x=>rows.push('<span class="good">+ '+escapeHTML(x)+'</span>'));
 l.removed.forEach(x=>rows.push('<span class="bad">− '+escapeHTML(x)+'</span>'));
 Object.entries(l.relations).forEach(([name,n])=>delta(name,n));
 return rows.length?'<div class="results">'+rows.join('')+'</div>':'';
}
function reserves(state){
 return (state.letter?.held&&!state.flags?.impostor?' <span>Odłożone dla domu '+zl(state.letter.held)+'</span>':'')+
  (state.stake?' <span>Stawka '+zl(state.stake)+'</span>':'');
}
function debtLabels(state){
 const {bolek,kulesza,walek}=personalDebts(state);
 return (kulesza?' <span class="bad">Dług u Kuleszy '+zl(kulesza)+'</span>':'')+
  (walek?' <span class="bad">Dług u Walka '+zl(walek)+'</span>':'')+
  (bolek?' <span class="bad">Dług u Bolka '+zl(bolek)+'</span>':'');
}
function wallet(state){
 return '<b>Gotówka</b> '+zl(state.money)+reserves(state)+debtLabels(state)+
  (state.letter?.remitted&&!state.flags?.impostor?' <span>U Bronisławy na przekaz '+zl(state.letter.remitted)+'</span>':'')+
  (state.ride?.status==='booked'?' <span>'+rideNote(state.ride)+'</span>':'');
}
function spread(r){
 const h=hero();
 const para=t=>'<p>'+escapeHTML(t)+'</p>';
 const delta=x=>x?' <em class="'+(x>0?'good':'bad')+'">('+signed(Number(x))+')</em>':'';
 const picture=(face,title)=>'<div class="stamp">'+(face===36?faceStyle(face):'<img alt="" src="'+pic(face)+'">')+'<h3>'+escapeHTML(title)+'</h3></div>';
 const rel=Object.entries(r.relations).filter(([k,v])=>v).map(([k,v])=>escapeHTML(k)+' '+signed(Number(v))).join(' · ');
 return '<div class="record"><div class="eyebrow">'+dates[r.n]+' 1927</div>'+
  '<h2>'+(r.n?'Kronika rozdziału':'Kronika prologu')+'</h2><div class="theme">'+para(r.theme)+'</div>'+
  '<div class="columns"><section>'+picture(51,'Wilcze Doły')+r.village.map(para).join('')+'</section>'+
  '<section>'+picture(heroFace(),h.name)+r.self.map(para).join('')+
  '<div class="condition">Życie '+r.hp+'/'+h.maxHp+delta(r.dh)+' · Poczytalność '+r.san+'/'+h.maxSan+delta(r.ds)+'</div></section></div>'+
  '<div class="footnote">'+(rel?'<b>Relacje</b> '+rel+'<br>':'')+wallet(r)+'<br><b>Ekwipunek</b> '+(r.items.map(escapeHTML).join(' · ')||'Puste kieszenie')+'</div></div>';
}
function dialogue(text,voices,journal=false,actor=heroFace()){
 if(!voices?.length)return escapeHTML(text);
 let i=0;
 return text.split('\n\n').map(line=>{
  if(!line.startsWith('- ')){
   const [label,body]=line.split('\n');
   return body&&label.endsWith(' · sukces')?'<span class="insight"><b>'+escapeHTML(label)+'</b>'+escapeHTML(body)+'</span>':escapeHTML(line);
  }
  const voice=voices[i++],face=voice==='ja'?actor:voice===36?77:Number(voice);
  const who=speakerName(face);
  if(journal)return faceStyle(face)+' <b>'+escapeHTML(who)+'</b> '+escapeHTML(line);
  return '<button class="line" data-face="'+face+'"><span class="mini" aria-hidden="true" style="'+portraitStyle(face)+'"></span><span><b>'+escapeHTML(who)+'</b>'+escapeHTML(line)+'</span></button>';
 }).join(journal?'\n\n':'<span class="pause"></span>');
}
function portrait(face,label=speakerName(face)){
 if($('face').dataset.face!==String(face)){
  $('face').dataset.face=face;
  $('face').classList.toggle('wreck',[52,61,70,71,72,73,74].includes(face));
  $('face').classList.toggle('outdoor',[50,51,52,57,58,61,62,65,66,67,68,70,71,72,73,74,75].includes(face));
  $('face').style.cssText=portraitStyle(face);
  $('card').classList.remove('enter');void $('card').offsetWidth;$('card').classList.add('enter');
 }
 $('who').textContent=label;
}
function followLine(event){
 const line=event.target.closest('.line');
 if(line)portrait(+line.dataset.face);
}
for(const name of ['pointerover','focusin','click'])$('speech').addEventListener(name,followLine);
window.addEventListener('scroll',()=>{
 if(narrow.matches||$('scene').hidden||!s||window.scrollY===0)return;
 const lines=[...$('speech').querySelectorAll('.line')];
 const current=lines.findLast(el=>el.getBoundingClientRect().top<=innerHeight*.45)||lines[0];
 if(current)portrait(+current.dataset.face);
});
function draw(){
 // Na końcu dema zostaje muzyka ostatniej sceny.
 music.update(s?.ending==='demo'?{...s,ending:null}:s);
 const picking=!s;
 document.body.classList.toggle('picking',picking);
 const hour=s?Math.floor(s.time/60)%24:0;
 document.body.dataset.light=picking?'menu':hour<6||hour>=19?'night':hour<8?'dawn':hour>=16?'dusk':'day';
 $('picker').hidden=!picking;$('play').hidden=picking;
 window.scrollTo(0,0);
 if(picking){
  if(testMode)document.querySelector('#picker .subtitle').textContent='Tryb testowy · Wybierz postać';
  select(selected);return;
 }
 const h=hero(),l=s.log.at(-1),end=s.phase==='end',result=s.phase==='result';
 $('profile').innerHTML=(s.flags.impostor?faceStyle(36):'<img alt="" src="'+pic(heroFace())+'">')+'<div><strong>'+h.name+'</strong><small>'+h.role+' · '+escapeHTML(zl(s.money))+'</small></div>';
 $('meters').innerHTML=meter('Życie',s.hp,h.maxHp,'heart','hp')+meter('Poczytalność',s.san,h.maxSan,'eye','san');
 $('meters').ariaLabel='Życie '+s.hp+' z '+h.maxHp+', poczytalność '+s.san+' z '+h.maxSan+'. Zasady';
 $('day').textContent=(end?'Wilcze Doły · Demo':sceneName(s.node))+(testMode?(s.forceSuccess?' · Testy 100%':' · Testy losowe'):'');
 drawClock();
 const recap=s.phase==='recap';
 $('scene').hidden=recap;$('recap').hidden=!recap;
 if(recap){
  $('recap').innerHTML=spread(s.chapters.at(-1))+action(s.pending==='end:demo'?'Zakończ demo':sceneName(s.pending),'next');
  save();
  return;
 }
 const e=s.phase==='choice'?scenes[s.node](s):null;
 save(); // Wejście do sceny mogło rozstrzygnąć ukryty test.
 $('scene').classList.toggle('map',['mapa','jdRoad'].includes(s.node)&&!!e);
 const voices=result?l.reply:e?.voices;
 const face=end||voices?.[0]==='ja'?heroFace():voices?.[0]===36?77:voices?.[0]??(result?resultFace(l):e.face);
 portrait(face,result&&!voices?.length?'Twój wybór':speakerName(face));
 $('speaker').textContent=end?endings[s.ending][0]:result?l.choice:e.title;
 $('speech').innerHTML=end?escapeHTML(endings[s.ending][1]):result?rollInfo(l.check)+dialogue(l.result,voices)+changes(l):dialogue(e.text,voices);
 const next=result?l.next:e?.next;
 const jump=chapter(s.node)===0&&sceneTime[next]>s.time;
 const onward=jump?'Dalej · '+RPG.date(sceneTime[next])+' · '+RPG.clock(sceneTime[next]):'Dalej';
 $('choices').innerHTML=end?action('Wybierz nową postać','reset')+action('Dziennik','journal'):!next?options(e):action(s.ending?'Zakończenie':chapter(next)!==chapter(s.node)?(chapter(s.node)?'Kronika rozdziału I':'Kronika prologu'):onward,'next');
 $('speech').classList.remove('enter');void $('speech').offsetWidth;$('speech').classList.add('enter');
}
function play(a){
 if(!s||performance.now()-lastAction<230)return;
 if(a==='next'&&s.phase!=='end'){RPG.advance(s)}
 else if(s.phase==='choice'&&/^\d+$/.test(a)){
  let e=scenes[s.node](s);
  if(!e.choices[+a]||e.choices[+a].used||e.choices[+a].locked)return;
  if(e.choices[+a].transfer)return pickAmount(e,+a);
  RPG.choose(s,e,+a);
 }else return;
 lastAction=performance.now();draw();
}
function pickAmount(scene,index){
 const deposit=scene.choices[index].transfer==='in';
 const max=deposit?s.money:s.letter.held;
 const preset=(label,n)=>n>0?'<button type="button" data-amount="'+n+'">'+label+' · '+zl(n)+'</button>':'';
 const prize=RPG.availablePrize(s);
 $('content').innerHTML='<h2 id="modalHeading">'+(deposit?'Dla rodziców':'Do portmonetki')+'</h2>'+
  '<form id="amountForm"><label for="amount">Kwota w złotych · do '+zl(max)+'</label>'+
  '<input id="amount" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="12" required>'+
  '<div class="presets">'+(deposit?preset('Z wygranej',prize):'')+preset('Połowa',Math.floor(max/2))+preset('Wszystko',max)+'</div>'+
  '<p id="balance" aria-live="polite"></p><button class="action solo" type="submit">'+(deposit?'Odłożę':'Wyjmę')+' · 1 min</button></form>'+action('Anuluj','close');
 const form=$('amountForm'),input=$('amount');
 function preview(){
  const m=/^(\d+)(?:[,.](\d{1,2}))?$/.exec(input.value.trim());
  const n=m?Number(m[1])*100+Number((m[2]||'').padEnd(2,'0')):0;
  const valid=n>0&&n<=max,change=valid?(deposit?n:-n):0;
  form.querySelector('[type=submit]').disabled=!valid;
  $('balance').textContent=input.value&&!valid?'Podaj kwotę od 0,01 zł do '+zl(max)+'.':
   'W kieszeni '+zl(s.money-change)+' · Dla domu '+zl(s.letter.held+change);
  return valid?n:0;
 }
 input.oninput=preview;
 form.onclick=e=>{
  if(!e.target.dataset.amount)return;
  input.value=(Number(e.target.dataset.amount)/100).toFixed(2).replace('.',',');
  preview();
 };
 form.onsubmit=e=>{
  e.preventDefault();
  const n=preview();
  if(!n||!modal.open)return;
  RPG.choose(s,scene,index,undefined,n);
  modal.close();lastAction=performance.now();draw();
 };
 preview();modal.showModal();modal.scrollTop=0;input.focus();
}
function show(page){
 const heading=t=>'<h2 id="modalHeading">'+t+'</h2>';
 let body='';
 if(page==='profile'&&s){
  const h=hero();
  const bio=s.flags.impostor?'Nazywasz się Wacław Radecki. W Łomży Antoni oddał ci list z nominacją, a sam wziął twój bilet do Warszawy. '+(s.flags.leonKnows?'Proboszcz zna prawdę. W sobotę czeka was wizyta w kurii.':'We wsi przedstawiasz się jako Antoni Lis.'):bios[s.hero];
  body=(s.flags.impostor?faceStyle(36):'<img alt="" class="bio" src="'+pic(heroFace())+'">')+heading(h.name)+'<div class="eyebrow">'+h.role+'</div><p>'+bio+'</p>'+statrow(h)+health(s.hp+'/'+h.maxHp,s.san+'/'+h.maxSan)+'<p class="item">'+wallet(s)+'</p><h3>Ekwipunek</h3><p class="item">'+(s.items.length?s.items.map(escapeHTML).join(' · '):'Puste kieszenie')+'</p>';
  if(Object.keys(s.relations).length)body+='<h3>Relacje</h3>'+Object.entries(s.relations).map(([k,v])=>'<div class="row">'+escapeHTML(k)+'<span>'+signed(Number(v))+'</span></div>').join('');
  body+=action('Wróć do gry','close');
 }else if(page==='journal'&&s){
  body=heading('Dziennik')+'<div class="eyebrow">'+hero().name+' · Wybory i ich skutki</div>';
  if(s.chapters.length)body+='<h3>Kronika rozdziałów</h3>'+s.chapters.map(r=>'<details><summary>'+chapterNames[r.n]+'</summary>'+spread(r)+'</details>').join('')+'<h3>Ostatnie decyzje</h3>';
  if(!s.log.length)body+='<p>Tu zapiszą się twoje wybory i ich skutki.</p>';
  body+=[...s.log].reverse().map(l=>'<section class="entry"><div class="eyebrow">'+escapeHTML(l.when||sceneName(l.node))+'</div><h3>'+escapeHTML(l.title)+'</h3><p>'+dialogue(l.text,l.voices,true,l.speaker)+'</p><h3>'+escapeHTML(l.choice)+'</h3>'+rollInfo(l.check)+'<p>'+dialogue(l.result,l.reply,true,l.speaker)+'</p>'+changes(l)+'</section>').join('');
 }else if(page==='rules'){
  const h=s?hero():RPG.heroes[selected];
  body=heading('Jak grać')+'<p>Demo obejmuje prolog wybranej postaci i rozdział I. Gdy życie albo poczytalność spadnie do zera, przygoda się kończy.</p>'+
   '<h3>Upływ czasu</h3><p>Jedna tura to godzina w świecie gry. Krótka rozmowa zajmie kilka minut. Przy wyborze sprawdzisz, ile potrwa czynność i czy porażka ją wydłuży. Możesz skończyć pracę po zmroku, ale nie każdy na ciebie zaczeka.</p>'+
   '<p>Ranek zaczyna się o 06:00, popołudnie o 12:00, wieczór o 18:00, a noc o 23:00. Czytając, możesz się nie spieszyć. Gdy historia przenosi cię do późniejszej chwili, zobaczysz godzinę na przycisku.</p>'+
   '<p>Wracaj do rozmówców. Po odkryciu śladu możesz zyskać nowe pytania. Kliknij wypowiedź, by zobaczyć portret. Karta postaci i dziennik nie kosztują tur.</p>'+
   '<p>W rozdziale I przynajmniej cztery godziny snu w nocy przywracają 2 punkty życia i 1 punkt poczytalności. Po krótszym śnie masz od rana karę −2 do testów.</p>'+
   '<h3>'+h.name+'</h3>'+health(h.maxHp,h.maxSan)+RPG.stats.map((v,i)=>'<div class="row">'+labels[i]+' · '+v+'<span>'+h.stats[i]+' ('+signed(RPG.mod(h.stats[i]))+')</span></div>').join('')+
   '<p>Przy wyborze z kością zobaczysz cechę i szansę sukcesu. Wynik k20 wraz z modyfikatorem cechy i premią za sprzęt musi osiągnąć próg. Naturalna 1 oznacza porażkę, a 20 sukces. Niektóre przedmioty i informacje pozwolą ominąć rzut.</p>'+
   '<p>Czasem postać sama coś zauważy. Gra rzuca wtedy kością w ukryciu. Ponowne otwarcie rozmowy nie zmieni wyniku.</p>'+
   '<p>Wybieraj klawiszami 1–9 lub klikaj odpowiedzi. Spacja prowadzi dalej, D otwiera dziennik, Esc wyświetla menu.</p>'+action('Wróć','close');
 }else if(page==='invalid'){
  body=heading('Nie udało się odczytać zapisu')+'<p>Ten zapis jest uszkodzony lub pochodzi z innej wersji gry. Rozpoczęcie nowej gry zastąpi bieżący zapis dema.</p>'+action('Zachowaj zapis','close')+action('Zacznij od nowa','restart');
 }else if(page==='saveError'){
  body=heading('Nie udało się zapisać gry')+'<p>Możesz grać dalej, ale po odświeżeniu strony możesz utracić postępy.</p>'+action('Rozumiem','close');
 }else if(page==='confirm'){
  body=heading('Zacząć od nowa?')+'<p>'+(testMode?'Usuniesz tylko zapis testowy.':'Utracisz bieżący zapis dema wraz z dziennikiem.')+'</p>'+action('Wybierz postać','reset')+action('Wróć do gry','close');
 }else{
  body=heading('Wilcze Doły')+'<div class="eyebrow">'+(testMode?'Tryb testowy · osobny zapis':'Demo · Prolog i rozdział I')+'</div>'+action(s?'Wróć do gry':'Wybór postaci','close');
  if(testMode){
   if(s)body+=action(s.forceSuccess?'Przywróć losowe rzuty':'Wymuś sukces testów','toggleRolls');
   body+='<p>W nowej grze każdy rzut daje 20, także ukryty. Zmiana w menu dotyczy tylko przyszłych rzutów.</p>';
  }
  body+=(s?action('Karta postaci','profile'):'')+action('Jak grać','rules')+(s?action('Nowa gra',s.phase==='end'?'reset':'confirm'):'')+'<p>'+(writable?'Demo zapisuje się automatycznie w tej przeglądarce, osobno od pełnej gry.':'Zapis w tej przeglądarce jest niedostępny.')+'</p>';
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
 else if(a==='toggleRolls'&&testMode&&s){s.forceSuccess=!s.forceSuccess;modal.close();draw()}
 else if(a==='restart'){modal.close();invalid=false;$('start').click()}
 else if(a==='reset'){modal.close();s=null;save();draw()}
 else if(a==='next'||/^\d+$/.test(a))play(a);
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
 if(/^[1-9]$/.test(e.key))play(String(+e.key-1));
 else if((e.key===' '||e.key==='Enter')&&(s.phase==='result'||s.phase==='recap'||(s.phase==='choice'&&scenes[s.node](s).next))&&e.target.tagName!=='BUTTON'){
  e.preventDefault();play('next');
 }
});
function audioIcon(sound){
 $('audio').innerHTML=icon(sound?'on':'off');
 $('audio').title=$('audio').ariaLabel=sound?'Wycisz dźwięk':'Włącz dźwięk';
 $('audio').setAttribute('aria-pressed',String(sound));
}
const music=ambient.create(audioIcon);
$('audio').onclick=music.toggle;
for(let i=0;i<36;i++){
 const mote=document.createElement('b'),size=1+Math.random()*2;
 mote.style.cssText='left:'+Math.random()*100+'%;top:'+(47+Math.random()*52)+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(5+Math.random()*9)+'s';
 $('sparks').append(mote);
}
audioIcon(false);draw();
if(invalid||!writable)show(invalid?'invalid':'saveError');
