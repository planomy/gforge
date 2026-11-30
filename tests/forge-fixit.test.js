const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={SLICE_MISSIONS:{}};
vm.runInNewContext(fs.readFileSync('js/forge-fixit.js','utf8'),{window});
const f=window.ForgeFixit;
assert.equal(f.missions.length,6);
let total=0;
for(const m of f.missions){
  assert.equal(m.sets.length,6);
  const s=f.startSession(m);
  for(let i=0;i<6;i++){
    const q=f.getSet(s),b=f.blocks(q);
    assert.equal(b.length,6);assert.equal(b[5].length,3);
    assert.equal(f.checkSet(s),'incomplete');
    assert.equal(f.paragraph(s),q.original.join(' '));
    for(let k=0;k<6;k++)for(let j=0;j<b[k].length;j++){
      const c=b[k][j];assert.equal(new Set(c.options).size,3);assert(c.hint);
      assert.equal(new Set(s.orders[k][j]).size,3);s.answers[k][j]=c.correct;total++;
    }
    assert.equal(f.checkSet(s),'passed');
    assert.equal(f.paragraph(s),q.edits.map(c=>c.options[c.correct]).join(' '));
    assert.equal(f.nextSet(s),i<5);
  }
  assert.equal(s.budget,100);assert(s.paragon);assert.equal(s.cleared,6);
  const t=f.startSession(m);
  for(let i=0;i<6;i++){
    t.answers=f.blocks(f.getSet(t)).map(g=>g.map(c=>c.correct));t.answers[5][1]=1;
    assert.equal(f.checkSet(t),'retry');assert(t.hints[5][1]);assert(!t.hints[5][0]);assert(t.results[0]);assert(!t.results[5]);
    t.answers[5][1]=0;assert.equal(f.checkSet(t),'passed');f.nextSet(t);
  }
  assert(!t.paragon);assert(t.budget>=40&&t.budget<=92);assert.equal(t.wrongChecks,6);
}
assert.equal(total,288);
console.log('PASS: 6 Fix-It missions, 36 sets, 288 questions, all correct/retry paths and hints');
