/* Power Words regression: node tests/power-workshop.test.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const paths=["js/forge-typing.js","js/missions-data.js","js/power-workshop-data.js","js/forge-power.js","js/slice-app.js","index.html","js/power-workshop.css"];
const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
function runTests(files){
 const report={scenes:0,edits:0,alternatives:0,keepOriginal:0,combinations:0,uiScenes:0,missionRuns:0,replays:0,assertions:0};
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
 new Function(...Object.keys(args),['js/forge-typing.js','js/missions-data.js','js/power-workshop-data.js','js/forge-power.js','js/slice-app.js'].map(p=>files[p]).join('\n'))(...Object.values(args));
 const A=window.ForgePower,R=window.SliceApp;
 const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>all(c,p))];
 const byClass=c=>all(app,n=>n.className.split(' ').includes(c));
 const first=c=>{const n=byClass(c)[0];check(n,'missing '+c);return n;};
 const typeIt=()=>{const ta=byClass('gt-input')[0];if(!ta)return;const ref=first('gt-reference').textContent.replace(/␣/g,' ');const before=ta.value;ta.value=before+'#';ta.listeners.input({inputType:'insertText'});check(first('gt-feedback').textContent.includes('Expected'),'immediate mismatch');ta.value=before;ta.listeners.input({inputType:'deleteContentBackward'});for(const c of ref.slice(before.length)){ta.value+=c;ta.listeners.input({inputType:'insertText'});}eq(byClass('gt-input').length,0,'exact typing commits');};

 eq(A.missions.length,6,'six missions');eq(A.missions.map(m=>m.id).join(','),Array.from({length:6},(_,i)=>'power-mission-'+(i+1)).join(','),'mission IDs');
 for(const m of A.missions){eq(m.sets.length,6,'six scenes');const s=A.startSession(m);
  for(const [si,q] of m.sets.entries()){
   report.scenes++;eq(q.rows.length,6,'six edits');eq(q.parts.length,7,'text segments');eq(A.evaluate(s).score,0,'start score zero');eq(A.checkSet(s),'incomplete','unattempted incomplete');
   const expectedOriginal=q.rows.map((r,i)=>q.parts[i]+r.original).join('')+q.parts[6];eq(A.paragraph(s),expectedOriginal,'original visible');
   for(const [i,r] of q.rows.entries()){report.edits++;eq(new Set(r.options).size,3,'distinct choices');check(r.tip.length>5&&r.original.length>0,'authored hint');if(r.original===r.options[0])report.keepOriginal++;
    for(let j=0;j<3;j++){s.answers=Array(6).fill(null);A.choose(s,i,j,r.options[j]);eq(A.evaluate(s).score,Math.round(r.scores[j]/6),'earned score');eq(A.paragraph(s),q.rows.map((row,k)=>q.parts[k]+(i===k?r.options[j]:row.original)).join('')+q.parts[6],'surgical replacement');report.alternatives++;}
   }
   let passing=0,paragon=0;
   for(let n=0;n<729;n++){s.answers=Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3);const r=A.evaluate(s);eq(r.score,Math.round(q.rows.reduce((sum,row,i)=>sum+row.scores[s.answers[i]],0)/6),'combination score');check(!/\[[^\]]+\]|undefined|\s{2,}/.test(A.paragraph(s)),'assembled text valid');passing+=r.score>=A.PASS&&r.meaningSafe;paragon+=r.score>=A.PARAGON&&r.meaningSafe;report.combinations++;}
   check(passing>1&&paragon>0,'viable scores');
   s.answers=Array(6).fill(0);s.answers[0]=2;eq(A.evaluate(s).score,88,'high score with meaning error');eq(A.checkSet(s),'improve','high score cannot excuse a meaning error');s.answers=Array(6).fill(2);eq(A.checkSet(s),'improve','bad edits do not pass');eq(s.bank,si*18,'no coin penalty');
   for(let i=0;i<6;i++)A.choose(s,i,0,q.rows[i].options[0]);eq(A.evaluate(s).score,100,'best score');eq(A.checkSet(s),'passed','pass');eq(s.cleared,si+1,'clear once');const bank=s.bank;eq(A.checkSet(s),'passed','repeat check');eq(s.bank,bank,'no duplicate payout');if(si<5)eq(A.nextSet(s),true,'next scene');
  }eq(A.finish(s),true,'finish');eq(s.budget,100,'Paragon budget');eq(A.finish(s),false,'duplicate finish');
 }
 check(report.keepOriginal>=20,'restraint choices');
 const ix=files['index.html'];check(ix.indexOf('js/power-workshop-data.js?v=20261201workshop')<ix.indexOf('js/forge-power.js?v=20261202stages')&&ix.includes('js/power-workshop.css?v=20261201workshop'),'asset order');
 function open(m){R.enter('power');const starts=all(app,n=>n.tagName==='button'&&/^(Start mission|Play again|Resume mission) →$/.test(n.textContent));eq(starts.length,6,'hub cards');starts[m].click();return R.getState().session;}
 function runMission(m,replay,expectedXp,expectedCoins){
  const xp=state.points,coins=state.coins,eg=eggs.length,history=hist.length;let s=open(m);eq(s.missionId,A.missions[m].id,'router mission');
  for(let k=0;k<6;k++){
   eq(first('pw-meter').getAttribute('aria-valuenow'),'0','zero meter');eq(byClass('pw-grey').length,6,'grey dots');eq(byClass('pw-picked').length,0,'no preselected');eq(first('pw-paragraph').textContent,A.paragraph(s),'original text');eq(first('pw-finish').disabled,true,'initial lock');
   const q=A.getSet(s),bank=s.bank;
   for(let j=0;j<6;j++){byClass('pw-tab')[j].click();eq(s.active,j,'active tab');const clickChoice=x=>{byClass('pw-choice')[s.orders[j].indexOf(x)].click();typeIt();};clickChoice(2);eq(s.answers[j],2,'weak selected');eq(byClass('pw-red').length,1,'red dot');const before=A.evaluate(s).score;clickChoice(replay&&j<3&&q.rows[j].scores[1]>=50?1:0);eq(s.delta,A.evaluate(s).score-before,'delta');check(s.delta>0,'revision improves');eq(first('pw-paragraph').textContent,A.paragraph(s),'live paragraph');eq(s.bank,bank,'revision no cost');eq(s.wrongChecks,0,'no wrong check');}
   if(replay){for(let j=0;j<6&&A.evaluate(s).score>=90;j++){if(q.rows[j].scores[1]<50)continue;byClass('pw-tab')[j].click();byClass('pw-choice')[s.orders[j].indexOf(1)].click();typeIt();}if(A.evaluate(s).score<75){for(let j=0;j<6&&A.evaluate(s).score<75;j++){byClass('pw-tab')[j].click();byClass('pw-choice')[s.orders[j].indexOf(0)].click();typeIt();}}}
   eq(first('pw-finish').disabled,false,'can forge');first('pw-finish').click();eq(s.cleared,k+1,'clear');
   const accepted=s.bank;eq(A.checkSet(s),'passed','duplicate check');eq(s.bank,accepted,'no duplicate scene reward');
   if(k%2===0){first('pw-finish').click();eq(R.getState().screen,'forge','next scene');}
   else{
     const stage=(k+1)/2;eq(R.getState().screen,'shop','checkpoint shop');const shop=shops.at(-1);
     eq(shop.stage,stage,'shop stage');eq(shop.duration,stage===3?90000:60000,'shop duration');
     check(shop.reward&&shop.reward.name,'forge perk');check(shop.coinsEarned>0,'checkpoint coin payment');check(shop.literacyXp>0,'checkpoint XP payment');
     const paidX=state.points,paidC=state.coins;
     s=open(m);eq(R.getState().screen,'shop','resume pending shop');eq(state.points,paidX,'no duplicate XP');eq(state.coins,paidC,'no duplicate coins');
     shops.at(-1).onLaunch({items:['cadet']});eq(R.getState().screen,'fight','fight');
     const a=battles.at(-1);eq(a.battleStage,stage,'battle stage');eq(a.duration,stage===3?90000:60000,'battle time');eq(a.forgeStrand,'power','forge trait');
     R.onArcadeFinished({...a,battleStage:99},{score:20,xpEarned:10,survived:true});eq(R.getState().screen,'fight','reject stale result');
     R.onArcadeFinished(a,{score:20,xpEarned:10,survived:stage!==2});eq(R.getState().screen,'results','results');R.onArcadeFinished(a,{score:20,xpEarned:10,survived:true});eq(state.points,paidX,'no duplicate result reward');
     if(stage<3){s=open(m);eq(R.getState().screen,'forge','resume next pair');eq(s.screenIndex,k+1,'correct next scene');eq(s.battlesCompleted,stage,'battle count persisted');}
     else{eq(R.loadV2().missions[s.missionId].complete,true,'mission persisted');eq(state.forgeCheckpoints[s.missionId],undefined,'completed checkpoint cleared');}
   }
   report.uiScenes++;
  }
  eq(R.getState().screen,'results','final results');eq(state.points-xp,expectedXp,'XP payout');eq(state.coins-coins,expectedCoins,'coin payout');eq(eggs.length-eg,1,'egg queue');eq(eggs.at(-1),'power','egg strand');eq(hist.length-history,1,'history');
  report.missionRuns++;
 }
 for(let i=0;i<6;i++){const lvl=A.missions[i].level;runMission(i,false,1000*(lvl===3?2:lvl===2?1.5:1),100);}
 runMission(0,true,150,21);report.replays++;
 const xp=state.points,coins=state.coins,eg=eggs.length;open(0);first('pw-choice').click();first('pw-back').click();eq(R.getState().screen,'hub','abandoned');eq(state.points,xp,'no XP');eq(state.coins,coins,'no coins');eq(eggs.length,eg,'no egg');
 return report;
}
console.log(runTests(files));
