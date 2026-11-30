const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const window={};
function el(tag,attrs,...children){const e={tag,attrs:attrs||{},style:{...attrs?.style,setProperty(){}},children:children.flat(),classList:{add(){},remove(){}},appendChild(c){this.children.push(c);if(c&&typeof c==='object')c.parentNode=this;return c;},querySelector(){return null;},remove(){},focus(){}};Object.defineProperty(e,'innerHTML',{set(){this.children=[]},get(){return ''}});return e;}
const context=vm.createContext({window,el,setTimeout:fn=>{fn();return 1},clearTimeout(){}});
for(const file of ['missions-data','forge-dialogue'])vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),context);
const f=window.ForgeDialogue;
assert.equal(f.missions.length,6);let questions=0,sets=0;
function find(n,p,out=[]){if(!n||typeof n!=='object')return out;if(p(n))out.push(n);for(const c of n.children||[])find(c,p,out);return out;}
for(const m of f.missions){
  assert.equal(m.screens.length,6);
  for(const sc of m.screens){assert.equal(sc.turns.length,3);for(const t of sc.turns)for(const k of ['line','tag']){const v=t[k];assert.equal(new Set(v.options.map(o=>o.text)).size,3);assert(v.prompt&&v.hint);questions++;}}
  for(const retry of [false,true]){
    const s=f.startSession(m),root=el('root');let completed=0;
    f.render(root,{mission:m,session:s,onComplete(){completed++}});
    const btn=v=>find(root,n=>n.tag==='button'&&(n.textContent===v||n.children.includes(v)))[0];
    for(const k of ['line','tag']){const counts=[0,0,0];for(const a of s.screens)for(const t of a.turns)counts[t[k].correct]++;assert(counts.every(n=>n===6));}
    for(let i=0;i<6;i++){
      btn('Check').attrs.onclick();assert.equal(s.wrongChecks,retry?i:0);
      const sc=s.screens[i],choose=(ti,ki,oi)=>find(root,n=>n.tag==='button'&&String(n.attrs.class).startsWith('forge-opt'))[(ti*2+ki)*3+oi].attrs.onclick();
      for(let ti=0;ti<3;ti++)for(let ki=0;ki<2;ki++){const sl=sc.turns[ti][['line','tag'][ki]];choose(ti,ki,retry&&ti===0&&ki===0?(sl.correct+1)%3:sl.correct);}
      btn('Check').attrs.onclick();
      if(retry){assert(!s.screenPassed);assert.equal(s.wrongChecks,i+1);assert.equal(find(root,n=>n.children.some(c=>typeof c==='string'&&c.startsWith('Granny’s tip:'))).length,1);const prev=s.picks[i][0].tag;choose(0,1,(prev+1)%3);assert.equal(s.picks[i][0].tag,prev);choose(0,0,sc.turns[0].line.correct);assert.equal(find(root,n=>n.children.some(c=>typeof c==='string'&&c.startsWith('Granny’s tip:'))).length,1);btn('Check').attrs.onclick();}
      assert(s.screenPassed);assert.equal(s.cleared,i+1);assert.equal(f.assembledTurn(sc.turns[0],s.picks[i][0]),sc.turns[0].line.options[sc.turns[0].line.correct].text);btn(i===5?'Claim reward →':'Next set →').attrs.onclick();sets++;
    }
    assert(s.done);assert.equal(completed,1);assert.equal(s.paragon,!retry);assert.equal(s.budget,retry?54:100);btn('Claim reward →').attrs.onclick();assert.equal(completed,1);
  }
}
assert.equal(questions,216);assert.equal(sets,72);
console.log('PASS: Dialogue Forge 216 questions, all 72 simulated set completions, hints, locking, preview and rewards');
