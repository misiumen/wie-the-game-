'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script defer src="(.+?)\?/g)].map(m=>m[1]).filter(x=>x!=='game.js');
assert.deepEqual(files,['rpg-engine.js','story.js','opening.js','ambient.js']);
let seed=5182;
const math=Object.create(Math);
math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const sandbox=vm.createContext({Math:math});
vm.runInContext('const location = {}',sandbox);
for(const file of files)vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:file});
const {scenes,RPG,chapter,captions,places,ambient,noticed}=vm.runInContext('({scenes,RPG,chapter,captions,places,ambient,noticed})',sandbox);
const clone=s=>JSON.parse(JSON.stringify(s)),seen=new Set(),ends=new Set(),topics=new Set();
function reload(s){
 const restored=RPG.restore(clone(s));
 assert(restored,'Nie udało się odczytać zapisu w '+s.node+' ('+s.phase+')');
 assert.deepEqual(clone(restored),clone(s));
 return restored;
}
function check(p,id){
 assert(p.text&&!p.text.includes('undefined'),id);
 assert.equal(p.voices?.length||0,p.text.match(/^- /gm)?.length||0,id);
 for(const face of p.voices||[])assert(face==='ja'||captions[face],id);
}
const prologueArt={
 prGate:50,prExplore:51,prKneeler:52,prCards:54,prMusic:55,prCarriage:56,prPlatform:57,prPaths:58,
 prNight:59,prTower:60,prWire:60,trBank:70,trCopper:71,prPiano:77,prOffer:77,sbBox:83,
 jdHome:85,jdDown:86,jdWheel:87,jdRoom:88,jdField:52,jdDairy:63
};
function scene(s){
 const e=scenes[s.node](s);
 seen.add(s.node);
 check(e,s.node);
 assert(captions[e.face],s.node);
 assert(![12,13,14,15,21,22].includes(e.face),s.node+' · dawna ilustracja '+e.face);
 if(prologueArt[s.node])assert.equal(e.face,prologueArt[s.node],s.node);
 for(const c of e.choices){
  if(c.topic)topics.add(c.topic);
  if(c.to){assert(scenes[c.to]);continue}
  for(const out of c.test?[c.ok,c.fail]:[c.ok]){
   check(out,s.node+' '+c.label);
   if(out.face!=null)assert(captions[out.face],s.node+' · '+c.label);
   assert(scenes[out.next],out.next);
  }
  assert(Number.isInteger(c.cost)&&c.cost>=(chapter(s.node)?1:0),c.label);
 }
 assert(e.next||e.choices.some(c=>!c.locked&&!c.used),s.node);
 return e;
}
const {startPrologue,portraits}=vm.runInContext('({startPrologue,portraits})',sandbox);
for(const {id} of RPG.heroes){
 const s=reload(startPrologue(id)),intro=scene(s);
 assert.equal(intro.face,portraits[id]);
 assert.equal(intro.next,RPG.start(id).node);
 assert.equal(intro.choices.length,0);
 RPG.advance(s);
 assert.deepEqual(clone(reload(s)),clone(RPG.start(id)));
 assert(scene(s).choices.length>0);
}
function step(s,key,roll=20,amount){
 const e=scene(s);
 const i=typeof key==='number'?key:e.choices.findIndex(c=>c.topic===key||c.to===key||c.transfer===key||c.ok?.next===key||key instanceof RegExp&&key.test(c.label));
 const c=e.choices[i];
 assert(c&&!c.locked&&!c.used,s.node+' '+key+' '+c?.locked);
 const start=s.time;
 RPG.choose(s,e,i,roll,amount);
 if(c.to)assert.equal(s.time,start);
 else{
  const l=s.log.at(-1);
  assert.deepEqual([l.time,l.until,l.cost],[start,s.time,s.time-start],c.label);
  assert.equal(l.cost,l.check&&!l.check.success?c.fail.cost??c.failCost??c.cost:c.cost,c.label);
 }
 if(s.phase==='result')RPG.advance(s);
 assert(s.money>=0&&s.debts.bolek>=0&&s.debts.kulesza>=0);
}
function steps(s,...keys){
 for(const key of keys)step(s,key);
}
function playTo(s,target,choices={}){
 for(let i=0;s.node!==target&&s.phase!==target;i++){
  assert(i<60&&s.phase==='choice',s.node+' → '+target);
  if(scene(s).next)RPG.advance(s);
  else if(s.node==='prDesk'&&!s.flags.prListenBoy)step(s,'prListenBoy');
  else step(s,choices[s.node]??(s.node==='priest'?'prExit':0));
 }
 return s;
}
function prologue(id,choices={}){
 const s=RPG.start(id);
 if(id==='tramp')steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');
 if(id==='milk')steps(s,'jdRoad','jdBed','jdRoad','jdBed','jdSunday','plac');
 return enterVillage(s,choices);
}
function enterVillage(s,choices){
 playTo(s,'recap',choices);
 RPG.advance(s);
 assert.equal(s.node,'plac');
 assert.equal(s.time,RPG.at(16,12));
 return s;
}
// Wersja v5 sprzed J1 zaczynała się w piątek po południu. Zachowujemy jej zapis i dawne drogi.
function oldMilk(){
 return reload({
  hero:'milk',node:'milk',hp:15,san:11,stats:[10,9,17,11,13],items:['Kanka mleka'],
  flags:{},relations:{},chapters:[],log:[],phase:'choice',ending:null,money:320,
  debts:{bolek:0,kulesza:0},version:5,tired:false,sleep:0,hidden:{},visited:{klos:true},
  world:{events:{},knowledge:{}},time:RPG.at(14,15),day:14,period:1,left:180
 });
}
function finish(s){
 for(let i=0;s.phase==='choice';i++){
  assert(i<25);
  step(s,s.period===3?/^Prześpię/:/^Zaczekam/);
 }
 assert.equal(s.phase,'recap');
 assert.equal(s.pending,'end:demo');
 assert.equal(s.time,RPG.at(21,6));
 RPG.advance(s);
 assert.equal(s.phase,'end');
 assert.equal(s.ending,'demo');
 assert.equal(s.chapters.length,2);
 assert.equal(s.log.filter(l=>chapter(l.node)===1).reduce((n,l)=>n+l.cost,0),6840);
 assert(ambient.mix({...s,ending:null}).every(n=>n>=0&&n<=1));
}
function visit(s,id){step(s,'mapa');step(s,id)}
function status(s,key){
 const c=scene(s).choices.find(c=>c.to===key||c.topic===key||c.ok?.next===key);
 assert(c,s.node+' → '+key);
 return RPG.visitStatus(s,c);
}
function leaveInn(s){
 if(s.node==='priest'||s.node==='prAfterCards')step(s,'prExit');
 if(s.node==='prExit')step(s,0);
 assert.equal(s.node,'prRoom');
 assert(s.time<RPG.at(15,5,15));
 step(s,0);
 assert.equal(s.node,'prInn');
 assert.equal(s.time,RPG.at(15,5,15));
}
function transfer(s,amount){
 const before=s.money,held=s.letter.held,time=s.time;
 step(s,amount>0?'in':'out',undefined,Math.abs(amount));
 assert.equal(s.node,'prLetter');
 assert.equal(s.time,time+1);
 assert.deepEqual([s.money,s.letter.held],[before-amount,held+amount]);
 assert.deepEqual([s.log.at(-1).money,s.log.at(-1).held],[-amount,amount]);
}
// Stary przycisk nie może ponowić wpłaty ani zwrotu po wczytaniu wyniku.
function settleOnce(s,key){
 const e=scene(s),i=e.choices.findIndex(c=>c.topic===key);
 assert(i>=0,key);
 step(s,key);
 const saved=reload(s);
 RPG.choose(saved,e,i);
 assert.deepEqual(clone(saved),clone(s),key);
}
function skip(s,day,period){
 for(let i=0;s.day!==day||s.period!==period;i++){
  assert(i<20);
  step(s,s.period===3?/^Prześpię/:/^Zaczekam/);
 }
}
{
 const s=RPG.start('priest');
 assert.equal(s.version,5);
 assert.deepEqual(clone(s.debts),{bolek:0,kulesza:120});
 assert.deepEqual(clone(RPG.start('tramp').debts),{bolek:80,kulesza:0});
 assert.deepEqual(clone(RPG.start('milk').debts),{bolek:0,kulesza:0});
 assert.equal(s.time,RPG.at(14,18));
 assert.equal(s.world.events.sewerynIn,undefined);
 RPG.advanceTime(s,74);
 assert.equal(s.world.events.sewerynIn,undefined);
 RPG.advanceTime(s,1);
 assert.equal(s.world.events.sewerynIn,RPG.at(14,19,15));
 assert.equal(s.world.events.sewerynOut,undefined);
 const t=reload(s);
 RPG.advanceTime(t,325);
 assert.equal(t.world.events.sewerynOut,RPG.at(14,19,45));
 assert.equal(t.world.events.innClosed,RPG.at(14,23));
 assert(!RPG.knows(t,'priest','sewerynIn'));
 assert.equal(t.log.length,0);
 assert.equal(t.time,RPG.at(15,0,40));
 assert.equal(RPG.date(t.time),'Sobota, 15 X');
 assert.equal(RPG.clock(t.time),'00:40');
 assert.deepEqual([t.day,t.period,t.left],[14,3,320]);
 assert.equal(t.world.events.train,undefined);
 for(const sleep of [239,240]){
  const night=clone(t);
  RPG.advanceTime(night,320-sleep);
  RPG.advanceTime(night,sleep,true);
  assert.equal(night.world.events.train,RPG.at(15,6));
  assert.deepEqual([night.day,night.period,night.left,night.tired],[15,0,360,sleep<240]);
 }
}
{
 let s=RPG.start('priest');
 const lastHand=RPG.at(14,20,30),closed=RPG.at(14,23);
 const cards=s=>scene(s).choices.some(c=>c.ok?.next==='prCards');
 const late=clone(s);
 RPG.advanceTime(late,lastHand-s.time-1);
 assert(cards(late));
 const ongoing=clone(late);
 step(ongoing,'prCards');
 step(ongoing,0);
 assert.deepEqual([ongoing.money,ongoing.stake],[880,0]);
 step(ongoing,'priest');
 assert(!cards(ongoing));
 RPG.advanceTime(late,1);
 assert(!cards(late));
 for(let i=0;s.time<closed;i++){
  assert(i<18);
  assert.equal(cards(s),s.time<lastHand);
  step(s,/^Zaczekam/);
  s=reload(s);
 }
 assert.equal(s.world.events.innClosed,closed);
 assert(RPG.knows(s,'priest','sewerynIn'));
 assert(RPG.knows(s,'priest','sewerynOut'));
 assert(!scene(s).choices.some(c=>/^Zaczekam/.test(c.label)));
 assert(!cards(s));
 assert.equal(s.money,850);
 assert.doesNotMatch(JSON.stringify(s),/Wacław|Radecki/);
 leaveInn(s);
 playTo(s,'prTrain');
 assert(!s.tired);
 assert.equal(s.world.events.train,RPG.at(15,6));
}
{
 const s=RPG.start('priest');
 step(s,/^Zaczekam/);
 step(s,'prCards');
 assert.deepEqual([s.money,s.stake],[750,100]);
 RPG.choose(s,scene(s),0);
 const saved=reload(s);
 assert.equal(saved.time,RPG.at(14,18,42));
 assert.deepEqual([saved.money,saved.stake,saved.cardNet],[880,0,30]);
 assert.deepEqual(clone(saved.log.slice(-2).map(l=>[l.money,l.stake])),[[-100,100],[130,-100]]);
 assert.deepEqual(clone(saved.log.map(l=>l.cost)),[30,10,2]);
 RPG.advance(saved);
 assert.equal(saved.node,'prAfterCards');
 assert.equal(saved.time,RPG.at(14,18,42));
 leaveInn(saved);
 assert.equal(saved.money,880);
 assert.equal(saved.world.events.sewerynIn,RPG.at(14,19,15));
 assert(!RPG.knows(saved,'priest','sewerynIn'));
}
{
 const s=RPG.start('priest');
 step(s,'prCards');
 const e=scene(s);
 RPG.choose(s,e,0);
 assert.equal(s.phase,'result');
 assert.equal(s.money,880);
 const t=reload(s);
 RPG.choose(t,e,0);
 assert.deepEqual(clone(t),clone(s));
 RPG.advance(t);
 assert.equal(t.money,880);
 assert.equal(t.node,'prAfterCards');
 const paid=clone(t);
 RPG.choose(t,e,0);
 assert.deepEqual(clone(t),paid);
 step(t,'prLetter');
 transfer(t,30);
 const saved=reload(t);
 assert.deepEqual([saved.money,saved.letter.held],[850,30]);
 transfer(saved,-10);
 assert.deepEqual([saved.money,saved.letter.held],[860,20]);
 step(saved,/ojca/);
 assert.equal(saved.letter.draft,'father');
 step(saved,/Schowam/);
 assert.equal(saved.letter.place,'pocket');
 assert.equal(saved.node,'priest');
 step(saved,/^Zaczekam/);
 step(saved,'prLetter');
 assert.equal(saved.letter.draft,'father');
 assert.deepEqual([saved.money,saved.letter.held],[860,20]);
 step(saved,'priest');
 step(saved,'prExit');
 step(saved,'priest');
 leaveInn(saved);
 assert.equal(saved.letter.draft,'father');
 assert.deepEqual([saved.money,saved.letter.held],[860,20]);
 assert(!saved.flags.prHome);
 step(t,'priest');
 assert(!scene(t).choices.some(c=>c.ok?.next==='prCards'&&!c.locked));
}
{
 const s=RPG.start('priest');
 step(s,'prLetter');
 assert.equal(s.letter.place,'table');
 assert.equal(s.letter.draft,'start');
 transfer(s,1);
 const e=scene(s),before=clone(s);
 for(const [direction,limit] of [['in',849],['out',1]]){
  const i=e.choices.findIndex(c=>c.transfer===direction);
  assert(i>=0&&!e.choices[i].locked);
  for(const amount of [undefined,0,-1,0.5,'1',NaN,Infinity,limit+1]){
   RPG.choose(s,e,i,20,amount);
   assert.deepEqual(clone(s),before);
  }
 }
 transfer(s,849);
 step(s,'priest');
 const table=scene(s);
 const cards=table.choices.findIndex(c=>c.ok?.next==='prCards');
 if(cards>=0){
  assert(table.choices[cards].locked);
  const untouched=clone(s);
  RPG.choose(s,table,cards);
  assert.deepEqual(clone(s),untouched);
 }
 const broke=reload(s);
 leaveInn(broke);
 assert.deepEqual([broke.money,broke.letter.held],[0,850]);
 step(s,'prLetter');
 transfer(s,-100);
 step(s,'priest');
 step(s,'prCards');
 assert.deepEqual([s.money,s.stake,s.letter.held],[0,100,750]);
 const loss=reload(s);
 step(loss,1);
 assert.deepEqual([loss.money,loss.stake,loss.letter.held],[0,0,750]);
 assert.equal(loss.node,'prAfterCards');
 step(loss,'prLetter');
 transfer(loss,-750);
 assert.equal(loss.money,750);
 assert.equal(loss.letter.held,0);
 assert(!loss.flags.prHome);
}
{
 const s=RPG.start('priest');
 step(s,'prLetter');transfer(s,750);step(s,'priest');
 const before=s.time;
 step(s,'prBill');
 assert.deepEqual([s.money,s.debts.kulesza,s.time],[100,120,before]);
 assert(!scene(s).choices.some(c=>/Zapłacę/.test(c.label)&&!c.locked));
 step(s,'priest');step(s,'prCards');
 const loss=reload(s);
 step(loss,1);step(loss,'prBill');
 assert(!scene(loss).choices.some(c=>/Zapłacę/.test(c.label)&&!c.locked));
 step(loss,'prExit');leaveInn(loss);
 assert.deepEqual([loss.money,loss.letter.held,loss.debts.kulesza],[0,750,120]);

 step(s,0);step(s,'prBill');
 assert.deepEqual([s.money,s.letter.held,s.debts.kulesza],[130,750,120]);
 const bill=scene(s),pay=bill.choices.findIndex(c=>/Zapłacę/.test(c.label));
 assert(pay>=0);
 RPG.choose(s,bill,pay);
 assert.equal(s.phase,'result');
 const paid=reload(s);
 assert.deepEqual([paid.money,paid.letter.held,paid.debts.kulesza,paid.time],[10,750,0,before+13]);
 assert.equal(paid.log.at(-1).account,'Kulesza');
 RPG.advance(paid);
 assert.equal(paid.node,'prBill');
 assert(!scene(paid).choices.some(c=>/Zapłacę/.test(c.label)&&!c.locked));
 step(paid,'prLetter');
 transfer(paid,-120);
 step(paid,'priest');step(paid,'prExit');step(paid,'prBill');
 assert(!scene(paid).choices.some(c=>/Zapłacę/.test(c.label)&&!c.locked));
 const settled=clone(paid);
 RPG.choose(paid,bill,pay);
 assert.deepEqual(clone(paid),settled);
}
{
 const s=RPG.start('priest');
 step(s,'prLetter');transfer(s,850);step(s,'prBill');
 RPG.advanceTime(s,RPG.at(14,22,59)-s.time);
 step(s,'out',undefined,120);
 assert.deepEqual([s.money,s.letter.held,s.debts.kulesza,s.time],[120,730,120,RPG.at(14,23)]);
 const closing=reload(s);
 step(closing,/Zapłacę/);
 assert.deepEqual([closing.money,closing.letter.held,closing.debts.kulesza],[0,730,0]);
 assert(!scene(closing).choices.some(c=>['priest','prLetter'].includes(c.to)));
 const late=clone(closing);
 late.flags.prKey=true;
 step(late,'prExit');
 assert.match(scene(late).text,/nie zdążysz/);
 step(late,0);
 assert.doesNotMatch(late.log.at(-1).result,/przez rynek/);
 assert(!scene(late).choices.some(c=>c.ok?.next==='priest'));
 step(closing,'prExit');leaveInn(closing);
 assert.deepEqual([closing.money,closing.letter.held],[0,730]);
}
{
 const s=RPG.start('priest');
 step(s,'prLetter');step(s,/ojca/);transfer(s,10);step(s,'priest');
 step(s,'prExit');step(s,/Zostawię list/);
 assert.equal(s.node,'prRoom');
 assert(!scene(s).choices.some(c=>c.to==='prLetter'));
 const back=reload(s),time=back.time;
 const purse=reload(s);
 step(purse,'out',undefined,4);
 step(purse,0);
 step(purse,'out',undefined,6);
 assert.deepEqual([purse.node,purse.money,purse.letter.held,purse.letter.place],['prInn',850,0,'table']);
 assert(!scene(purse).choices.some(c=>c.to==='prLetter'||c.transfer));
 step(back,'priest');
 assert.equal(back.time,time+10);
 step(back,'prLetter');
 assert.deepEqual(clone(back.letter),{place:'table',draft:'father',held:10});
 step(back,/Schowam/);step(back,'prExit');step(back,'prBill');
 step(back,/Zapłacę/);step(back,'prExit');
 const again=reload(back);
 step(again,0);step(again,'priest');
 assert.equal(again.letter.place,'pocket');
 assert.equal(again.debts.kulesza,0);
 step(again,'prCards');
 assert.equal(again.stake,100);
 leaveInn(back);
 assert.deepEqual([back.money,back.debts.kulesza,back.letter.place,back.letter.held],[720,0,'pocket',10]);

 RPG.setTime(s,RPG.at(14,22,49));
 assert(scene(s).choices.some(c=>c.ok?.next==='priest'&&!c.locked));
 RPG.advanceTime(s,1);
 assert(!scene(s).choices.some(c=>c.ok?.next==='priest'&&!c.locked));
 step(s,0);
 assert.equal(s.node,'prInn');
 assert(!scene(s).choices.some(c=>c.to==='prLetter'));
 assert.deepEqual([s.money,s.debts.kulesza,s.letter.place,s.letter.held],[840,120,'table',10]);
 assert(!RPG.restore({...clone(s),node:'prLetter',letterFrom:'prInn'}));
 playTo(s,'recap');
 assert.equal(s.chapters[0].letter.place,'table');
 assert.doesNotMatch(s.chapters[0].self.join(' '),/List do matki masz nadal przy sobie/);
 RPG.advance(s);
 step(s,'out',undefined,10);
 assert.deepEqual([s.money,s.letter.held,s.debts.kulesza],[850,0,120]);
 reload(s);
}
{
 const s=prologue('priest');
 RPG.setTime(s,RPG.at(19,11,40));
 visit(s,'wyrzyk');
 assert.equal(s.time,RPG.at(19,12,40));
 assert.deepEqual([s.period,s.left],[1,320]);
}
{
 const s=prologue('milk');
 RPG.setTime(s,RPG.at(21,5,55));
 step(s,'mapa');
 const e=scene(s),i=e.choices.findIndex(c=>c.ok?.next==='wyrzyk');
 assert(e.choices[i].locked);
 const before=clone(s);
 RPG.choose(s,e,i);
 assert.deepEqual(clone(s),before);
 step(s,'plac');
 step(s,/Będę czuwać/);
 assert.equal(s.phase,'recap');
 assert.equal(s.time,RPG.at(21,6));
}
{
 const old={
  hero:'priest',node:'prCards',phase:'result',ending:null,hp:11,san:14,
  stats:[16,15,8,10,11],items:['Brewiarz'],money:750,debt:0,day:16,period:1,left:5,
  flags:{prLost:true},hidden:{prSignal:false},relations:{},tired:false,chapters:[],
  log:[{node:'priest',next:'prCards',cost:0,money:0},{node:'prCards',next:'prInn',cost:0,money:-100}]
 };
 const s=RPG.restore(clone(old));
 assert.equal(s.version,5);
 assert.deepEqual(clone(s.debts),{bolek:0,kulesza:0});
 assert(s.time>=RPG.at(14,18)&&s.time<RPG.at(15,6));
 assert.equal(s.phase,'result');
 assert.equal(noticed(s,'prSignal',[4,17]),false);
 const t=reload(s);
 RPG.advance(t);
 assert.equal(t.node,'prAfterCards');
 assert.equal(t.money,750);
 assert(t.flags.prLost);
 const village=RPG.restore({...old,version:2,node:'wyrzyk',phase:'choice',left:4,
  log:[...old.log,{node:'mapa',next:'wyrzyk',cost:1}]});
 assert.equal(village.time,RPG.at(16,13));
 assert.equal(village.log.at(-1).cost,60);
 assert.equal(village.world.events.train,RPG.at(15,6));
 assert(!RPG.knows(village,'priest','sewerynIn'));
 reload(village);
 for(const [node,hour] of [['prTrain',7],['prDesk',8],['prKitchen',12]]){
  const legacy=RPG.restore({...clone(old),node,phase:'choice',log:[]});
  assert.equal(legacy.time,RPG.at(15,hour));
  assert(!legacy.ride);
  scene(reload(legacy));
 }
 const oldEntry=(node,next,cost,money)=>({node,next,cost,money,added:[],removed:[],relations:{}});
 const v3={...old,version:3,world:{events:{},knowledge:{}},sleep:0,time:RPG.at(14,18,10),
  day:14,period:2,left:290,flags:{},money:850,log:[oldEntry('priest','prCards',10,0)]};
 const started=RPG.restore({...clone(v3),phase:'choice'});
 assert.equal(started.version,5);
 assert.equal(started.debts.kulesza,0);
 assert.deepEqual([started.money,started.stake],[750,100]);
 const resumed=reload(started);
 step(resumed,0);
 assert.deepEqual([resumed.money,resumed.stake,resumed.cardNet],[880,0,30]);
 const beforeHand=RPG.restore({...clone(v3),node:'priest'});
 RPG.advance(beforeHand);
 assert.deepEqual([beforeHand.node,beforeHand.money,beforeHand.stake],['prCards',750,100]);
 step(beforeHand,1);
 assert.deepEqual([beforeHand.money,beforeHand.stake,beforeHand.cardNet],[750,0,-100]);
 const paid=RPG.restore({...clone(v3),time:RPG.at(14,18,12),money:880,
  log:[...clone(v3.log),oldEntry('prCards','prInn',2,30)]});
 RPG.advance(paid);
 assert.equal(paid.node,'prAfterCards');
 assert.deepEqual([paid.money,paid.stake,paid.cardNet],[880,0,30]);
 reload(paid);
 for(const [flag,delta] of [['prHome',-200],['prPlain',0]]){
  const letter=RPG.restore({...clone(v3),node:'priest',flags:{[flag]:true},money:850+delta,
   log:[oldEntry('priest','prInn',15,delta)]});
  assert.equal(letter.letter.place,'legacy');
  const loaded=reload(letter);
  RPG.advance(loaded);
  assert(loaded.flags[flag]);
  assert.deepEqual([loaded.money,loaded.letter.held],[850+delta,0]);
 }
 const v4=clone(paid);
 delete v4.debts;
 const migrated=RPG.restore({...v4,version:4,debt:0});
 assert.deepEqual(clone(migrated.debts),{bolek:0,kulesza:0});
 assert.deepEqual([migrated.money,migrated.stake,migrated.cardNet],[880,0,30]);
 const previous=clone(RPG.start('tramp'));
 delete previous.debts;
 const debtor=RPG.restore({...previous,version:4,debt:80});
 assert.deepEqual(clone(reload(debtor).debts),{bolek:80,kulesza:0});
 const archive=clone(prologue('tramp'));
 delete archive.debts;
 delete archive.chapters[0].debts;
 for(const debt of [undefined,80]){
  if(debt!==undefined)archive.chapters[0].debt=debt;
  const loaded=RPG.restore({...clone(archive),version:4,debt:350});
  assert(loaded,'Kronika v4, dawny dług '+debt);
  assert.deepEqual(clone(loaded.debts),{bolek:350,kulesza:0});
  assert.deepEqual(clone(loaded.chapters[0].debts),{bolek:debt??0,kulesza:0});
 }
 for(const bad of [null,{}, {...s,version:99},{...s,node:'missing'},{...s,time:null},
  {...s,debts:null},{...s,debts:{bolek:0}},{...s,debts:{bolek:-1,kulesza:0}},
  {...s,debts:{bolek:0,kulesza:0.1}},{...v4,version:4,debt:-1},
  {...s,letter:null},{...s,letter:{...s.letter,held:-1}},{...s,letter:{...s.letter,held:0.5}},
  {...s,stake:-1},{...s,cardNet:'30'},
  {...s,log:[]},{...s,chapters:[{}]},{...s,world:{}},{...s,hidden:null},
  {...s,visited:null},{...s,visited:{kuznia:'yes'}},
  {...s,phase:'recap',pending:'missing'},{...s,node:'mapa',origin:'missing'}]){
  assert.equal(RPG.restore(bad),null);
 }
}
for(const duration of [239,240]){
 const s=prologue('priest');
 skip(s,16,3);
 RPG.advanceTime(s,s.left-duration);
 s.tired=false;
 s.hp-=3;
 s.san-=2;
 const {hp,san}=s,odds=RPG.chance(s,[4,13]);
 step(s,/^Prześpię/);
 assert.equal(s.time,RPG.at(17,6));
 const rested=duration>=240;
 assert.deepEqual([s.hp,s.san],[hp+(rested?2:0),san+(rested?1:0)]);
 assert.equal(RPG.chance(reload(s),[4,13]),odds-(rested?0:10));
}
for(const {id} of RPG.heroes){
 const s=prologue(id);
 for(const key of Object.keys(places)){
  for(let day=16;day<=20;day++)for(const hour of [6,12,18,23]){
   const t={...s,node:key};
   RPG.setTime(t,RPG.at(day,hour));
   scene(t);
  }
 }
 const before=clone(s);
 visit(s,'wyrzyk');
 assert.equal(s.left,300);
 step(s,'bootTalk');
 assert(s.left>=290&&s.left<=295);
 skip(s,16,2);step(s,'earlyPay');
 assert.match(s.log.at(-1).result,/We wtorek/);
 skip(s,19,2);step(s,'inquiry');step(s,'sketch');step(s,'argue');
 assert(s.flags.retreat);
 assert.equal(s.period,2);
 skip(s,20,2);
 step(s,'ride');step(s,'rush');
 finish(clone(s));
 assert.equal(s.fate,'bractwo');
 finish(before);
 assert.equal(before.fate,'zaginiony');
}
for(const fate of ['uwięziony','pod ziemią','ranny']){
 const s=prologue('priest');
 visit(s,'kuznia');step(s,/Kupię · Lina/);visit(s,'wyrzyk');
 step(s,'bootTalk');assert(!scene(s).choices.some(c=>c.topic==='inquiry'));
 skip(s,19,0);
 const success=clone(s);
 step(success,'work');assert.equal(success.time,RPG.at(19,8));
 step(s,'work',1);assert.equal(s.time,RPG.at(19,9));
 step(s,'inquiry');step(s,'partner');
 skip(s,19,2);step(s,'supper');skip(s,20,0);step(s,'ropeJan');
 skip(s,20,2);
 if(fate!=='ranny'){step(s,'ride');step(s,fate==='uwięziony'?'anchor':'rush')}
 finish(s);assert.equal(s.fate,fate);
 if(fate==='ranny'){
  assert(!s.flags.witness&&!s.items.includes('Lina'));
  assert.match(s.chapters.at(-1).village.join(' '),/sznur.*groblą/i);
 }
}
{
 const s=prologue('priest');
 visit(s,'klos');step(s,'helpField');skip(s,18,0);visit(s,'olszyna');skip(s,18,1);
 assert(scene(s).choices.every(c=>c.cost===1));
 step(s,'twoHands');assert(s.flags.wireDone&&!s.flags.limp);finish(s);
}
{
 const s=prologue('milk');
 visit(s,'przystan');skip(s,16,3);step(s,'rListen');
 const boat=scene(s).choices.find(c=>c.topic==='rBoat');
 assert.equal(boat.cost,120);
 assert.equal(boat.failCost,s.left);
 const success=reload(s);
 step(success,'rBoat');
 assert.equal(success.time,RPG.at(17,1,15));
 step(s,'rBoat',1);
 assert.equal(s.time,RPG.at(17,6));
 assert(s.tired);
 finish(s);
}
{
 // Zapis v5 sprzed przebudowy zaczynał się u Bolka. Nadal można go dokończyć.
 const s=RPG.restore({
  hero:'tramp',node:'tramp',hp:12,san:13,items:['Klucz francuski'],stats:[9,12,11,14,14],
  flags:{},relations:{},chapters:[],log:[],phase:'choice',ending:null,money:35,
  debts:{bolek:80,kulesza:0},version:5,tired:false,sleep:0,hidden:{},
  world:{events:{},knowledge:{}},time:RPG.at(14,15)
 });
 const intro=RPG.restore({...clone(s),node:'intro_tramp'});
 assert.deepEqual(clone(intro),clone(startPrologue('tramp')));
 assert.equal(s.time,RPG.at(14,15));
 playTo(s,'trCopper');
 const injured=reload(s),cash=injured.money;
 step(injured,/Wykręcę rurkę/,1);
 assert(injured.flags.trCut&&!injured.flags.trTube&&!injured.flags.trGear);
 step(injured,/Zapamiętam datę/);
 assert.doesNotMatch(scene(injured).text,/kupuje zębatkę/);
 playTo(injured,'recap');
 assert.equal(injured.money,cash);
 playTo(s,'recap',{trMark:/Zapamiętam datę/});
 RPG.advance(s);
 assert.equal(s.node,'plac');
 assert(s.flags.oldCap&&s.flags.trDate);
 visit(s,'wiatrak');
 skip(s,16,3);step(s,/Będę czuwać/);assert(s.tired);
 skip(s,18,0);assert(!s.tired);finish(s);
}
{
 const intro=RPG.restore({...oldMilk(),node:'intro_milk'});
 assert.deepEqual(clone(intro),clone(startPrologue('milk')));
 const old=playTo(oldMilk(),'miCart');
 const e=scene(old);
 RPG.choose(old,e,0,20);
 assert.equal(old.phase,'result');
 const t=reload(old);
 RPG.advance(t);
 assert.deepEqual([t.node,t.money],['miFile',320-8+90]);
 const s=enterVillage(t);assert(s.flags.dentedCan&&s.flags.trustedJozek);
 visit(s,'klos');step(s,'miCream');visit(s,'mleczarnia');step(s,'miFlour');step(s,/Zaczekam/);
 assert.equal(scene(s).face,63);
 s.hidden.bareFeet=true;
 step(s,/Zaczekam/);step(s,'miLid');
 assert.equal(reload(s).log.at(-1).reply[0],38);
 assert.equal(scene(s).face,63);
 step(s,'miCup');assert(s.flags.chochlikAlly);
 finish(s);
}
// J1. Noc sprzed gry należy do 13 X, ale zegar pokazuje piątek 14 X.
{
 const s=reload(RPG.start('milk'));
 assert.deepEqual([s.node,s.day,s.period,s.left,s.sleep],['jdHome',13,3,75,345]);
 assert.equal(s.time,RPG.at(14,4,45));
 assert.equal(RPG.date(s.time),'Piątek, 14 X');
 assert.equal(RPG.clock(s.time),'04:45');
 assert(!RPG.restore({...clone(s),time:s.time-1}));
 RPG.advanceTime(s,74);
 const morning=reload(s);
 assert.equal(morning.left,1);
 RPG.advanceTime(morning,1);
 assert.deepEqual([morning.day,morning.period,morning.left,morning.sleep,morning.tired],[14,0,360,0,false]);
 reload(morning);
 const quiet=RPG.start('milk');
 steps(quiet,'jdRoad','jdBed','jdRoad','jdBed','jdSunday');
 assert.equal(quiet.time,RPG.at(16,6));
 assert(!quiet.tired);
 step(quiet,'plac');
 assert.equal(quiet.phase,'recap');
 RPG.advance(quiet);
 assert.deepEqual([quiet.node,quiet.time],['plac',RPG.at(16,12)]);
 assert(!quiet.flags.chochlikAlly&&!quiet.flags.wladekHope&&!quiet.flags.kazikTrail);
 finish(quiet);
}
{
 const s=prologue('priest');
 visit(s,'bolek');
 assert(!scene(s).choices.some(c=>/Oddam Bolkowi/.test(c.label)));
 const cash=s.money;
 step(s,'loan');
 assert.deepEqual(clone(reload(s).debts),{bolek:350,kulesza:120});
 assert.deepEqual(clone(s.chapters[0].debts),{bolek:0,kulesza:120});
 assert.equal(s.money,cash+300);
 step(s,/Oddam Bolkowi/);
 assert.deepEqual(clone(s.debts),{bolek:0,kulesza:120});
 assert.equal(s.log.at(-1).account,'Bolek');
 assert.equal(s.money,cash-50);
 const left=s.left;
 const e=scene(s),i=e.choices.findIndex(c=>c.locked);
 if(i>=0){RPG.choose(s,e,i);assert.equal(s.left,left)}
 const test=noticed(s,'once',[4,17]);
 assert.equal(noticed(reload(s),'once',[4,17]),test);
 visit(s,'magazyn');step(s,'keyAsk');step(s,'copy',1);
 assert(s.flags.survey&&!s.log.at(-1).check);
 visit(s,'grobla');step(s,'silt');
 for(const [key,end] of [['sink','hp'],['listenDeep','san']]){
  const t=clone(s);step(t,key,1);assert.equal(t.ending,end);assert.equal(t.phase,'end');
 }
}
{
 const ordinary=prologue('priest');
 assert.doesNotMatch(JSON.stringify(ordinary),/Wacław|Radecki|zamian[ayę] życiorysów|impostor/i);
 const cards=RPG.start('priest');
 step(cards,'prCards');
 const missed=clone(cards),random=math.random;
 math.random=()=>15/20;
 assert.equal(scene(missed).choices.length,2);
 math.random=()=>16/20;
 assert.equal(scene(reload(missed)).choices.length,2);
 assert(!RPG.knows(missed,'priest','cardSignal'));
 assert.equal(scene(cards).choices.length,3);
 assert.equal(reload(cards).world.knowledge.priest.cardSignal,'prCards');
 assert(!RPG.knows(cards,'Leon','cardSignal'));
 math.random=random;
 function leave(s,i,roll){
  const t=clone(s);
  step(t,i,roll);
  if(s.node==='prCards'){
   assert.equal(t.node,'prAfterCards');
   assert.deepEqual([t.money,t.stake,t.cardNet],i===0?[880,0,30]:[750,0,-100]);
  }
  leaveInn(t);
  assert(!t.flags.impostor);
  if(!t.flags.prSurety)assert.doesNotMatch(JSON.stringify(t.log),/Wacław|Radeck/i);
 }
 leave(cards,0);leave(cards,1);leave(cards,2,13);
 step(cards,2,14);
 assert.deepEqual([cards.money,cards.stake,cards.cardNet],[1050,0,200]);
 assert.equal(cards.letter.place,'table');
 assert.doesNotMatch(scene(cards).text,/trzyma twoją odpowiedź/);
 assert.equal(cards.node,'prKostek');
 assert.equal(scene(cards).face,44);
 assert(!scene(cards).choices.some(c=>c.ok?.next==='prDebt'));
 const witness=reload(cards);
 steps(witness,'prSignals',/Zawołam Kuleszę/);
 assert(witness.flags.prReported);
 assert.doesNotMatch(JSON.stringify(witness.log),/Wacław|Radecki/);
 leave(cards,0);leave(cards,1);
 // Stare zapisy z zaplecza zachowują dalszy ciąg rozpoczętej rozmowy.
 cards.node='prBackRoom';
 const paid=reload(cards);
 step(paid,/Zapłacę za obiad i pół kwarty/);
 assert.deepEqual([paid.money,paid.debts.kulesza,paid.letter.place,paid.node],[870,0,'pocket','prDebt']);
 step(paid,0);
 assert.doesNotMatch(scene(paid).text,/winien Kuleszy/);
 step(cards,2);
 leave(cards,0);leave(cards,1,12);
 step(cards,1,13);
 assert(cards.flags.prSurety);
 leave(cards,0);step(cards,1);
 leave(cards,0);step(cards,1);
 const lis=clone(cards);
 playTo(lis,'prTrain');
 assert(!lis.flags.impostor);
 step(cards,1);
 assert(cards.flags.impostor);
 assert(!RPG.knows(cards,RPG.actor(cards),'cardSignal'));
 for(const admit of [true,false]){
  const s=clone(cards);
  playTo(s,'prTruth',{prSupper:'prConfession'});
  step(s,admit?0:1);
  assert.equal(!!s.flags.leonKnows,admit);
  const saved=reload(s);
  for(const person of ['impostor','Leon']){
   assert.equal(saved.world.knowledge[person].confessedIdentity,'prConfession');
   assert.equal(RPG.knows(saved,person,'declaredIdentity'),admit);
  }
  for(const person of ['priest','Franek']){
   assert(!RPG.knows(saved,person,'confessedIdentity'));
   assert(!RPG.knows(saved,person,'declaredIdentity'));
  }
  playTo(s,'recap');RPG.advance(s);
  assert.equal(!!s.flags.prChorus,admit);
  assert.equal(!!s.flags.prNotices,!admit);
  assert.equal(s.debts.kulesza,120);
  assert.equal(s.chapters[0].debts.kulesza,0);
  skip(s,17,0);visit(s,'bolek');step(s,'prHorse');step(s,'prMet');
  assert(!s.log.at(-1).check);
  finish(s);
 }
}
const has=(s,key)=>scene(s).choices.some(c=>c.topic===key);
const open=(s,key)=>scene(s).choices.some(c=>c.topic===key&&!c.used&&!c.locked);
function jdWait(s,day,hour,minute=0){
 const until=RPG.at(day,hour,minute);
 for(let i=0;s.time<until;i++){
  assert(i<15);step(s,/^Zaczekam/);
 }
 assert.equal(s.time,until);
}
// Oględziny i odłożenie zakupu nie zamykają żadnej drogi naprawy.
{
 const s=RPG.start('milk'),cash=s.money;
 settleOnce(s,'jdBootCheck');
 assert.equal(s.log.at(-1).cost,3);
 steps(s,'jdBootWait','jdRoad');jdWait(s,14,7);step(s,'jdShop');
 const forge=reload(s);
 steps(forge,'jdRoad','jdForge','jdOffcut','jdRoad','jdHome','jdBootFix');
 assert.deepEqual(forge.log.filter(l=>['jdOffcut','jdBootFix'].includes(l.topic)).map(l=>l.cost),[30,45]);
 assert(forge.money===cash&&forge.flags.jdBootFixed&&!forge.items.includes('Skrawek skóry'));
 const poor=clone(s);poor.money=14;
 assert(!open(poor,'jdBootBuy')&&!open(poor,'jdLeather'));
 for(const path of ['kupno','naprawa','później','brak']){
  const t=reload(s);
  if(path==='kupno'){
   settleOnce(t,'jdBootBuy');
   assert(t.flags.jdBootBought&&!open(t,'jdLeather'));
  }else if(path!=='brak'){
   settleOnce(t,'jdLeather');
   assert(t.items.includes('Skrawek skóry')&&!open(t,'jdBootBuy'));
  }
  assert.equal(t.money,cash-(path==='kupno'?120:path==='brak'?0:15));
  steps(t,'jdRoad','jdHome');
  if(path==='naprawa')settleOnce(t,'jdBootFix');
  steps(t,'jdRoad','jdBed','jdRoad','jdBed','jdSunday','plac');
  enterVillage(t);visit(t,'klos');
  if(path==='później')settleOnce(t,'jdBootFix');
  if(path==='później'||path==='naprawa'){
   const fix=t.log.find(l=>l.topic==='jdBootFix');
   assert(t.flags.jdBootFixed&&fix.cost===45&&!fix.check&&!t.items.includes('Skrawek skóry'));
  }
  assert(!open(t,'jdBootFix'));
  assert.match(scene(reload(t)).text,path==='kupno'?/trzewik/i:path==='brak'?/podeszw/i:/łat[aęą]/i);
  if(path==='brak'){
   visit(t,'kuznia');settleOnce(t,'jdOffcut');
   assert(t.log.at(-1).cost===30&&t.items.includes('Skrawek skóry'));
   visit(t,'klos');settleOnce(t,'jdBootFix');
   assert(t.money===cash&&t.flags.jdBootFixed&&t.log.at(-1).cost===45&&!t.items.includes('Skrawek skóry'));
  }
 }
}
// J1–J2. Kwit rozlicza czwartek. Bańki zebrane w piątek rozliczamy oddzielnie.
{
 const s=RPG.start('milk'),before=s.stats[3];
 settleOnce(s,'jdWinter');
 assert.equal(s.money,520);
 settleOnce(s,'jdWinterBack');
 assert.equal(s.money,320);
 steps(s,'jdFire','jdBreakfast');
 assert.equal(s.log.at(-1).cost,15);
 steps(s,'jdChest','miCut','jdHome','jdChest');
 assert.equal(s.stats[3],before+1);
 assert(!has(s,'jdSew')&&!has(s,'jdBundle'));
 const t=RPG.start('milk');
 steps(t,'jdBarn','jdBlame');
 assert(!has(t,'miCream'));
 settleOnce(t,'jdTin');
 assert.equal(t.money,365);
 const u=RPG.start('milk'),random=math.random;
 steps(u,'jdBarn','miCream');
 math.random=()=>0;
 assert(!has(u,'miHand'));
 math.random=()=>.99;
 assert(!has(reload(u),'miHand'));
 math.random=random;
}
function morningRoute(){
 const s=RPG.start('milk');
 steps(s,'trustedJozek','jdRoad');
 assert.equal(s.money,312);
 for(const id of ['jdHelena','jdPawluk','jdRose','jdWidow']){
  step(s,id);settleOnce(s,id+'Can');
  if(id==='jdWidow')settleOnce(s,'jdAdvance');
  step(s,'jdRoad');
 }
 assert.equal(s.money,272);
 assert(!s.tired);
 return reload(s);
}
{
 const s=morningRoute();
 jdWait(s,14,10);
 step(s,'jdCart');
 const lost=reload(s),source=reload(s);
 step(lost,'jdBargain',1);
 assert(lost.flags.miLost&&!lost.log.at(-1).check.success);
 assert.equal(lost.money,272);
 step(source,'jdSource');
 assert.equal(source.log.at(-1).cost,5);
 step(source,'jdBargain',1);
 assert(!source.log.at(-1).check&&source.money===407);
 assert(!has(source,'jdPaper')&&!has(source,'jdDelegate'));
 settleOnce(s,'jdPaper');
 assert.equal(s.money,452);
 assert(!s.items.includes('Pokwitowanie za czwartek')&&!has(s,'jdDelegate'));
 settleOnce(s,'jdLoad');
 assert.equal(s.money,632);
 assert.equal(s.log.at(-1).cost,10);
 steps(s,'jdFileSeen','jdFileAsk','jdBuyFile','jdRoad');
 assert.equal(reload(s).money,624);
 assert(s.items.includes('Pilnik Kazika')&&s.flags.kazikClue);
 step(s,'jdCart');
 for(const key of ['jdLoad','jdPaper','jdBorrow','jdBuyFile','jdSteal'])assert(!open(s,key));
 step(s,'jdRoad');jdWait(s,14,17,50);
 steps(s,'jdHome','jdBook');
 assert(!has(s,'jdWidowPaid'));
 for(const id of ['jdHelena','jdPawluk','jdRose','jdWidow']){
  if(id!=='jdWidow')settleOnce(s,id+'Paid');
  settleOnce(s,id+'Fri');
 }
 assert.equal(s.money,624-7*40);
 assert(!scene(reload(s)).choices.some(c=>c.ok?.money<0));
}
{
 const s=RPG.start('milk');
 step(s,'jdRoad');jdWait(s,14,10);step(s,'jdCart');
 assert(!has(s,'jdPaper')&&!has(s,'jdLoad'));
 step(s,'jdSource');
 assert.equal(s.log.at(-1).cost,15);
 step(s,'jdFileSeen');
 step(s,'jdSteal',1);
 assert(!s.items.includes('Pilnik Kazika')&&s.flags.jdBroken);
 assert(!open(reload(s),'jdSteal'));
}
{
 const s=RPG.start('milk');
 steps(s,'jdRoad','jdHelena','jdHelenaCan','jdRoad');
 jdWait(s,14,12);step(s,'jdCart');
 const late=reload(s);
 step(s,'jdLoad');
 assert.equal(s.time,RPG.at(14,12,30));
 assert.equal(scene(s).choices.length,1);
 step(late,'jdSource');
 assert(!open(late,'jdLoad')&&open(late,'jdBargain'));
}
// J3. Wyniesienie znaleziska bez świadków, rozpoznanie przez Helenę lub pozostawienie w trawie.
{
 const s=RPG.start('milk'),random=math.random;
 steps(s,'jdRoad','jdField','jdWater');
 const left=reload(s),privateFind=reload(s);
 math.random=()=>0;
 step(s,'jdTrack');
 assert(!s.flags.jdMark);
 step(s,'jdShow');
 assert(RPG.knows(s,'Helena','chisel')&&s.flags.jdMark);
 step(s,'jdPull',1);
 assert(s.flags.jdDamage&&s.hp===14&&!open(s,'jdLure'));
 math.random=()=>.99;
 steps(privateFind,'jdTrack','jdTake');
 assert(privateFind.items.includes('Przecinak z pastwiska')&&privateFind.flags.jdMark);
 assert(!RPG.knows(privateFind,'Helena','chisel')&&!has(privateFind,'jdLeft'));
 math.random=random;
 steps(left,'jdTrack','jdLeft');
 assert(!has(left,'jdGone')&&!has(left,'jdTake'));
 steps(left,'jdRoad','jdBed','jdRoad','jdField','jdGone');
 assert(left.flags.kazikClue&&!left.items.includes('Przecinak z pastwiska'));
}
function feathers(){
 const s=RPG.start('milk');
 step(s,'jdRoad');
 jdWait(s,14,18,30);
 steps(s,'jdDown','jdFeathers','jdWladTalk');
 return s;
}
{
 const s=feathers();
 steps(s,'jdFirst','jdLocal','jdDown','jdLast','jdKnew','jdDown','jdAfter','jdLetters','jdDown');
 assert(s.items.includes('Odpowiedź z wojska'));
 assert(!scene(s).choices.some(c=>['jdFirst','jdLast','jdAfter'].includes(c.to)));
 assert(!RPG.knows(s,'Helena','lastEvening'));
 const quiet=reload(s);
 step(quiet,'jdQuiet');
 assert(!has(quiet,'jdTell')&&!has(quiet,'jdLie'));
 step(s,'jdTell');
 assert(RPG.knows(s,'Helena','lastEvening')&&RPG.knows(s,'Rozalia','lastEvening'));
 assert(!has(s,'jdLie'));
}
// J5. Po odmowie zalotów wciąż można w kuźni i wiatraku sprawdzić trop Kazika.
{
 const s=morningRoute();
 jdWait(s,14,10);
 steps(s,'jdCart','jdFileSeen','jdFileAsk','jdBuyFile','jdRoad','jdHome','jdMother','jdRoad');
 jdWait(s,14,17,50);
 steps(s,'jdBolek','jdMend','jdAskStach');
 settleOnce(s,'jdCreamSale');
 steps(s,'jdRoad','jdBed','jdRoad');
 jdWait(s,15,7);
 steps(s,'jdWheel','jdRacuchy');
 assert(s.log.at(-1).reply.includes(84));
 steps(s,'jdRoad','jdForge','miFile','jdRoad','jdMill','jdWire','miStach');
 step(s,'miRope',1);
 assert(s.flags.kazikTrail&&!s.log.at(-1).check);
 steps(s,'jdRoad','jdBed','jdSunday','plac');enterVillage(s);
 step(s,'mapa');
 for(const place of ['kuznia','wiatrak','warsztat'])assert.equal(status(s,place),true);
 step(s,'wiatrak');
 assert(!open(s,'miStach')&&!open(s,'miRope'));
}
{
 const s=RPG.start('milk');
 steps(s,'jdChest','jdBundle','jdRoad','jdBed','jdRoad');
 jdWait(s,15,7);
 steps(s,'jdWheel','miGift','jdKey','jdRoom','miWardrobe','jdTwin','jdDesk','jdNote');
 assert(!s.items.includes('Koszula ślubna'));
 assert(s.items.includes('Stary list Janka'));
 step(s,'jdRoad');
 jdWait(s,15,18);
 step(s,'jdSuit');
 const yes=reload(s);
 steps(s,'miNoSuit','jdRoad','jdBed','jdSunday','plac');
 enterVillage(s);
 visit(s,'kuznia');
 assert(!has(s,'miWalk'));
 step(s,'miFile');
 visit(s,'wiatrak');
 steps(s,'miStach','miRope');
 assert(s.flags.kazikTrail);
 steps(yes,'wladekHope','jdRoad','jdBed','jdSunday','plac');
 enterVillage(yes);
 visit(yes,'kuznia');step(yes,'miWalk');
 visit(yes,'przystan');steps(yes,'miPier','miKiss');
 assert(yes.flags.wladekDate);
}
// J6. Jeden gość i jedna umowa, nawet jeśli Jadwiga wróci tu w rozdziale I.
{
 const s=RPG.start('milk'),random=math.random;
 math.random=()=>.99;
 steps(s,'jdBarn','miCream','miHand','jdRoad');
 const noBowl=reload(s);
 steps(noBowl,'jdBed','jdRoad','jdDairy');
 assert(!has(noBowl,'miFlour'));
 steps(s,'jdRose','jdSnake','jdRoad','jdBed','jdRoad');
 const later=reload(s);
 steps(s,'jdDairy','miFlour','jdRoad');
 jdWait(s,15,23);
 const missed=reload(s),noise=reload(s);
 math.random=()=>0;
 step(missed,'jdDairy');
 assert(!scene(missed).choices.some(c=>c.topic==='miLid'&&c.test));
 assert.equal(missed.hidden.bareFeet,false);
 math.random=()=>.99;
 assert(!scene(reload(missed)).choices.some(c=>c.topic==='miLid'&&c.test));
 step(noise,'jdDairy');
 step(noise,'miLid',1);
 assert(!open(noise,'miLid')&&!has(noise,'miCup'));
 steps(s,'jdDairy','miLid');
 assert.equal(reload(s).log.at(-1).reply[0],38);
 math.random=random;
 const money=s.money;
 settleOnce(s,'miCup');
 assert(s.flags.chochlikAlly&&s.money===money+100);
 steps(s,'jdRoad','jdBed','jdSunday','plac');
 enterVillage(s);
 visit(s,'mleczarnia');skip(s,16,3);
 assert(!open(s,'miCup')&&!open(s,'miLid'));
 step(s,'jdHonour');
 steps(later,'jdBed','jdSunday','plac');enterVillage(later);
 visit(later,'mleczarnia');step(later,'miFlour');
 math.random=()=>.99;
 skip(later,16,3);steps(later,'miLid','miCup');
 math.random=random;
 assert(later.flags.chochlikAlly);
}
{
 const s=feathers(),random=math.random;
 steps(s,'jdFirst','jdLocal','jdDown','jdRoad','jdBed','jdRoad','jdWidow','jdPromise','jdRoad');
 jdWait(s,15,23);
 steps(s,'jdWhistle',/Pobiegnę po Józka/);
 assert(RPG.knows(s,'Józek','whistle'));
 math.random=()=>.99;
 steps(s,'jdNight','jdWatch','zPresent','zExchange');
 math.random=random;
 assert(s.flags.zAway);
 steps(s,'jdRoad','jdBed','jdSunday','plac');enterVillage(s);
 visit(s,'toska');skip(s,17,3);
 assert(!open(s,'zExchange'));
 step(s,'zWatch');
}
// J7. Pytanie o stawkę i zawarcie umowy to dwie różne decyzje.
{
 const s=RPG.start('milk');
 steps(s,'jdRoad','jdBed');
 assert(!scene(s).choices.some(c=>c.label.startsWith('Prześpię')));
 steps(s,'jdRoad','jdBed','jdSunday','jdTransport','jdOwnOffer');
 assert(!s.flags.jdCarrier);
 step(s,'jdOwn');
 assert(s.flags.jdCarrier);
 step(s,'jdSunday');
 RPG.advanceTime(s,RPG.at(16,11,53)-s.time);
 assert.equal(scene(reload(s)).choices.length,1);
 step(s,'plac');enterVillage(s);
 step(s,'milkHaul');assert(!has(s,'jdHireWeek'));
 visit(s,'klos');skip(s,17,0);
 settleOnce(s,'jdRun17');
 assert.deepEqual([s.money,s.log.at(-1).cost],[340,180]);
 visit(s,'kuznia');s.hidden.sleeve=true;
 assert(open(s,'sleeveAsk'));
 const t=prologue('milk');
 step(t,'milkHaul');
 const before=t.money,decline=reload(t),daily=reload(t);
 assert(!t.flags.jdHired);
 settleOnce(t,'jdHireWeek');
 assert(t.flags.jdHired&&t.money===before-60);
 assert(RPG.knows(t,'Janek','milkWork')&&RPG.knows(t,'Helena','milkWork'));
 visit(t,'klos');
 assert(!open(t,'jdRun17'));
 for(let d=17;d<=20;d++){
  skip(t,d,0);
  settleOnce(t,'jdRun'+d);
  assert(!open(t,'jdRun'+d)&&!has(t,'jdCurd'+d));
  assert.equal(t.money,before-60+(d-16)*20);
  const trip=reload(t),back=trip.time+180;
  assert(t.log.at(-1).result.includes(RPG.clock(back)));
  if(d===20){visit(trip,'kuznia');steps(trip,/Kupię · Lina/,/Kupię · Latarnia/)}
  const cash=trip.money;
  visit(trip,d===17?'kuznia':'wyrzyk');
  if(d===17)trip.hidden.sleeve=true;
  const actions={17:['sleeveAsk'],18:['earlyPay'],19:['work','inquiry'],20:['inquiry','harness','ropeJan','lightJan']}[d];
  if(d!==17)step(trip,'askJanTrip'+d);
  for(const key of actions)assert(!open(trip,key),d+' X '+key);
  const last=reload(trip);
  RPG.setTime(last,back-1);
  for(const key of actions)assert(!open(last,key),d+' X '+key);
  step(trip,/^Zaczekam na (powrót )?Janka/);
  assert.equal(trip.time,back);
  assert.equal(cash,trip.money);
  for(const key of actions)assert(open(reload(trip),key),d+' X '+key);
 }
 finish(t);
 assert.match(t.chapters[1].self.join(' '),/4 z 4/);
 step(daily,'jdHireDaily');
 visit(daily,'klos');skip(daily,17,0);
 settleOnce(daily,'jdRun17');
 assert.equal(daily.money,before+2);
 visit(daily,'kuznia');daily.hidden.sleeve=true;
 assert(!open(daily,'sleeveAsk'));
 step(daily,/^Zaczekam na (powrót )?Janka/);
 assert(open(daily,'sleeveAsk'));
 visit(daily,'klos');skip(daily,18,0);
 RPG.setTime(daily,RPG.at(18,8,40));
 const late=clone(daily);RPG.advanceTime(late,1);
 assert(!open(late,'jdRun18'));
 step(daily,'jdRun18');assert.equal(daily.time,RPG.at(18,9));
 visit(daily,'wyrzyk');
 assert(!scene(daily).choices.some(c=>/^Zaczekam na powrót Janka/.test(c.label)));
 skip(daily,18,1);assert(!open(daily,'earlyPay'));
 step(decline,'jdDecline');
 assert(!decline.flags.jdCarrier&&!open(decline,'jdHireWeek'));
 visit(decline,'klos');skip(decline,17,0);
 assert(!has(decline,'jdRun17'));
 settleOnce(decline,'jdCurd17');
 assert.deepEqual([decline.money,decline.log.at(-1).cost],[before+8,120]);
 const noTrip=clone(decline);visit(noTrip,'kuznia');noTrip.hidden.sleeve=true;
 assert(open(noTrip,'sleeveAsk'));
 finish(decline);
 assert.match(decline.chapters[1].self.join(' '),/twarogu.*1/);
}
// Rozdzielenie źródeł wiedzy i ofert. Wyłącznie ruchy dostępne graczowi.
{
 const s=RPG.start('milk');
 step(s,'jdRoad');jdWait(s,14,10);
 steps(s,'jdCart','jdFileSeen');
 const stolen=reload(s),refused=reload(s);
 steps(stolen,'jdSteal');
 assert(stolen.items.includes('Pilnik Kazika')&&!open(stolen,'jdFileAsk'));
 steps(s,'jdForge','miFile');
 assert(s.flags.miSawClasp&&!s.flags.jdFileAsk);
 steps(refused,'jdBlameRose','jdRoad','jdRose');
 assert(!has(refused,'jdRoseCan')&&!has(refused,'jdSnake'));
}
{
 const s=RPG.start('milk');
 steps(s,'jdRoad','jdBed','jdRoad');
 jdWait(s,15,7);
 const discount=reload(s);
 steps(discount,'jdShop','jdNews','jdRoad','jdBed','jdSunday','jdTransport','jdNewCartOffer');
 steps(s,'jdBed','jdSunday','jdTransport','jdNewCartOffer','jdRoad');
 jdWait(s,16,10);step(s,'jdShop');assert(!has(s,'jdNews'));
 for(const t of [s,discount]){
  steps(t,'jdRoad','jdSunday','plac');enterVillage(t);
  visit(t,'klos');skip(t,17,0);
  settleOnce(t,'jdRun17');
  assert.equal(t.money,t===discount?332:328);
 }
}
{
 const s=RPG.start('milk'),random=math.random;
 steps(s,'jdRoad','jdBed','jdRoad','jdWidow','jdPromise','jdRoad');
 jdWait(s,15,23);
 math.random=()=>.99;step(s,'jdNight');
 const first=scene(s);
 assert(first.text.includes('zielonego')&&first.choices.some(c=>c.topic==='zPresent'));
 steps(s,'zPresent','zExchange','jdWatch');
 assert(!scene(s).text.includes('zielonego'));
 math.random=random;
}

