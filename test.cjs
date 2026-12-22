'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
if(fs.existsSync('dist/index.html'))process.chdir('dist');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script defer src="(.+?)\?/g)].map(m=>m[1]).filter(x=>x!=='game.js');
const {scenes,RPG,chapter,endings,route,ambient}=vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;({scenes,RPG,chapter,endings,route,ambient})');
let seed=2763763;
function rand(max){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*max/4294967296)}
const seen=new Set(),ends={},branches=new Set(),counts=[],decisions=[],byChapter={};
function checkStory(s,e){
 const f=s.flags;
 switch(s.node){
  case 'strip7': assert.match(e.text,/kamieniem stuknę raz.*jeszcze dwa/); break;
  case 'home7': assert.match(e.text,/zapałek/); break;
  case 'army15': case 'smug15': case 'folkWait': case 'keepLower': case 'breakWater':
   assert.match(e.text,/zapałk/);
   if(s.node==='smug15'&&s.log.at(-1).check?.success===false)assert.doesNotMatch(e.text,/kładk/);
   break;
  case 'army13': assert.equal(e.text.includes('notes'),!!f.armyFiles); break;
  case 'army16': assert.match(e.choices[0].ok.village,/rozkazu z podpisem/); break;
  case 'army18': if(f.armySecrecy)assert.match(e.text,/strażacki/); break;
  case 'smugBoat3': assert.match(e.text,/wyciągasz .*kalkę.*odczytujesz/); break;
  case 'smugBoat4': if(s.hero==='milk')assert.match(e.choices.at(-1).ok.text,/tylko beczka/); break;
  case 'smug17': assert.equal(e.text.includes('zadatek'),f.smugExpose===true&&s.items.includes('Zaliczka')); break;
  case 'folkTrough': if(f.folkWalk)assert.match(e.text,/szewc/); break;
  case 'folkStill': case 'folkEmpty': if(f.folkSong)assert.match(e.text,/klin/); break;
  case 'keepShare': assert.ok(e.text.includes(f.keepHalf?'odlicza ci połowę':'odlicza ci trzecią część')); break;
  case 'breakMark': assert.equal(s.items.includes('Dzwonek polowy'),!!f.breakBell); break;
  case 'watch': if(f.keepSlip)assert.match(e.text,/wąs miedzi/); break;
  case 'names': assert.match(e.text,/Franek dalej w chodakach/); break;
  case 'armyWell5':
   assert.match(e.choices[0].ok.text,f.armySecrecy?/pominięciem centrali/:/Odpowiadam za posterunek/);
   assert.match(e.choices[1].ok.text,/powinszowań dalej nie pamięta/);
   break;
  case 'smugWell5': if(f.smugExpose)assert.match(e.text,/ludzi z przystani/); break;
  case 'folkWell5':
   if(f.folkSong)assert.match(e.text,/pilnuje.*pompy/);
   if(f.folkQuiet)assert.match(e.text,/płachtą/);
   assert.equal(e.choices[0].ok.text.includes('A wy dwaj'),!!f.folkWitnesses);
   assert.match(e.choices[0].ok.text,/list z lazaretu/);
   break;
  case 'keepWell5':
   assert.match(e.text,/rysunek/);
   assert.match(e.text,f.keepSong?/drugim pasku/:/popiół/);
   if(f.keepSafe)assert.match(e.text,/drutu z kraty/);
   break;
  case 'breakWell5': assert.match(e.choices[0].fail.self,/skrzynki/); break;
  case 'midnight':
   if(f.keep||f.break)assert.match(e.text,/żelazny drąg/);
   if(e.choices.length===3&&!f.cut&&!f.plain)assert.match(e.choices[2].ok.text,/Drugi, mniejszy/);
   break;
  case 'two':
   if(f.breakAlarm&&!f.wife&&!f.whistle)assert.match(e.choices.at(-1).ok.text,/dzwonek/);
   if(!f.tap)assert.ok(e.choices.every(c=>!c.label.includes('po przewodzie')));
   break;
  case 'answer': assert.match(e.text,/wypalone zapałki/); break;
  case 'lift':
   assert.match(e.text,/stempel/);
   if(f.keep||f.break)assert.match(e.text,/klapę.*drąga Hanki/);
   if(f.brace&&!f.cut&&!f.plain)assert.match(e.choices[0].ok.text,/klina Hanki/);
   if(f.spreaders)assert.match(e.choices.at(-1).ok.text,f.crew?/kołowrotem/:/kasztankę/);
   if(f.lastVerse&&s.hero==='tramp')assert.match(e.choices.at(-1).label,/pierwszą zimę/);
   if(f.solo&&f.wire)assert.match(e.choices.find(c=>c.ok.flags.includes('visitor')).ok.text,/korbka/);
   break;
  case 'line':
   if(f.relieved)assert.match(e.text,/zdałeś służbę/);
   if(f.breakBell){
    assert(s.items.includes('Dzwonek polowy'));
    for(const c of e.choices)assert(c.ok.remove.includes('Dzwonek polowy'));
   }
   if(f.buried){
    assert.ok(s.items.includes('Ołówek Janka'));
    for(const c of e.choices)assert.ok(c.ok.remove.includes('Ołówek Janka'));
   }
   break;
  case 'quiet': if(f.wire&&!f.visitor&&!f.bound)assert.match(e.text,/wyszczerbiła ostrze/); break;
  case 'winter':
   if(f.versePaid)assert.match(e.text,{priest:/kolejki/,milk:/Kwarta/,tramp:/ognia pożyczyć/}[s.hero]);
   assert(!s.items.includes('Dzwonek polowy'));
   break;
  case 'dues':
   if(f.keepSlip)assert.match(e.text,/imię matki/);
   assert.equal(e.text.includes('drugi weksel'),!!(f.smugDebt&&f.sugarFlood));
   break;
  case 'personal':
   if(f.fairLoan&&!f.fairLesson&&f.bound)assert.match(e.text,/pożyczkę/);
   if(f.fairLoan&&!f.fairLesson&&f.buried)assert.match(e.text,/brakuje grosza/);
   break;
 }
}
for(const id of Object.keys(scenes))byChapter[chapter(id)]=(byChapter[chapter(id)]||0)+1;
for(let i=0;i<6000;i++){
 let s=RPG.start(RPG.heroes[i%3].id),length=0;
 while(s.phase!=='end'){
  assert(++length<140,s.node);
  seen.add(s.node);
  assert(ambient.mix(s).every(x=>x>=0&&x<=1),s.node);
  const e=scenes[s.node](s);
  checkStory(s,e);
  assert(e.text&&!e.text.includes('undefined')&&e.title,s.node);
  assert(e.face>=0&&e.face<=23,s.node);
  if(e.next){assert(!e.choices.length);assert(scenes[e.next]||endings[e.next.slice(4)],s.node+' '+e.next)}
  else {
   assert(e.choices.length>=2&&e.choices.length<=5,s.node);
   assert(e.choices.some(c=>!c.test),s.node);
   for(const c of e.choices){
    for(const o of c.test?[c.ok,c.fail]:[c.ok])assert(o.text&&scenes[o.next],s.node+' '+o.next);
    if(c.test)assert(RPG.chance(s,c.test)>=5&&RPG.chance(s,c.test)<=95);
   }
   const index=s.node==='choice7'?i%5:rand(e.choices.length);
   RPG.choose(s,e,index,i%17===0?1:i%13===0?20:1+rand(20));
   assert.equal(s.phase,'result');
  }
  if(i<30)s=JSON.parse(JSON.stringify(s));
  RPG.advance(s);
  if(s.phase==='recap'){
    const r=s.chapters.at(-1);
    assert.equal(r.n,s.chapters.length-1);
    assert(r.theme&&r.self.length&&r.village.length,s.node);
    assert.equal(r.hp,s.hp);
    assert.equal(r.san,s.san);
    if(i<30)s=JSON.parse(JSON.stringify(s));
    RPG.advance(s);
    assert.equal(chapter(s.node),r.n+1);
    if(r.n===4)assert(s.flags.crew||s.flags.cut||s.flags.leak);
    if(r.n===4||r.n===5)assert.equal(r.items.includes('Dzwonek polowy'),r.n===4&&!!s.flags.breakBell);
    if(r.n===5&&s.flags.buried)assert.ok(!r.items.includes('Ołówek Janka')&&!s.items.includes('Ołówek Janka'));
  }
  if(s.phase!=='end')assert(scenes[s.node],s.node);
 }
 assert(endings[s.ending],s.ending);
 assert(ambient.mix(s).every(x=>x>=0&&x<=1),s.ending);
 ends[s.ending]=(ends[s.ending]||0)+1;
 if(s.hp&&s.san){
  assert.equal(s.chapters.length,6);
  counts.push(length);decisions.push(s.log.length);
  branches.add(s.hero+' '+route(s));
 }
}
const range=a=>[Math.min(...a),Math.max(...a)];
console.log({byChapter,total:seen.size,missing:Object.keys(scenes).filter(k=>!seen.has(k)),ends,branches:branches.size,scenes:range(counts),decisions:range(decisions)});
assert.equal(branches.size,15);assert.equal(seen.size,Object.keys(scenes).length);
assert.equal(Object.keys(ends).length,Object.keys(endings).length);
assert.equal(Object.keys(ends).length,13);
for(const hero of RPG.heroes){
 const s=RPG.start(hero.id),d=ambient.darkness;
 assert(d(s)<d({...s,san:1}));
 s.node='hatch7';
 assert(d(s)<d({...s,flags:{pact:true}}));
 s.node='watch';
 assert(d(s)<d({...s,flags:{leak:true}}));
 assert(d({...s,flags:{wire:true}})>d({...s,flags:{plain:true}}));
 s.node='winter';
 assert(d({...s,flags:{open:true,visitor:true}})>d({...s,flags:{closed:true,free:true}}));
 assert.equal(d({...s,ending:'san'}),1);
}
