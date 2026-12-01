/* Power Words: edit vocabulary in context, preserving meaning. */
(function(global){
'use strict';
const PASS=75,PARAGON=90;
const meaningChangingMiddle=new Set(['several unlocked doors','the exit','Some panels cracked','not used it much','open lid','flickered','a surface','tool','thing']);
const strongAlternatives=new Set(['concerned','crept','halted','rested','bounced','stepped away','drenched','nearly fell','rattled a second time','Even though','Numerous','read the address again','Afterwards','disappeared','almost repaired','five minutes slow','apprehensive','assured','determined','tense','optimistic','clear','resplendent','may work','Set the dial to zero','it was silent','lit','seemed to float','could close soon','entrance','carry out the plan','could reduce risk','a crisis','Avoid the cracked glass']);
const missions=global.POWER_WORKSHOP_META.map((m,mi)=>({...m,sets:m.sets.map((title,si)=>{
 const text=global.POWER_WORKSHOP_RAW[mi][si],rows=[],parts=[];let last=0;
 for(const match of text.matchAll(/\[([^\]]+)\]/g)){
  parts.push(text.slice(last,match.index));const [label,original,best,middle,weak,tip]=match[1].split('|');last=match.index+match[0].length;
  rows.push({label,original,options:[best,middle,weak],scores:[100,meaningChangingMiddle.has(middle)?25:strongAlternatives.has(middle)?95:65,25],tip});
 }
 parts.push(text.slice(last));if(rows.length!==6)throw Error('Invalid Power Words scene '+title);return {title,rows,parts};
})}));
missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function getSet(s){return global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];}
function reset(s){s.typing=Array(6).fill(null);s.active=0;s.answers=Array(6).fill(null);s.orders=Array.from({length:6},()=>shuffle([0,1,2]));s.delta=null;s.screenPassed=false;}
function startSession(m=missions[0]){const s={missionId:m.id,rewardId:'power',screenIndex:0,cleared:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,budget:0,done:false,acceptedScores:[]};reset(s);return s;}
function evaluate(s){const q=getSet(s),values=q.rows.map((r,i)=>s.answers[i]===null?0:r.scores[s.answers[i]]);return {score:Math.round(values.reduce((a,b)=>a+b,0)/6),values,complete:s.answers.every(v=>v!==null),meaningSafe:s.answers.every((v,i)=>v===null||values[i]>=50)};}
function paragraph(s){const q=getSet(s);return q.rows.map((r,i)=>q.parts[i]+(s.answers[i]===null?r.original:r.options[s.answers[i]])).join('')+q.parts[6];}
function choose(s,i,j,typed){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(j)||!getSet(s).rows[i]?.options[j])return false;if(!global.ForgeTyping.inspect(typed,getSet(s).rows[i]?.options[j]).complete)return false;s.typing[i]=null;const before=evaluate(s).score;s.answers[i]=j;s.active=i;s.delta=evaluate(s).score-before;return true;}
function stageChoice(s,i,j){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(j)||!(getSet(s).rows[i]?.options[j]))return false;if(s.answers[i]===j){s.typing[i]=null;return true;}if(s.typing[i]?.choice!==j)s.typing[i]={choice:j,value:''};return true;}
function typeChoice(s,i,value){const pending=s.typing[i];if(!pending||s.done||s.screenPassed)return false;pending.value=global.ForgeTyping.constrain(pending.value,value,getSet(s).rows[i]?.options[pending.choice]);if(global.ForgeTyping.inspect(pending.value,getSet(s).rows[i]?.options[pending.choice]).complete)return choose(s,i,pending.choice,pending.value);return false;}
function checkSet(s){if(s.screenPassed||s.done)return 'passed';if(s.typing.some(Boolean))return 'incomplete';const r=evaluate(s);if(!r.complete)return 'incomplete';if(r.score<PASS||!r.meaningSafe)return 'improve';s.screenPassed=true;s.cleared++;s.acceptedScores.push(r.score);const excellent=r.score>=PARAGON;s.firstTryFail=s.firstTryFail||!excellent;s.lastGain=excellent?18:14;s.bank+=s.lastGain;s.paragon=s.cleared===6&&!s.firstTryFail;s.budget=s.cleared===6?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;return 'passed';}
function nextSet(s){if(s.done||!s.screenPassed||s.screenIndex>=5)return false;s.screenIndex++;reset(s);return true;}
function finish(s){if(s.done||!s.screenPassed||s.cleared!==6)return false;s.done=true;return true;}
function render(root,opts){
 const s=opts.session,doc=root.ownerDocument||global.document,q=getSet(s),m=global.SLICE_MISSIONS[s.missionId];
 const make=(tag,attrs={},...children)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onclick')n.addEventListener('click',v);else n.setAttribute(k,String(v));}for(const c of children.flat())if(c!=null)n.appendChild(typeof c==='string'?doc.createTextNode(c):c);return n;};
 const button=(text,cls,fn)=>make('button',{type:'button',class:cls,onclick:fn},text);
 root.classList.add('power-workshop-root');root.replaceChildren();
 const wrap=make('section',{class:'pw-cockpit','aria-label':'Power Words workshop'});
 const heading=make('div',{class:'pw-heading'},make('div',{class:'pw-kicker'},'POWER WORDS FORGE / '+m.title.toUpperCase()),make('h2',{},q.title),make('p',{class:'pw-brief'},'Make every word count. Keep the original meaning.'));
 const meter=make('div',{class:'pw-meter',role:'meter','aria-label':'Word Power','aria-valuemin':0,'aria-valuemax':100});
 const fill=make('div',{class:'pw-fill'}),percent=make('strong',{},'0%'),delta=make('span',{class:'pw-delta'}),status=make('span',{class:'pw-status'});
 meter.appendChild(make('div',{class:'pw-meter-title'},'WORD POWER'));meter.appendChild(make('div',{class:'pw-dial'},fill,make('div',{class:'pw-dial-inner'},percent)));meter.appendChild(make('div',{class:'pw-meter-foot','aria-live':'polite'},delta,status));
 wrap.appendChild(make('header',{class:'pw-header'},heading,make('div',{class:'pw-right'},button('⌂ Home','pw-home',opts.onHome||opts.onBack),meter)));
 const reading=make('div',{class:'pw-paragraph','aria-label':'Your editable paragraph'}),spans=q.rows.map(()=>make('span',{}));
 q.rows.forEach((_,j)=>{reading.appendChild(doc.createTextNode(q.parts[j]));reading.appendChild(spans[j]);});reading.appendChild(doc.createTextNode(q.parts[6]));wrap.appendChild(reading);
 const strip=make('div',{class:'pw-tabs','aria-label':'Word editing targets'}),tabs=[],dots=[];
 q.rows.forEach((r,j)=>{const b=button(r.label,'pw-tab',()=>switchTab(j));const d=make('span',{class:'pw-dot','aria-hidden':'true'});b.appendChild(d);strip.appendChild(b);tabs.push(b);dots.push(d);});wrap.appendChild(strip);
 const work=make('div',{class:'pw-work'}),objective=make('h3',{}),question=make('p',{class:'pw-question'}),options=make('div',{class:'pw-options'}),tip=make('div',{class:'pw-tip',role:'status','aria-live':'polite'});
 const buttons=[0,1,2].map((_,j)=>{const b=button('','pw-choice',()=>{stageChoice(s,s.active,s.orders[s.active][j]);paint(true);});options.appendChild(b);return b;});
 const typingHost=make('div',{class:'gt-host'});let typingController=null;const changeChoice=button('Change choice','gt-change',()=>{s.typing[s.active]=null;paint();});
 [objective,question,options,typingHost,changeChoice,tip].forEach(n=>work.appendChild(n));wrap.appendChild(work);
 const prev=button('← Previous','pw-nav',()=>switchTab(s.active-1)),next=button('Next →','pw-nav',()=>switchTab(s.active+1));
 const submit=button('Forge paragraph','pw-finish',()=>{if(s.screenPassed){if(nextSet(s)){render(root,opts);return;}if(finish(s))opts.onComplete(s);return;}if(checkSet(s)==='passed'){if(opts.onCheckpoint&&s.cleared%2===0){if(s.cleared===6&&!finish(s))return;opts.onCheckpoint(s);return;}paint();}});
 wrap.appendChild(make('footer',{class:'pw-footer'},button('← Back','pw-back',opts.onBack),make('div',{class:'pw-nav-pair'},prev,next),submit));root.appendChild(wrap);
 function switchTab(i){if(i<0||i>5)return;s.active=i;s.delta=null;paint();}
 function paint(focusTyping=false){
  const r=evaluate(s),i=s.active,row=q.rows[i],pick=s.answers[i];
  percent.textContent=r.score+'%';meter.setAttribute('aria-valuenow',r.score);fill.style.background='conic-gradient(from -90deg, #46a8ff 0deg, #66ebbb '+(r.score*1.8)+'deg, #24364d '+(r.score*1.8)+'deg, #24364d 180deg, transparent 180deg)';
  delta.textContent=s.delta===null?'':(s.delta>=0?'+':'')+s.delta+'%';delta.className='pw-delta'+(s.delta<0?' pw-negative':'');status.textContent=s.screenPassed?'Paragraph forged!':s.answers.every(v=>v===null)?'Choose your first edit':!r.complete?'Building word power':!r.meaningSafe?'Check meaning':r.score>=PARAGON?'Outstanding precision':r.score>=PASS?'Strong paragraph':'Keep refining';
  spans.forEach((span,j)=>{span.textContent=s.answers[j]===null?q.rows[j].original:q.rows[j].options[s.answers[j]];span.className=j===i?'pw-active-text':s.answers[j]!==null?(r.values[j]>=90?'pw-good-text':r.values[j]>=50?'pw-mid-text':'pw-weak-text'):'';});
  tabs.forEach((b,j)=>{const v=r.values[j],color=s.answers[j]===null?'grey':v>=90?'green':v>=50?'orange':'red';b.className='pw-tab'+(j===i?' pw-selected':'');b.setAttribute('aria-pressed',String(j===i));b.setAttribute('aria-label',q.rows[j].label+', target '+(j+1)+', '+({grey:'not attempted',green:'precise',orange:'could improve',red:'meaning changed'})[color]);dots[j].className='pw-dot pw-'+color;});
  objective.textContent='Refine the '+row.label.toLowerCase()+' choice';question.textContent='Original: “'+row.original+'” — Which expression best preserves the meaning?';
  buttons.forEach((b,j)=>{const k=s.orders[i][j];b.textContent=row.options[k]+(row.options[k]===row.original?' (keep original)':'');b.className='pw-choice'+((s.typing[i]?.choice??pick)===k?' pw-picked':'');b.setAttribute('aria-pressed',String((s.typing[i]?.choice??pick)===k));b.disabled=s.screenPassed;});
  const pending=s.typing[i];options.hidden=!!pending;changeChoice.hidden=!pending;question.hidden=!!pending;typingController?.dispose();typingController=null;typingHost.replaceChildren();
  if(pending&&!s.screenPassed){typingController=global.ForgeTyping.mount(typingHost,{target:row.options[pending.choice],value:pending.value,onInput:value=>{pending.value=value;},onComplete:value=>{typeChoice(s,i,value);paint();}});if(focusTyping)typingController.focus();}
  const hint=pick===null?'Read the whole sentence. Choose the most precise, natural wording.':pick===0?row.tip:r.values[i]>=90?'This is also a strong choice. '+row.tip:r.values[i]>=50?'This may work, but consider the precision or economy of the expression. '+row.tip:'This changes the intended meaning or uses a less suitable expression. '+row.tip;
  tip.textContent=s.screenPassed?'Granny’s tip: Paragraph forged! +'+s.lastGain+' coins.':'Granny’s tip: '+hint+(r.complete&&!r.meaningSafe?' Fix any red choices that change meaning.':r.complete&&r.score<PASS?' Refine your choices to reach 75%.':'');
  prev.disabled=i===0;next.disabled=i===5;submit.disabled=!s.screenPassed&&(s.typing.some(Boolean)||!r.complete||r.score<PASS||!r.meaningSafe);submit.textContent=s.screenPassed?(s.cleared===6?'Claim reward →':'Next paragraph →'):'Forge paragraph';
 }
 paint();
}
global.ForgePower={missions,startSession,render,choose,stageChoice,typeChoice,evaluate,paragraph,getSet,checkSet,nextSet,finish,PASS,PARAGON};
})(window);