// Praca u Jadwigi nie daje szkicu. Rozmowa o zwrocie zaliczki wymaga osobnego kroku.
{
 const s=prologue('milk');
 steps(s,'milkHaul','jdHireWeek');
 visit(s,'wyrzyk');skip(s,16,2);step(s,'earlyPay');
 assert(!s.flags.order&&!s.items.includes('Szkic walca'));
 skip(s,18,0);assert(!has(s,'inquiry'));
 skip(s,19,0);step(s,'inquiry');
 assert(s.items.includes('Szkic walca'));
 step(s,'argue',1);
 assert(s.flags.retreat&&!s.log.at(-1).check);
}
{
 const s=RPG.start('milk');
 step(s,'jdRoad');jdWait(s,14,7);
 step(s,'jdWheel');step(s,'jdIntruder',1);
 assert(!has(s,'jdRoom')&&!s.flags.jdAccess);
 steps(s,'jdRoad','jdBed','jdRoad','jdBed','jdSunday','plac');enterVillage(s);
 visit(s,'warsztat');assert(!has(s,'miWardrobe'));
 step(s,'jdReconcile');assert(s.flags.miSheets);
}
{
 const s=feathers();
 steps(s,'jdWish','jdRoad','jdBed','jdRoad','jdBed','jdSunday','plac');enterVillage(s);
 visit(s,'toska');skip(s,17,3);assert(!has(s,'jdTuesday'));
 skip(s,18,3);steps(s,'jdTuesday','jdPrayer');
 assert(!s.flags.order&&!has(s,'jdPrayer'));
}

