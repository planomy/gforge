const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={SLICE_MISSIONS:{}};vm.runInNewContext(fs.readFileSync('js/forge-hook.js','utf8'),{window});
const f=window.ForgeHook;assert.equal(f.missions.length,6);
for(const m of f.missions){
 assert.equal(m.sets.length,6);
 for(const retry of [false,true]){
  const s=f.startSession(m);
  for(let i=0;i<6;i++){
   const q=m.sets[i].items;assert.equal(q.length,6);assert.equal(f.checkSet(s),'incomplete');
   for(const item of q.slice(0,5)){assert(item.hint&&item.prompt);if(item.choices)assert.equal(new Set(item.choices).size,3);}
   s.answers[0]=q[0].correct;s.answers[1]=q[1].words?q[1].remove.slice():q[1].correct;s.answers[2]=q[2].correct;s.answers[3]=q[3].groups.map(g=>g.correct);s.answers[4]=retry?[2,0,1]:q[4].order.slice();
   if(retry){assert.equal(f.checkSet(s),'retry');assert(s.hints[4]);assert(s.results.slice(0,4).every(Boolean));s.answers[4]=q[4].order.slice();}
   assert.equal(f.checkSet(s),'passed');assert.equal(f.reviewText(s),[q[3].groups[0].choices[0],...q[4].parts].join(' '));assert.equal(f.nextSet(s),i<5);
  }
  assert.equal(s.cleared,6);assert.equal(s.budget,retry?54:100);assert.equal(s.paragon,!retry);
 }
}
console.log('PASS: Hook Forge 36 sets, 72 correct/retry paths, sequence validation, previews and rewards');
