const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(path.resolve(__dirname,'..'),p),'utf8'),html=read('index.html');
let assertions=0;function eq(a,b,m){assert.equal(a,b,m);assertions++;}function ok(a,m){assert.ok(a,m);assertions++;}
const w={};new Function('window',read('js/forge-typing.js'))(w);
const code=html.slice(html.indexOf('function sentenceCheckpoints()'),html.indexOf('function renderForge()'))+
html.slice(html.indexOf('function lockTyping()'),html.indexOf('/* --------------------- MY STORIES GALLERY'));
const stories=[1,2,3].map(level=>({id:'story'+level,title:'Test '+level,level,topic:'sport',sentences:Array.from({length:5},(_,i)=>({text:'Granny ran '+i+'.',slots:[{role:'verb',options:[{text:'ran',correct:true},{text:'run'}]}]}))}));
const state={points:0,coins:0,totalXpEarned:0,completed:{},paragraphs:[],armouryV2:{equipped:{}}};
let saved,shops=[],runs=[],history=[],eggs=[],renders=0,failLaunch=false;
const app={innerHTML:'',appendChild(){}},el=(tag,attrs,...children)=>({tag,attrs,children,appendChild(){}});
w.LoadoutShop={ITEMS:[{id:'cadet',cost:0},{id:'ammo',cost:25}],emptyLoadout:()=>({items:['cadet']}),render:(_,o)=>shops.push(o),toArcadeFlags:()=>({})};w.forgeRewardFor=()=>({name:'Precision Slugs'});
const args={window:w,state,STORIES:stories,shuffle:a=>a.slice(),correctSentenceText:s=>s.text,renderForge:()=>renders++,saveState:()=>saved=JSON.stringify(state),syncShipUnlocks:()=>{},hasStreakUnlock:()=>false,todayStr:()=> '2026-12-2',$:()=>app,el,topbar:()=>({}),forgeHomeRow:()=>({}),stat:()=>({}),render:()=>{},startArcade:o=>{if(failLaunch)throw Error('test');runs.push(o);},endArcade:()=>{},toast:()=>{},queueCritterForTheme:t=>eggs.push(t),bumpDailyStreak:()=>{},checkStreakUnlocks:()=>{},awardBadge:()=>{},pushHistory:h=>history.push(h),checkBadges:()=>{},drainPendingShipUnlock:()=>null,celebrateShipUnlock:()=>{},DEV_MODE:false};
const api=new Function(...Object.keys(args),'let forge=null;'+code+';return {startForge,lockTyping,finishStory,sentenceBattleFinished,get:()=>forge,leave:()=>{forge=null;}};')(...Object.values(args));
function restore(id){api.leave();Object.assign(state,JSON.parse(saved));api.startForge(id);}
function completeSentence(){const f=api.get(),i=f.index;f.sentenceCorrect[i]=true;f.sentencePerfect[i]=true;f.typed[i]=f.story.sentences[i].text;api.lockTyping();}
function run(story,replay,daily=false){
 const xp=state.points,coins=state.coins,egg=eggs.length,hist=history.length;
 api.startForge(story.id);let f=api.get();
 for(let stage=1;stage<=3;stage++){
  const n=stage===3?1:2;for(let i=0;i<n;i++)completeSentence();
  f=api.get();eq(f.battleStage,stage,'stage');eq(shops.at(-1).duration,stage===3?90000:60000,'shop duration');eq(f.typedComplete.filter(Boolean).length,stage===3?5:stage*2,'sentence count');
  const beforeXp=state.points,beforeCoins=state.coins;
  restore(story.id);eq(state.points,beforeXp,'restore no duplicate XP');eq(state.coins,beforeCoins,'restore no duplicate coins');eq(api.get().battleStage,stage);
  if(stage===1&&state.coins>=25){failLaunch=true;shops.at(-1).onLaunch({items:['cadet','ammo']});failLaunch=false;eq(state.coins,beforeCoins,'failed launch refunded');}
  shops.at(-1).onLaunch({items:['cadet']});const a=runs.at(-1);eq(a.duration,stage===3?90000:60000,'arcade duration');eq(a.battleStage,stage,'arcade stage');eq(a.forgeStrand,'sentence');
  const meta={score:1,xpEarned:0,battleCoins:0,magnetBonus:0,survived:stage!==2};api.sentenceBattleFinished(a,meta);api.sentenceBattleFinished(a,meta);
  if(stage<3){restore(story.id);eq(api.get().index,stage*2,'resume next sentence');eq(api.get().battlesCompleted,stage,'saved battle count');}
  else eq(state.sentenceCheckpoints[story.id],undefined,'completed checkpoint cleared');
 }
 const base=Math.round(1000*(story.level===1?1:story.level===2?1.5:2)),expected=Math.round(base*(replay&&!daily?.25:1))*(daily?2:1);
 eq(state.points-xp,expected,'total literacy XP');eq(state.coins-coins,replay?25:100,'total literacy coins');eq(eggs.length-egg,1,'egg queue once');eq(history.length-hist,1,'history once');eq(state.paragraphs[0].text,story.sentences.map(s=>s.text).join(' '),'paragraph stored');
}
for(const story of stories)run(story,false);
run(stories[0],true);state.dailyQuest={storyId:stories[0].id,date:'2026-12-2',claimed:false};run(stories[0],true,true);eq(state.dailyQuest.claimed,true,'daily reward claimed');
// Confirm the actual production battle cap and difficulty functions.
const difficulty=html.slice(html.indexOf('function arcEnemyDifficulty('),html.indexOf('function makeAlien('));
const D=new Function('arcade',difficulty+';return arcEnemyDifficulty;')(null);
const d1=D({battleStage:1,fromLevel:1}),d3=D({battleStage:3,fromLevel:1});ok(d3.hp>d1.hp&&d3.speed>d1.speed&&d3.pressure<d1.pressure,'difficulty escalation');
const preview=html.slice(html.indexOf('function previewXp('),html.indexOf('/** Parallax backdrop',html.indexOf('function previewXp(')));
for(let level=1;level<=3;level++){let total=0;for(let stage=1;stage<=3;stage++)total+=new Function('arcade',preview+';return previewXp(100000);')({fromLevel:level,battleStage:stage});eq(total,[100,125,150][level-1],'battle XP cap conserved');}
console.log({assertions,stories:5,battles:runs.length,sentenceCheckpoint:true});
