/* Error Hunter regression: node tests/fixit-workshop.test.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const paths=["js/forge-typing.js","js/missions-data.js","js/fixit-workshop-data.js","js/forge-fixit.js","js/slice-app.js","index.html","js/fixit-workshop.css"];
const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
function runTests(files){
 const report={scenes:0,targets:0,validRepairs:0,distractors:0,combinations:0,uiScenes:0,missionRuns:0,replays:0,assertions:0};
 function check(x,msg){report.assertions++;if(!x)throw Error(msg);}
 function eq(a,b,msg){check(a===b,msg+' ('+a+' !== '+b+')');}
 class MockNode {
  constructor(tag,doc,txt=''){this.tagName=tag;this.ownerDocument=doc;this.children=[];this._text=txt;this.attrs={};this.style={};this.className='';this.disabled=false;this.hidden=false;this.listeners={};this.classList={add:c=>{if(!this.className.split(' ').includes(c))this.className+=(this.className?' ':'')+c;}};}
  appendChild(n){if(n.parentNode){const a=n.parentNode.children;const i=a.indexOf(n);if(i!==-1)a.splice(i,1);}this.children.push(n);n.parentNode=this;return n;}
  replaceChildren(...a){for(const n of this.children)n.parentNode=null;this.children=[];this._text='';a.forEach(n=>this.appendChild(n));}
  set innerHTML(x){this.replaceChildren();this._text=x;} get innerHTML(){return this.textContent;}
  set textContent(x){this.replaceChildren();this._text=String(x);} get textContent(){return this._text+this.children.map(n=>n.textContent).join('');}
  setAttribute(k,v){this.attrs[k]=String(v);} getAttribute(k){return this.attrs[k]??null;}
  addEventListener(k,f){this.listeners[k]=f;} click(){if(!this.disabled&&!this.hidden)this.listeners.click?.();}
 }
 const doc={createElement:t=>new MockNode(t,doc),createTextNode:t=>new MockNode('#text',doc,String(t)),getElementById:id=>id==='app'?app:undefined},app=doc.createElement('div');
 const el=(tag,p={},...children)=>{let n=doc.createElement(tag);for(const [k,v] of Object.entries(p)){if(k==='class')n.className=v;else if(k==='style')Object.assign(n.style,v);else if(k==='disabled')n.disabled=!!v;else if(k.startsWith('on')&&typeof v==='function')n.addEventListener(k.slice(2),v);else n.setAttribute(k,v);}for(const c of children.flat())if(c!=null)n.appendChild(typeof c==='object'?c:doc.createTextNode(String(c)));return n;};
 const storage=new Map(),localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},state={name:'Test Cadet',coins:0,points:0,totalXpEarned:0},eggs=[],hist=[],battles=[],shops=[];
 const window={document:doc,SLICE_MISSIONS:{},LoadoutShop:{ITEMS:[{id:'cadet',cost:0}],emptyLoadout:()=>({items:['cadet'],spent:0}),toArcadeFlags:()=>({test:true}),render:(root,opts)=>shops.push(opts)}};
 const args={window,document:doc,location:{search:''},URLSearchParams:class {has(){return false;}get(){return null;}},localStorage,state,el,forgeHomeRow:fn=>el('button',{onclick:fn},'Home'),render:()=>app.replaceChildren(),topbar:()=>el('div',{},'topbar'),saveState:()=>{},queueCritterForTheme:id=>eggs.push(id),syncShipUnlocks:()=>{},bumpDailyStreak:()=>{},checkStreakUnlocks:()=>{},pushHistory:h=>hist.push(h),checkBadges:()=>{},hasStreakUnlock:()=>false,startArcade:opts=>battles.push(opts),toast:()=>{}};
 new Function(...Object.keys(args),['js/forge-typing.js','js/missions-data.js','js/fixit-workshop-data.js','js/forge-fixit.js','js/slice-app.js'].map(p=>files[p]).join('\n'))(...Object.values(args));
 const A=window.ForgeFixit,R=window.SliceApp;
 const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>all(c,p))];
 const byClass=c=>all(app,n=>n.className.split(' ').includes(c));
 const first=c=>{const n=byClass(c)[0];check(n,'missing '+c);return n;};
 const typeIt=()=>{const ta=first('gt-input'),ref=first('gt-reference').textContent.replace(/␣/g,' ');ta.value='#';ta.listeners.input({inputType:'insertText'});check(first('gt-feedback').textContent.includes('Expected'),'immediate mismatch');ta.value='';ta.listeners.input({inputType:'deleteContentBackward'});for(const c of ref){ta.value+=c;ta.listeners.input({inputType:'insertText'});}eq(byClass('gt-input').length,0,'exact typing commits');};

 eq(A.missions.length,6,'six missions');eq(A.missions.map(m=>m.id).join(','),Array.from({length:6},(_,i)=>'fixit-mission-'+(i+1)).join(','),'mission IDs');
 for(const m of A.missions){eq(m.sets.length,6,'six paragraphs');const s=A.startSession(m);
 for(const [si,q] of m.sets.entries()){
  report.scenes++;eq(q.errors.length,5,'five targets');eq(A.evaluate(s).score,0,'zero repaired');eq(A.checkSet(s),'incomplete','initial incomplete');
  eq(A.tokens(s).map(t=>t.text).join(' '),A.paragraph(s),'visible text equals paragraph');
  for(const [i,e] of q.errors.entries()){
   report.targets++;check(e.valid.length>=1&&e.tip.length>0,'authored repair');check(!e.valid.includes(e.fault),'original is not accepted');eq(new Set(e.choices).size,e.choices.length,'distinct options');
   s.repairs=Array(5).fill(null);const k=A.tokens(s).findIndex(t=>t.error===i);check(k>=0,'target reachable');eq(A.select(s,k),true,'select error');eq(s.active,i,'correct target');
   for(const d of e.choices.filter(v=>!e.valid.includes(v))){eq(A.repair(s,d),false,'wrong repair rejected');eq(A.evaluate(s).score,0,'no false credit');report.distractors++;}
   for(const v of e.valid){s.repairs=Array(5).fill(null);A.select(s,A.tokens(s).findIndex(t=>t.error===i));eq(A.repair(s,v),true,'valid repair accepted');eq(A.evaluate(s).score,20,'one repair earns 20%');eq(A.tokens(s).map(t=>t.text).join(' '),A.paragraph(s),'token reconstruction');report.validRepairs++;}
  }
  function walk(i,a){if(i===5){s.repairs=a.slice();const text=A.paragraph(s);check(!/\s{2,}|\.\.|undefined|∅|\[[^\]]+\]/.test(text),'clean assembled text '+text);eq(A.tokens(s).map(t=>t.text).join(' '),text,'tokens reflect every alternative');eq(A.evaluate(s).score,100,'all repairs');eq(A.tokens(s).filter(t=>t.error!==null).length,0,'no remaining targets');report.combinations++;return;}for(const v of q.errors[i].valid)walk(i+1,a.concat(v));}
  walk(0,[]);
  s.repairs=Array(5).fill(null);const non=A.tokens(s).findIndex(t=>t.error===null);check(non>=0,'correct word exists');eq(A.select(s,non),false,'correct word is not an error');eq(s.bank,si*18,'no penalty');
  for(let i=0;i<5;i++){A.select(s,A.tokens(s).findIndex(t=>t.error===i));eq(A.repair(s,q.errors[i].valid[0]),true,'repair in order');}
  eq(A.checkSet(s),'incomplete','untyped paragraph blocked');eq(A.typeParagraph(s,A.paragraph(s)),true,'typed paragraph');eq(A.checkSet(s),'passed','accept');eq(s.cleared,si+1,'clear once');const bank=s.bank;eq(A.checkSet(s),'passed','repeat check');eq(s.bank,bank,'no duplicate coins');if(si<5)eq(A.nextSet(s),true,'next');
 }eq(A.finish(s),true,'finish');eq(s.budget,100,'full mastery budget');eq(A.finish(s),false,'no duplicate finish');}
 const ix=files['index.html'];check(ix.indexOf('js/fixit-workshop-data.js?v=20261201workshop')<ix.indexOf('js/forge-fixit.js?v=20261202stages')&&ix.includes('js/fixit-workshop.css?v=20261201workshop'),'asset order');
 function open(m){R.enter('fixit');const starts=all(app,n=>n.tagName==='button'&&/^(Start mission|Play again|Resume mission) →$/.test(n.textContent));eq(starts.length,6,'hub cards');starts[m].click();return R.getState().session;}
 function runMission(m,expectedXp,expectedCoins){
  const xp=state.points,coins=state.coins,eg=eggs.length,history=hist.length;let s=open(m);eq(s.missionId,A.missions[m].id,'router mission');
  for(let k=0;k<6;k++){
   eq(first('fw-count').textContent,'0 / 5','zero counter');eq(byClass('fw-selected').length,0,'no highlighted faults');eq(byClass('fw-repaired').length,0,'no repaired highlights');eq(byClass('fw-choice').length,0,'no options before locating');eq(first('fw-finish').disabled,true,'initial lock');
   const q=A.current(s),bank=s.bank;const no=A.tokens(s).findIndex(t=>t.error===null);byClass('fw-word')[no].click();eq(byClass('fw-choice').length,0,'correct word no repair');first('fw-hint').click();check(first('fw-tip').textContent.includes('Granny'),'optional hint');
   for(let j=4;j>=0;j--){const index=A.tokens(s).findIndex(t=>t.error===j);byClass('fw-word')[index].click();eq(s.active,j,'locate in reverse order');const error=q.errors[j],bad=error.choices.find(v=>!error.valid.includes(v));byClass('fw-choice').find(b=>b.textContent===(bad===''?'Delete these words':bad)).click();eq(s.repairs[j],null,'wrong answer leaves text');eq(s.bank,bank,'no penalty');const good=error.valid.at(-1);byClass('fw-choice').find(b=>b.textContent===(good===''?'Delete these words':good)).click();eq(s.repairs[j],good,'accept alternate');eq(first('fw-count').textContent,(5-j)+' / 5','progress');eq(first('fw-paragraph').textContent,A.paragraph(s),'live text');}
   eq(first('fw-finish').disabled,true,'untyped paragraph blocked');typeIt();eq(first('fw-finish').disabled,false,'can forge');first('fw-finish').click();eq(s.cleared,k+1,'clear');
   if(k%2===0){first('fw-finish').click();eq(R.getState().screen,'forge','next scene');}
   else{
     const stage=(k+1)/2;eq(R.getState().screen,'shop','checkpoint shop');const shop=shops.at(-1);
     eq(shop.stage,stage,'shop stage');eq(shop.duration,stage===3?90000:60000,'shop duration');
     check(shop.reward&&shop.reward.name,'forge perk');check(shop.coinsEarned>0,'coins');check(shop.literacyXp>0,'XP');
     const paidX=state.points,paidC=state.coins;s=open(m);eq(R.getState().screen,'shop','resume pending shop');eq(state.points,paidX,'no duplicate XP');eq(state.coins,paidC,'no duplicate coins');
     shops.at(-1).onLaunch({items:['cadet']});eq(R.getState().screen,'fight','fight');
     const a=battles.at(-1);eq(a.battleStage,stage,'battle stage');eq(a.duration,stage===3?90000:60000,'battle time');eq(a.forgeStrand,'fixit','forge trait');
     R.onArcadeFinished({...a,battleStage:99},{score:20,xpEarned:10,survived:true});eq(R.getState().screen,'fight','reject stale result');
     R.onArcadeFinished(a,{score:20,xpEarned:10,survived:stage!==2});eq(R.getState().screen,'results','results');R.onArcadeFinished(a,{score:20,xpEarned:10,survived:true});eq(state.points,paidX,'no duplicate result reward');
     if(stage<3){s=open(m);eq(R.getState().screen,'forge','resume next pair');eq(s.screenIndex,k+1,'correct next scene');eq(s.battlesCompleted,stage,'battle count persisted');}
     else{eq(R.loadV2().missions[s.missionId].complete,true,'mission persisted');eq(state.forgeCheckpoints[s.missionId],undefined,'completed checkpoint cleared');}
   }report.uiScenes++;
  }
  eq(R.getState().screen,'results','final results');eq(state.points-xp,expectedXp,'XP payout');eq(state.coins-coins,expectedCoins,'coin payout');eq(eggs.length-eg,1,'egg queue');eq(eggs.at(-1),'fixit','egg strand');eq(hist.length-history,1,'history');
  report.missionRuns++;
 }
 for(let i=0;i<6;i++){const lvl=A.missions[i].level;runMission(i,1000*(lvl===3?2:lvl===2?1.5:1),100);}
 runMission(0,250,25);report.replays++;
 const xp=state.points,coins=state.coins,eg=eggs.length;open(0);first('fw-word').click();first('fw-back').click();eq(R.getState().screen,'hub','abandoned');eq(state.points,xp,'no XP');eq(state.coins,coins,'no coins');eq(eggs.length,eg,'no egg');return report;
}
console.log(runTests(files));
