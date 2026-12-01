/* Fix-It Forge: locate errors in unmarked text, then repair them. */
(function(global){
'use strict';
const normalize=t=>t.replace(/\s+/g,' ').replace(/\s+([.,;!?])/g,'$1').trim();
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const missions=global.FIXIT_WORKSHOP_META.map((m,mi)=>({...m,sets:m.sets.map((meta,si)=>{
 const raw=global.FIXIT_WORKSHOP_RAW[mi][si],parts=[],errors=[];let last=0;
 for(const match of raw.matchAll(/\[([^\]]+)\]/g)){
  parts.push(raw.slice(last,match.index));last=match.index+match[0].length;
  const [fault,good,bad,tip]=match[1].split('|');
  const valid=good.split('~').map(v=>v==='∅'?'':v),distractors=bad.split('~').map(v=>v==='∅'?'':v);
  errors.push({fault,valid,choices:[...new Set([...valid,...distractors])],tip});
 }
 parts.push(raw.slice(last));
 if(errors.length!==5||errors.some(e=>!e.fault||!e.tip||!e.valid.length||e.valid.includes(e.fault)))throw Error('Invalid repair scene '+meta.title);
 return {...meta,parts,errors};
})}));
missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
function current(s){return global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];}
function reset(s){s.typed='';s.verified=false;const q=current(s);s.repairs=q.errors.map(()=>null);s.orders=q.errors.map(e=>shuffled(e.choices));s.active=null;s.selected=null;s.feedback='Read the paragraph. Select a word or phrase that needs repairing.';s.feedbackType='neutral';s.screenPassed=false;s.hintLevel=0;}
function startSession(m=missions[0]){const s={missionId:m.id,rewardId:'fixit',screenIndex:0,cleared:0,bank:0,budget:0,wrongChecks:0,firstTryFail:false,paragon:false,done:false,misidentifications:0,repairAttempts:0,wrongRepairs:0};reset(s);return s;}
function evaluate(s){const repaired=s.repairs.filter(v=>v!==null).length,total=s.repairs.length;return {repaired,total,score:Math.round(repaired/total*100),complete:repaired===total};}
function paragraph(s){const q=current(s);return normalize(q.errors.map((e,i)=>q.parts[i]+(s.repairs[i]===null?e.fault:s.repairs[i])).join('')+q.parts.at(-1));}
// Tokenise the assembled text without visually distinguishing unrepaired targets.
// All words remain individual, identical buttons, even in a multiword target.
function tokens(s){
 const q=current(s),segments=[];
 for(let i=0;i<q.errors.length;i++){
  segments.push({text:q.parts[i],error:null,repaired:false});
  segments.push({text:s.repairs[i]===null?q.errors[i].fault:s.repairs[i],error:i,repaired:s.repairs[i]!==null});
 }
 segments.push({text:q.parts.at(-1),error:null,repaired:false});
 let chars=[];
 for(const seg of segments)for(const ch of seg.text)chars.push({ch,error:seg.error,repaired:seg.repaired});
 let out=[];
 for(let i=0;i<chars.length;){
  if(/\s/.test(chars[i].ch)){i++;continue;}
  let j=i+1;while(j<chars.length&&!/\s/.test(chars[j].ch))j++;
  const a=chars.slice(i,j),text=a.map(c=>c.ch).join(''),target=a.find(c=>c.error!==null&&!c.repaired),fixed=a.some(c=>c.repaired);
  if(/^[.,;!?]+$/.test(text)&&out.length&& !target){out[out.length-1].text+=text;out[out.length-1].repaired||=fixed;}
  else out.push({text,error:target?target.error:null,repaired:fixed});
  i=j;
 }
 return out;
}
function select(s,k){
 if(s.done||s.screenPassed||!Number.isInteger(k))return false;
 const t=tokens(s)[k];if(!t)return false;s.selected=k;s.hintLevel=0;
 if(t.error===null){s.active=null;s.feedback=t.repaired?'Already repaired. Find another error.':'This part is fine. Keep reading.';s.feedbackType='neutral';if(!t.repaired)s.misidentifications++;return false;}
 s.active=t.error;s.feedback='Good spotting! Choose a repair for the selected text.';s.feedbackType='neutral';return true;
}
function repair(s,value){
 if(s.done||s.screenPassed||s.active===null||s.repairs[s.active]!==null)return false;
 const i=s.active,e=current(s).errors[i];if(!e.choices.includes(value))return false;s.repairAttempts++;
 if(!e.valid.includes(value)){s.wrongRepairs++;s.feedback='Not quite. '+e.tip;s.feedbackType='warning';return false;}
 s.repairs[i]=value;s.active=null;s.selected=null;s.hintLevel=0;s.feedback='Correct! '+e.tip;s.feedbackType='success';return true;
}
function hint(s){if(s.done||s.screenPassed)return false;const q=current(s),i=s.active!==null?s.active:s.repairs.findIndex(v=>v===null);if(i<0)return false;s.hintLevel++;s.feedback='Granny’s tip: '+q.errors[i].tip;s.feedbackType='neutral';return true;}
function typeParagraph(s,value){if(s.done||s.screenPassed||!evaluate(s).complete)return false;s.typed=global.ForgeTyping.constrain(s.typed,value,paragraph(s));s.verified=global.ForgeTyping.inspect(s.typed,paragraph(s)).complete;return s.verified;}
function checkSet(s){if(s.screenPassed||s.done)return 'passed';if(!evaluate(s).complete||!s.verified)return 'incomplete';s.screenPassed=true;s.cleared++;s.lastGain=18;s.bank+=18;s.paragon=s.cleared===6;s.budget=s.paragon?100:s.bank;return 'passed';}
function nextSet(s){if(!s.screenPassed||s.done||s.screenIndex>=5)return false;s.screenIndex++;reset(s);return true;}
function finish(s){if(!s.screenPassed||s.cleared!==6||s.done)return false;s.done=true;return true;}
function render(root,opts){
 const s=opts.session,doc=root.ownerDocument||global.document,q=current(s),m=global.SLICE_MISSIONS[s.missionId];
 const make=(tag,attrs={},...children)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onclick')n.addEventListener('click',v);else n.setAttribute(k,String(v));}for(const c of children.flat())if(c!=null)n.appendChild(typeof c==='string'?doc.createTextNode(c):c);return n;};
 const button=(text,cls,fn)=>make('button',{type:'button',class:cls,onclick:fn},text);
 root.classList.add('fixit-workshop-root');root.replaceChildren();
 const wrap=make('section',{class:'fw-cockpit','aria-label':'Fix-It Forge Error Hunter'});
 const heading=make('div',{class:'fw-heading'},make('div',{class:'fw-kicker'},'FIX-IT FORGE / '+m.title.toUpperCase()),make('h2',{},q.title),make('p',{class:'fw-brief'},q.brief));
 const count=make('strong',{class:'fw-count'},'0 / 5'),meter=make('div',{class:'fw-meter',role:'meter','aria-label':'Errors repaired','aria-valuemin':0,'aria-valuemax':5,'aria-valuenow':0}),fill=make('div',{class:'fw-fill'});meter.appendChild(fill);
 wrap.appendChild(make('header',{class:'fw-header'},heading,make('div',{class:'fw-right'},button('⌂ Home','fw-home',opts.onHome||opts.onBack),count,make('div',{class:'fw-meter-label'},'ERRORS REPAIRED'),meter)));
 const reading=make('div',{class:'fw-paragraph','aria-label':'Find errors in this paragraph'});wrap.appendChild(reading);
 const work=make('div',{class:'fw-work'}),status=make('h3',{class:'fw-status'}),selection=make('p',{class:'fw-selection'}),options=make('div',{class:'fw-options'}),feedback=make('div',{class:'fw-tip',role:'status','aria-live':'polite'});
 [status,selection,options,feedback].forEach(n=>work.appendChild(n));wrap.appendChild(work);
 const typingHost=make('div',{class:'gt-host'});work.appendChild(typingHost);let typingController=null;
 const hintButton=button('Granny’s hint','fw-hint',()=>{hint(s);paint();});
 const submit=button('Forge paragraph','fw-finish',()=>{if(s.screenPassed){if(nextSet(s)){render(root,opts);return;}if(finish(s))opts.onComplete(s);return;}if(checkSet(s)==='passed'){if(opts.onCheckpoint&&s.cleared%2===0){if(s.cleared===6&&!finish(s))return;opts.onCheckpoint(s);return;}paint();}});
 wrap.appendChild(make('footer',{class:'fw-footer'},button('← Back','fw-back',opts.onBack),hintButton,submit));root.appendChild(wrap);
 function paint(focusTyping=false){typingController?.dispose();typingController=null;typingHost.replaceChildren();
  const r=evaluate(s),active=s.active;count.textContent=r.repaired+' / '+r.total;meter.setAttribute('aria-valuenow',r.repaired);fill.style.width=r.score+'%';
  reading.replaceChildren(...tokens(s).flatMap((t,k)=>{
   const b=button(t.text,'fw-word'+(t.repaired?' fw-repaired':'')+(active!==null&&t.error===active||s.selected===k?' fw-selected':''),()=>{select(s,k);paint();});
   b.disabled=s.screenPassed;b.setAttribute('aria-pressed',String(active!==null&&t.error===active||s.selected===k));return k?[doc.createTextNode(' '),b]:[b];
  }));
  status.textContent=s.screenPassed?'Paragraph forged!':r.complete?(s.verified?'Paragraph ready!':'Type the repaired paragraph'):active===null?'Find an error':'Choose the repair';
  selection.textContent=active===null?'':'Selected: “'+q.errors[active].fault+'”';
  options.replaceChildren();
  if(active!==null&&!s.screenPassed){for(const value of s.orders[active])options.appendChild(button(value===''?'Delete these words':value,'fw-choice',()=>{repair(s,value);paint(true);}));}
  const isTyping=r.complete&&!s.verified&&!s.screenPassed;reading.hidden=isTyping;status.hidden=isTyping;selection.hidden=isTyping;options.hidden=isTyping;feedback.hidden=isTyping;if(isTyping){typingController=global.ForgeTyping.mount(typingHost,{target:paragraph(s),value:s.typed,onInput:value=>{s.typed=value;},onComplete:value=>{typeParagraph(s,value);paint();}});if(focusTyping)typingController.focus();}
  feedback.textContent=s.screenPassed?'Granny’s tip: All five errors repaired. +'+s.lastGain+' coins.':s.feedback;feedback.className='fw-tip fw-'+s.feedbackType;
  hintButton.disabled=r.complete||s.screenPassed;submit.disabled=!s.screenPassed&&(!r.complete||!s.verified);
  submit.textContent=s.screenPassed?(s.cleared===6?'Claim reward →':'Next paragraph →'):'Forge paragraph';
 }
 paint();
}
global.ForgeFixit={missions,startSession,render,current,evaluate,paragraph,tokens,select,repair,typeParagraph,hint,checkSet,nextSet,finish};
})(window);
