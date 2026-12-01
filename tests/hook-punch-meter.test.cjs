/* Node-only regression suite using a simulated DOM and actual router. Run: node tests/hook-punch-meter.test.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const paths=["js/forge-typing.js","js/missions-data.js","js/hook-workshop-data.js","js/forge-hook.js","js/slice-app.js","index.html","js/hook-punch-meter.css"];
const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
function runTests(files){
 const report={combinations:0,alternateFlows:0,uiScenes:0,missionRuns:0,replays:0,abandoned:0,assertions:0};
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
 new Function(...Object.keys(args),['js/forge-typing.js','js/missions-data.js','js/hook-workshop-data.js','js/forge-hook.js','js/slice-app.js'].map(p=>files[p]).join('\n'))(...Object.values(args));
 const A=window.ForgeHook,R=window.SliceApp;
 const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>all(c,p))];
 const byClass=c=>all(app,n=>n.className.split(' ').includes(c));
 const first=c=>{const n=byClass(c)[0];check(n,'missing '+c);return n;};
 const typeIt=()=>{const ta=byClass('gt-input')[0];if(!ta)return;const ref=first('gt-reference').textContent.replace(/␣/g,' ');const before=ta.value;ta.value=before+'#';ta.listeners.input({inputType:'insertText'});check(first('gt-feedback').textContent.includes('Expected'),'immediate mismatch');ta.value=before;ta.listeners.input({inputType:'deleteContentBackward'});for(const c of ref.slice(before.length)){ta.value+=c;ta.listeners.input({inputType:'insertText'});}eq(byClass('gt-input').length,0,'exact typing commits');};
 eq(A.missions.length,6,'mission count');eq(A.missions.map(m=>m.id).join(','),'hook-crash-test,hook-mission-2,hook-mission-3,hook-mission-4,hook-mission-5,hook-mission-6','mission IDs');
 for(const m of A.missions){eq(m.sets.length,6,'scene count');for(const sc of m.sets){
  eq(sc.rows.length,6,'role count');
  eq(A.evaluate(sc,[1,1,1,1,1,1],false,Array(6).fill(false)).score,0,'unattempted meter zero');
  eq(A.evaluate(sc,[1,1,1,1,1,1],true,Array(6).fill(false)).score,0,'unattempted alternate flow zero');
  for(const q of [0,1,2]){const a=Array(6).fill(q),mask=Array(6).fill(false);let previous=0;for(let j=0;j<6;j++){mask[j]=true;const score=A.evaluate(sc,a,false,mask).score;check(score>previous,'first choices add punch '+sc.title);previous=score;}eq(previous,A.evaluate(sc,a).score,'final score unchanged');}
  let min=100,max=0,passed=0,excellent=0;
  for(let n=0;n<729;n++){const a=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3),r=A.evaluate(sc,a);check(Number.isInteger(r.score)&&r.score>=0&&r.score<=100&&r.passages.length===6&&r.passages.every(Boolean),'invalid score or passage '+sc.title);min=Math.min(min,r.score);max=Math.max(max,r.score);passed+=r.score>=A.PASS;excellent+=r.score>=A.PARAGON;report.combinations++;
   if(['The town without sound','The locked attic'].includes(sc.title)){const alt=A.evaluate(sc,a,true);check(alt.score>=0&&alt.score<=100&&alt.flowOrder.join()==='0,1,3,2,4,5','invalid flow');report.alternateFlows++;}}
  check(min<A.PASS&&max>=A.PARAGON&&passed>50&&excellent>2,'insufficient score range '+sc.title);eq(new Set(sc.rows.flatMap(r=>r.choices)).size,18,'duplicate passages '+sc.title);
 }}
 const ix=files['index.html'];check(ix.indexOf('js/hook-workshop-data.js?v=20261201punch')<ix.indexOf('js/forge-hook.js?v=20261202stages')&&ix.includes('js/hook-punch-meter.css?v=20261201punch'),'load order');
 function open(m){R.enter('hook');const starts=all(app,n=>n.tagName==='button'&&/^(Start mission|Play again|Resume mission) →$/.test(n.textContent));eq(starts.length,6,'hub cards');starts[m].click();return R.getState().session;}
 function runMission(m,quality,expectedXp,expectedCoins){
  const initialXp=state.points,initialCoins=state.coins,initialEggs=eggs.length,initialHistory=hist.length;
  let s=open(m);eq(s.missionId,A.missions[m].id,'hub mission');
  for(let k=0;k<6;k++){
   eq(s.screenIndex,k,'scene navigation');eq(first('hp-finish').disabled,true,'prefill must not complete');eq(byClass('hp-tab').length,6,'six tabs');eq(byClass('hp-grey').length,6,'unattempted dots');eq(first('hp-meter').getAttribute('aria-valuenow'),'0','scene starts at zero');eq(byClass('hp-picked').length,0,'no preselected choice');eq(byClass('hp-active-text').length,0,'no highlight before selection');eq(first('hp-paragraph').textContent,'','blank paragraph on scene start');eq(s.answers.every(a=>a===null),true,'no hidden default passages');
   const sc=A.missions[m].sets[k],bank=s.bank;eq(first('hp-paragraph').textContent,A.reviewText(s),'paragraph initial');
   for(let j=0;j<6;j++){byClass('hp-tab')[j].click();eq(s.active,j,'tab switch');eq(byClass('hp-active-text').length,0,'unattempted tab has no active passage');eq(first('hp-paragraph').textContent,sc.rows.slice(0,j).map(r=>r.choices[0]).join(' '),'switching tab reveals no unchosen text');const before=A.evaluate(sc,s.answers,s.alternateFlow,s.attempted).score;byClass('hp-choice').find(b=>b.textContent===sc.rows[j].choices[0]).click();typeIt();eq(s.attempted[j],true,'attempt set');eq(byClass('hp-active-text').length,1,'chosen passage highlighted');eq(byClass('hp-active-text')[0].textContent,sc.rows[j].choices[0],'only selected passage highlighted');eq(first('hp-paragraph').textContent,sc.rows.slice(0,j+1).map(r=>r.choices[0]).join(' '),'only student choices appear');eq(s.delta,A.evaluate(sc,s.answers,s.alternateFlow,s.attempted).score-before,'signed delta');check(s.delta>0,'first choice gains punch');eq(first('hp-meter').getAttribute('aria-valuenow'),String(A.evaluate(sc,s.answers,s.alternateFlow,s.attempted).score),'display tracks earned score');eq(s.bank,bank,'revision no bank change');eq(s.wrongChecks,0,'revision wrong checks');eq(first('hp-paragraph').textContent,A.reviewText(s),'live text');}
   eq(first('hp-finish').disabled,true,'weak cannot forge');
   for(let j=0;j<6;j++){byClass('hp-tab')[j].click();byClass('hp-choice').find(b=>b.textContent===sc.rows[j].choices[quality]).click();typeIt();}
   eq(s.bank,bank,'no revision coin loss');
   if(['The town without sound','The locked attic'].includes(sc.title)){byClass('hp-tab')[2].click();const flow=first('hp-flow');eq(flow.hidden,false,'flow visible');const score=A.evaluate(sc,s.answers,false).score;flow.click();eq(s.alternateFlow,true,'flow switched');eq(first('hp-paragraph').textContent,A.reviewText(s),'flow live text');eq(s.delta,A.evaluate(sc,s.answers,true).score-score,'flow delta');flow.click();eq(s.alternateFlow,false,'flow reset');}
   else{eq(first('hp-flow').hidden,true,'flow hidden');}
   eq(first('hp-finish').disabled,false,'qualifying button enabled');first('hp-finish').click();eq(s.cleared,k+1,'clear');
   const accepted=s.bank;eq(A.checkSet(s),'passed','duplicate check');eq(s.bank,accepted,'no duplicate scene reward');
   if(k%2===0){first('hp-finish').click();eq(R.getState().screen,'forge','next scene');}
   else{
     const stage=(k+1)/2;eq(R.getState().screen,'shop','checkpoint shop');const shop=shops.at(-1);
     eq(shop.stage,stage,'shop stage');eq(shop.duration,stage===3?90000:60000,'shop duration');
     check(shop.reward&&shop.reward.name,'forge perk');check(shop.coinsEarned>0,'checkpoint coin payment');check(shop.literacyXp>0,'checkpoint XP payment');
     const paidX=state.points,paidC=state.coins;
     s=open(m);eq(R.getState().screen,'shop','resume pending shop');eq(state.points,paidX,'no duplicate XP');eq(state.coins,paidC,'no duplicate coins');
     shops.at(-1).onLaunch({items:['cadet']});eq(R.getState().screen,'fight','fight');
     const a=battles.at(-1);eq(a.battleStage,stage,'battle stage');eq(a.duration,stage===3?90000:60000,'battle time');eq(a.forgeStrand,'hook','forge trait');
     R.onArcadeFinished({...a,battleStage:99},{score:20,xpEarned:10,survived:true});eq(R.getState().screen,'fight','reject stale result');
     R.onArcadeFinished(a,{score:20,xpEarned:10,survived:stage!==2});eq(R.getState().screen,'results','results');R.onArcadeFinished(a,{score:20,xpEarned:10,survived:true});eq(state.points,paidX,'no duplicate result reward');
     if(stage<3){s=open(m);eq(R.getState().screen,'forge','resume next pair');eq(s.screenIndex,k+1,'correct next scene');eq(s.battlesCompleted,stage,'battle count persisted');}
     else{eq(R.loadV2().missions[s.missionId].complete,true,'mission persisted');eq(state.forgeCheckpoints[s.missionId],undefined,'completed checkpoint cleared');}
   }
   report.uiScenes++;
  }
  eq(R.getState().screen,'results','final results');eq(state.points-initialXp,expectedXp,'XP payout');eq(state.coins-initialCoins,expectedCoins,'coin payout');eq(eggs.length-initialEggs,1,'egg queue once');eq(eggs.at(-1),'hook','egg strand');eq(hist.length-initialHistory,1,'history');
  report.missionRuns++;
 }
 for(let i=0;i<6;i++){const lvl=A.missions[i].level;runMission(i,2,1000*(lvl===3?2:lvl===2?1.5:1),100);}
 runMission(0,1,150,21);report.replays++;
 const before=state.points,coins=state.coins,eggCount=eggs.length,abandoned=open(1);const sc=A.missions[1].sets[0];byClass('hp-tab')[5].click();byClass('hp-choice').find(b=>b.textContent===sc.rows[5].choices[2]).click();typeIt();eq(first('hp-paragraph').textContent,sc.rows[5].choices[2],'out-of-order first selection only');byClass('hp-tab')[0].click();byClass('hp-choice').find(b=>b.textContent===sc.rows[0].choices[1]).click();typeIt();eq(first('hp-paragraph').textContent,sc.rows[0].choices[1]+' '+sc.rows[5].choices[2],'out-of-order choices assemble by role');byClass('hp-choice').find(b=>b.textContent===sc.rows[0].choices[2]).click();typeIt();eq(first('hp-paragraph').textContent,sc.rows[0].choices[2]+' '+sc.rows[5].choices[2],'revision replaces not duplicates');byClass('hp-choice')[0].click();typeIt();first('hp-back').click();eq(R.getState().screen,'hub','abandon route');eq(state.points,before,'abandon no XP');eq(state.coins,coins,'abandon no coins');eq(eggs.length,eggCount,'abandon no egg');eq(abandoned.done,false,'abandon not complete');report.abandoned++;
 return report;
}
console.log(runTests(files));