// S1. Przy wyniku 14 (+2 PER, -1 za kaca) podpowiedź i działanie muszą pojawić się razem.
{
 const random=math.random;
 for(const roll of [13,14]){
  const s=RPG.start('tramp'),success=roll===14;
  assert.equal(s.node,'sbBox');
  assert.equal(s.time,RPG.at(14,7));
  assert(s.items.includes('Klucz francuski'));
  math.random=()=>(roll-1)/20;
  const e=scene(s),latch=c=>/skobel/.test(c.label);
  assert.equal(s.hidden.sbLatch,success);
  assert.equal(/skobla/.test(e.text),success);
  assert.equal(e.choices.some(latch),success);
  math.random=()=>assert.fail('Ponowny rzut na skobel');
  assert.equal(scene(reload(s)).choices.some(latch),success);
  step(s,success?/skobel/:/kluczem francuskim/,1);
  assert.equal(s.node,'sbFoot');
  assert.equal(s.time,RPG.at(14,7,success?2:12));
  assert(!s.log.at(-1).check);
  if(!success){
   assert.match(scene(s).text,/Odstawiasz wieko/);
   steps(s,'sbRoad','sbFoot');
   assert.doesNotMatch(scene(reload(s)).text,/Odstawiasz wieko/);
  }
  steps(s,'sbRoad','sbBolek','sbYesterday');
  assert.doesNotMatch(s.log.at(-1).result,/kartoflisko/i);
 }
 math.random=random;
 const s=RPG.start('tramp');
 assert.equal(scene(s).choices.find(c=>c.topic==='sbKick').failCost,8);
 step(s,'sbKick',1);
 assert.deepEqual([s.node,s.hp,s.log.at(-1).cost],['sbBox',11,8]);
 assert(!open(reload(s),'sbKick'));
 steps(s,'sbShout',/^Zaczekam/);
 assert(s.flags.sbRescue);
 assert.equal(s.time,RPG.at(14,9));
 assert.equal(scene(s).choices.filter(c=>c.to==='sbRoad').length,1);
 steps(s,'sbRoad','sbBolek','sbYesterday');
 assert.match(s.log.at(-1).result,/kartoflisko/i);
}
// Po zamknięciu Pawluk daje Stachowi ostatnią szansę na wykup kożucha.
{
 const s=RPG.start('tramp');
 steps(s,'sbPocket','sbFoot','sbRoad','sbBolek','sbDeposit','sbWork');
 skip(s,14,2);steps(s,'sbEvening','sbJobTalk','sbFarm','sbRoad');
 assert(!open(s,'sbKnock'));
 steps(s,'sbBed','sbRoad');
 const helped=reload(s);
 steps(helped,'sbCoat','sbHand',/Wrócę na drogę/);
 skip(helped,15,2);
 const paid=helped.money;
 step(helped,'sbKnock',1);
 assert(!helped.log.at(-1).check&&helped.flags.sbCoat&&helped.money===paid-200);
 RPG.setTime(s,RPG.at(15,17,59));assert(!open(s,'sbKnock'));
 RPG.advanceTime(s,1);
 const poor=clone(s);poor.money=199;assert(!open(poor,'sbKnock'));
 const drunk=reload(s);
 steps(drunk,'sbBolek',/Poproszę o kieliszek/,/Wypiję drugi/,'sbRoad');
 const odds=t=>RPG.chance(t,scene(t).choices.find(c=>c.topic==='sbKnock').test);
 assert(odds(drunk)<odds(s));
 for(const roll of [1,20]){
  const t=reload(s);t.money=200;
  step(t,'sbKnock',roll);
  const {cost,check}=t.log.at(-1);
  assert.deepEqual([cost,check.stat,check.dc,t.money],[15,0,14,roll===20?0:200]);
  assert.equal(!!t.flags.sbCoat,roll===20);
  assert.equal(t.items.includes('Kożuch'),roll===20);
  assert(!open(reload(t),'sbKnock'));
 }
}
// Pełna lub częściowa spłata, zarobek i zwrot depozytu muszą dać to samo saldo.
for(const payment of ['praca','część','całość']){
 const s=RPG.start('tramp');
 steps(s,'sbPocket','sbFoot','sbRoad','sbCoat');
 assert(scene(s).choices.find(c=>c.ok?.add?.includes('Kożuch')).locked);
 steps(s,/Wrócę na drogę/,'sbBolek');
 if(payment==='część'){
  step(s,'sbPay80');
  assert.deepEqual([s.money,s.debts.bolek],[0,45]);
 }
 settleOnce(s,'sbDeposit');
 if(payment==='całość')step(s,'sbPay80');
 const before=s.time;
 settleOnce(s,'sbWork');
 assert.deepEqual([s.time-before,s.money,s.debts.bolek,s.relations.Bolek],[120,235,0,1]);
 const t=reload(s);
 steps(t,'sbRoad','sbBolek');
 assert(!has(t,'sbDeposit')&&!has(t,'sbWork'));
 steps(t,'sbRoad','sbCoat',/Oddam dwa/);
 assert(t.items.includes('Kożuch'));
 assert.equal(t.money,35);
 assert(!scene(t).choices.some(c=>c.ok?.next==='sbCoat'));
 steps(t,'sbBed',/zapiecku/);
 assert.equal(t.time,RPG.at(15,7));
 assert(!t.tired);
 steps(t,'sbBed','sbSunday','plac');
 assert.equal(t.phase,'recap');
 RPG.advance(t);
 assert.deepEqual([t.node,t.time,t.chapters[0].debts.bolek],['plac',RPG.at(16,12),0]);
 assert(!t.log.some(l=>l.node==='sbCool'||l.node==='sbCabin'||l.node==='sbLeg'));
 finish(t);
}
// S2. Można odejść od gorącej rurki. Po porażce trzeba wrócić z narzędziem.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbCool');
 assert.equal(s.hp,12);
 assert.match(scene(s).text,/wrzątek|poparz/);
 const success=reload(s);
 step(success,'sbPipe');
 assert(success.items.includes('Miedziana rurka'));
 assert.equal(success.log.at(-1).cost,25);
 step(s,'sbPipe',1);
 assert.deepEqual([s.hp,s.log.at(-1).cost,s.money],[9,40,35]);
 assert(!s.items.includes('Miedziana rurka')&&!s.items.includes('Zębatka z wałeczkami'));
 assert(!open(reload(s),'sbPipe')&&!open(s,'sbPliers'));
 steps(s,'sbFoot','sbTools','sbCool');
 assert.equal(s.log.at(-2).cost,60);
 step(s,'sbPliers',1);
 assert(s.items.includes('Miedziana rurka')&&!s.log.at(-1).check);
 assert.equal(s.log.at(-1).cost,12);
 assert(!open(s,'sbPliers')&&!open(s,'sbPipe'));
 steps(s,'sbFoot','sbHull');
 const injured=reload(s);
 step(injured,'sbCrawl',1);
 assert.equal(injured.hp,4);
 assert(!injured.items.includes('Złamane słuchawki'));
 step(s,'sbHook',1);
 assert.equal(s.hp,8);
 assert(s.items.includes('Złamane słuchawki')&&!s.log.at(-1).check);
 assert(!open(s,'sbCrawl'));
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbCabin','sbCache');
 const random=math.random;
 math.random=()=>0;
 assert(!has(s,'sbRemember'));
 math.random=()=>.99;
 assert(!has(reload(s),'sbRemember'));
 const t=RPG.start('tramp');
 steps(t,'sbFoot','sbCabin','sbCache');
 assert(open(t,'sbRemember'));
 math.random=random;
 const lost=reload(t),erased=reload(t);
 step(erased,'trScrape');
 assert(erased.flags.sbShame&&!erased.flags.stachMemory&&!has(erased,'sbRemember'));
 steps(erased,'sbRoad','sbBed','sbRoad','sbBed','sbSunday');
 assert.match(scene(erased).text,/farby/);
 assert(!has(erased,'stLie')&&!has(erased,'stConfess'));
 step(lost,'sbRemember',1);
 assert(lost.flags.stAskBolek&&!lost.flags.stachMemory&&!open(lost,'sbRemember'));
 steps(lost,'trDate','sbRoad','sbBed','sbRoad','sbBed','sbSunday','stTrace');
 assert(RPG.knows(lost,'Jadwiga','kazikSign')&&!RPG.knows(lost,'Jadwiga','kazikTogether'));
 assert(open(lost,'stBlank')&&!open(lost,'stConfess'));
 step(t,'sbRemember');
 assert(t.flags.stachMemory&&!t.flags.sbShame&&!t.flags.stConfess);
 assert.equal(t.log.at(-1).reply[0],34);
 for(const choice of ['sbOwn','sbDenyFault']){
  const u=reload(t),blame=choice==='sbOwn';
  step(u,choice);
  assert(u.flags.stachMemory&&!!u.flags.sbShame===blame&&!has(u,'sbOwn')&&!has(u,'sbDenyFault'));
  steps(u,'sbRoad','sbBed','sbRoad','sbBed','sbSunday');
  assert.equal(open(reload(u),'stApology'),blame);
  if(blame){
   step(u,'stApology');
   assert(!RPG.knows(u,'Jadwiga','kazikTogether')&&!has(u,'sbOrderTools'));
  }
  assert(open(u,'stConfess'));
 }
 steps(t,'sbRoad','sbBed','sbRoad','sbBed','sbSunday');
 assert(!has(t,'stApology'));
 assert(open(t,'stConfess'));
 const nearNoon=reload(t);
 RPG.advanceTime(nearNoon,RPG.at(16,11,56)-nearNoon.time);
 assert(!open(nearNoon,'stConfess'),'S6 · zanim Stach zacznie wyznanie, musi mieć czas choćby na odmowę przy Janinie');
 const lie=reload(t);
 step(lie,'stLie');
 assert(RPG.knows(lie,'Jadwiga','kazikDenial')&&!RPG.knows(lie,'Jadwiga','kazikTogether'));
 assert(!has(lie,'stBlank')&&open(lie,'stConfess'));
 step(lie,'stConfess');
 assert(RPG.knows(lie,'Jadwiga','kazikTogether'));
 const atHome=reload(t);
 steps(atHome,'stAvoid','plac');enterVillage(atHome);
 visit(atHome,'klos');steps(atHome,'stLie',/daj mi chwilę/i);
 visit(atHome,'studnia');visit(atHome,'klos');step(atHome,'stConfess');
 assert.doesNotMatch(atHome.log.at(-1).result,/Pod wierzbą mówiłeś/i);
 const e=scene(t);
 RPG.choose(t,e,e.choices.findIndex(c=>c.topic==='stConfess'));
 const spoken=reload(t);
 assert.equal(spoken.phase,'result');
 assert(RPG.knows(spoken,'Jadwiga','kazikTogether')&&!RPG.knows(spoken,'Janina','kazikTogether'));
 RPG.advance(spoken);
 assert(open(spoken,'stRepeat')&&open(spoken,'stAlone')&&open(spoken,'stRefuse'));
 assert(!scene(spoken).choices.some(c=>c.ok?.next==='plac'||c.topic==='sbOrderTools'),
  'S6 · zanim Stach odpowie Janinie lub odejdzie, nie handluje z Jankiem i nie czeka do południa');
 for(const action of ['stAlone','stRefuse','stRepeat']){
  const u=reload(spoken);
  step(u,action);
  assert.equal(RPG.knows(u,'Janina','kazikTogether'),action==='stRepeat');
  assert(RPG.knows(u,'Jadwiga','kazikTogether'));
  if(action==='stRefuse'){
   assert(open(u,'sbOrderTools'));
   step(u,'plac');enterVillage(u);visit(u,'klos');
   assert(open(u,'stRepeat')&&!RPG.knows(u,'Janina','kazikTogether'));
   continue;
  }
  assert(!has(u,'sbOrderTools')&&open(u,'stPart'),'S6 · po odpowiedzi można dokończyć rozmowę lub świadomie odejść');
  step(u,'stBoots');
  assert.equal(RPG.knows(u,'Janina','boots'),action==='stRepeat');
  assert(RPG.knows(u,'Jadwiga','boots'));
  assert(open(u,'stLead')&&open(u,'stDecline')&&!has(u,'sbOrderTools'));
  const left=reload(u);
  step(left,/daj mi chwilę/i);
  assert(open(left,'sbOrderTools')&&!left.flags.stLead&&!left.flags.stDecline);
  steps(u,action==='stRepeat'?'stLead':'stDecline','plac');
  RPG.advance(u);
  visit(u,'niemiec');
  assert.equal(open(u,'stVisit'),action==='stRepeat');
  if(action==='stRepeat')step(u,'stVisit');
 }
}
// S2. Znalezisko ze skrytki daje dodatkowe pytanie u kupca tylko po jego zbadaniu.
for(const search of [true,false]){
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbCabin','sbCache');
 if(search)step(s,'sbPaper');
 const t=reload(s);
 steps(t,'sbRoad','sbBed','sbRoad','sbPier','sbTrader');
 assert.equal(has(t,'sbCompare'),search);
 if(search){
  settleOnce(t,'sbCompare');
  assert(t.flags.sbList&&open(t,'sbBuyer'));
  const sold=reload(t);
  settleOnce(sold,'sbTradePaper');
  assert(sold.money===t.money+100&&!sold.items.includes('Papier z odciskiem numeru')&&!has(sold,'sbPocketPaper'));
  step(t,'sbPocketPaper');
  assert(t.items.includes('Papier z odciskiem numeru')&&!has(t,'sbTradePaper'));
 }else step(t,'sbList');
 step(t,'sbBuyer');
 assert.equal(scene(t).choices.find(c=>/Pójdę za nim/.test(c.label)).test[1],search?12:16);
}
// S3. To samo okno wizyty, ale po wyładunku mąki ucieczka trwa dłużej.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBolek');
 assert(!scene(s).choices.some(c=>c.to==='sbCan'));
 const drink=reload(s),hangover=RPG.chance(s,[3,15]);
 step(drink,/o kieliszek/);
 assert.equal(RPG.chance(drink,[3,15]),hangover+5);
 step(drink,/Wypiję drugi/);
 assert.equal(RPG.chance(reload(drink),[3,15]),hangover-10);
 step(drink,/Urwie mi się film/);
 assert.deepEqual([drink.money,drink.time,drink.hp,drink.san],[15,RPG.at(15,9),11,12]);
 assert(drink.flags.sbLost14&&RPG.chance(drink,[3,15])===hangover);
 for(const work of [true,false]){
  const t=reload(s);
  if(work)step(t,'sbWork');
  steps(t,/Zaczekam/,/Zaczekam/);
  const late=reload(t);
  RPG.advanceTime(late,40);
  assert(!scene(late).choices.some(c=>c.to==='sbCan'));
  step(t,/tyłem/);
  assert.equal(t.log.at(-1).cost,work?8:2);
  step(t,'sbBolek');
  assert(!scene(t).choices.some(c=>c.to==='sbCan'));
 }
 steps(s,'sbDry14',/Zaczekam/,/Zaczekam/,'sbCan','sbMend',/furtki/,'sbEvening');
 assert(s.flags.sbRing&&!s.flags.stachMemory);
 assert(open(s,'sbStory')); // sam pierścionek, bez obowiązku opowiadania życiorysu
 const bills=reload(s);
 step(bills,'sbStory');
 const random=math.random,threshold=15-RPG.checkRoll(bills,[4,15],10).mod;
 for(const success of [false,true]){
  const u=reload(bills);
  math.random=()=>(threshold-(success?1:2))/20;
  assert.equal(/pokwitowania/.test(scene(u).text),success);
  assert.equal(u.hidden.sbLedgerLook,success);
  math.random=()=>assert.fail('Ponowny rzut na pokwitowania u Bolka');
  assert.equal(open(reload(u),'sbLedger'),success);
  math.random=random;
  if(!success)continue;
  settleOnce(u,'sbLedger');
  assert(RPG.knows(u,'tramp','shoeSlip')&&!RPG.knows(u,'Jadwiga','shoeSlip'));
  steps(u,'sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');enterVillage(u);
  visit(u,'bolek');step(u,'stReceipt');
  assert.match(u.log.at(-1).result,/zakładkę/);
  assert(!u.flags.stachMemory&&!u.flags.stRecall);
 }
 steps(s,'sbJobTalk','sbSmith');
 steps(s,'sbBolek','sbEvening');
 assert(!scene(s).choices.some(c=>c.to==='sbJobTalk')&&s.stats[3]===15);
 const savings=reload(s);
 steps(savings,'sbFrontTalk','sbAttack','sbWhyTalk','sbGrief');
 assert(!RPG.knows(savings,'Bolek','sbGrief')&&!open(savings,'sbStory'));
 const lie=reload(savings);
 const quiet=reload(savings);
 step(quiet,'sbSilent');
 assert(quiet.flags.sbGrief&&!RPG.knows(quiet,'Bolek','sbGrief')&&!open(quiet,'sbTellReason'));
 steps(quiet,'sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');enterVillage(quiet);
 visit(quiet,'bolek');
 step(quiet,'stReturnReason');
 assert(!RPG.knows(quiet,'Bolek','sbGrief'));
 settleOnce(quiet,'sbTellReason');
 assert(RPG.knows(quiet,'Bolek','sbGrief')&&!has(quiet,'stReturnReason'));
 steps(savings,'sbTellReason','sbStory','sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');
 assert(RPG.knows(savings,'Bolek','sbGrief')&&!RPG.knows(savings,'Bolek','doctorStory'));
 enterVillage(savings);
 assert(open(savings,'stHedgehog')&&!savings.flags.weigh);
 visit(savings,'warsztat');step(savings,'stBeam');
 const question=scene(reload(savings)).choices.find(c=>c.topic==='stFund');
 assert(question&&!question.locked);
 assert.doesNotMatch(question.label,/z kim/i,'S3 · po rozmowie z Bolkiem Stach wie, z kim odkładał pieniądze');
 step(savings,'stFund');
 steps(lie,'sbFib','sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');
 assert(!RPG.knows(lie,'Bolek','sbGrief')&&RPG.knows(lie,'Bolek','doctorStory'));
 enterVillage(lie);
 assert(!lie.flags.weigh&&open(lie,'stHedgehog'));
 settleOnce(lie,'stHedgehog');
 assert.equal(lie.relations.Franek,1);
 visit(lie,'bolek');step(lie,'stDoctor');
 for(const answer of ['stAdmitFib','stKeepFib']){
  const u=reload(lie);
  step(u,answer);
  assert(u.flags.sbGrief&&u.flags.sbFib&&!has(u,'stAdmitFib')&&!has(u,'stKeepFib'));
  assert.equal(RPG.knows(u,'Bolek','doctorLie'),answer==='stAdmitFib');
  assert.equal((u.relations.Bolek||0)-(lie.relations.Bolek||0),answer==='stAdmitFib'?-1:0);
 }
 steps(s,'sbFrontTalk','sbRiver','sbWhyTalk','sbLand','sbTellReason','sbStory');
 assert(!s.flags.sbDrank&&!s.flags.stachMemory&&s.flags.stAskBolek);
 steps(s,'sbRoad','sbBed','sbRoad');
 assert(scene(s).choices.some(c=>c.ok?.next==='sbHome'));
 steps(s,'sbHome','sbDoor','sbStash','sbRoad','sbForge','sbInspect','sbHammer');
 assert.deepEqual([s.money,s.log.at(-1).cost,s.relations.Hanka],[115,30,1]);
 assert(s.items.includes('Zdjęcie rodziców')&&s.items.includes('Bochenek'));
}
// S3. Gdy po Janku wchodzi Hanka, też można z nią porozmawiać i odprowadzić ją osobno.
for(const guests of [[17],[2],[17,2]]){
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBolek');
 if(guests.includes(2))steps(s,'sbJob','sbOrder');
 if(guests.includes(17))step(s,'sbWork');
 steps(s,/Zaczekam/,/Zaczekam/,'sbCan','sbMend',/furtki/,'sbEvening');
 if(guests[0]===2)RPG.advanceTime(s,RPG.at(14,19)-s.time);
 for(const guest of guests){
  assert(s.flags.sbRing&&!has(s,'sbStory'));
  const [talk,help,end]=guest===17?['sbGuestTalk','sbPrivacy',19]:['sbHankaTalk','sbHankaPrivacy',20];
  const late=reload(s);
  RPG.advanceTime(late,RPG.at(14,end)-late.time-1);
  assert(!open(late,talk)&&open(late,help));
  step(s,talk);
  assert(s.log.at(-1).reply.includes(guest));
  step(s,help);
  assert.equal(s.time,RPG.at(14,end));
 }
 assert(open(reload(s),'sbStory'));
}
// S3 → S4. Doświadczenie Stacha ma zastosowanie także bez rozmowy o Kaziku.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBolek',/Zaczekam/,/Zaczekam/,'sbEvening');
 for(const [job,place,task,cost] of [
  ['sbFarm','sbCoat','sbHand',60],['sbRail','sbJan','sbMotor',20],
  ['sbWoods','sbForest',null,15],['sbPoach','sbForest','sbSnare',10]
 ]){
  const t=reload(s);
  steps(t,'sbJobTalk',job,'sbRoad','sbBed','sbRoad',place);
  if(task)settleOnce(t,task);
  assert.equal(t.log.at(-1).cost,cost,job);
  if(job==='sbFarm')assert.equal(t.money,75);
 }
 for(const memory of ['sbPress','sbDead']){
  const t=reload(s);
  if(memory==='sbDead')steps(t,'sbWhyTalk',memory,'sbSilent');
  else steps(t,'sbFrontTalk',memory);
  steps(t,'sbRoad','sbBed','sbRoad','sbFoot','sbHull');
  const health=t.hp;
  step(t,'sbBrace',1);
  assert(t.hp===health&&!t.log.at(-1).check&&t.items.includes('Złamane słuchawki')&&!has(t,'sbCrawl'));
  steps(t,'sbRoad','sbBed','sbSunday','plac');enterVillage(t);
  skip(t,18,1);visit(t,'olszyna');
  assert.equal(open(t,'stProp'),memory==='sbDead');
  if(memory==='sbDead'){
   step(t,'stProp',1);
   assert(t.flags.wireDone&&!t.flags.limp&&!t.log.at(-1).check&&t.relations.Janek===2);
  }
 }
 for(const answer of ['sbTellReason','sbFib']){
  const t=reload(s);
  steps(t,'sbWhyTalk','sbTaste',answer,'sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');
  enterVillage(t);
  assert(!has(t,'stHedgehog'));
  visit(t,'bolek');
  assert.equal(open(t,'stOwnBottle'),answer==='sbTellReason');
  if(answer==='sbTellReason'){
   settleOnce(t,'stOwnBottle');
   assert.match(t.log.at(-1).result,/kompot/);
  }
 }
 const replies=new Set();
 for(const memory of ['sbEvac','sbPress','sbLoot','sbDeserter','sbFord','sbAttack','sbRiver']){
  const t=reload(s);
  steps(t,'sbFrontTalk',memory,'sbRoad','sbBed','sbRoad','sbPier','sbWarm','sbWarmTalk','sbWarTalk');
  assert(t.log.at(-1).reply.includes(82));
  replies.add(t.log.at(-1).result);
 }
 assert.equal(replies.size,7,'S5 · każda wersja wojny wraca w rozmowie z ciepłym człowiekiem');
}
// S5 → S3. Rozmowa o przeprawie nie wybiera za gracza jego wojennego życiorysu.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbPier','sbWarm','sbWarmTalk','sbFerry');
 const t=reload(s);
 steps(t,'sbRoad','sbBolek',/Zaczekam/,/Zaczekam/,'sbEvening','sbFrontTalk','sbFord');
 assert(t.flags.sbFront&&t.node==='sbEvening');
}
// S4. Do zamknięcia musi zmieścić się również naprawa, nie tylko dojście.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbForge','sbInspect');
 RPG.advanceTime(s,RPG.at(15,16,30)-s.time);
 const late=reload(s);
 RPG.advanceTime(late,1);
 assert(!open(late,'sbHammer'));
 step(s,'sbHammer');
 assert.deepEqual([s.time,s.money],[RPG.at(15,18),95]);
}
// S4. Najpierw lina, później klucz. Janek nie zamawia ponownie kupionej liny.
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbJan','sbOrderTools','sbRoad','sbForge','sbSpare','sbBuy',
  'sbRoad','sbPier','sbStole','sbRoad','sbJan','sbRope');
 const t=reload(s);
 step(t,'sbToolSale');
 assert.equal(t.money,35-30+50+50);
 assert(t.flags.ropeJan&&!t.items.includes('Lina')&&!has(t,'sbRope'));
 assert.doesNotMatch(t.log.at(-1).result,/A liny jakbyś|pamiętaj o mnie/i);
}
// S4. Pęknięty i sprawny klucz, odmowa ceny, skutek przy niedzielnej wadze.
for(const [bad,price] of [[false,80],[true,50],[true,80]]){
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad');
 assert(!scene(s).choices.some(c=>c.ok?.next==='sbHome'));
 steps(s,'sbJan','sbOrderTools','sbRoad','sbForge','sbSpare',bad?'sbRust':'sbBuy');
 assert(!has(s,bad?'sbBuy':'sbRust'));
 steps(s,'sbRoad','sbJan');
 if(!bad){
  const loan=reload(s);
  settleOnce(loan,'sbLend');
  assert(!has(loan,'sbToolSale')&&!loan.items.includes('Klucz nasadowy'));
  steps(loan,'sbRoad','sbBed','sbSunday');
  const late=reload(loan);
  step(late,'plac');
  assert(late.items.includes('Klucz nasadowy')&&late.money===s.money);
  settleOnce(loan,'sbReclaim');
  assert(loan.items.includes('Klucz nasadowy')&&loan.money===s.money&&!has(loan,'sbToolSale'));
  step(loan,'plac');
  assert(!loan.log.at(-1).added.includes('Klucz nasadowy'));
 }
 step(s,'sbPrice',price===50?1:20);
 settleOnce(s,bad?'sbBadTool':'sbToolSale');
  const back=reload(s);
  steps(back,'sbRoad','sbJan');
  assert.match(scene(back).text,bad?/kieszeni wystaje/:/pudełko z odważnikami/);
  assert.doesNotMatch(scene(back).text,/zardzewiałe klucze/);
 assert.equal(s.money,35+price-(bad?0:30));
 assert(!s.items.includes(bad?'Pęknięty klucz':'Klucz nasadowy'));
 steps(s,'sbRoad','sbBed','sbSunday');
 assert(!has(s,'sbPrice')&&!has(s,'sbBadTool')&&!has(s,'sbToolSale'));
 step(s,'plac');RPG.advance(s);
 if(bad)assert.equal(reload(s).relations.Janek,-2,'Skutki oszustwa są niezależne od wybrania pytania o klucz');
 assert(!has(s,'stRepay'));
 step(s,'sbCheckTool');
 assert.equal(s.relations.Janek,bad?-2:1);
 assert(!has(s,'sbCheckTool'));
 if(bad){
  settleOnce(s,'stRepay');
  assert.deepEqual([s.money,s.log.at(-1).money,s.relations.Janek],[35,-price,-1]);
 }else assert(!has(s,'stRepay'));
}
// Demo 1.0, D1–D2. Upływ czasu w kuźni i dwie drogi pod zakrystię.
{
 const s=playTo(RPG.start('priest'),'prHouse');
 const smith=reload(s);
 steps(smith,'prExplore','prForge','prWireAsk','prExplore','prGarden','prChurchHistory','prSmith');
 assert.doesNotMatch(scene(reload(smith)).text,/wysypuje|pobrzękiwanie|czeka na odpowiedź/);
 assert.doesNotMatch(scene(smith).choices.find(c=>c.topic==='prWireAnswer').label,/Za podkowę/);
 steps(smith,'prWireAnswer','prWireShow');
 assert(smith.items.includes('Wtyczka w pudełku'));
 for(const key of [true,false]){
  const t=reload(s);
  if(key)step(t,'prLinen');
  steps(t,'prSupper','prNight','prLight');
  const entry=t.log.at(-1);
  assert.equal(entry.cost,key?20:40);
  assert.match(entry.result,key?/Klucz.*boczne drzwi/:/Stukasz w okno/);
  assert.doesNotMatch(entry.result,key?/w szybę/:/Zatrzaskujesz/);
  assert(t.items.includes('Jajko od Józefy')&&!has(reload(t),'prLight'));
 }
}
// D3–D4. Po udanym wejściu jesteśmy w izbie. Po odmowie nie ma drugiego powitania.
{
 const s=RPG.start('milk');step(s,'jdRoad');jdWait(s,14,7);
 const window=reload(s);
 steps(window,'jdWheel','jdIntruder');
 assert.equal(reload(window).node,'jdRoom');
 steps(window,'jdPresent','jdWheel');assert(!has(window,'jdRacuchy'));
 step(s,'jdWheel');step(s,'jdIntruder',1);
 assert(!open(reload(s),'jdRacuchy')&&!has(s,'jdKey'));
 assert.match(scene(s).text,/gontu/);
 for(const known of [false,true]){
  const cow=RPG.start('milk');step(cow,'jdRoad');
  if(known){jdWait(cow,14,10);steps(cow,'jdCart','jdSource','jdRoad')}
  steps(cow,'jdHelena','jdCow');
  assert.match(cow.log.at(-1).result,known?/łące za rowem/:/przez płot/);
  assert.match(cow.log.at(-1).result,/Klęcznikiem/);
 }
}
// D6–D7. Kwit nie wymaga wcześniejszej rozmowy z Walentym.
for(const id of ['milk','tramp','priest']){
 const s=prologue(id);
 step(s,'frCount');visit(s,'plebania');s.hidden.receipt=true;
 step(s,'leonAid');assert.match(s.log.at(-1).result,/Sawickiej/);
 assert(!s.flags.wal);
 const legacy=clone(s);legacy.flags.wal=true;
 const restored=RPG.restore(legacy);
 assert.deepEqual(clone(restored),clone(s));
 for(const t of [s,restored]){
  step(t,'prLook');
  const home=reload(t);visit(home,'wyrzyk');skip(home,16,2);
  assert.match(scene(home).choices.find(c=>c.topic==='earlyPay').label,id==='milk'?/Widziałam/:/Widziałem/);
  visit(t,'plac');assert(!has(t,'deposit'));step(t,'wal');
  assert(!has(reload(t),'wal')&&open(t,'deposit'));
 }
 const first=prologue(id);step(first,'wal');visit(first,'plebania');step(first,'leonAid');
 assert.match(first.log.at(-1).result,/organisty/);
 visit(first,'plac');assert(!has(reload(first),'wal')&&open(first,'deposit'));
}
// D8. Odczytanie dopisku i obejrzenie mechanizmu to dwie różne czynności.
for(const id of ['milk','tramp']){
 const s=prologue(id);visit(s,'wyrzyk');step(s,'bootTalk');skip(s,19,0);steps(s,'work','inquiry');
 for(const study of [true,false]){
  const t=reload(s);
  if(study)step(t,'sketch');
  visit(t,'plebania');step(t,'readForMe');
  assert(!open(reload(t),'readForMe'));
  visit(t,'wyrzyk');
  if(!study){
   const onlyText=reload(t);
   step(onlyText,'argue');assert.doesNotMatch(onlyText.log.at(-1).result,/korb/);
   skip(t,20,2);const bank=reload(t);step(bank,'ride');
   assert(!has(bank,'jdMarks')&&!has(bank,'stRatchet'));
   step(t,'sketch');
  }
  assert(t.flags.sketch&&t.flags.readForMe);
  step(t,'argue');assert.match(t.log.at(-1).result,/korbie/);
 }
}
// D9–D10. Następna pożyczka po spłacie i odmiana odpowiedzi Bolka.
{
 const s=prologue('priest');visit(s,'bolek');const cash=s.money;
 for(let i=1;i<=2;i++){
  step(s,/Pożyczę od Bolka/);
  assert.equal(s.debts.bolek,350);
  assert(!scene(reload(s)).choices.some(c=>/Pożyczę od Bolka/.test(c.label)));
  step(s,/Oddam Bolkowi/);assert.equal(s.money,cash-50*i);
 }
 assert.equal(s.log.at(-1).relations.Bolek,undefined);
 const j=prologue('milk');visit(j,'wyrzyk');step(j,'bootTalk');visit(j,'bolek');
 j.relations.Bolek=-1;steps(j,'bolekCredit','bolekFavour');
 assert.match(j.log.at(-1).result,/przynosiła/);
}
// D11. Samo obejrzenie wózka nie jest zgodą na handel.
for(const id of ['milk','tramp','priest']){
 const s=prologue(id);visit(s,'pastwisko');skip(s,17,0);step(s,'pOffer');
 const cash=s.money;
 assert(!s.items.includes('Cztery słoje ogórków'));
 const no=reload(s);step(no,'pDecline');visit(no,'studnia');assert(!has(no,'pSale'));
 visit(no,'pastwisko');assert(!has(no,'pTake')&&!has(no,'pPay')&&no.money===cash);
 for(const roll of [1,20]){
  const t=reload(s);step(t,'pTake');assert(!has(reload(t),'pDecline'));
  visit(t,'studnia');step(t,'pSale',roll);visit(t,'pastwisko');step(t,'pPay');
  assert(!has(reload(t),'pTake')&&!has(t,'pPay')&&!t.items.includes('Cztery słoje ogórków'));
  assert.equal(t.money,cash+(roll===20?50:0));
 }
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbCabin','sbCabinSearch','sbRoad','sbBed','sbRoad','sbJan','sbMotor','sbRoad','sbPier','sbTrader');
 assert.equal(scene(s).face,81);
 step(s,'sbNoMotor');
 assert(s.money===35&&s.items.includes('Silniczek'));
 settleOnce(s,'sbSell1');
 assert(s.money===235&&!s.items.includes('Tabliczka z numerem'));
 step(s,'sbBuyer');
 const missed=reload(s);
 step(missed,/Pójdę za nim/,1);
 assert(!missed.flags.sbCourier&&missed.log.at(-1).cost===90);
 step(s,/Pójdę za nim/);
 assert(s.flags.sbCourier&&s.log.at(-1).cost===65);
 steps(s,'sbPier','sbWarm','sbSoup','sbGift','sbWarmTalk');
 assert.equal(s.log.at(-1).reply[0],82);
 steps(s,'sbRoad','sbBed','sbSunday','sbSale3','plac');
 RPG.advance(s);
 assert.equal(s.money,325);
 visit(s,'przystan');
 step(s,'stAsh');
 assert.match(s.log.at(-1).result,/menażce/);
 assert(!open(s,'stAsh'));
 visit(s,'magazyn');
 step(s,'stCourier');
 assert(s.flags.sbDealerLead);
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbForest','sbSnare');
 const before=reload(s);
 RPG.advanceTime(before,59);
 assert(!has(before,'sbHare'));
 RPG.advanceTime(before,1);
 assert(open(before,'sbHare'));
 step(before,'sbHare',1);
 assert(!before.items.includes('Zając')&&!open(before,'sbHare'));
 steps(s,'sbRoad','sbGraves','sbRespect','sbRoad','sbForest','sbHare');
 assert(s.items.includes('Zając'));
 steps(s,'sbRoad','sbBolek','sbMeat');
 assert(!s.items.includes('Zając')&&s.money===85);
 steps(s,'sbRoad','sbParish');
 step(s,'sbBeg',1);
 step(s,'sbPears');
 assert(s.items.includes('Bochenek')&&!has(s,'sbBeg'));
 steps(s,'sbRoad',/^Zaczekam do południa/);
 const late=reload(s),forge=t=>scene(t).choices.find(c=>c.ok?.next==='sbForge');
 RPG.advanceTime(late,late.left-forge(late).cost-1);
 assert(!forge(late).locked);
 RPG.advanceTime(late,1);
 assert(forge(late).locked);
 step(s,/^Zaczekam do wieczora/);
 assert.equal(s.time,RPG.at(15,18));
 assert(!scene(s).choices.some(c=>['sbForge','sbJan','sbParish'].includes(c.ok?.next)));
 RPG.advanceTime(s,s.left-1);
 assert(!scene(s).choices.some(c=>c.ok?.travel&&!c.locked));
 steps(s,'sbBed','sbSunday');
 assert.equal(s.time,RPG.at(16,7));
 RPG.advanceTime(s,s.left-1);
 assert(!open(s,'stBlank'));
 step(s,'plac');
 assert.equal(s.time,RPG.at(16,12));
}
{
 assert.match(captions[39],/Kulesza/);
 assert.match(captions[40],/Seweryn/);
 const early=RPG.start('priest');
 step(early,'prLetter');transfer(early,30);step(early,'priest');
 RPG.setTime(early,RPG.at(14,19,14));
 step(early,'prCounter');
 assert(!has(early,'prListen')&&!has(early,'prMark'));
 assert.equal(early.hidden.prSmudge,undefined);
 assert(!RPG.knows(early,'priest','disc'));
 step(early,'prHours');
 assert.equal(early.time,RPG.at(14,19,16));
 assert(early.log.at(-1).reply.includes(39));
 assert(RPG.knows(early,'priest','sewerynIn'));

 const random=math.random;
 for(const roll of [14,15]){
  let s=reload(early);
  math.random=()=>(roll-1)/20;
  assert.equal(has(s,'prMark'),roll===15);
  assert.match(scene(s).text,/metalowy krążek/);
  assert.equal(scene(s).text.includes('czarna smuga'),roll===15);
  assert.equal(s.hidden.prSmudge,roll===15);
  assert(RPG.knows(s,'priest','disc'));
  math.random=()=>assert.fail('Ponowienie ukrytego rzutu przy kontuarze');
  step(s,'priest');step(s,'prCounter');
  s=reload(s);
  assert.equal(has(s,'prMark'),roll===15);
  if(roll===15){
   const ink=clone(s);
   step(ink,'prMark');
   assert(!has(ink,'prHand'));
   step(ink,'priest');step(ink,/^Zaczekam/);step(ink,'prCounter');
   assert.match(scene(ink).choices.find(c=>c.topic==='prHand').label,/atrament/);
   step(ink,'prHand');
   assert(!has(ink,'prHand')&&!RPG.knows(ink,'Seweryn','stainedThumb'));
   step(ink,'prOld');
   assert(RPG.knows(ink,'priest','firstDisc'));
  }
  step(s,'prListen');
  assert(RPG.knows(s,'priest','firstDisc'));
  assert(s.log.at(-1).reply.includes(40));
  assert(!open(s,'prOld'));
  step(s,'prRefused');
  for(const person of ['priest','Seweryn','Kulesza'])assert(RPG.knows(s,person,'counterRefusal'));
  assert(!open(s,'prRefused'));
  step(s,'priest');step(s,/^Zaczekam/);
  assert.equal(s.time,RPG.at(14,19,45));
  step(s,'prCounter');
  assert(!open(s,'prSource')&&!open(s,'prListen')&&!open(s,'prHours'));
  assert(!open(s,'prPain')&&!open(s,'prSteps'));
  step(s,'prOld');
  assert(s.log.at(-1).reply.includes(39));
  assert(!open(s,'prSteps'));
  step(s,'prPain');
  const prompt=t=>scene(t).choices.find(c=>c.topic==='prSteps').label;
  assert.equal(prompt(reload(s)),'„A żonie?”');
  step(s,'priest');step(s,'prCounter');
  assert.match(prompt(s),/krążka/);
  step(s,'prSteps');
  for(const fact of ['discRiver','headaches','footsteps']){
   assert(RPG.knows(s,'priest',fact)&&RPG.knows(s,'Kulesza',fact));
   assert(!RPG.knows(s,'Seweryn',fact)&&!RPG.knows(s,'impostor',fact));
  }
  assert(!open(s,'prOld')&&!open(s,'prPain')&&!open(s,'prSteps'));
  step(s,'prBill');
  assert.deepEqual([s.money,s.debts.kulesza,s.letter.held,s.letter.place],[820,120,30,'table']);
  assert.doesNotMatch(JSON.stringify(s),/Wacław|Radecki/);
 }
 math.random=random;
}
{
 const s=RPG.start('priest');
 RPG.setTime(s,RPG.at(14,19,44));
 step(s,'prCounter');
 const e=scene(s);
 RPG.choose(s,e,e.choices.findIndex(c=>c.topic==='prSource'));
 assert.equal(s.phase,'result');
 const saved=reload(s);
 assert.equal(saved.time,RPG.at(14,19,49));
 assert(saved.log.at(-1).reply.includes(40));
 assert(RPG.knows(saved,'priest','discOrigin'));
 RPG.advance(saved);
 assert.equal(saved.world.events.sewerynOut,saved.time);
 assert(!has(saved,'prSource'));
}
{
 const s=RPG.start('priest');
 RPG.setTime(s,RPG.at(14,19,45));
 const missed=reload(s);
 step(s,'prCounter');
 assert(!has(s,'prOld')&&!has(s,'prSource')&&has(s,'prSalt'));
 const late=reload(s);
 step(late,'prSalt');
 assert.doesNotMatch(late.log.at(-1).result,/ten w kożuchu/i);
 assert.match(late.log.at(-1).result,/znajomy kolejarz/i);
 assert(has(late,'prOld')&&!RPG.knows(late,'priest','disc'));
 assert(!RPG.knows(s,'priest','disc'));
 assert.equal(s.hidden.prSmudge,undefined);
 step(s,'priest');
 assert(RPG.knows(s,'priest','salt'));
 for(const t of [s,missed]){
  RPG.setTime(t,RPG.at(14,20,1));
  step(t,'prCounter');
  assert.equal(has(t,'prSalt'),t===s);
  assert(!has(t,'prOld')&&!RPG.knows(t,'priest','disc'));
 }
 step(s,'prSalt');assert(has(s,'prOld')&&RPG.knows(s,'priest','firstDisc'));
 assert.doesNotMatch(s.log.at(-1).result,/ten w kożuchu/i);
 assert(!RPG.knows(missed,'priest','sewerynIn')&&!has(missed,'prOld'));
 step(missed,'priest');
 RPG.setTime(missed,RPG.at(14,22,30));
 assert(!scene(missed).choices.some(c=>c.to==='prCounter'));
}
{
 // Z daleka widać zawiniątko i sprzątanie. Nie widać krążka ani smugi na palcu.
 const s=RPG.start('priest');
 step(s,/^Zaczekam/);step(s,/^Zaczekam/);
 assert(RPG.knows(s,'priest','sewerynIn'));
 const arrival=reload(s);
 step(s,/^Zaczekam/);
 assert(RPG.knows(s,'priest','sewerynOut'));
 for(const t of [s,arrival]){
  RPG.setTime(t,RPG.at(14,20,1));
  step(t,'prCounter');
  assert.equal(has(t,'prSalt'),t===s);
  assert(has(t,'prOld')&&!has(t,'prMark')&&!has(t,'prSource'));
  assert.equal(t.hidden.prSmudge,undefined);
  for(const fact of ['disc','smudge','firstDisc','discOrigin'])assert(!RPG.knows(t,'priest',fact));
 }
}
{
 assert.match(captions[41],/Walek Drozd/);
 const s=RPG.start('priest');
 step(s,'prWalek');
 assert.equal(scene(s).face,41);
 assert.equal(s.hidden.prSums,undefined);
 assert(!open(s,'prAdvance')&&!open(s,'prPrepay')&&!open(s,'prCredit'));
 step(s,'prFare');
 assert(!s.ride);
 assert.equal(s.money,850);
 assert.equal(s.time,RPG.at(14,18,5));
 assert(s.log.at(-1).reply.includes(41));
 for(const who of ['priest','Walek'])assert(RPG.knows(s,who,'prFare'));
 assert(!RPG.knows(s,'Franek','prFare'));
 const rank=clone(s);
 step(rank,'prRank');step(rank,'prAdvance');step(rank,'prPrepay');
 assert.deepEqual([rank.money,rank.relations.Walek,rank.ride.price,rank.ride.paid],[750,-1,100,100]);
 for(const [choice,paid] of [['prAdvance',50],['prPrepay',150],['prCredit',0]]){
  const t=clone(s),e=scene(t),i=e.choices.findIndex(c=>c.topic===choice);
  assert(open(t,choice));
  RPG.choose(t,e,i,20);
  assert.equal(t.phase,'result');
  const booked=reload(t);
  assert.deepEqual([booked.ride.status,booked.ride.price,booked.ride.paid,booked.money],['booked',150,paid,850-paid]);
  assert(booked.items.includes('Kwit Walka'));
  assert.equal(booked.log.at(-1).account,'Walek');
  assert.equal(booked.log.at(-1).money,paid?-paid:0);
  if(paid)assert.equal(booked.log.at(-1).cost,1);
  RPG.advance(booked);
  step(booked,'priest');step(booked,'prLetter');transfer(booked,30);step(booked,'priest');
  step(booked,'prWalek');
  assert(!open(booked,'prAdvance')&&!open(booked,'prCredit')&&!open(booked,'prHaggle'));
  if(paid===50){
   for(const invalid of [{paid:-50},{paid:151},{paid:0.5},{price:0},{status:'invalid'}]){
    const bad=clone(booked);
    Object.assign(bad.ride,invalid);
    assert(!RPG.restore(bad));
   }
   const topUp=reload(booked);
   step(topUp,'prPrepay');
   assert.deepEqual([topUp.money,topUp.ride.paid,topUp.log.at(-1).money],[670,150,-100]);
   assert(!open(topUp,'prPrepay'));
  }
  settleOnce(booked,'prCancel');
  const cancelled=reload(booked);
  assert.deepEqual([cancelled.money,cancelled.letter.held,cancelled.debts.kulesza,cancelled.ride.status],[820,30,120,'cancelled']);
  assert(!cancelled.items.includes('Kwit Walka'));
  assert(!open(cancelled,'prCancel'));
 }
 for(const [roll,price] of [[1,150],[20,100]]){
  const t=clone(s);
  step(t,'prHaggle',roll);
  assert.equal(t.log.at(-1).check.success,roll===20);
  step(t,'priest');step(t,'prWalek');
  assert(!open(reload(t),'prHaggle'));
  step(t,'prPrepay');
  assert.deepEqual([t.ride.price,t.ride.paid,t.money],[price,price,850-price]);
 }
 for(const [choice,remaining] of [[0,130],[1,0]]){
  const t=clone(s);
  step(t,'priest');step(t,'prLetter');transfer(t,750);step(t,'priest');
  step(t,'prCards');step(t,choice);step(t,'priest');step(t,'prWalek');
  assert.equal(t.money,remaining);
  assert.equal(open(t,'prAdvance'),remaining>=50);
  assert(!open(t,'prPrepay'));
  step(t,remaining?'prAdvance':'prCredit');
  assert.deepEqual([t.money,t.letter.held,t.debts.kulesza],[remaining-t.ride.paid,750,120]);
  assert.equal(RPG.availablePrize(t),0);
  step(t,'prCancel');
  assert.equal(RPG.availablePrize(reload(t)),remaining?30:0);
 }
 step(s,'priest');
 RPG.setTime(s,RPG.at(14,21,29));
 const last=clone(s);
 step(last,'prWalek');
 assert(!open(last,'prHaggle'));
 settleOnce(last,'prAdvance');
 assert.equal(last.time,RPG.at(14,21,30));
 assert(!open(last,'prCancel'));
 RPG.advanceTime(s,1);
 assert(!scene(s).choices.some(c=>c.to==='prWalek'));
 assert(!s.ride);
}
{
 const random=math.random;
 for(const roll of [13,14]){
  const success=roll===14;
  const s=RPG.start('priest');
  math.random=()=>(roll-1)/20;
  step(s,'prWalek');step(s,'prFare');
  const first=scene(s);
  assert.equal(first.text.includes('zwrócono'),success);
  assert.equal(first.choices.some(c=>c.topic==='prPapers'),success);
  assert.equal(s.hidden.prSums,success);
  math.random=()=>assert.fail('Powtórne losowanie obserwacji Walka');
  step(s,'priest');step(s,'prWalek');
  assert.equal(open(reload(s),'prPapers'),success);
  if(success){
   step(s,'prPapers');
   assert.equal(s.relations.Walek,1);
   assert.equal(s.log.at(-1).cost,20);
   step(s,'prPrepay');
   assert.deepEqual([s.money,s.ride.price],[750,100]);
  }
 }
 math.random=random;
}
{
 function train(payment,greet=true){
  const s=RPG.start('priest');
  if(payment){
   step(s,'prWalek');step(s,'prFare');step(s,payment);step(s,'priest');
  }
  leaveInn(s);playTo(s,'prTrain');
  assert.deepEqual([s.node,s.time],['prTrain',RPG.at(15,7)]);
  const first=scene(s);
  assert.doesNotMatch(first.text,/Franek|Frank[uaio]|Wyrzyk|Czy to ksiądz/i);
  assert.notEqual(first.face,5);
  assert(!first.voices?.includes(5));
  assert(open(s,'prGreet')&&open(s,'prPass'));
  if(!greet)return reload(s);
  step(s,'prGreet');
  assert.match(scene(s).text,/Czy to ksiądz Antoni Lis/);
  assert(scene(s).voices.includes(5));
  assert.doesNotMatch(scene(s).text,/kartk|brod|jeszcze jeden ksiądz/i);
  return reload(s);
 }
 for(const payment of [undefined,'prPrepay']){
  const s=train(payment,false);
  step(s,'prPass');
  assert.equal(s.node,'prPlatform');
  assert(!open(s,'prWagons')&&!open(s,'prCurious')&&!open(s,'prBoard'));
  assert(!s.flags.prGreet&&!s.flags.prIdentify&&!s.flags.prSender);
  if(payment){step(s,'prBoardSolo');step(s,'prPayRide')}
  else step(s,'prWalk');
  assert.equal(s.node,'prGate');
  assert.equal(s.money,payment?700:850);
  assert(!scene(s).choices.some(c=>c.ok?.next==='prDesk'));
  playTo(s,'prSunday');
  assert.equal(s.node,'prSunday');
  assert.notEqual(scene(s).face,5);
  assert.doesNotMatch(scene(s).text,/Franek|Frank[uaio]|zeszyt|ołówek|obiecał/);
  assert(!s.log.some(l=>l.face===5||l.voices?.includes(5)||l.reply?.includes(5)));
  assert.doesNotMatch(JSON.stringify(s.log),/Franek|Frank[uaio]|Wyrzyk/);
  assert(!reload(s).world.knowledge.Franek);
  RPG.advance(s);RPG.advance(s);
  assert(!has(s,'prWord'));
 }
 const prepaid=train('prPrepay');
 for(const payment of ['prAdvance','prPrepay','prCredit']){
  const s=train(payment);
  step(s,'prIdentify');
  assert.equal(s.node,'prPlatform');
  step(s,'prBoard');
  assert.equal(s.node,'prSettle');
  assert.equal(s.log.at(-1).cost,60);
  assert.equal(s.ride.status,'riding');
  const settled=reload(s);
  settleOnce(settled,'prPayRide');
  assert.deepEqual([settled.node,settled.ride.status,settled.money,settled.debts.kulesza],['prGate','done',700,120]);
  assert(!RPG.knows(settled,'priest','lessonPromise'));
  assert(!settled.items.includes('Kwit Walka'));
  const privateTalk=clone(settled);
  step(privateTalk,'prListenBoy');step(privateTalk,0);
  assert(RPG.knows(privateTalk,'Franek','lessonPromise')&&!RPG.knows(privateTalk,'Walek','lessonPromise'));
  assert(!scene(privateTalk).choices.some(c=>c.ok?.next==='prDesk'));
  step(settled,'prKitchen');
  assert(settled.time<RPG.at(15,9));
  reload(settled);
 }
 const unpaid=RPG.start('priest');
 step(unpaid,'prLetter');transfer(unpaid,850);step(unpaid,'priest');
 step(unpaid,'prWalek');step(unpaid,'prFare');step(unpaid,'prCredit');step(unpaid,'priest');
 leaveInn(unpaid);playTo(unpaid,'prTrain');step(unpaid,'prGreet');step(unpaid,'prIdentify');step(unpaid,'prBoardSolo');
 assert(!open(unpaid,'prPayRide'));
 const cash=reload(unpaid);
 step(cash,'out',20,150);settleOnce(cash,'prPayRide');
 assert.deepEqual([cash.money,cash.letter.held,cash.debts.walek??0],[0,700,0]);
 settleOnce(unpaid,'prOweRide');
 assert.deepEqual([unpaid.money,unpaid.letter.held,unpaid.debts.kulesza,unpaid.debts.walek],[0,850,120,150]);
 assert.equal(unpaid.log.at(-1).account,'Walek');
 assert(!scene(unpaid).choices.some(c=>c.ok?.next==='prDesk'));
 playTo(unpaid,'recap');
 assert.equal(reload(unpaid).chapters[0].debts.walek,150);
 RPG.advance(unpaid);
 const broke=clone(unpaid);
 visit(broke,'plebania');
 assert(!open(broke,'prSettleDebt'));
 step(unpaid,'out',20,200);visit(unpaid,'plebania');
 settleOnce(unpaid,'prSettleDebt');
 assert.deepEqual([unpaid.money,unpaid.letter.held,unpaid.debts.walek,unpaid.debts.kulesza,unpaid.chapters[0].debts.walek],[50,650,0,120,150]);
 assert(!has(unpaid,'prSettleDebt'));
 assert(unpaid.log.at(-1).reply.includes(28));
 const early=clone(prepaid);
 step(early,'prIdentify');step(early,'prWait');step(early,'prWagons');
 assert.equal(early.time,RPG.at(15,7,12));
 assert(open(reload(early),'prBoard'));
 step(early,'prBoard');step(early,0);
 assert.equal(early.money,700);

 for(const missed of [false,true]){
  const t=clone(prepaid);
  step(t,'prIdentify');
  if(missed){
   step(t,'prWagons');
   assert(!open(t,'prBoard')&&!open(t,'prWait'));
  }
  step(t,'prWalk');
  assert.equal(t.node,'prDesk');
  assert.equal(t.log.at(-1).cost,120);
  step(t,'prListenBoy');
  step(t,0);
  assert.equal(t.node,'prGate');
  assert(t.time>=RPG.at(15,9));
  assert.equal(t.money,700);
  assert.equal(RPG.knows(t,'Walek','prWalk'),!missed);
  settleOnce(t,'prRefund');
  assert.equal(t.money,800);
  assert(!open(reload(t),'prRefund'));
 }
 const solo=train();
 step(solo,'prSender');
 assert(!RPG.knows(solo,'Franek','prIdentify'));
 step(solo,'prAlone');
 assert(!open(solo,'prBoard')&&!open(solo,'prWagons'));
 const spot=clone(solo);
 step(spot,'prSpot');
 assert(!spot.ride&&!open(spot,'prBoard'));
 assert(RPG.knows(spot,'Walek','prSpot')&&!RPG.knows(spot,'Franek','prSpot'));
 step(spot,'prBoardSolo');step(spot,'prPayRide');
 assert.equal(spot.money,700);
 step(solo,'prWalk');
 assert.deepEqual([solo.node,solo.money],['prGate',850]);
 assert(!solo.flags.prPromise&&!solo.flags.prFather);
 playTo(solo,'prSunday');
 assert.equal(solo.node,'prSunday');
 assert.doesNotMatch(scene(solo).text,/zeszyt|ołówek|obiecał/);
 assert(!RPG.knows(solo,'priest','lessonPromise'));
 const skip=train();
 step(skip,'prIdentify');step(skip,'prWalk');
 assert.doesNotMatch(scene(skip).text,/podpisać|trzy krzyżyki/);
 step(skip,'prSkipBoy');
 assert.equal(skip.node,'prGate');
 assert(!skip.flags.prListenBoy&&!skip.flags.prPromise&&!skip.flags.prFather);
 assert(!RPG.knows(skip,'priest','rooster')&&!RPG.knows(skip,'Franek','lessonPromise'));
 playTo(skip,'prSunday');
 assert.doesNotMatch(scene(skip).text,/zeszyt|ołówek|obiecał/);
}
{
 const s=RPG.start('priest');
 const test=[0,14];
 assert.equal(RPG.chance(s,test),50);
 assert(!RPG.checkRoll(s,test,1).success);
 s.forceSuccess=true;
 while(s.time<RPG.at(14,20))step(s,/^Zaczekam/);
 step(s,'prMusic');
 const random=math.random;
 try{
  math.random=()=>0;
  assert.match(scene(s).text,/fałszywe nuty/);
  step(s,'prListenTune');
  assert(open(s,'prEnterParty')&&s.hidden.prEar&&s.hidden.prTune);
  const normal=reload(s);
  assert(normal.forceSuccess);
  normal.forceSuccess=false;
  assert.equal(RPG.chance(normal,test),50);
  step(normal,'prEnterParty',1);
  assert(!normal.flags.prInside&&normal.hidden.prTune);
  assert.equal(RPG.chance(s,test),100);
  step(s,'prEnterParty',1);
  assert(s.flags.prInside&&s.log.at(-1).check.forced);
  assert.equal(s.log.at(-1).check.roll,20);
  steps(s,'prPiano','prMemory','prGlass','prDoubt','prOffer',1,1);
  assert(reload(s).flags.impostor);
 }finally{math.random=random}
}
function piano(s){
 while(s.time<RPG.at(14,20))step(s,/^Zaczekam/);
 step(s,'prMusic');
 assert.equal(scene(s).face,55);
 assert(!scene(s).voices?.includes(77));
 s.hidden.prEar=true;s.hidden.prTune=true;
 steps(s,'prListenTune','prEnterParty','prPiano');
 assert(s.flags.prMeet);
 assert(scene(s).voices.includes(77));
}
function swap(s){
 piano(s);
 steps(s,'prMemory','prGlass','prDoubt','prOffer',1,1);
 assert(s.flags.impostor);
 assert.equal(s.node,'prGoodbye');
 assert.equal(scene(s).voices[0],8);
 assert(reload(s).log.find(l=>l.next==='prPiano').reply.includes(77));
}
{
 const s=RPG.start('priest');
 assert(!scene(s).choices.some(c=>c.to==='prMusic'));
 while(s.time<RPG.at(14,20))step(s,/^Zaczekam/);
 step(s,'prMusic');
 const random=math.random;
 for(const [ear,tune,admitted] of [[14,0,false],[15,12,false],[15,13,false],[15,13,true]]){
  const t=clone(s);
  math.random=()=>(ear-1)/20;
  assert.equal(scene(t).text.includes('fałszywe nuty'),ear===15);
  step(t,'prListenTune');
  math.random=()=>(tune-1)/20;
  assert.equal(open(t,'prEnterParty'),tune===13);
  assert.equal(t.hidden.prTune,tune===0?undefined:tune===13);
  math.random=()=>assert.fail('Powtórne losowanie przy schodach');
  if(tune===13)step(t,'prEnterParty',admitted?20:1);
  assert.doesNotMatch(JSON.stringify(t.log),/Wacław|Radecki/);
  const resumed=scene(reload(t));
  assert.equal(resumed.choices.some(c=>c.ok?.next==='prPiano'),admitted);
  for(const id of [36,77])assert(!resumed.voices?.includes(id)&&resumed.face!==id);
  assert(!open(t,'prEnterParty'));
 }
 math.random=random;
 const t=RPG.start('priest');
 piano(t);
 const farewell=clone(t);
 step(farewell,'prExit');
 assert(farewell.flags.prParted&&!farewell.flags.impostor);
 const canOffer=t=>scene(t).choices.some(c=>c.ok?.next==='prOffer');
 assert(!canOffer(t)&&!open(t,'prGlass'));
 step(t,'prMemory');
 const sober=clone(t);
 step(sober,'prDoubt');
 assert(!canOffer(sober));
 step(t,'prGlass');
 assert(!canOffer(t));
 step(t,'prDoubt');
 assert(canOffer(reload(t)));
 step(t,'prOffer');
 const refuse=reload(t);
 step(refuse,0);
 assert(!refuse.flags.impostor);
 step(t,1);
 assert.equal(t.node,'prDeal');
 step(t,0);
 assert(!t.flags.impostor);
 playTo(t,'prTrain');
}
{
 const s=RPG.start('priest');
 steps(s,'prWalek','prFare','prAdvance','priest');
 swap(s);
 assert(s.flags.impostor);
 assert.match(scene(s).text,/Drozdowi/);
 assert(!RPG.knows(s,'impostor','prAdvance'));
 playTo(s,'prCarriage');
 assert.equal(s.log.at(-1).speaker,36);
 steps(s,'prName','prPrivate');
 const hidden=playTo(reload(s),'prSunday');
 assert(hidden.flags.prNotices&&!hidden.flags.leonKnows&&!hidden.flags.prSeal);
 assert(!RPG.knows(hidden,'Leon','declaredIdentity'));
 assert(!RPG.knows(hidden,'Leon','confessedIdentity'));
 const declared=playTo(reload(s),'prLeon');
 step(declared,/Nazywam się Wacław/);
 playTo(declared,'prSunday');
 assert(declared.flags.prChorus&&declared.flags.leonKnows);
 assert(RPG.knows(declared,'Leon','declaredIdentity'));
 assert(!RPG.knows(declared,'Leon','confessedIdentity'));
 playTo(s,'prTrain');steps(s,'prGreet','prIdentify');
 assert(RPG.knows(s,'impostor','prIdentify')&&!RPG.knows(s,'priest','prIdentify'));
 const arrival=reload(s);
 step(arrival,'prBoardSolo');
 assert.match(arrival.log.at(-1).result,/kwit od Antoniego/);
 settleOnce(arrival,'prPayRide');
 assert.equal(arrival.money,s.money-100);
}
for(const asked of [false,true]){
 const s=prologue('priest',{prDesk:asked?1:0});
 assert.equal(!!s.flags.prFather,asked);
 assert.equal(RPG.knows(s,'priest','rooster'),asked);
 if(asked)assert.equal(s.world.knowledge.priest.rooster,'prDesk');
 visit(s,'plebania');step(s,'leonAid');
 s.hidden.receipt=true;
 assert.equal(has(reload(s),'prLook'),asked);
}
{
 const s=prologue('priest');
 assert(RPG.knows(s,'priest','lessonPromise'));
 assert(RPG.knows(s,'Franek','lessonPromise'));
 assert(!RPG.knows(s,'Janek','lessonPromise'));
 assert.deepEqual(clone(s.log.find(l=>l.node==='prDesk'&&l.next==='prGate').facts),
  [{fact:'lessonPromise',source:'prDesk',who:['priest','Franek']}]);
 step(s,'prWord');step(s,'frCount');visit(s,'plebania');step(s,'leonAid');
 assert(RPG.knows(s,'priest','rooster'));
 for(const success of [false,true]){
  const t=clone(s);
  t.hidden.receipt=success;
  assert.equal(has(t,'prLook'),success);
  assert.equal(scene(t).text.includes('koguci dziób'),success);
  if(success){
   const informed=reload(t);
   skip(informed,17,0);visit(informed,'kuznia');informed.hidden.sleeve=true;
   step(informed,'sleeveAsk');
   assert.match(informed.log.at(-1).result,/czterdziestu złotych/);
   visit(informed,'plebania');step(informed,'prLook');
   assert.match(informed.log.at(-1).result,/trzydzieści pięć/);
   step(t,'prLook');
   const unknown=/trzydzieści pięć|czterdziest|czterdzieści|\b(?:35|40)\b/i;
   assert.doesNotMatch(t.log.at(-1).result,unknown);
   visit(t,'wyrzyk');
   assert(!has(t,'inquiry'));
   skip(t,16,2);
   const prompt=scene(t).choices.find(c=>c.topic==='earlyPay').label;
   assert.match(prompt,/kwit/);
   assert.doesNotMatch(prompt,unknown);
   assert(!has(t,'inquiry'));
   skip(t,19,0);
   assert.doesNotMatch(scene(t).choices.find(c=>c.topic==='inquiry').label,unknown);
  }
 }
 skip(s,17,0);visit(s,'toska');step(s,'prBundle');step(s,'prSisters');
 assert(!s.items.includes('Paczka dla Tośki'));
 finish(s);
}
{
 const s=enterVillage(oldMilk());
 step(s,'milkHaul');step(s,'miWalk');visit(s,'przystan');
 step(s,'miPier');step(s,'miReturn');assert(!has(s,'miKiss'));
 const refused=enterVillage(oldMilk(),{miSuit:1});
 assert(refused.flags.miNoSuit);
 for(const t of [refused,prologue('priest'),prologue('tramp')]){
  assert(!has(t,'miWalk'));visit(t,'kuznia');assert(!has(t,'miWalk'));
 }
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbLeg');
 const bare=reload(s);
 steps(bare,'sbBare','sbGear','sbRoad','sbBed','sbRoad');
 assert(!bare.flags.sbSnag&&!has(bare,'stWind'));
 assert(bare.items.includes('Zębatka z wałeczkami'));
 steps(s,'sbSlip','sbRoad');
 assert(s.flags.sbSnag&&!has(s,'stWind'));
 steps(s,'sbBed','sbRoad','stWind');
 assert(!has(s,'stEcho')&&!has(s,'stTurn'));
 steps(s,'sbBed','sbSunday','plac');
 RPG.advance(s);
 visit(s,'pastwisko');step(s,'stEcho');
 assert(!has(s,'stTurn'));
 visit(s,'grobla');
 assert(!has(s,'stTurn'));
 visit(s,'wiatrak');
 assert(!has(s,'stSeam'));
 skip(s,17,0);
 const random=math.random;
 for(const roll of [14,15]){
  const t=reload(s);
  math.random=()=>(roll-1)/20;
  visit(t,'przystan');
  assert.equal(open(t,'stTurn'),roll===15);
  math.random=()=>.99;
  assert.equal(open(reload(t),'stTurn'),roll===15);
  if(roll===14)continue;
  step(t,'stTurn');
  visit(t,'wiatrak');
  const broken=reload(t);
  step(broken,'stSeam',1);
  assert(!broken.flags.capDrone&&broken.items.includes('Pognieciona ważka')&&!open(reload(broken),'stSeam'));
  step(t,'stSeam',20);
  assert(t.flags.capDrone&&!open(reload(t),'stSeam'));
  visit(t,'kuznia');
  const sold=reload(t);
  step(sold,'stSell');
  assert.equal(sold.money,t.money+100);
  assert(!has(sold,'stFix')&&!has(sold,'stSell'));
  step(t,'stFix');
  assert(t.items.includes('Gadająca ważka')&&!has(t,'stSell'));
   const untrained=reload(t);
   visit(untrained,'magazyn');
   assert(!has(untrained,'stDecoy')&&!open(untrained,'files'));
  visit(t,'wiatrak');step(t,'stTeach');
   visit(t,'magazyn');
   assert(open(t,'stDecoy')&&!open(t,'files'));
   const items=[...t.items];
   settleOnce(t,'stDecoy');
   assert(!t.flags.key&&open(t,'files'));
   assert.deepEqual([...t.items],items);
   step(t,'files');
  finish(t);
 }
 math.random=random;
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbDeck','sbHatch','sbSecret');
 assert(!open(s,'sbPry')&&!has(s,'sbWatch'));
 step(s,'sbForce',1);
 assert(!open(reload(s),'sbForce')&&!has(s,'sbWatch'));
 steps(s,'sbFoot','sbTools','sbSecret');
 step(s,'sbPry',1);
 assert(!s.log.at(-1).check);
 steps(s,'sbPhoto','sbWatch');
 assert(s.items.includes('Zegarek żołnierza')&&!open(s,'sbWatch'));
 assert.doesNotMatch(JSON.stringify(s.log),/siedemnaście minut|17 minut/);
 steps(s,'sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');
 RPG.advance(s);
 visit(s,'kosciol');
 assert(!has(s,'stTimeAgain'));
 step(s,'stTime');
 assert(!has(reload(s),'stTimeAgain'));
 skip(s,17,0);
 step(s,'stTimeAgain');
 assert.match(s.log.at(-1).result,/siedemnaście|17/i);
 const late=reload(s),start=s.time;
 const early=reload(s),random=math.random;
 math.random=()=>0;
 assert(!has(s,'stSaved'));
 math.random=()=>.99;
 assert(!has(reload(s),'stSaved')&&open(early,'stSaved'));
 math.random=random;
 step(early,'stSaved');
 assert.equal(early.time,start+17);
 assert(!has(reload(early),'stGlass'));
 step(s,'stGlass');
 assert.equal(s.time,start+17);
 assert.match(s.log.at(-1).result,/pęka/);
 RPG.advanceTime(late,18);
 step(late,'stGlass');
 assert.match(late.log.at(-1).result,/kawałki/);
 finish(s);
}
{
 const s=prologue('tramp');
 assert.equal(s.debts.bolek,80);
 assert(!s.log.some(l=>l.node==='sbLeg'||l.node==='sbCabin'||l.node==='sbCool'||l.node==='sbBolek'));
 const quiet=reload(s);
 finish(quiet);
 assert(!quiet.flags.stRecall&&!quiet.flags.stachMemory&&!quiet.flags.stConfess&&!quiet.flags.capDrone);
 assert.doesNotMatch(JSON.stringify(quiet.chapters),/z Kazikiem|z Bielu wróciłeś|podszewk.*(?:ważk|chrabąszcz)/i);
 const honest=reload(s);
 visit(honest,'klos');
 assert(!has(honest,'stLie')&&!has(honest,'stConfess'));
 steps(honest,'stBlank','stPromise');
 visit(honest,'bolek');step(honest,'stReceipt');
 visit(honest,'klos');step(honest,'stReceiptOnly');
 assert(RPG.knows(honest,'Jadwiga','shoes')&&!RPG.knows(honest,'Jadwiga','kazikTogether'));
 step(honest,'stMark');
 finish(honest);
 assert(!honest.flags.stRecall&&!honest.flags.stachMemory);
 step(s,'trSpade');assert(s.items.includes('Szpadel'));
 visit(s,'pastwisko');assert(!has(s,'stWind'));
 skip(s,17,0);visit(s,'warsztat');steps(s,'stBeam','stFund');
 visit(s,'bolek');step(s,'stReceipt');
 visit(s,'niemiec');step(s,'stNames');skip(s,17,1);step(s,'stRelive');
 assert(s.flags.stRecall&&!s.log.at(-1).check);
 visit(s,'klos');step(s,'stConfess');
 assert.doesNotMatch(scene(s).text,/Koza włożyła/);
 assert(!RPG.knows(s,'Janina','kazikTogether'));
 assert(!scene(s).choices.some(c=>c.to==='mapa'));
 step(s,'stRefuse');
 visit(s,'studnia');visit(s,'klos');
 assert(open(reload(s),'stRepeat'));
 settleOnce(s,'stRepeat');
 assert(RPG.knows(s,'Janina','kazikTogether')&&!open(s,'stConfess'));
 finish(s);
}
{
 const s=prologue('priest');
 step(s,'weigh');
 assert(scene(s).choices.every(c=>c.topic==='egg'));
 step(s,'egg');visit(s,'magazyn');step(s,'keyAsk');step(s,'files');
 assert(!s.flags.lead);
 skip(s,17,0);step(s,'askTrials');visit(s,'wyrzyk');skip(s,17,2);assert(!has(s,'inquiry'));
 skip(s,18,0);visit(s,'grobla');step(s,'silt');assert(!s.flags.lead);
}
for(const withdraw of [false,true]){
 const s=prologue('priest');
 visit(s,'kuznia');step(s,/Kupię · Latarnia/);visit(s,'wyrzyk');step(s,'bootTalk');
 skip(s,19,0);step(s,'inquiry');step(s,'sketch');
 if(withdraw)step(s,'argue');
 skip(s,20,0);step(s,'lightJan');skip(s,20,2);step(s,'ride');
 assert.equal(scene(reload(s)).face,76);
 step(s,'signal');finish(s);
 assert.equal(s.fate,withdraw?'bractwo':'uwięziony');
 assert.match(s.chapters[1].village.join(' '),withdraw?/drugi brzeg/:/przecinak/);
}
for(const p of [0,1]){
 const s=prologue('milk');
 skip(s,17,p);visit(s,'rozalia');
 assert.equal(/wyprząc/.test(scene(s).choices.find(c=>c.topic==='axle').label),p===0);
 step(s,'axle');step(s,'moved');visit(s,'bolek');step(s,'refundPrivy');
 finish(s);
 assert.match(s.chapters[1].village.join(' '),/Rozalia odzyskała/);
}
{
 const s=enterVillage(oldMilk());
 visit(s,'kuznia');step(s,'miFile');visit(s,'wiatrak');skip(s,16,2);
 step(s,'miStach');step(s,'miRope',1);
 assert(s.flags.kazikTrail&&!s.log.at(-1).check);
 finish(s);
}
{
 const s=RPG.start('priest');
 step(s,'prRead');step(s,'priest');
 assert.doesNotMatch(scene(s).text,/zabiera sprzed ciebie talerz/);
 step(s,'prLetter');transfer(s,500);step(s,/Schowam/);
 step(s,'prCards');s.hidden.prSignal=true;
 const kings=clone(s);
 step(kings,2,20);
 assert.doesNotMatch(scene(kings).text,/twoją odpowiedź|Na stole zostało/);
 assert.equal(RPG.availablePrize(kings),200);
 const returned=clone(kings);step(returned,0);
 assert.equal(RPG.availablePrize(reload(returned)),0);
 assert.deepEqual([returned.money,returned.letter.held],[350,500]);
 step(kings,1);swap(kings);
 assert(kings.flags.impostor);
 assert.equal(RPG.availablePrize(kings),0);
 assert.equal(kings.money,550);
 step(s,0);step(s,'prLetter');
 assert.equal(RPG.availablePrize(reload(s)),30);
 transfer(s,30);assert.equal(RPG.availablePrize(s),0);
 transfer(s,-10);assert.equal(RPG.availablePrize(s),10);
 step(s,'priest');leaveInn(s);
 step(s,'prLetter');transfer(s,-20);step(s,'prInn');
 assert.deepEqual([s.money,s.letter.held],[380,500]);
 assert(!s.flags.prHome);
 playTo(s,'recap');
 RPG.advance(s);
 step(s,'out',undefined,500);
 assert.deepEqual([s.money,s.letter.held,s.chapters[0].letter.held],[880,0,500]);
}
{
 const s=RPG.start('priest');
 RPG.advanceTime(s,299);step(s,'prLetter');
 assert(!scene(s).choices.some(c=>c.ok?.draft));
 transfer(s,1);
 assert.equal(s.time,RPG.at(14,23));
 step(s,'prExit');
 assert(!scene(s).choices.some(c=>c.to==='priest'));
 step(s,0);step(s,'prLetter');
 RPG.advanceTime(s,RPG.at(15,5,14)-s.time);
 transfer(s,-1);step(s,'prInn');
 assert.equal(s.time,RPG.at(15,5,15));
 playTo(s,'prTrain');assert(s.tired);
}
{
 const s=RPG.start('priest');
 steps(s,'prCards',0,'prLetter');
 transfer(s,30);step(s,'appendPledge');transfer(s,-10);
 assert.equal(reload(s).letter.promised,30);
 step(s,'prUndoParagraph');
 assert.equal(reload(s).letter.promised,undefined);
 steps(s,/ojca/,'appendParish','appendPost','prSealLetter');
 assert(s.letter.sealed);
 assert.equal(s.letter.draft,'father');
 assert.equal(s.letter.paragraphs.length,2);
 const changed=reload(s);
 step(changed,'prReopen');
 assert(!changed.letter.sealed&&changed.letter.opened);
 step(changed,'appendAsk');
 assert(!open(changed,'appendPromise')&&!open(changed,'appendRefuse'));
 steps(changed,'prUndoParagraph','appendPromise','prTear');
 assert(changed.letter.destroyed);
 assert.deepEqual([changed.money,changed.letter.held],[860,20]);
 step(changed,'prRewrite');
 assert(!changed.letter.destroyed);
 assert.equal(changed.letter.draft,'start');
 step(s,/Schowam/);leaveInn(s);
 assert.equal(s.letter.place,'pocket');
 const post=reload(s),letterOnly=clone(s);
 settleOnce(letterOnly,'prGiveLetter');
 assert.equal(letterOnly.letter.held,20);
 assert(RPG.knows(letterOnly,'Bronisława','letterEntrusted'));
 settleOnce(s,'prGiveMoney');
 assert.deepEqual([s.money,s.letter.held,s.letter.remitted,s.letter.place],[860,0,20,'given']);
 assert(!open(s,'prGiveMoney'));
 const entry=s.log.at(-1);
 assert.deepEqual([entry.money,entry.held,entry.remitted],[0,-20,20]);
 assert(RPG.knows(s,'Bronisława','moneyEntrusted')&&!RPG.knows(s,'priest','letterPosted'));
 playTo(s,'prStation');
 assert(!open(s,'prDropMail'));
 playTo(post,'prStation');
 const late=clone(post);
 RPG.advanceTime(late,RPG.at(15,5,55)-late.time);
 assert.match(scene(late).choices.find(c=>c.topic==='prPaper').label,/Przegapię/);
 step(late,'prPaper');
 RPG.advanceTime(late,RPG.at(15,8,58)-late.time);
 step(late,'out',20,1);
 assert(!open(late,'prDropMail')&&!scene(late).choices.some(c=>c.transfer));
 step(late,0);
 assert.equal(late.time,RPG.at(15,9));
 settleOnce(post,'prDropMail');
 assert(RPG.knows(post,'priest','letterPosted')&&!RPG.knows(post,'Bronisława','letterPosted'));
 assert.deepEqual([post.money,post.letter.held,post.letter.place],[860,20,'sent']);
 assert(!open(reload(post),'prDropMail'));
}
for(const success of [false,true]){
 const s=RPG.start('priest');
 s.hidden.prLetterBill=success;
 step(s,'prRead');
 const noComparison=clone(s);
 steps(noComparison,'prLetter','editfather');
 assert(!open(noComparison,'appendBill'));
 steps(s,/Porównam/,'prLetter','editfather');
 assert.equal(open(reload(s),'appendBill'),success);
 if(success)step(s,'appendBill');
}
{
 const s=playTo(RPG.start('priest'),'prInn');
 step(s,'prBroniaSister');
 const paid=clone(s);
 step(paid,'prParcelPay');
 assert.deepEqual([paid.node,paid.money,paid.time],['prStation',s.money+30,s.time+12]);
 assert(paid.items.includes('Paczka dla Tośki')&&RPG.knows(paid,'Bronisława','parcel'));
 const words=clone(s);
 step(words,/Mogę jej coś/);
 playTo(words,'recap');RPG.advance(words);
 skip(words,17,0);visit(words,'toska');
 assert(!has(words,'prBundle'));
 step(words,'prDelivered');
 assert(!open(words,'prDelivered'));
 playTo(s,'recap');RPG.advance(s);
 skip(s,17,0);visit(s,'toska');steps(s,'prBundle','prSisters');
 assert(s.flags.prBroniaSister&&s.flags.prSisters);
}
{
 const s=RPG.start('priest');
 steps(s,'prExit','prLodging');
 assert.deepEqual([s.money,s.debts.kulesza,s.letter.place],[810,120,'pocket']);
 for(const nap of [true,false]){
  const t=reload(s);
  step(t,nap?0:1);
  assert.equal(t.time,RPG.at(15,5,10));
  assert.equal(t.items.includes('Bułka'),nap);
  playTo(t,'prTrain');
  assert.equal(t.tired,!nap);
 }
}
{
 const s=RPG.start('priest');
 steps(s,'prWalek','prFare','prPrepay','priest','prExit',0,'prSleeve',/bez nastawiania/);
 assert(s.flags.prOverslept&&s.time>RPG.at(15,6));
 steps(s,'prSnack',0);
 assert(s.items.includes('Chleb z ogórkiem')&&s.items.includes('Paczka dla Tośki'));
 assert.equal(s.node,'prStation');
 const caught=reload(s);
 step(caught,/starym bilecie/,1);
 assert(caught.flags.prCaught&&caught.flags.prAlone&&!caught.flags.prBluff);
 assert.deepEqual([caught.node,caught.time,caught.money],['prPlatform',RPG.at(15,12),s.money]);
 assert(!open(caught,'prBoardSolo'));
 steps(caught,'prWalk','prRefund');
 assert.equal(caught.money,s.money+100);
 for(const [key,cost] of [[/Dopłacę/,60],[/załadować/,0],[/starym bilecie/,0],[/traktem/,0]]){
  const t=reload(s);
  step(t,key);
  if(t.node==='prCarriage'){
   assert.equal(t.time,RPG.at(15,9));
   const before=t.hp;
   step(t,/Prześpię/);
   assert(t.flags.prNap);
   assert.equal(t.hp,Math.min(11,before+1));
   assert.equal(t.time,RPG.at(15,10));
  }else assert.equal(t.time,RPG.at(15,12));
  assert(t.flags.prLate&&t.flags.prAlone);
  assert(!t.flags.prGreet&&!t.world.knowledge.Franek);
  assert(!open(t,'prBoardSolo')&&!open(t,'prWait')&&!open(t,'prWagons'));
  steps(t,'prWalk','prRefund');
  assert.equal(t.money,800-cost);
 }
}
{
 const s=playTo(RPG.start('priest'),'prStation'),random=math.random;
 steps(s,'prPaper','prClock',0);
 assert.equal(s.node,'prCarriage');
 assert.equal(s.money,840);
 assert(s.items.includes('Gazeta z Łomży'));
 for(const success of [false,true]){
  const t=clone(s);
  math.random=()=>success?0.99:0;
  assert.equal(open(t,'prArmy'),success);
  assert.equal(open(t,'prNoise'),success);
  assert(!open(t,'prForbidden')&&!open(t,'prScolded'));
  assert(!open(t,'prName')&&!open(t,'prPrivate'));
  steps(t,'prWindow','prCase');
  assert.equal(open(t,'prScolded'),success);
  assert.equal(open(t,'prForbidden'),success);
  math.random=()=>assert.fail('Ponowienie obserwacji w kolejce');
  const loaded=reload(t);
  if(success)steps(loaded,'prArmy','prNoise','prScolded','prForbidden');
  steps(loaded,'prMother','prChicken',0);
  assert.equal(loaded.time,RPG.at(15,7));
 }
 math.random=random;
}
{
 const desk=playTo(RPG.start('priest'),'prDesk');
 step(desk,'prListenBoy');
 for(const [answers,promise,permission] of [
  [[0],true,true],[[1],false,false],[[2],false,false],[[3],false,false],
  [['prWordGiven',0],true,false],[['prWordGiven',1],true,false],[['prWordGiven',2],true,true],[[5],false,false]
 ]){
  const s=clone(desk);
  steps(s,...answers);
  assert.equal(!!s.flags.prPromise,promise);
  assert.equal(!!s.flags.prPermission,permission);
  playTo(s,'prHouse');
  steps(s,'prExplore','prVisitJan');
  assert.equal(open(reload(s),'prInvite'),permission);
  if(permission)step(s,'prInvite');
  assert.equal(RPG.knows(s,'Janek','lessonAgreed'),permission);
  playTo(s,'recap');RPG.advance(s);
  assert(!open(s,'prWord'));
  skip(s,16,2);visit(s,'wyrzyk');
  assert.equal(open(s,'prAfterDark'),permission);
  if(permission){
   assert(!has(s,'prLesson'));
   step(s,'prAfterDark');
  }
  if(s.flags.prBetrayed)assert(!has(s,'prAlphabet')&&!has(s,'prLesson'));
 }
}
{
 const paths=playTo(RPG.start('priest'),'prPlatform');
 step(paths,'prPaths');
 for(const [route,cost] of [['prFields',60],['prGraves',120],['prWreck',60]]){
  const s=reload(paths);
  step(s,route);
  assert.equal(s.time-paths.time,cost);
  assert(s.flags[route]);
  if(route==='prWreck'){
   for(const roll of [1,20]){
    const t=reload(s);
    step(t,1,roll);
    assert.equal(t.node,'prDesk');
    assert.equal(!!t.flags.prClamp,roll===20);
    assert.equal(t.san,s.san-1);
    assert.equal(t.hp,s.hp-(roll===1?1:0));
   }
   step(s,0);
   assert.deepEqual([s.san,s.hp],[paths.san,paths.hp]);
  }
  assert.equal(s.node,'prDesk');
 }
}
{
 const s=playTo(RPG.start('priest'),'prSupper');
 const skip=playTo(clone(s),'prNight');
 assert(!skip.log.some(l=>l.node==='prConfession'));
 assert(!scene(skip).choices.some(c=>c.ok?.next==='prTower'));
 step(s,'prConfession');
 for(const node of ['prWar','prField','prCalling']){
  const t=clone(s);
  steps(t,node,0);
  assert.equal(t.node,'prRelive');
  for(const answer of [0,1,2,3,4]){
   const u=reload(t);
   step(u,answer);
   assert.equal(u.node,answer===4?'prNight':'prConfession');
   assert(!scene(u).choices.some(c=>c.to===node));
   if(node==='prWar'){
    assert.equal(!!u.flags.prBrotherHonest,answer===0);
    assert.equal(!!u.flags.prBrotherLied,answer===2);
    assert.equal(!!u.flags.prBrotherKept,answer===3);
    assert(!RPG.knows(u,'Leon','prBrotherKept'));
   }
   reload(u);
  }
 }
}
for(const shortcut of [false,true]){
 const bell=playTo(RPG.start('priest'),'prPlatform');
 if(shortcut)steps(bell,'prPaths','prGraves');
 playTo(bell,'prHouse');
 steps(bell,'prStudy','prLibrary','prDrawer','prHouse','prExplore','prChurchHistory','prHouse','prSupper');
 if(shortcut)steps(bell,'prConfession','prWar','prMechanic',3);
 step(bell,'prNight');
 if(shortcut)step(bell,'prNightGraves');
 step(bell,'prTower');
 bell.hidden.prBeam=false;
 for(const roll of [1,20]){
  const t=reload(bell);
  step(t,'prWire',roll);
  assert.equal(!!t.log.at(-1).check,!shortcut);
  assert.equal(!!t.flags.prVibration,shortcut||roll===20);
  if(t.flags.prVibration){
   step(t,0,roll);
   assert.equal(!!t.log.at(-1).check,!shortcut);
   assert(t.flags.prDarkWire);
  }
  playTo(t,'recap');
 }
}
{
 const s=RPG.start('priest');
 step(s,'prNomination');
 assert(s.items.includes('Nuty dla Leona'));
 playTo(s,'prCarriage');
 step(s,'prWindow');
 playTo(s,'prHouse');
 step(s,'prNotes');
 assert(!s.items.includes('Nuty dla Leona')&&!open(s,'prNotes'));
 steps(s,'prStudy','prCasement','prLibrary','prHouse','prExplore','prOffice','prHouse','prSupper');
 steps(s,'prDiscTalk','prRemovePad','prPay','prNight','prMorning','prTalkPay','prSermonReady');
 for(const [label,flag,roll] of [
  [/własne kazanie/,'prSermon'],[/z książki/,'prBorrowed'],
  [/bez kartki/,'prImprovised',20],[/bez kartki/,'prStumbled',1],
  [/miedzach/,'prBoundary'],[/częściami maszyn/,'prDenounce'],[/gardła/,'prAbsent']
 ]){
  const t=reload(s);
  step(t,label,roll);
  assert(t.flags[flag],flag);
  assert.equal(t.node,'prSunday');
  playTo(t,'recap');RPG.advance(t);
  assert.equal(t.time,RPG.at(16,12));
 }
 playTo(s,'recap');RPG.advance(s);
 visit(s,'plebania');
 const before=s.money;
 step(s,'prAccounts');
 assert.equal(s.money,before+50);
 assert(!open(reload(s),'prAccounts'));
}
{
 const s=RPG.start('priest');
 const link=(s,to)=>scene(s).choices.some(c=>c.to===to);
 assert(!link(s,'prMichalina'));
 for(const [key,item] of [['prRoast','Pieczeń w papierze'],['prShare','Pół porcji pieczeni'],['prLeaveMeal'],['prNoMeal']]){
  const t=clone(s);
  steps(t,'prBreakfast',key);
  assert.equal(t.money,s.money-(item?40:0));
  if(item)assert(t.items.includes(item));
  assert(!link(t,'prBreakfast'));
  steps(t,/^Zaczekam/,'prMichalina','prMichDraft');
  if(!item)t.hidden.prStill=false;
  assert.equal(open(t,'prPrivateDraft'),!!item);
  if(item)assert.equal(t.hidden.prStill,undefined);
 }
 step(s,/^Zaczekam/);
 const late=clone(s);
 RPG.setTime(late,RPG.at(14,21));
 assert(!link(late,'prMichalina')&&!link(late,'prBreakfast'));
 steps(s,'prMichalina','prMichDraft');
 const random=math.random;
 for(const success of [false,true]){
  const t=clone(s);
  math.random=()=>success?0.99:0;
  assert.equal(scene(t).text.includes('w lustrze'),success);
  math.random=()=>assert.fail('Ponowienie testu na zachowanie Michaliny');
  assert.equal(open(reload(t),'prPrivateDraft'),success);
  if(success)step(t,'prPrivateDraft');
 }
 math.random=random;
 const refused=clone(s);
 step(refused,'prReceipt');
 assert.equal(refused.certificate.holder,'kontuar');
 steps(refused,'priest','prMichalina','prService');
 assert.equal(refused.certificate.holder,'Michalina');
 assert(!open(s,'prCover'));
 step(s,'prLedger');
 settleOnce(s,'prFee');
 steps(s,'priest','prMichalina');
 assert(!open(s,'prFee'));
 assert.equal(s.money,870);
 for(const key of ['prPayFull','prSplit','prCover','prPressure']){
  const t=reload(s);
  settleOnce(t,key);
  assert.equal(t.money,key==='prCover'?770:870);
  assert.equal(t.certificate.paid,key==='prSplit'?250:300);
  assert(!open(t,'prCover')&&!open(t,'prPayFull'));
  steps(t,'prReceipt','priest');
  assert.equal(reload(t).certificate.holder,'Michalina');
  assert(!link(t,'prMichalina'));
 }
}
{
 const s=RPG.start('priest');
 RPG.setTime(s,RPG.at(14,19,42));
 step(s,'prCounter');
 assert(!has(s,'prDiscDeal')&&!has(s,'prWrap'));
 step(s,'prInspect');
 const poor=reload(s);
 poor.money=199;
 assert(!open(poor,'prDiscDeal')&&open(poor,'prWrap'));
 for(const buy of [true,false]){
  const t=reload(s),action=buy?'prDiscDeal':'prWrap';
  settleOnce(t,action);
  assert.equal(t.world.events.sewerynOut,RPG.at(14,19,46));
  assert.equal(t.money,buy?650:850);
  assert.equal(t.items.includes('Krążek Seweryna'),buy);
  for(const person of ['priest','Seweryn','Kulesza'])assert(RPG.knows(t,person,action));
  assert(!has(t,'prDiscDeal')&&!has(t,'prWrap'));
  step(t,'priest');
  playTo(t,'prSupper');
  assert.equal(scene(t).choices.find(c=>c.topic==='prDiscTalk').label.includes('drugi taki'),buy);
 }
}
{
 const s=RPG.start('priest');
 steps(s,'prRound','prWatch');
 const random=math.random;
 for(const success of [true,false]){
  const t=clone(s);
  math.random=()=>success?0.99:0;
  assert.equal(open(t,'prWarnCards'),success);
  assert(!open(t,'prBet'));
  math.random=()=>assert.fail('Ponowna obserwacja graczy');
  if(success){
   const warn=reload(t);
   steps(warn,'prWarnCards','priest');
   assert(!scene(warn).choices.some(c=>c.to==='prRound'||c.ok?.next==='prCards'));
  }
  steps(t,'priest','prCards',1,'prRound');
  assert.equal(open(t,'prRecall'),success);
  assert.equal(open(t,'prCollude'),success);
  assert.equal(open(t,'prBluffCards'),success);
  step(t,'prAccuse',1);
  assert.deepEqual([t.money,t.cardNet],success?[850,0]:[750,-100]);
 }
 math.random=()=>0.99;
 steps(s,'priest','prCards',0,'prRound');
 math.random=random;
 for(const [key,bet] of [['prBet',30],['prRaise',100],['prBluffCards',50],['prRecall',50],['prCheat',80],['prCollude',100]]){
  for(const roll of [1,20]){
   const t=clone(s),e=scene(t),i=e.choices.findIndex(c=>c.topic===key);
   step(t,key,roll);
   const change=roll===1?-bet:bet;
   assert.equal(t.cardNet,30+change);
   assert.equal(t.money,s.money+change);
   assert.equal(RPG.availablePrize(reload(t)),Math.max(0,t.cardNet));
   const replay=reload(t);
   RPG.choose(replay,e,i,roll);
   assert.deepEqual(clone(replay),clone(t),key);
   if(t.cardNet>0){
    step(t,'prLetter');
    transfer(t,t.cardNet);
    assert.equal(RPG.availablePrize(t),0);
    assert.equal(t.money,850);
   }
  }
 }
 const limit=clone(s);
 steps(limit,'prBet','prRaise','prCheat');
 assert(!open(limit,'prCollude'));
 assert.equal(limit.cardNet,240);
 step(s,'prLetter');transfer(s,800);
 steps(s,/Schowam/,'prRound');
 step(s,'prAll',1);
 assert.deepEqual([s.money,s.letter.held,s.cardNet],[0,800,-50]);
 assert(!open(s,'prBet'));
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbTools','sbCool','sbPliers','sbRoad','sbBed','sbRoad','sbBed','sbSunday','plac');RPG.advance(s);
 visit(s,'bolek');settleOnce(s,'sbSoldPipe');step(s,'sbFix');
 assert.equal(s.money,145);
 assert(!s.items.includes('Miedziana rurka'));
}
{
 const s=RPG.start('tramp');
 steps(s,'sbFoot','sbRoad','sbBed','sbRoad','sbJan','sbOrderTools','sbWarn','sbRoad','sbBed','sbSunday','plac');RPG.advance(s);
 step(s,'stAskRope');visit(s,'wyrzyk');skip(s,16,2);
 step(s,'stWeight');
 assert(!has(s,'inquiry')&&!s.items.includes('Szkic walca'));
 skip(s,19,0);step(s,'inquiry');
 assert(s.items.includes('Szkic walca'));
}
// R2638 §6. Niedzielna zaliczka, poniedziałkowa droga i wtorkowy szkic to różne tropy.
for(const {id} of RPG.heroes){
 const s=prologue(id);
 step(s,'frCount');visit(s,'wyrzyk');step(s,'bootTalk');skip(s,16,2);
 const noSketch=t=>{
  assert(!t.items.includes('Szkic walca')&&!t.flags.order);
  for(const key of ['inquiry','reopen','sketch','argue','partner'])assert(!has(t,key),id+' '+t.day+' '+key);
 };
 noSketch(s);
 const old=reload(s);
 old.flags.inquiry=true; // Wcześniejszy zapis po odmowie.
 noSketch(old);
 step(s,'earlyPay');noSketch(reload(s));
 skip(s,17,0);visit(s,'kuznia');s.hidden.sleeve=true;
 step(s,'sleeveAsk');assert.match(s.log.at(-1).result,/szkic drogi/);
 visit(s,'wyrzyk');skip(s,17,2);noSketch(s);
 skip(s,18,0);noSketch(s);
 const away=reload(s);skip(away,18,2);noSketch(away);
 skip(away,19,0);step(away,'inquiry');
 assert.doesNotMatch(away.log.at(-1).result,/podał mu u Bolka/);
 visit(s,'bolek');skip(s,18,2);step(s,'spied');noSketch(s);
 visit(s,'wyrzyk');noSketch(s);skip(s,19,0);
 step(s,'inquiry');assert.match(s.log.at(-1).result,/podał mu u Bolka/);
 skip(old,19,0);assert(!has(reload(old),'reopen'));
 steps(old,'work','reopen');
 for(const t of [s,away,old]){
  assert.equal(reload(t).items.filter(x=>x==='Szkic walca').length,1);
  assert(!has(t,'reopen')&&!has(t,'inquiry')&&has(t,'sketch'));
 }
}
{
 const s=prologue('tramp');
 visit(s,'wyrzyk');step(s,'bootTalk');skip(s,19,0);
 step(s,'inquiry',1);
 assert(!has(s,'inquiry')&&!has(s,'reopen')&&!s.items.includes('Szkic walca'));
 step(s,'work');step(s,'reopen');step(s,'sketch');
 assert(s.flags.warning);
}
{
 const s=prologue('tramp');
 RPG.setTime(s,RPG.at(16,17,55));assert(open(s,'trSpade'));
 RPG.setTime(s,RPG.at(16,17,59));assert(!open(reload(s),'trSpade'));
 RPG.advanceTime(s,1);assert(!has(s,'trSpade'));
}
// I1. Przed wypadkiem można odejść. Rozmowa z dzieckiem jest dostępna także po pominięciu sceny.
for(const {id} of RPG.heroes){
 const s=prologue(id),away=reload(s);
 visit(away,'wyrzyk');skip(away,17,0);
 assert(!away.flags.weigh&&!away.flags.egg);
 step(s,'weigh');
 const burned=reload(s);
 step(burned,/Podniosę gorące/,1);
 assert(burned.flags.hand&&!burned.log.at(-1).check.success);
 step(burned,'eggChild');assert.match(burned.log.at(-1).result,/twojej dłoni/);
 step(s,'egg');
 assert.equal(s.node,'plac');
 for(const t of [s,away]){
  assert(!open(t,'eggSource'));
  step(t,'eggChild');
  assert.equal(t.log.at(-1).result.includes('Józkiem'),id==='milk');
  assert(open(reload(t),'eggSource'));
  step(t,'eggSource');
  assert(!open(t,'eggChild')&&!open(t,'eggSource'));
  visit(t,'przystan');step(t,'eggBag');
  visit(t,'plac');step(t,'eggReport');
  assert(!open(reload(t),'eggReport'));
  finish(t);
  assert.match(t.chapters.at(-1).village.join(' '),/rozebrać schodki/);
 }
}
// I3. Granicę można zakwestionować tylko do wtorkowego południa.
{
 const s=prologue('tramp');
 visit(s,'magazyn');skip(s,18,0);assert(!open(s,'objection'));
 step(s,'boundary');
 const away=reload(s);
 visit(away,'plac');skip(away,18,1);visit(away,'magazyn');
 assert(!open(away,'objection'));
 const last=clone(s);
 RPG.setTime(last,RPG.at(18,11,45));assert(open(last,'objection'));
 RPG.advanceTime(last,1);assert(!open(last,'objection'));
 step(s,'objection');
 for(const t of [s,away]){
  visit(t,'wyrzyk');assert(!open(t,'stakeResult'));
  skip(t,19,0);
  assert.equal(open(reload(t),'stakeResult'),t===s);
 }
 step(s,'stakeResult');assert(!open(s,'stakeResult'));
 finish(s);assert.match(s.chapters.at(-1).village.join(' '),/przesunął granicę/);
 assert.match(s.chapters.at(-1).self.join(' '),/zastrzeżenie Heleny/);
 assert.doesNotMatch(s.chapters.at(-1).self.join(' '),/jutro ma wymierzyć/i);
}
{
 const s=prologue('priest');
 visit(s,'magazyn');skip(s,18,0);assert(!open(s,'holdField'));
 steps(s,'keyAsk','files');
 const before=reload(s);
 visit(before,'pastwisko');assert.doesNotMatch(scene(before).text,/tyczk/);
 step(s,'holdField');visit(s,'pastwisko');
 assert.match(scene(reload(s)).text,/tyczk/);
}
// I3. Rozmowa z Bolkiem o kredycie nie zastępuje zaufania Janka.
{
 const s=prologue('tramp');
 visit(s,'wyrzyk');step(s,'bootTalk');visit(s,'bolek');step(s,'bolekCredit');
 skip(s,19,0);visit(s,'wyrzyk');assert(s.flags.credit);
 step(s,'inquiry',1);
 assert.equal(s.log.at(-1).check?.success,false);
 assert(!s.flags.order&&!has(reload(s),'reopen'));
 steps(s,'work','reopen');
 assert(s.flags.order&&s.items.includes('Szkic walca'));
}
// I4. Praca na zimę pozwala obejść się bez pożyczki. Gracz nadal może wybrać pożyczkę.
{
 const s=prologue('priest');
 step(s,'frCount');visit(s,'wyrzyk');skip(s,19,2);
 steps(s,'supper','school');
 const cash=s.money,loan=reload(s);
 step(loan,'declineJob');
 assert(loan.money===cash&&open(loan,'boots')&&!open(loan,'winterJob'));
 step(loan,'boots');
 assert.equal(loan.money,cash-500);
 assert(!open(loan,'winterJob'));
 step(s,'winterJob');
 assert(!open(s,'boots'));
 step(s,'inquiry',1);
 assert(s.flags.order&&!s.log.at(-1).check);
 step(s,'argue',1);
 assert(s.flags.retreat&&!s.log.at(-1).check);
 assert.equal(s.money,cash);
 finish(s);assert.match(s.chapters.at(-1).village.join(' '),/parą butów dla Franka/);
}
// I5. Sawicki daje niezależny trop. Poszukiwania ruszają również bez bohatera.
{
 const s=prologue('tramp');
 skip(s,20,0);assert(!open(s,'searchParty'));
 visit(s,'warsztat');step(s,'wheelTrack');visit(s,'plac');
 const late=clone(s);
 RPG.setTime(late,RPG.at(20,20,30));assert(open(late,'searchParty'));
 RPG.advanceTime(late,1);assert(!open(late,'searchParty'));
 step(s,'searchParty');
 assert(s.flags.alert&&!open(reload(s),'searchParty'));
 finish(s);
 assert(!s.flags.witness);
 assert.match(s.chapters.at(-1).village.join(' '),/ruszyły obie grupy.*worek z wozu Wyrzyków/);
}
// Helena i Józwa mogą niezależnie posłać ludzi na pomoc.
for(const told of [false,true])for(const party of [false,true]){
 const s=prologue('tramp');
 visit(s,'wyrzyk');step(s,'bootTalk');skip(s,19,0);step(s,'inquiry');
 if(told)step(s,'tell');
 skip(s,20,0);visit(s,'plac');
 if(party)step(s,'searchParty');
 const forge=reload(s);
 RPG.setTime(forge,RPG.at(20,20));visit(forge,'kuznia');
 assert.equal(forge.time,RPG.at(20,21));
 assert.equal(open(forge,'hook'),!party);
 assert.equal(scene(forge).choices.some(c=>/^Kupię/.test(c.label)),!party);
 visit(s,'olszyna');skip(s,20,2);step(s,'watchCart');
 assert.equal(/trzy razy.*blachę/.test(scene(reload(s)).text),party);
 step(s,'runBack');
 const result=s.log.at(-1).result;
 assert.equal(/Hanka.*liny/.test(result),party);
 assert.equal(/Helena/.test(result),told);
 assert.equal(/spodnie/.test(result),!party&&!told);
}
// I4–I5. Trop wystarcza do zasadzki w olszynie. Samo pożegnanie nie daje prawa do jazdy.
for(const clue of ['brak','spied','sleeveAsk','order']){
 const s=prologue('tramp');
 if(clue==='spied'){
  visit(s,'bolek');skip(s,18,2);step(s,'spied');
 }else if(clue==='sleeveAsk'){
  skip(s,17,0);visit(s,'kuznia');s.hidden.sleeve=true;step(s,'sleeveAsk');
 }else if(clue==='order'){
  visit(s,'wyrzyk');step(s,'bootTalk');skip(s,19,0);step(s,'inquiry',20);
 }
 skip(s,20,1);
 const bank=reload(s);
 visit(bank,'olszyna');assert(!open(bank,'watchCart'));
 skip(bank,20,2);
 if(clue==='brak'){
  assert(!open(bank,'watchCart'));
  visit(s,'wyrzyk');skip(s,20,2);step(s,'farewell');
  assert(!open(s,'ride')&&!open(s,'trailCart'));
  continue;
 }
 assert(bank.flags[clue]);
 if(clue!=='order')assert(!bank.relations.Janek&&!bank.flags.order);
 RPG.advanceTime(bank,bank.left-30);
 const late=clone(bank);RPG.advanceTime(late,1);
 assert(!open(late,'watchCart'));
 step(bank,'watchCart');
 assert(bank.flags.witness&&bank.period===3);
 assert.equal(scene(reload(bank)).title,'Przeładunek torfu');
 if(clue!=='order')continue;
 skip(s,20,2);assert(!s.flags.sleeveAsk&&!s.flags.harness);
 RPG.setTime(s,RPG.at(20,20,30));
 const missed=clone(s);RPG.advanceTime(missed,1);
 const gone=clone(s);RPG.setTime(gone,RPG.at(20,21));
 assert(!open(gone,'farewell'));
 assert.match(scene(gone).text,/odjechał o dziewiątej/);
 const last=clone(s);RPG.setTime(last,RPG.at(20,20,45));
 const available=scene(last),index=available.choices.findIndex(c=>c.topic==='argue');
 const lateTalk=clone(last);RPG.advanceTime(lateTalk,1);
 const loaded=reload(lateTalk);
 assert(!open(loaded,'argue'));
 RPG.choose(loaded,available,index,20);
 assert.deepEqual(clone(loaded),clone(lateTalk));
 step(last,'argue');assert.equal(last.time,RPG.at(20,21));
 for(const key of ['argue','partner','sketch','farewell','ride','trailCart'])assert(!open(reload(gone),key),key);
 for(const key of ['ride','trailCart']){
  assert(open(s,key)&&!open(missed,key)&&!open(gone,key),key);
  const t=clone(s);step(t,key,20);
  if(key==='trailCart')assert.equal(t.log.at(-1).check?.success,true);
  assert(t.flags.witness&&t.period===3);
  assert.equal(scene(t).title,'Przeładunek torfu');
 }
 const lost=clone(s);step(lost,'trailCart',1);
 assert.equal(lost.log.at(-1).check?.success,false);
 assert(lost.flags.lostCart&&!lost.flags.witness);
}
// I5. Samo zdobycie szkicu nie daje wiedzy potrzebnej do osobistej interwencji.
{
 const actions={priest:'prCall',milk:'jdMarks',tramp:'stRatchet'};
 for(const {id} of RPG.heroes){
  const s=prologue(id);
  visit(s,'wyrzyk');step(s,'bootTalk');skip(s,19,0);step(s,'inquiry');
  for(const studied of [false,true]){
   const t=reload(s);
   if(studied)step(t,'sketch');
   skip(t,20,2);step(t,'ride');
   assert(t.flags.witness&&!t.flags.retreat);
   for(const action of Object.values(actions))assert.equal(has(t,action),studied&&action===actions[id],id+' '+action);
   if(!studied)continue;
   step(t,actions[id]);assert(t.flags.alert);
   finish(t);assert.equal(t.fate,'uwięziony');
  }
 }
}
// Oznaczenia miejsc działają także przy powrotach inną drogą i po wczytaniu starego zapisu.
{
 const cards=RPG.start('priest');
 assert.equal(status(cards,'prExit'),undefined);
 assert.equal(status(cards,'prRound'),false);
 assert.equal(status(cards,'prCards'),false);
 steps(cards,'prRound','priest');
 assert.equal(status(reload(cards),'prCards'),true);
 assert.equal(cards.visited.cards,true);
 const s=playTo(RPG.start('priest'),'prHouse');
 assert.equal(status(s,'prExplore'),undefined);
 step(s,'prExplore');
 assert.equal(status(s,'prForge'),false);
 steps(s,'prForge','prExplore','prHouse');
 playTo(s,'recap');RPG.advance(s);step(s,'mapa');
 assert.equal(status(s,'plebania'),true);
 assert.equal(status(s,'kuznia'),true);
 assert.equal(status(s,'bolek'),false);
 const old=clone(s);
 delete old.visited;
 const restored=RPG.restore(old);
 assert.equal(status(restored,'kuznia'),true);
 assert.equal(status(restored,'plac'),undefined);
 steps(restored,'bolek','mapa','studnia','mapa');
 assert.equal(status(reload(restored),'bolek'),true);
 const t=RPG.start('tramp');
 step(t,'sbFoot');
 assert.equal(status(t,'sbRoad'),undefined);
 step(t,'sbRoad');
 assert.equal(status(t,'sbBed'),undefined);
 assert.equal(status(t,'sbBolek'),false);
 steps(t,'sbBolek','sbRoad');
 assert.equal(status(reload(t),'sbBolek'),true);
 steps(t,'sbBed','sbRoad','sbPier','sbNet');
 assert(!has(t,'sbStole')&&!has(t,'sbLoad'));
 steps(t,'sbRoad','sbJan','sbOrderTools','sbRope','sbRoad','sbBed','sbSunday','plac');
 RPG.advance(t);
 assert(t.flags.ropeJan&&!t.items.includes('Lina')&&t.money===50);
 step(t,'mapa');
 assert.equal(status(t,'przystan'),true);
 assert.equal(status(t,'wiatrak'),true);
 const oldNight=clone(t);
 delete oldNight.visited;
 assert.equal(status(RPG.restore(oldNight),'wiatrak'),true);
 assert.equal(status(t,'kuznia'),false);
}
for(let n=0;n<450;n++){
 let s=RPG.start(RPG.heroes[n%3].id);
 const screens=[0,0];
 let stationary=0;
 while(s.phase!=='end'){
  const section=chapter(s.node);
  assert(++screens[section]<=(section===0?450:300),s.node+' przebieg '+n);
  const before=s.time;
  if(s.phase!=='choice')RPG.advance(s);
  else{
   const e=scene(s);
   if(e.next)RPG.advance(s);
   else{
    const options=e.choices.map((c,i)=>!c.used&&!c.locked?i:-1).filter(i=>i>=0);
    const k=options[Math.floor(math.random()*options.length)];
    RPG.choose(s,e,k,n%8===0?1:n%8===1?20:undefined,e.choices[k].transfer?1:undefined);
   }
  }
  assert(s.left>=0&&s.left<=[6,6,5,7][s.period]*60&&s.money>=0&&Object.values(s.debts).every(n=>Number.isSafeInteger(n)&&n>=0));
  stationary=s.time===before?stationary+1:0;
  assert(s.time>=before&&stationary<40,s.node);
  if(s.letter)assert(Number.isSafeInteger(s.letter.held)&&s.letter.held>=0&&[0,100].includes(s.stake));
  if(n<15)s=reload(s);
 }
 ends.add(s.ending);
 if(s.ending==='demo')assert.equal(s.chapters.length,2);
}
assert.deepEqual(Object.keys(scenes).filter(id=>!seen.has(id)),[]);
{
 const s=playTo(RPG.start('priest'),'prHouse');
 step(s,'prExplore');
 const e=scene(s);
 RPG.choose(s,e,e.choices.findIndex(c=>c.topic==='prHill'));
 const t=reload(s);
 assert.equal(t.phase,'result');
 assert.equal(t.log.at(-1).face,52);
 RPG.advance(t);
 assert.equal(scene(t).face,51);
 step(t,'prForge');
 assert.equal(t.log.at(-1).reply[0],2);
 assert.equal(t.node,'prSmith');
 assert.equal(scene(t).face,2);
 step(t,'prExplore');
 assert.equal(scene(t).face,51);
}
{
 const start=playTo(RPG.start('priest'),'prHouse');
 step(start,'prExplore');
 for(const source of [null,'prSacristy','prWireAsk']){
  const dinner=reload(start);
  if(source==='prWireAsk')steps(dinner,'prForge','prWireAsk','prExplore');
  else if(source)step(dinner,source);
  steps(dinner,'prHouse','prSupper','prDinnerJan');
  assert.match(dinner.log.at(-1).result,/Jan.*Wyrzyk/);
  assert.equal(/pół wsi/i.test(dinner.log.at(-1).result),!source);
 }
 // A5 → I1. Antoni dowiaduje się o skupie z odpowiedzi Hanki, nie z samej wizyty.
 for(const path of ['ominiecie','wyjscie','odpowiedz','pytanie']){
  const s=reload(start);
  if(path!=='ominiecie'){
   step(s,'prForge');
   assert.equal(s.node,'prSmith');
   assert.equal(s.time-start.time,40);
   assert.match(s.log.at(-1).result,/chłop.*drutu/);
   assert(!s.relations.Hanka&&open(s,'prWireAsk')&&open(s,'prWireAnswer'));
   if(path==='odpowiedz')step(s,'prWireAnswer');
   if(path==='pytanie')step(s,'prWireAsk');
   const before=s.time;
   steps(s,'prExplore','prHouse','prExplore','prSmith');
   assert.equal(s.time,before);
   assert.equal(open(reload(s),'prWireAsk'),path!=='pytanie');
   assert.equal(open(s,'prWireAnswer'),path!=='odpowiedz');
   assert.equal(s.relations.Hanka||0,path==='odpowiedz'?1:0);
   step(s,'prExplore');
  }
  steps(s,'prHouse','prSupper','prNight','prMorning');
  assert.equal(scene(s).choices.some(c=>!c.locked&&/częściami maszyn/.test(c.label)),path==='pytanie');
  step(s,/odczytam ogłoszenia/);enterVillage(s);visit(s,'kuznia');
  assert.equal(open(reload(s),'prWireAsk'),path!=='pytanie');
  assert.equal(open(s,'prWireAnswer'),path!=='odpowiedz');
  if(path!=='pytanie')step(s,'prWireAsk');
  if(path!=='odpowiedz')step(s,'prWireAnswer');
  step(s,'prWireShow');
  assert(s.items.includes('Wtyczka w pudełku'));
  assert.match(s.log.find(l=>l.topic==='prWireAsk').result,/Wyrzyk/);
  const late=reload(s);
  skip(late,17,0);visit(late,'plac');step(late,'prWireParents');
  assert.match(late.log.at(-1).result,/składkę na most/);
  assert(!late.items.includes('Wtyczka w pudełku')&&!open(reload(late),'prWireParents'));
  visit(late,'kuznia');assert.match(scene(late).text,/matki wybierają sprzączki/);
  visit(s,'plac');step(s,'prWireParents');
  assert(!s.items.includes('Wtyczka w pudełku')&&!open(reload(s),'prWireParents'));
  visit(s,'kuznia');
  assert.match(scene(s).text,/matki wybierają sprzączki/);
  assert.equal(s.relations.Hanka,1);
  assert(!has(s,'prWireAsk')&&!has(s,'prWireAnswer')&&!has(s,'prWireShow'));
  assert.equal(s.log.filter(l=>l.topic==='prForge').length,path==='ominiecie'?0:1);
 }
}
{
 const s=prologue('milk');
 for(const [id,face] of Object.entries({plac:61,studnia:62,mleczarnia:63,cmentarz:65,wiatrak:66,
   niemiec:71,pastwisko:52,kwoka:72,przystan:73,grobla:74,olszyna:75})){
  const t=clone(s);
  if(t.node!==id)visit(t,id);
  assert.equal(scene(t).face,face,id);
 }
 visit(s,'toska');
 assert.equal(scene(s).face,67);
 skip(s,17,0);assert.equal(scene(s).face,29);
 skip(s,17,3);assert.equal(scene(s).face,29);
 visit(s,'magazyn');skip(s,18,0);assert.equal(scene(s).face,27);
 skip(s,18,1);assert.equal(scene(s).face,68);
 visit(s,'kuznia');assert.equal(scene(s).face,64);
 skip(s,18,3);assert.equal(scene(reload(s)).face,69);
}
const resultFace=vm.runInContext('resultFace',sandbox);
for(const [node,face,topic,expected] of [
 ['prLetter',19,null,19],['prStation',20,null,20],['prPiano',36,null,77],
 ['prExplore',22,'prHill',52],['prExplore',22,'prChurchHistory',60],
 ['prPaths',12,'prGraves',65],['prPaths',12,'prWreck',52],['prGate',12,null,50],
 ['prExplore',52,null,52],['trCopper',14,null,71]
])assert.equal(resultFace({node,face,topic}),expected,node);
assert.equal(resultFace({node:'toska',face:29,day:16,period:1}),67);
assert.equal(resultFace({node:'magazyn',face:27,day:18,period:1}),68);
for(const id of captions.keys()){
 const ext=id>=50&&id<=80?'.jpg':id===24||id===25||id>=38?'.png':'.webp';
 const file=id>=26&&id<38?'sasiedzi.png':id+ext;
 assert(fs.existsSync('assets/'+file),file+' · '+captions[id]);
}
for(const id of [78,79,80,'dzien','noc'])assert(fs.existsSync('assets/'+id+'.jpg'),String(id));
console.log({scenes:seen.size,places:Object.keys(places).length,topics:topics.size,randomRuns:450,ends:[...ends]});
