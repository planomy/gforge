const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={SLICE_MISSIONS:{}};vm.runInNewContext(fs.readFileSync('js/forge-power.js','utf8'),{window});
const f=window.ForgePower;let total=0,words=0;
assert.equal(f.missions.length,6);
for(const m of f.missions){
 assert.equal(m.sets.length,6);
 for(const q of m.sets){assert.equal(q.items.length,5);assert.equal(q.edits.length,2);
  for(const c of [...q.items,...q.edits]){assert(c.label&&c.hint);if(c.words){assert.equal(c.remove.length,1);assert(c.words[c.remove[0]]);assert(/[.!?]$/.test(c.words.filter((_,j)=>!c.remove.includes(j)).join(' ')));words++;}else{assert.equal(new Set(c.options).size,3);assert(c.options.every(Boolean));}total++;}
 }
 for(const retry of [false,true]){const s=f.startSession(m);
  for(let i=0;i<6;i++){const q=f.getSet(s);assert.equal(f.checkSet(s),'incomplete');assert.equal(f.paragraph(s),q.original.join(' '));
   s.answers=f.blocks(q).map((b,j)=>q.items[j]?.words?q.items[j].remove.slice():b.map(c=>c.correct));
   if(retry){s.answers[5][1]=1;assert.equal(f.checkSet(s),'retry');assert(s.hints[5][1]);assert(!s.hints[5][0]);assert(s.results.slice(0,5).every(Boolean));s.answers[5][1]=0;}
   assert.equal(f.checkSet(s),'passed');assert.equal(f.paragraph(s),q.edits.map(c=>c.options[0]).join(' '));assert.equal(f.nextSet(s),i<5);
  }
  assert.equal(s.cleared,6);assert.equal(s.budget,retry?54:100);assert.equal(s.paragon,!retry);
 }
}
assert.equal(total,252);assert.equal(words,6);console.log('PASS: Power Forge 36 sets, 252 decisions, 72 clean/retry paths, hints and rewards');
