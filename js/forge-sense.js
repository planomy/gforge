/* Sense Forge: construct immersive descriptions and revise for purpose. */
(function(global){
'use strict';
const PASS=75,PARAGON=90;
const excellentMiddle=new Set(['0:0:1','0:1:1','0:2:2','0:3:3','0:4:1','0:5:3','1:0:2','1:1:0','1:2:3','1:3:4','1:4:1','1:5:4','2:0:0','2:0:1','2:0:2','2:1:0','2:2:1','2:3:2','2:4:2','2:5:3','3:0:1','3:0:2','3:1:2','3:2:3','3:3:3','3:4:2','3:5:2','4:0:1','4:1:1','4:2:1','4:3:1','4:4:3','4:5:1','5:0:4','5:1:4','5:2:4','5:3:2','5:4:1','5:5:5']);
const missions=global.SENSE_WORKSHOP_META.map((m,mi)=>({...m,sets:m.sets.map(({title,brief},si)=>{
 const rows=global.SENSE_WORKSHOP_RAW[mi][si].map((line,j)=>{
 const [label,objective,a,b,c,tip]=line.split('|');if(!label||!objective||!a||!b||!c||!tip)throw Error('Bad sense row '+title);
 return {label,objective,choices:[a,b,c],scores:[58,excellentMiddle.has(mi+':'+si+':'+j)?96:86,98],tip};
 });if(rows.length!==6)throw Error('Bad sense scene '+title);
 return {title,opener:brief,rows,missionIndex:mi,sceneIndex:si};
})}));
missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
const repetitionRules={
 '2:0':[[0,3,2,0,'The shadow image is already established. A cold draught adds a new sensory layer.']],
 '2:1':[[1,4,[1,2],0,'The crystals and torchlight are already established. Add another sense.']],
 '2:2':[[3,5,-1,0,'The silence already shows the absence of people. Finish with a physical trace of neglect.']],
 '3:0':[[3,5,[1,2],0,'The hug has already shown affection. Choose a different final gesture.']],
 '4:3':[[1,5,2,0,'The Earth comparison has already been used. Show Granny responding to the view.']],
 '5:0':[[1,4,-1,0,'The shrinking rooftops already establish height. Add the tomato vines against the stars.']],
 '5:1':[[1,3,[1,2],0,'The speeding ticking is already established. Introduce the unstable dial instead.']],
 '5:2':[[0,1,[1,2],0,'The rainbow tower reflections are already established. Shift attention to the street.']]
};
function evaluate(scene,answers,attempted=answers.map(v=>v!==null)){
 const passages=scene.rows.map((r,i)=>attempted[i]?r.choices[answers[i]]||'':'');
 const values=scene.rows.map((r,i)=>attempted[i]?r.scores[answers[i]]||0:0),issues=[];
 for(const [a,b,ca,cb,tip] of repetitionRules[scene.missionIndex+':'+scene.sceneIndex]||[]){
 if(attempted[a]&&attempted[b]&&(ca===-1||(Array.isArray(ca)?ca.includes(answers[a]):answers[a]===ca))&&answers[b]===cb)issues.push({indices:[a,b],amount:5,tip});
 }
 const score=Math.max(0,Math.min(100,Math.round(values.reduce((n,v)=>n+v,0)/6-issues.reduce((n,x)=>n+x.amount,0))));
 return {score,passages,values,issues};
}
  function current(s){return global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];}
  function reset(s){s.typing=Array(6).fill(null);
    s.answers=Array(6).fill(null);s.attempted=Array(6).fill(false);s.active=0;s.delta=null;s.screenPassed=false;
    s.orders=Array.from({length:6},()=>{const a=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;});
  }
  function startSession(m=missions[0]){
    const s={missionId:m.id,rewardId:'sense',screenIndex:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,cleared:0,budget:0,done:false,acceptedScores:[]};reset(s);return s;
  }
  function choose(s,i,j,typed){
    if(s.done||s.screenPassed||!Number.isInteger(i)||i<0||i>5||!Number.isInteger(j)||j<0||j>2)return false;
    if(!global.ForgeTyping.inspect(typed,current(s).rows[i]?.choices[j]).complete)return false;s.typing[i]=null;const old=evaluate(current(s),s.answers,s.attempted).score;s.answers[i]=j;s.attempted[i]=true;s.active=i;s.delta=evaluate(current(s),s.answers,s.attempted).score-old;return true;
  }
  function stageChoice(s,i,j){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(j)||!(current(s).rows[i]?.choices[j]))return false;if(s.answers[i]===j){s.typing[i]=null;return true;}if(s.typing[i]?.choice!==j)s.typing[i]={choice:j,value:''};return true;}
