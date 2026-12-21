const assert = require("node:assert/strict");
const fs=require('node:fs'),path=require('node:path');
const dir=fs.existsSync(path.join(__dirname,'dist/story.js'))?path.join(__dirname,'dist'):__dirname;
const source=['rpg-engine.js','routes.js','story.js'].map(x=>fs.readFileSync(path.join(dir,x),'utf8')).join('\n');
const {scenes,RPG,endings,epilogue,chapter}=new Function(source+'\nreturn {scenes,RPG,endings,epilogue,chapter}')();
let seed=1234567;
const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)};
let visited=new Set(),ends={},paths={},turns=0;
for(const h of RPG.heroes){
 let endingsForHero={};
 for(let i=0;i<12000;i++){
  const s=RPG.start(h.id);let n=0;
  while(s.phase!=='end'){
   assert(++n<=29);
   const id=s.node,e=scenes[id](s);
   visited.add(id);
   assert(e.choices.length>=2&&e.choices.length<=4&&e.title&&e.text);
   assert(e.face>=0&&e.face<=15);
   for(const c of e.choices){
    assert(c.label&&c.ok);
    if(c.test){assert(c.fail);assert(RPG.chance(s,c.test)>=5&&RPG.chance(s,c.test)<=95)}
    for(const o of [c.ok,c.fail].filter(Boolean)){
     assert(o.text&&o.next);
     if(o.next.startsWith('end:'))assert(endings[o.next.slice(4)]);
     else assert(scenes[o.next]&&chapter(o.next)>=chapter(id));
    }
   }
   const index=random(e.choices.length);
   RPG.choose(s,e,index,random(20)+1);
   assert.equal(s.phase,'result');
   if(i<10){const restored=JSON.parse(JSON.stringify(s));RPG.advance(restored);RPG.advance(s);assert.deepEqual(s,restored)}
   else RPG.advance(s);
   turns++;
  }
  assert(endings[s.ending]);assert.equal(typeof epilogue(s),'string');
  if(s.ending==='hp')assert(s.hp===0);
  if(s.ending==='san')assert(s.san===0);
  const route=Object.keys(s.flags).find(f=>['army','forge','hide','hood'].includes(f));
  paths[route]=(paths[route]||0)+1;
  ends[s.ending]=(ends[s.ending]||0)+1;
  endingsForHero[s.ending]=(endingsForHero[s.ending]||0)+1;
 }
 console.log(h.name,endingsForHero);
}
console.log({turns,paths,ends,nodes:visited.size,missing:Object.keys(scenes).filter(k=>!visited.has(k))});
assert.equal(visited.size,Object.keys(scenes).length);
assert.equal(Object.keys(ends).length,Object.keys(endings).length);
