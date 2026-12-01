/* Dialogue workshop regression: node tests/dialogue-workshop.test.cjs */
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const paths=["js/forge-typing.js","js/missions-data.js","js/dialogue-workshop-data.js","js/forge-dialogue.js","js/slice-app.js","index.html","js/dialogue-workshop.css"];
const files=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
function runTests(files){
 const report={scenes:0,alternatives:0,slots:0,combinations:0,uiScenes:0,missionRuns:0,replays:0,assertions:0};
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
 new Function(...Object.keys(args),['js/forge-typing.js','js/missions-data.js','js/dialogue-workshop-data.js','js/forge-dialogue.js','js/slice-app.js'].map(p=>files[p]).join('\n'))(...Object.values(args));
 const A=window.ForgeDialogue,R=window.SliceApp;
 const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>all(c,p))];
 const byClass=c=>all(app,n=>n.className.split(' ').includes(c));
 const first=c=>{const n=byClass(c)[0];check(n,'missing '+c);return n;};
 const typeIt=()=>{const ta=first('gt-input'),ref=first('gt-reference').textContent.replace(/␣/g,' ');ta.value='#';ta.listeners.input({inputType:'insertText'});check(first('gt-feedback').textContent.includes('Expected'),'immediate mismatch');ta.value='';ta.listeners.input({inputType:'deleteContentBackward'});for(const c of ref){ta.value+=c;ta.listeners.input({inputType:'insertText'});}eq(byClass('gt-input').length,0,'exact typing commits');};

 eq(A.missions.length,6,'six missions');
 eq(A.missions.map(m=>m.id).join(','),'dialogue-first-contact-quips,dialogue-mission-2,dialogue-mission-3,dialogue-mission-4,dialogue-mission-5,dialogue-mission-6','stable IDs');
 for(const [mi,m] of A.missions.entries()){
  eq(m.screens.length,6,'six scenes');
  const s=A.startSession(m);
  for(const [si,scene] of m.screens.entries()){
   eq(scene.turns.length,3,'three turns');report.scenes++;
   eq(A.evaluate(s).accuracy,0,'starts at zero');eq(A.reviewText(s),'','no prewritten conversation');eq(A.checkSet(s),'incomplete','not complete');
   for(const [i,turn] of scene.turns.entries()){
    eq(turn.choices.length,mi<3?1:3,'choice count');
    eq(new Set(turn.choices.map(c=>c.text)).size,turn.choices.length,'unique alternatives');
    for(const [j,c] of turn.choices.entries()){
     check(!/\.{2,}|[?!]{2,}/.test(c.text),'duplicate punctuation '+c.text);
     A.choose(s,i,j);const t=A.template(s,i);
     check(t.slots.length>=4,'punctuation slots');
     eq(t.slots.some(a=>a.kind==='paragraph'),mi>=4&&i>0&&turn.speaker!==scene.turns[i-1].speaker,'paragraph lesson');
     eq(t.slots.some(a=>a.kind==='case'),mi>=2,'capitalisation progression');
     for(const [k,a] of t.slots.entries()){
      check(a.options.includes(a.expected),'answer present');
      const wrong=a.options.find(v=>v!==a.expected);A.setAnswer(s,i,k,wrong);eq(A.assembledTurn(s,i),null,'incorrect not accepted');
      A.setAnswer(s,i,k,a.expected);report.slots++;
     }
     eq(A.assembledTurn(s,i),null,'untyped turn not accepted');A.typeTurn(s,i,A.punctuationText(s,i));const line=A.assembledTurn(s,i);check(line,'complete line');
     eq(line.replace(/[“”]/g,'"'),c.text,'reconstruction exact');
     report.alternatives++;
    }
   }
   if(mi>=3){
    for(let n=0;n<27;n++){const choices=[n%3,Math.floor(n/3)%3,Math.floor(n/9)%3];for(let i=0;i<3;i++){A.choose(s,i,choices[i]);const t=A.template(s,i);t.slots.forEach((a,k)=>A.setAnswer(s,i,k,a.expected));A.typeTurn(s,i,A.punctuationText(s,i));}const r=A.evaluate(s);eq(r.accuracy,100,'all punctuation correct');eq(r.craft,Math.round(choices.reduce((sum,j,i)=>sum+scene.turns[i].choices[j].quality,0)/3),'independent craft');eq(A.reviewText(s).split('\n\n').length,3,'paragraphs');report.combinations++;}
    for(let i=0;i<3;i++){A.choose(s,i,0);A.template(s,i).slots.forEach((a,k)=>A.setAnswer(s,i,k,a.expected));A.typeTurn(s,i,A.punctuationText(s,i));}eq(A.checkSet(s),'improve','weak craft revise');eq(s.bank,si*18,'no penalty');
    for(let i=0;i<3;i++){A.choose(s,i,2);A.template(s,i).slots.forEach((a,k)=>A.setAnswer(s,i,k,a.expected));A.typeTurn(s,i,A.punctuationText(s,i));}
   }
   eq(A.checkSet(s),'passed','accept');eq(s.cleared,si+1,'clear count');const bank=s.bank;eq(A.checkSet(s),'passed','duplicate check');eq(s.bank,bank,'no double award');if(si<5)eq(A.nextSet(s),true,'next set');
  }
  eq(A.finish(s),true,'finish');eq(s.budget,100,'paragon budget');eq(A.finish(s),false,'no duplicate finish');
 }
 const ix=files['index.html'];check(ix.indexOf('js/dialogue-workshop-data.js?v=20261201workshop')<ix.indexOf('js/forge-dialogue.js?v=20261202stages')&&ix.includes('js/dialogue-workshop.css?v=20261201workshop'),'asset order');
 function open(m){R.enter('dialogue');const starts=all(app,n=>n.tagName==='button'&&/^(Start mission|Play again|Resume mission) →$/.test(n.textContent));eq(starts.length,6,'hub cards');starts[m].click();return R.getState().session;}
 function runMission(m,q,expectedXp,expectedCoins){
  const xp=state.points,coins=state.coins,eggCount=eggs.length,history=hist.length;
  let s=open(m);eq(s.missionId,A.missions[m].id,'mission router');
  for(let k=0;k<6;k++){
   eq(first('dw-accuracy').textContent,'0%','zero meter');eq(byClass('dw-empty').length,1,'empty conversation');eq(first('dw-finish').disabled,true,'cannot forge yet');
   for(let j=0;j<3;j++){
    byClass('dw-tab')[j].click();eq(s.active,j,'switch turns');
    if(m>=3){const ix=s.picks[j].order.indexOf(q);byClass('dw-choice')[ix].click();eq(s.picks[j].choice,q,'choose content');}
    const t=A.template(s,j);
    for(const [z,a] of t.slots.entries()){
     byClass('dw-gap')[z].click();const wrong=a.options.find(v=>v!==a.expected);byClass('dw-mark').find(b=>b.textContent===wrong).click();eq(byClass('dw-wrong').length,1,'visible wrong mark');eq(A.assembledTurn(s,j),null,'no unfinished turn');eq(s.wrongChecks,0,'no penalty');
     byClass('dw-gap')[z].click();byClass('dw-mark').find(b=>b.textContent===a.expected).click();if(z===t.slots.length-1)typeIt();
    }
    eq(byClass('dw-wrong').length,0,'revision correct');eq(A.reviewText(s).split('\n\n').length,j+1,'live conversation grows');
   }
   eq(first('dw-accuracy').textContent,'100%','completed punctuation');
   eq(first('dw-finish').disabled,false,'can forge');first('dw-finish').click();eq(s.cleared,k+1,'clear');
   const accepted=s.bank;eq(A.checkSet(s),'passed','duplicate check');eq(s.bank,accepted,'no duplicate scene reward');
   if(k%2===0){first('dw-finish').click();eq(R.getState().screen,'forge','next scene');}
   else{
     const stage=(k+1)/2;eq(R.getState().screen,'shop','checkpoint shop');const shop=shops.at(-1);
     eq(shop.stage,stage,'shop stage');eq(shop.duration,stage===3?90000:60000,'shop duration');
     check(shop.reward&&shop.reward.name,'forge perk');check(shop.coinsEarned>0,'checkpoint coin payment');check(shop.literacyXp>0,'checkpoint XP payment');
     const paidX=state.points,paidC=state.coins;
     s=open(m);eq(R.getState().screen,'shop','resume pending shop');eq(state.points,paidX,'no duplicate XP');eq(state.coins,paidC,'no duplicate coins');
     shops.at(-1).onLaunch({items:['cadet']});eq(R.getState().screen,'fight','fight');
     const a=battles.at(-1);eq(a.battleStage,stage,'battle stage');eq(a.duration,stage===3?90000:60000,'battle time');eq(a.forgeStrand,'dialogue','forge trait');
     R.onArcadeFinished({...a,battleStage:99},{score:20,xpEarned:10,survived:true});eq(R.getState().screen,'fight','reject stale result');
     R.onArcadeFinished(a,{score:20,xpEarned:10,survived:stage!==2});eq(R.getState().screen,'results','results');R.onArcadeFinished(a,{score:20,xpEarned:10,survived:true});eq(state.points,paidX,'no duplicate result reward');
     if(stage<3){s=open(m);eq(R.getState().screen,'forge','resume next pair');eq(s.screenIndex,k+1,'correct next scene');eq(s.battlesCompleted,stage,'battle count persisted');}
     else{eq(R.loadV2().missions[s.missionId].complete,true,'mission persisted');eq(state.forgeCheckpoints[s.missionId],undefined,'completed checkpoint cleared');}
   }
   report.uiScenes++;
  }
  eq(R.getState().screen,'results','final results');eq(state.points-xp,expectedXp,'XP payout');eq(state.coins-coins,expectedCoins,'coins');eq(eggs.length-eggCount,1,'egg queue');eq(eggs.at(-1),'dialogue','egg strand');eq(hist.length-history,1,'history');
  report.missionRuns++;
 }
 for(let i=0;i<6;i++){const lvl=A.missions[i].level;runMission(i,2,1000*(lvl===3?2:lvl===2?1.5:1),100);}
 runMission(3,1,225,21);report.replays++;
 const xp=state.points,coins=state.coins,eg=eggs.length;open(0);first('dw-mark').click();first('dw-back').click();eq(R.getState().screen,'hub','abandon route');eq(state.points,xp,'abandon XP');eq(state.coins,coins,'abandon coins');eq(eggs.length,eg,'abandon egg');
 return report;
}
console.log(runTests(files));