function typeChoice(s,i,value){const pending=s.typing[i];if(!pending||s.done||s.screenPassed)return false;pending.value=global.ForgeTyping.constrain(pending.value,value,current(s).rows[i]?.choices[pending.choice]);if(global.ForgeTyping.inspect(pending.value,current(s).rows[i]?.choices[pending.choice]).complete)return choose(s,i,pending.choice,pending.value);return false;}
function checkSet(s){
    if(s.screenPassed||s.done)return 'passed';if(s.typing.some(Boolean))return 'incomplete';
    if(!s.attempted.every(Boolean))return 'incomplete';
    const result=evaluate(current(s),s.answers,s.attempted);
    if(result.score<PASS)return 'improve';
    s.screenPassed=true;s.cleared++;s.acceptedScores.push(result.score);
    const excellent=result.score>=PARAGON;s.firstTryFail=s.firstTryFail||!excellent;s.lastGain=excellent?18:14;s.bank+=s.lastGain;
    s.paragon=!s.firstTryFail&&s.cleared===6;s.budget=s.cleared===6?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;return 'passed';
  }
  function nextSet(s){if(!s.screenPassed||s.done||s.screenIndex>=5)return false;s.screenIndex++;reset(s);return true;}
  function finish(s){if(!s.screenPassed||s.cleared!==6||s.done)return false;s.done=true;return true;}
  function reviewText(s){const r=evaluate(current(s),s.answers,s.attempted);return r.passages.filter(Boolean).join(' ');}
  function status(score){return score>=90?'Immersive scene':score>=75?'Strong description':score>=65?'Building immersion':'Keep refining';}
  function render(root,opts){
    const s=opts.session,doc=root.ownerDocument||global.document;
    const make=(tag,attrs={},...children)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onclick')n.addEventListener('click',v);else n.setAttribute(k,String(v));}for(const child of children.flat())if(child!=null)n.appendChild(typeof child==='string'?doc.createTextNode(child):child);return n;};
    const button=(text,klass,fn)=>make('button',{type:'button',class:klass,onclick:fn},text);
    const scene=current(s),m=global.SLICE_MISSIONS[s.missionId],labels=scene.rows.map(r=>r.label);
    root.classList.add('sense-workshop-root');root.replaceChildren();
    const wrap=make('section',{class:'sw-cockpit','aria-label':'Sense Forge scene workshop'});
    const header=make('header',{class:'sw-header'});
    const left=make('div',{class:'sw-heading'},make('div',{class:'sw-kicker'},'SENSE FORGE / '+m.title.toUpperCase()),make('h2',{},scene.title),make('p',{class:'sw-brief'},scene.opener));
    const right=make('div',{class:'sw-right'});
    const home=button('⌂ Home','sw-home',()=>opts.onHome?opts.onHome():opts.onBack());
    const meter=make('div',{class:'sw-meter',role:'meter','aria-label':'Immersion Meter','aria-valuemin':0,'aria-valuemax':100});
    const dial=make('div',{class:'sw-dial'}),fill=make('div',{class:'sw-fill'}),inner=make('div',{class:'sw-dial-inner'}),percent=make('strong',{},'0%');
    inner.appendChild(percent);dial.appendChild(fill);dial.appendChild(inner);
    const delta=make('span',{class:'sw-delta'}),state=make('span',{class:'sw-state'});
    meter.appendChild(make('div',{class:'sw-meter-title'},'IMMERSION METER'));meter.appendChild(dial);meter.appendChild(make('div',{class:'sw-meter-foot','aria-live':'polite'},delta,state));
    right.appendChild(home);right.appendChild(meter);header.appendChild(left);header.appendChild(right);
    const paragraph=make('div',{class:'sw-paragraph','aria-label':'Your descriptive scene'});
    const spans=scene.rows.map(()=>make('span',{}));
    const strip=make('div',{class:'sw-tabs','aria-label':'Scene elements'});
    const dots=[],tabs=labels.map((label,i)=>{const tab=button(label,'sw-tab',()=>switchTab(i));const dot=make('span',{class:'sw-dot','aria-hidden':'true'});dots.push(dot);tab.appendChild(dot);strip.appendChild(tab);return tab;});
    const work=make('div',{class:'sw-work'}),objective=make('h3',{}),question=make('p',{class:'sw-question'}),options=make('div',{class:'sw-options','aria-label':'Choose a passage'});
    const choices=[0,1,2].map((_,slot)=>{const b=button('','sw-choice',()=>{stageChoice(s,s.active,s.orders[s.active][slot]);paint(true);});options.appendChild(b);return b;});
    const tip=make('div',{class:'sw-tip',role:'status','aria-live':'polite'});
    work.appendChild(objective);work.appendChild(question);work.appendChild(options);const typingHost=make('div',{class:'gt-host'});let typingController=null;const changeChoice=button('Change choice','gt-change',()=>{s.typing[s.active]=null;paint();});work.appendChild(typingHost);work.appendChild(changeChoice);work.appendChild(tip);
    const prev=button('← Previous','sw-nav',()=>switchTab(s.active-1));
    const next=button('Next →','sw-nav',()=>switchTab(s.active+1));
    const back=button('← Back','sw-back',opts.onBack);
    const submit=button('Forge scene','sw-finish',()=>{
      if(s.screenPassed){if(nextSet(s)){render(root,opts);return;}if(finish(s))opts.onComplete(s);return;}
      if(checkSet(s)==='passed'){if(opts.onCheckpoint&&s.cleared%2===0){if(s.cleared===6&&!finish(s))return;opts.onCheckpoint(s);return;}paint();}
    });
    const nav=make('footer',{class:'sw-footer'},back,make('div',{class:'sw-nav-pair'},prev,next),submit);
    [header,paragraph,strip,work,nav].forEach(n=>wrap.appendChild(n));root.appendChild(wrap);
    function switchTab(i){if(i<0||i>5)return;s.active=i;s.delta=null;paint();}
    function paint(focusTyping=false){
      const result=evaluate(scene,s.answers,s.attempted),i=s.active,attempted=s.attempted.every(Boolean);
      const meterStatus=s.screenPassed?'Scene forged!':!s.attempted.some(Boolean)?'Choose your first passage':!attempted?'Building punch':status(result.score);
      percent.textContent=result.score+'%';meter.setAttribute('aria-valuenow',result.score);meter.setAttribute('aria-valuetext',result.score+' percent, '+meterStatus);
      fill.style.background='conic-gradient(from -90deg, #46a8ff 0deg, #66ebbb '+(result.score*1.8)+'deg, #24364d '+(result.score*1.8)+'deg, #24364d 180deg, transparent 180deg)';
      delta.textContent=s.delta===null?'':(s.delta>=0?'+':'')+s.delta+'%';delta.className='sw-delta '+(s.delta<0?'sw-negative':'');state.textContent=meterStatus;
      spans.forEach((span,j)=>{span.textContent=result.passages[j];span.className=j===i&&s.attempted[j]?'sw-active-text':'';});
      paragraph.replaceChildren(...scene.rows.map((_,j)=>j).filter(j=>s.attempted[j]).flatMap((j,k)=>k?[doc.createTextNode(' '),spans[j]]:[spans[j]]));
      tabs.forEach((tab,j)=>{const value=result.values[j],color=!s.attempted[j]?'grey':value>=85?'green':value>=65?'orange':'red';tab.className='sw-tab'+(j===i?' sw-selected':'');tab.setAttribute('aria-pressed',String(j===i));tab.setAttribute('aria-label',labels[j]+', '+({grey:'not attempted',green:'strong',orange:'could be stronger',red:'needs work'})[color]);dots[j].className='sw-dot sw-'+color;});
      objective.textContent=scene.rows[i].objective;question.textContent='Choose the detail that best serves this scene.';
      choices.forEach((b,slot)=>{const j=s.orders[i][slot];b.textContent=scene.rows[i].choices[j];const picked=(s.typing[i]?.choice??s.answers[i])===j;b.className='sw-choice'+(picked?' sw-picked':'');b.setAttribute('aria-pressed',String(picked));b.disabled=s.screenPassed;});
  const pending=s.typing[i];options.hidden=!!pending;changeChoice.hidden=!pending;question.hidden=!!pending;typingController?.dispose();typingController=null;typingHost.replaceChildren();
  if(pending&&!s.screenPassed){typingController=global.ForgeTyping.mount(typingHost,{target:scene.rows[i].choices[pending.choice],value:pending.value,onInput:value=>{pending.value=value;},onComplete:value=>{typeChoice(s,i,value);paint();}});if(focusTyping)typingController.focus();}
      const issue=result.issues.find(x=>x.indices.includes(i)),v=result.values[i];
      tip.textContent=s.screenPassed?'Granny’s tip: Scene forged! +'+s.lastGain+' coins.':"Granny’s tip: "+(!s.attempted[i]?scene.rows[i].tip:issue?issue.tip:v<85?'This could be more purposeful. '+scene.rows[i].tip:v<95?'This works. '+scene.rows[i].tip:'Strong detail. '+scene.rows[i].tip);
      if(!s.screenPassed&&attempted&&result.score<PASS)tip.textContent+=' Aim for 75% to forge this opening.';
      prev.disabled=i===0;next.disabled=i===5;
      submit.disabled=!s.screenPassed&&(s.typing.some(Boolean)||!attempted||result.score<PASS);
      submit.textContent=s.screenPassed?(s.cleared===6?'Claim reward →':'Next scene →'):'Forge scene';
      submit.title=!attempted?'Try each of the six details first.':result.score<PASS?'Aim for a Immersion Meter score of 75%.':'';
      submit.setAttribute('aria-label',submit.disabled?submit.title:submit.textContent);
    }
    paint();
  }

 global.ForgeSense={missions,startSession,render,choose,stageChoice,typeChoice,evaluate,checkSet,nextSet,finish,reviewText,PASS,PARAGON};
})(window);
