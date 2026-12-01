/* Dialogue Forge: construct, punctuate and revise real conversations. */
(function(global){
'use strict';
const missions=global.DIALOGUE_WORKSHOP_DATA;
missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
const PASS=75,PARAGON=90;
const marks=['“','”',',','.','?','!'];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function tokenize(text,mi,needsBreak){
 const tokens=[],slots=[];let inSpeech=false,buffer='';
 const flush=()=>{if(buffer){tokens.push({text:buffer});buffer='';}};
 const add=(expected,kind,options)=>{flush();const i=slots.length;slots.push({expected,kind,options});tokens.push({slot:i});};
 if(needsBreak)add('New paragraph','paragraph',['New paragraph','Same paragraph']);
 for(let i=0;i<text.length;i++){
  const ch=text[i];
  if(ch==='"'){add(inSpeech?'”':'“','mark',marks);inSpeech=!inSpeech;continue;}
  if(/[,.?!]/.test(ch)){add(ch,'mark',marks);continue;}
  // In the advanced missions edit capitalisation at speech and sentence boundaries.
  if(mi>=2&&/[a-zA-Z]/.test(ch)&& (i===0||/[".?!]\s*$/.test(text.slice(0,i)))){
   add(ch,'case',[ch.toUpperCase(),ch.toLowerCase()]);continue;
  }
  buffer+=ch;
 }
 flush();if(inSpeech)throw Error('Unclosed quotation: '+text);
 return {tokens,slots};
}
function current(s){return s.screens[s.screenIndex];}
function template(s,i){const p=s.picks[i];if(p.choice===null)return null;const turn=current(s).turns[i];return tokenize(turn.choices[p.choice].text,s.missionIndex,s.missionIndex>=4&&i>0&&turn.speaker!==current(s).turns[i-1].speaker);}
function reset(s){s.active=0;s.cursor=0;s.screenPassed=false;s.picks=current(s).turns.map(t=>({choice:t.choices.length===1?0:null,answers:[],typed:'',verified:false,order:shuffle(t.choices.map((_,i)=>i))}));}
function startSession(m=missions[0]){const s={missionId:m.id,missionIndex:missions.indexOf(m),screens:m.screens,screenIndex:0,cleared:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,budget:0,done:false,rewardId:m.reward,acceptedScores:[]};reset(s);return s;}
function choose(s,i,j){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(j)||!current(s).turns[i]?.choices[j])return false;const p=s.picks[i];if(p.choice!==j){p.choice=j;p.answers=[];p.typed='';p.verified=false;}s.active=i;s.cursor=Math.max(0,template(s,i).slots.findIndex((a,k)=>p.answers[k]!==a.expected));return true;}
function setAnswer(s,i,k,value){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(k))return false;const t=template(s,i);if(!t?.slots[k]?.options.includes(value))return false;const p=s.picks[i];if(p.answers[k]!==value){p.typed='';p.verified=false;}p.answers[k]=value;s.active=i;s.cursor=k;if(value===t.slots[k].expected){const next=t.slots.findIndex((a,j)=>j>k&&p.answers[j]!==a.expected);const earlier=t.slots.findIndex((a,j)=>p.answers[j]!==a.expected);s.cursor=next>=0?next:earlier>=0?earlier:k;}return true;}
function turnResult(s,i){const p=s.picks[i],t=template(s,i);if(!t)return {fraction:0,complete:false,quality:0};const correct=t.slots.filter((a,k)=>p.answers[k]===a.expected).length;return {fraction:correct/t.slots.length,complete:correct===t.slots.length,quality:current(s).turns[i].choices[p.choice].quality};}
function evaluate(s){const results=s.picks.map((_,i)=>turnResult(s,i));return {accuracy:Math.round(results.reduce((n,r)=>n+r.fraction,0)/results.length*100),craft:Math.round(results.reduce((n,r)=>n+r.quality,0)/results.length),complete:results.every((r,i)=>r.complete&&s.picks[i].verified),results};}
function punctuationText(s,i){if(!turnResult(s,i).complete)return null;const t=template(s,i);return t.tokens.map(x=>x.slot===undefined?x.text:t.slots[x.slot].kind==='paragraph'?'':s.picks[i].answers[x.slot]).join('');}
function assembledTurn(s,i){return s.picks[i].verified?punctuationText(s,i):null;}
function typeTurn(s,i,value){if(s.done||s.screenPassed||!turnResult(s,i).complete)return false;const p=s.picks[i],target=punctuationText(s,i);p.typed=global.ForgeTyping.constrain(p.typed,value,target);p.verified=global.ForgeTyping.inspect(p.typed,target).complete;return p.verified;}
function reviewText(s){return s.picks.map((_,i)=>assembledTurn(s,i)).filter(Boolean).join('\n\n');}
function checkSet(s){if(s.screenPassed||s.done)return 'passed';const r=evaluate(s);if(!r.complete)return 'incomplete';if(s.missionIndex>=3&&r.craft<PASS)return 'improve';s.screenPassed=true;s.cleared++;s.acceptedScores.push(r.craft);const excellent=s.missionIndex<3||r.craft>=PARAGON;s.firstTryFail=s.firstTryFail||!excellent;s.lastGain=excellent?18:14;s.bank+=s.lastGain;s.paragon=s.cleared===6&&!s.firstTryFail;s.budget=s.cleared===6?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;return 'passed';}
function nextSet(s){if(s.done||!s.screenPassed||s.screenIndex>=s.screens.length-1)return false;s.screenIndex++;reset(s);return true;}
function finish(s){if(s.done||!s.screenPassed||s.cleared!==s.screens.length)return false;s.done=true;return true;}
function calcBudget(s){return s.budget;}
function unpunctuated(text){return text.replace(/[".,?!]/g,'');}
function render(root,opts){
 const s=opts.session,doc=root.ownerDocument||global.document,m=missions[s.missionIndex],scene=current(s);
 const make=(tag,attrs={},...children)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onclick')n.addEventListener('click',v);else n.setAttribute(k,String(v));}for(const c of children.flat())if(c!=null)n.appendChild(typeof c==='string'?doc.createTextNode(c):c);return n;};
 const button=(text,cls,fn)=>make('button',{type:'button',class:cls,onclick:fn},text);
 root.classList.add('dialogue-workshop-root');root.replaceChildren();
 const wrap=make('section',{class:'dw-cockpit','aria-label':'Dialogue Forge workshop'});
 const heading=make('div',{},make('div',{class:'dw-kicker'},'DIALOGUE FORGE / '+m.title.toUpperCase()),make('h2',{},scene.title),make('p',{class:'dw-brief'},m.opener));
 const accuracy=make('strong',{class:'dw-accuracy'},'0%'),craft=make('strong',{class:'dw-craft'},'0%'),coins=make('strong',{class:'dw-coins'},'0');
 const stats=make('div',{class:'dw-stats','aria-live':'polite'},make('div',{},make('small',{},'PUNCTUATION'),accuracy),s.missionIndex>=3?make('div',{},make('small',{},'DIALOGUE CRAFT'),craft):null,make('div',{},make('small',{},'COINS'),coins));
 const home=button('⌂ Home','dw-home',opts.onHome||opts.onBack);
 wrap.appendChild(make('header',{class:'dw-header'},heading,make('div',{class:'dw-header-right'},home,stats)));
 const conversation=make('div',{class:'dw-conversation','aria-label':'Your conversation','aria-live':'polite'});
 wrap.appendChild(conversation);
 const tabs=make('div',{class:'dw-tabs'});wrap.appendChild(tabs);
 const work=make('div',{class:'dw-work'});wrap.appendChild(work);
 const tip=make('div',{class:'dw-tip',role:'status','aria-live':'polite'});wrap.appendChild(tip);
 const prev=button('← Previous','dw-nav',()=>switchTurn(s.active-1)),next=button('Next →','dw-nav',()=>switchTurn(s.active+1));
 const submit=button('Forge conversation','dw-finish',()=>{if(s.screenPassed){if(nextSet(s)){render(root,opts);return;}if(finish(s))opts.onComplete(s);return;}if(checkSet(s)==='passed'){if(opts.onCheckpoint&&s.cleared%2===0){if(s.cleared===6&&!finish(s))return;opts.onCheckpoint(s);return;}paint();}});
 wrap.appendChild(make('footer',{class:'dw-footer'},button('← Back','dw-back',opts.onBack),make('div',{class:'dw-nav-pair'},prev,next),submit));root.appendChild(wrap);
 function switchTurn(i){if(i<0||i>=s.picks.length)return;s.active=i;const t=template(s,i);s.cursor=t?Math.max(0,t.slots.findIndex((a,k)=>s.picks[i].answers[k]!==a.expected)):0;paint();}
 let typingController=null;
 function paint(focusTyping=false){typingController?.dispose();typingController=null;
  const r=evaluate(s),i=s.active,p=s.picks[i],turn=scene.turns[i],t=template(s,i);
  accuracy.textContent=r.accuracy+'%';craft.textContent=r.craft+'%';coins.textContent=String(s.cleared===6?s.budget:s.bank);
  const paragraphs=s.picks.map((_,j)=>{const text=assembledTurn(s,j);return text?make('p',{class:j===i?'dw-current':''},text):null;}).filter(Boolean);
  conversation.replaceChildren(...(paragraphs.length?paragraphs:[make('p',{class:'dw-empty'},'')]));
  tabs.replaceChildren(...scene.turns.map((x,j)=>{const b=button(x.speaker,'dw-tab'+(j===i?' dw-selected':''),()=>switchTurn(j));const status=s.picks[j].verified?'green':s.picks[j].answers.some(v=>v!=null)?'orange':'grey';b.setAttribute('aria-pressed',String(j===i));b.setAttribute('aria-label',x.speaker+', turn '+(j+1)+', '+(status==='green'?'complete':status==='orange'?'in progress':'not started'));b.appendChild(make('span',{class:'dw-dot dw-'+status}));return b;}));
  work.replaceChildren(make('h3',{},s.missionIndex<3?'Punctuate '+turn.speaker+'’s dialogue':'Choose and punctuate '+turn.speaker+'’s turn'));
  if(turn.choices.length>1){
   work.appendChild(make('p',{class:'dw-instruction'},turn.objective));
   const optsBox=make('div',{class:'dw-options'});for(const j of p.order){const b=button(unpunctuated(turn.choices[j].text),'dw-choice'+(p.choice===j?' dw-picked':''),()=>{choose(s,i,j);paint();});b.disabled=s.screenPassed;b.setAttribute('aria-pressed',String(p.choice===j));optsBox.appendChild(b);}work.appendChild(optsBox);
  }
  if(t){
   
   const editor=make('div',{class:'dw-editor','aria-label':'Dialogue punctuation editor'});
   for(const x of t.tokens){if(x.slot===undefined){editor.appendChild(doc.createTextNode(x.text));continue;}const k=x.slot,a=t.slots[k],v=p.answers[k];const b=button(v??(a.kind==='paragraph'?'¶':a.kind==='case'?'Aa':'·'),'dw-gap'+(k===s.cursor?' dw-gap-active':'')+(v!=null?(v===a.expected?' dw-correct':' dw-wrong'):'')+(a.kind==='paragraph'?' dw-break':''),()=>{s.cursor=k;paint();});b.disabled=s.screenPassed;b.setAttribute('aria-label',a.kind+' position '+(k+1)+(v==null?', blank':', '+v));editor.appendChild(b);}
   work.appendChild(editor);
   const a=t.slots[s.cursor]||t.slots[0],palette=make('div',{class:'dw-palette','aria-label':'Available punctuation or layout choices'});
   for(const v of a.options){const b=button(v,'dw-mark',()=>{setAnswer(s,i,s.cursor,v);paint(true);});b.disabled=s.screenPassed;b.setAttribute('aria-label',v==='“'?'Opening speech mark':v==='”'?'Closing speech mark':v);palette.appendChild(b);}work.appendChild(palette);
   if(r.results[i].complete&&!p.verified&&!s.screenPassed){work.replaceChildren();const host=make('div',{class:'gt-host'});work.appendChild(host);if(turn.choices.length>1){const change=button('Change choice','gt-change',()=>{p.typed='';p.choice=null;p.answers=[];p.verified=false;paint();});work.appendChild(change);}typingController=global.ForgeTyping.mount(host,{target:punctuationText(s,i),value:p.typed,onInput:value=>{p.typed=value;},onComplete:value=>{typeTurn(s,i,value);paint();}});if(focusTyping)typingController.focus();}
   const wrong=p.answers.some((v,k)=>v!=null&&v!==t.slots[k].expected);
   const hint=turn.hint||turn.choices[p.choice].tip;
   const expected=a.expected;
   const rule=a.kind==='paragraph'?'A different speaker normally starts a new paragraph.':a.kind==='case'?'Check whether this is a new sentence, a continuation or a proper name.':expected==='!'?'This line is intended as an emphatic exclamation.':hint;
   tip.textContent=s.screenPassed?'Granny’s tip: Conversation forged! +'+s.lastGain+' coins.':'Granny’s tip: '+(wrong?rule:turn.choices.length>1?turn.choices[p.choice].tip+' '+(r.results[i].complete?'':rule):rule);
  }else tip.textContent='Granny’s tip: '+turn.objective;
  if(!s.screenPassed&&r.complete&&s.missionIndex>=3&&r.craft<PASS)tip.textContent+=' Try a more purposeful choice to reach 75% dialogue craft.';
  prev.disabled=i===0;next.disabled=i===s.picks.length-1;submit.disabled=!s.screenPassed&&(!r.complete||(s.missionIndex>=3&&r.craft<PASS));
  submit.textContent=s.screenPassed?(s.cleared===s.screens.length?'Claim reward →':'Next conversation →'):'Forge conversation';
 }
 paint();
}
global.ForgeDialogue={missions,startSession,render,tokenize,template,choose,setAnswer,evaluate,punctuationText,typeTurn,assembledTurn,reviewText,checkSet,nextSet,finish,calcBudget,PASS,PARAGON};
})(window);
