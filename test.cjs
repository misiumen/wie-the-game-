'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
if(fs.existsSync('dist/index.html'))process.chdir('dist');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script defer src="(.+?)\?/g)].map(m=>m[1]).filter(x=>x!=='game.js');
const {scenes,RPG,chapter,endings,route,ambient}=vm.runInNewContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;({scenes,RPG,chapter,endings,route,ambient})');
let seed=2763763;
function rand(max){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*max/4294967296)}
const seen=new Set(),ends={},branches=new Set(),counts=[],decisions=[],byChapter={};
for(const id of Object.keys(scenes))byChapter[chapter(id)]=(byChapter[chapter(id)]||0)+1;
for(let i=0;i<6000;i++){
 let s=RPG.start(RPG.heroes[i%3].id),length=0;
 while(s.phase!=='end'){
  assert(++length<140,s.node);
  seen.add(s.node);
  assert(ambient.mix(s).every(x=>x>=0&&x<=1),s.node);
  const e=scenes[s.node](s);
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
