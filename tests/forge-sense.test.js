const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={SLICE_MISSIONS:{}};vm.runInNewContext(fs.readFileSync('js/forge-sense.js','utf8'),{window});
const f=window.ForgeSense;assert.equal(f.missions.length,6);let total=0;
for(const m of f.missions){
 assert.equal(m.sets.length,6);
 for(const q of m.sets){assert.equal(q.groups.length,6);assert.equal(q.edits.length,2);assert(q.brief);for(const c of q.groups.flat()){assert(c.label&&c.hint);assert.equal(new Set(c.options).size,3);assert(c.options.every(Boolean));total++;}}
 for(const retry of [false,true]){const s=f.startSession(m);
  for(let i=0;i<6;i++){const q=f.getSet(s);assert.equal(f.checkSet(s),'incomplete');assert.equal(f.paragraph(s),'');s.answers=f.blocks(q).map(b=>b.map(c=>c.correct));
   if(retry){s.answers[5][1]=1;assert.equal(f.checkSet(s),'retry');assert(s.hints[5][1]);assert(!s.hints[5][0]);assert(s.results.slice(0,5).every(Boolean));s.answers[5][1]=0;}
   assert.equal(f.checkSet(s),'passed');assert.equal(f.paragraph(s),q.edits.map(c=>c.options[0]).join(' '));assert.equal(f.nextSet(s),i<5);
  }assert.equal(s.cleared,6);assert.equal(s.budget,retry?54:100);assert.equal(s.paragon,!retry);
 }
}
assert.equal(total,252);console.log('PASS: Sense Forge 36 sets, 252 decisions, 72 clean/retry paths, hints and rewards');
