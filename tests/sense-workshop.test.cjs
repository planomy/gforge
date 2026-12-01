/* Sense Workshop regression: node tests/sense-workshop.test.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const paths=["js/forge-typing.js","js/missions-data.js","js/sense-workshop-data.js","js/forge-sense.js","js/slice-app.js","index.html","js/sense-workshop.css"];
const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
function runTests(files){
 const report={scenes:0,decisions:0,alternatives:0,combinations:0,repetitionCases:0,uiScenes:0,missionRuns:0,replays:0,assertions:0};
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
 new Function(...Object.keys(args),['js/forge-typing.js','js/missions-data.js','js/sense-workshop-data.js','js/forge-sense.js','js/slice-app.js'].map(p=>files[p]).join('\n'))(...Object.values(args));
 const A=window.ForgeSense,R=window.SliceApp;
 const sentenceProgress=R.missionProgress(5,4,2,'Sentences');
 eq(sentenceProgress.children[0].children[1].children.length,5,'five sentence dots');
 eq(sentenceProgress.children[0].children[1].children.filter(n=>n.className.includes('done')).length,4,'four sentences done');
 eq(sentenceProgress.children[1].children[1].children.filter(n=>n.className.includes('done')).length,2,'two battles done');
 const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>all(c,p))];
 const byClass=c=>all(app,n=>n.className.split(' ').includes(c));
 const first=c=>{const n=byClass(c)[0];check(n,'missing '+c);return n;};
 const typeIt=()=>{const ta=byClass('gt-input')[0];if(!ta)return;const ref=first('gt-reference').textContent.replace(/␣/g,' ');const before=ta.value;ta.value=before+'#';ta.listeners.input({inputType:'insertText'});check(first('gt-feedback').textContent.includes('Expected'),'immediate mismatch');ta.value=before;ta.listeners.input({inputType:'deleteContentBackward'});for(const c of ref.slice(before.length)){ta.value+=c;ta.listeners.input({inputType:'insertText'});}eq(byClass('gt-input').length,0,'exact typing commits');};

 eq(A.missions.length,6,'six missions');eq(A.missions.map(m=>m.id).join(','),Array.from({length:6},(_,i)=>'sense-mission-'+(i+1)).join(','),'mission IDs');
 for(const m of A.missions){eq(m.sets.length,6,'six scenes');for(const sc of m.sets){
  report.scenes++;eq(sc.rows.length,6,'six decisions');eq(A.evaluate(sc,Array(6).fill(null)).score,0,'zero score');eq(A.evaluate(sc,Array(6).fill(null)).passages.join(''),'','blank text');
  for(const r of sc.rows){report.decisions++;eq(new Set(r.choices).size,3,'three distinct choices');check(r.label&&r.objective&&r.tip,'specific guidance');report.alternatives+=3;}
  let passing=0,excellent=0;
  for(let n=0;n<729;n++){const a=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3),r=A.evaluate(sc,a);check(Number.isInteger(r.score)&&r.score>=0&&r.score<=100,'valid score');check(r.passages.length===6&&r.passages.every(Boolean),'all six chosen passages');eq(r.score,Math.max(0,Math.min(100,Math.round(r.values.reduce((sum,v)=>sum+v,0)/6-r.issues.reduce((sum,x)=>sum+x.amount,0)))),'score and deductions');passing+=r.score>=A.PASS;excellent+=r.score>=A.PARAGON;report.combinations++;report.repetitionCases+=r.issues.length;}
  check(passing>50&&excellent>2,'multiple strong combinations');eq(A.evaluate(sc,[2,2,2,2,2,2]).score,98,'strong scene');check(A.evaluate(sc,[0,0,0,0,0,0]).score<A.PASS,'vague scene not accepted');
 }}
 check(report.repetitionCases>0,'repetition affects scoring');
 const attic=A.missions[2].sets[0],a=[2,null,null,0,null,null];check(A.evaluate(attic,a).issues.length===1,'repeated shadow penalty');a[3]=2;eq(A.evaluate(attic,a).issues.length,0,'revision resolves repetition');
 const ix=files['index.html'];check(ix.indexOf('js/sense-workshop-data.js?v=20261201workshop')<ix.indexOf('js/forge-sense.js?v=20261202stages')&&ix.includes('js/sense-workshop.css?v=20261201workshop'),'assets');
 function open(m){R.enter('sense');const starts=all(app,n=>n.tagName==='button'&&/^(Start mission|Play again|Resume mission) →$/.test(n.textContent));eq(starts.length,6,'hub cards');
 const id=A.missions[m].id,pending=state.forgeCheckpoints?.[id]?.session,done=!!R.loadV2().missions[id]?.complete;
 const card=byClass('slice-mission-card')[m],rows=all(card,n=>n.className==='mission-progress-row');
 eq(rows.length,2,'two compact progress rows');
 for(const [i,count,expected] of [[0,6,pending?pending.cleared:done?6:0],[1,3,pending?(pending.battlesCompleted||0):done?3:0]]){
 const dots=all(rows[i],n=>n.className.split(' ').includes('mission-progress-dot'));
 eq(dots.length,count,'correct dot count');eq(dots.filter(n=>n.className.includes('done')).length,expected,'saved progress reflected in dots');eq(rows[i].children[0].textContent,i===0?'Scenes':'Battles','inline label');
 }
 starts[m].click();return R.getState().session;}
 function runMission(m,quality,expectedXp,expectedCoins){
  const xp=state.points,coins=state.coins,eg=eggs.length,history=hist.length;let s=open(m);eq(s.missionId,A.missions[m].id,'router mission');
  for(let k=0;k<6;k++){
   eq(first('sw-meter').getAttribute('aria-valuenow'),'0','zero meter');eq(byClass('sw-grey').length,6,'grey dots');eq(byClass('sw-picked').length,0,'no preselection');eq(first('sw-paragraph').textContent,'','empty paragraph');eq(first('sw-finish').disabled,true,'initial lock');
   const sc=A.missions[m].sets[k],bank=s.bank;
   for(let j=0;j<6;j++){byClass('sw-tab')[j].click();eq(s.active,j,'active tab');const clickChoice=x=>{byClass('sw-choice')[s.orders[j].indexOf(x)].click();typeIt();};clickChoice(0);eq(s.answers[j],0,'weak selected');const before=A.evaluate(sc,s.answers).score;clickChoice(quality);eq(s.delta,A.evaluate(sc,s.answers).score-before,'delta');check(s.delta>0,'revision improves');eq(first('sw-paragraph').textContent,A.reviewText(s),'live scene');eq(s.bank,bank,'revision no cost');eq(s.wrongChecks,0,'no wrong check');}
   eq(first('sw-finish').disabled,false,'can forge');first('sw-finish').click();eq(s.cleared,k+1,'clear');
   const accepted=s.bank;eq(A.checkSet(s),'passed','duplicate check');eq(s.bank,accepted,'no duplicate scene reward');
   if(k%2===0){first('sw-finish').click();eq(R.getState().screen,'forge','next scene');}
   else{
     const stage=(k+1)/2;eq(R.getState().screen,'shop','checkpoint shop');const shop=shops.at(-1);
     eq(shop.stage,stage,'shop stage');eq(shop.duration,stage===3?90000:60000,'shop duration');
     check(shop.reward&&shop.reward.name,'forge perk');check(shop.coinsEarned>0,'checkpoint coin payment');check(shop.literacyXp>0,'checkpoint XP payment');
     const paidX=state.points,paidC=state.coins;
     s=open(m);eq(R.getState().screen,'shop','resume pending shop');eq(state.points,paidX,'no duplicate XP');eq(state.coins,paidC,'no duplicate coins');
     shops.at(-1).onLaunch({items:['cadet']});eq(R.getState().screen,'fight','fight');
     const a=battles.at(-1);eq(a.battleStage,stage,'battle stage');eq(a.duration,stage===3?90000:60000,'battle time');eq(a.forgeStrand,'sense','forge trait');
     R.onArcadeFinished({...a,battleStage:99},{score:20,xpEarned:10,survived:true});eq(R.getState().screen,'fight','reject stale result');
     R.onArcadeFinished(a,{score:20,xpEarned:10,survived:stage!==2});eq(R.getState().screen,'results','results');R.onArcadeFinished(a,{score:20,xpEarned:10,survived:true});eq(state.points,paidX,'no duplicate result reward');
     if(stage<3){s=open(m);eq(R.getState().screen,'forge','resume next pair');eq(s.screenIndex,k+1,'correct next scene');eq(s.battlesCompleted,stage,'battle count persisted');}
     else{eq(R.loadV2().missions[s.missionId].complete,true,'mission persisted');eq(state.forgeCheckpoints[s.missionId],undefined,'completed checkpoint cleared');}
   }
   report.uiScenes++;
  }
  eq(R.getState().screen,'results','final results');eq(state.points-xp,expectedXp,'XP payout');eq(state.coins-coins,expectedCoins,'coin payout');eq(eggs.length-eg,1,'egg queue');eq(eggs.at(-1),'sense','egg strand');eq(hist.length-history,1,'history');
  report.missionRuns++;
 }
 for(let i=0;i<6;i++){const lvl=A.missions[i].level;runMission(i,2,1000*(lvl===3?2:lvl===2?1.5:1),100);}
 runMission(0,1,150,21);report.replays++;
 const xp=state.points,coins=state.coins,eg=eggs.length,s=open(0);byClass('sw-tab')[5].click();byClass('sw-choice').find(b=>b.textContent===A.missions[0].sets[0].rows[5].choices[2]).click();typeIt();eq(first('sw-paragraph').textContent,A.missions[0].sets[0].rows[5].choices[2],'out-of-order selection only');byClass('sw-tab')[0].click();byClass('sw-choice')[0].click();typeIt();eq(first('sw-paragraph').textContent,A.reviewText(s),'ordered scene');first('sw-back').click();eq(R.getState().screen,'hub','abandoned');eq(state.points,xp,'no XP');eq(state.coins,coins,'no coins');eq(eggs.length,eg,'no egg');
 return report;
}
console.log(runTests(files));
