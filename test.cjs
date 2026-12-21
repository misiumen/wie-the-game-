const assert = require("node:assert/strict");
const vm = require("node:vm");
const code = require("node:fs").readFileSync(require("node:path").join(__dirname,require("node:fs").existsSync(__dirname+'/dist/story.js')?'dist/story.js':'story.js'),'utf8');
vm.runInNewContext(code+`
const totals=Array(endings.length).fill(0);
for(let n=0;n<10000;n++){
 let s=start();
 assert.equal(new Set(Object.values(s.deck)).size,6);
 for(let d=1;d<=21;d++){
  assert.equal(s.day,d);
  let e=scene(s);
  assert.equal(e.choices.length,2);
  assert(speakers[e.person]);
  decide(s,n<100?n%2:pick([0,1]));
  assert(s.values.every(v=>v>=0&&v<=100));
  if(s.phase==='end')break;
  advance(s)
 }
 assert.equal(s.phase,'end');
 totals[s.ending]++;
}
console.log(totals);
assert(totals.every(n=>n>0));
`,{console,assert});
