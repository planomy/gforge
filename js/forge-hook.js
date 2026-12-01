/* Hook Forge shared Punch Meter workshop. */
(function install(global,metadata){
  'use strict';
  const labels=['Grab','Intrigue','Develop','Atmosphere','Tension','Cliffhanger'];
  const objectives=['Grab the reader’s attention','Show something strange to create curiosity','Develop the event further','Build atmosphere to deepen the mystery','Create tension by raising the stakes','Leave the reader hanging for more'];
  const questions=['Which opening grabs you immediately?','What could make the reader wonder what’s going on?','What could Granny do next?','How can we make this scene feel more mysterious?','How could things get worse for Granny?','Which ending makes you want to read on?'];
  const good=['An immediate, specific action draws the reader in.','This clue gives the reader something to wonder about.','A purposeful response carries the event forward.','A concrete detail makes the reader experience the setting.','A specific obstacle makes the outcome matter.','This stops before the outcome is known.'];
  const improve=['This sets the scene but delays the interesting event.','This tells us something is strange rather than showing a fresh clue.','This response is fairly general; show what Granny actually does.','This names the mood rather than making us feel it.','This tells us about worry rather than increasing the danger.','This leaves uncertainty but could stop at a sharper moment.'];
  const focus=[[2,1,2,1,1,1],[1,2,1,2,1,1],[1,2,1,1,1,2],[1,1,1,1,2,2],[1,1,2,1,2,1],[1,1,1,1,1,1]];
  const concise={'The icy greenhouse':[0],'The backwards clock':[2],'The mirror message':[2],'The final portal':[1],'The town without sound':[2],'The last cupcake':[0,5],'The broken trophy':[2],'The city of glass':[5]};
  const moderate={'An unexpected landing':[2],'The garden shed':[0,2],'The impossible footprints':[0],'The final portal':[0],'The last cupcake':[0],'The frightened robot':[0],'The trapped duckling':[0],'The city of glass':[0],'The town without sound':[0]};
  const missions=metadata.map(([title,level,opener],i)=>({id:i===0?'hook-crash-test':'hook-mission-'+(i+1),strand:'hook',strandName:'Hook Forge',title,level,opener,reward:'hook',sets:global.HOOK_WORKSHOP_RAW[i].trim().split(/^# /m).filter(Boolean).map(block=>{
    const [header,...lines]=block.trim().split('\n');
    const [name,brief]=header.split('|');
    const rows=lines.map((line,j)=>{const [a,b,c,tip]=line.split('|');if(!a||!b||!c||!tip)throw Error('Bad Hook row '+name);return {choices:[a,b,c],tip,scores:[(moderate[name]||[]).includes(j)?70:58,(concise[name]||[]).includes(j)?96:86,98]};});
    if(rows.length!==6)throw Error('Bad Hook scene '+name);
    return {title:name,opener:brief,rows,missionIndex:i};
  })}));
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  const PASS=75,PARAGON=90;
  const flowScenes=new Set(['The locked attic','The town without sound']);
  const clean=t=>t.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
  function evaluate(scene,answers,alternateFlow=false,attempted=Array(6).fill(true)){
    const passages=scene.rows.map((r,i)=>attempted[i]?(r.choices[answers[i]]||''):'');
    const weights=focus[scene.missionIndex],values=scene.rows.map((r,i)=>attempted[i]?(r.scores[answers[i]]||0):0);
    const issues=[];
    const penalise=(indices,amount,tip)=>{if(indices.every(i=>attempted[i]))issues.push({indices,amount,tip});};
    const has=(i,re)=>re.test(passages[i]);
    // Score meaning, not length. Penalise only authored cross-passage relationships.
    if(scene.title==='The town without sound'){
      if(has(0,/no sound|silently/i)&&has(1,/heard nothing|hear nothing|silence/i))penalise([0,1],3,'Two silence clues arrive together; try a different way to reveal the mystery.');
      if(has(1,/silence|heard nothing|hear nothing/i)&&has(2,/listen|hear|nothing/i))penalise([1,2],3,'Let Granny test the mystery rather than simply repeat the same clue.');
    }
    if(scene.title==='The message from tomorrow'&&has(0,/own voice/i)&&has(1,/familiar drawl/i))penalise([0,1],5,'The voice is already familiar. Try adding private knowledge instead.');
    if(scene.title==='The garden beneath the stars'&&has(0,/chimney/i)&&has(1,/upstairs windows|rooftop/i))penalise([0,1],3,'Both details establish height; a different clue can develop the image.');
    if(scene.title==='The backwards clock'&&has(0,/backwards/i)&&has(1,/wrong way/i))penalise([0,1],4,'The hands are already moving backwards. A contrasting watch adds new evidence.');
    if(scene.title==='The broken trophy'&&has(1,/crack/i)&&has(0,/pieces/i))penalise([0,1],2,'A new clue about the break can do more than describe the damage again.');
    if(scene.title==='The icy greenhouse'&&has(1,/ice|frost/i)&&has(3,/felt cold/i))penalise([1,3],2,'Use a new physical sensation instead of repeating that the greenhouse is cold.');
    if(scene.title==='The invisible drummer'&&has(1,/empty corner/i)&&has(2,/empty corner/i))penalise([1,2],2,'Avoid repeating the same description of the corner.');
    if(scene.title==='The final portal'&&has(0,/crack/i)&&has(4,/crack/i))penalise([0,4],2,'Escalate the crack into a more immediate obstacle.');
    if(scene.title==='The last cupcake'&&has(1,/hopeful smile/i)&&has(5,/hopeful face/i))penalise([1,5],2,'The hopeful expression is already established; a new decision can make the ending stronger.');
    for(let i=1;i<6;i++)if(clean(passages[i])===clean(passages[i-1]))penalise([i-1,i],8,'These passages repeat one another.');
    if(alternateFlow&&scene.title==='The locked attic')penalise([2,3],4,'Fetch the key and climb the stairs before describing the landing and the stairs behind Granny.');
    const flowOrder=alternateFlow&&flowScenes.has(scene.title)?[0,1,3,2,4,5]:[0,1,2,3,4,5];
    const base=values.reduce((sum,n,i)=>sum+(attempted[i]?n*weights[i]:0),0)/weights.reduce((a,b)=>a+b,0);
    const score=Math.max(0,Math.min(100,Math.round(base-issues.reduce((n,i)=>n+i.amount,0))));
    return {score,passages,values,issues,flowOrder};
  }
  function current(s){return global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];}
  function reset(s){s.typing=Array(6).fill(null);
    s.answers=Array(6).fill(null);s.attempted=Array(6).fill(false);s.active=0;s.delta=null;s.screenPassed=false;s.alternateFlow=false;
    s.orders=Array.from({length:6},()=>{const a=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;});
  }
  function startSession(m=missions[0]){
    const s={missionId:m.id,rewardId:'hook',screenIndex:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,cleared:0,budget:0,done:false,acceptedScores:[]};reset(s);return s;
  }
  function choose(s,i,j,typed){
    if(s.done||s.screenPassed||!Number.isInteger(i)||i<0||i>5||!Number.isInteger(j)||j<0||j>2)return false;
    if(!global.ForgeTyping.inspect(typed,current(s).rows[i]?.choices[j]).complete)return false;s.typing[i]=null;const old=evaluate(current(s),s.answers,s.alternateFlow,s.attempted).score;s.answers[i]=j;s.attempted[i]=true;s.active=i;s.delta=evaluate(current(s),s.answers,s.alternateFlow,s.attempted).score-old;return true;
  }
  function stageChoice(s,i,j){if(s.done||s.screenPassed||!Number.isInteger(i)||!Number.isInteger(j)||!(current(s).rows[i]?.choices[j]))return false;if(s.answers[i]===j){s.typing[i]=null;return true;}if(s.typing[i]?.choice!==j)s.typing[i]={choice:j,value:''};return true;}
function typeChoice(s,i,value){const pending=s.typing[i];if(!pending||s.done||s.screenPassed)return false;pending.value=global.ForgeTyping.constrain(pending.value,value,current(s).rows[i]?.choices[pending.choice]);if(global.ForgeTyping.inspect(pending.value,current(s).rows[i]?.choices[pending.choice]).complete)return choose(s,i,pending.choice,pending.value);return false;}
function checkSet(s){
    if(s.screenPassed||s.done)return 'passed';if(s.typing.some(Boolean))return 'incomplete';
    if(!s.attempted.every(Boolean))return 'incomplete';
    const result=evaluate(current(s),s.answers,s.alternateFlow,s.attempted);
    if(result.score<PASS)return 'improve';
    s.screenPassed=true;s.cleared++;s.acceptedScores.push(result.score);
    const excellent=result.score>=PARAGON;s.firstTryFail=s.firstTryFail||!excellent;s.lastGain=excellent?18:14;s.bank+=s.lastGain;
    s.paragon=!s.firstTryFail&&s.cleared===6;s.budget=s.cleared===6?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;return 'passed';
  }
  function nextSet(s){if(!s.screenPassed||s.done||s.screenIndex>=5)return false;s.screenIndex++;reset(s);return true;}
  function finish(s){if(!s.screenPassed||s.cleared!==6||s.done)return false;s.done=true;return true;}
  function reviewText(s){const r=evaluate(current(s),s.answers,s.alternateFlow,s.attempted);return r.flowOrder.filter(i=>s.attempted[i]).map(i=>r.passages[i]).join(' ');}
  function toggleFlow(s){if(s.done||s.screenPassed||!flowScenes.has(current(s).title))return false;const before=evaluate(current(s),s.answers,s.alternateFlow,s.attempted).score;s.alternateFlow=!s.alternateFlow;s.delta=evaluate(current(s),s.answers,s.alternateFlow,s.attempted).score-before;return true;}
  function status(score){return score>=90?'Outstanding opening':score>=75?'Strong opening':score>=65?'Building punch':'Needs more punch';}
  function render(root,opts){
    const s=opts.session,doc=root.ownerDocument||global.document;
    const make=(tag,attrs={},...children)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k==='onclick')n.addEventListener('click',v);else n.setAttribute(k,String(v));}for(const child of children.flat())if(child!=null)n.appendChild(typeof child==='string'?doc.createTextNode(child):child);return n;};
    const button=(text,klass,fn)=>make('button',{type:'button',class:klass,onclick:fn},text);
    const scene=current(s),m=global.SLICE_MISSIONS[s.missionId];
    root.classList.add('hook-punch-root');root.replaceChildren();
    const wrap=make('section',{class:'hp-cockpit','aria-label':'Hook Forge writing workshop'});
    const header=make('header',{class:'hp-header'});
    const left=make('div',{class:'hp-heading'},make('div',{class:'hp-kicker'},'HOOK FORGE / '+m.title.toUpperCase()),make('h2',{},scene.title),make('p',{class:'hp-brief'},scene.opener));
    const right=make('div',{class:'hp-right'});
    const home=button('⌂ Home','hp-home',()=>opts.onHome?opts.onHome():opts.onBack());
    const meter=make('div',{class:'hp-meter',role:'meter','aria-label':'Punch Meter','aria-valuemin':0,'aria-valuemax':100});
    const dial=make('div',{class:'hp-dial'}),fill=make('div',{class:'hp-fill'}),inner=make('div',{class:'hp-dial-inner'}),percent=make('strong',{},'0%');
    inner.appendChild(percent);dial.appendChild(fill);dial.appendChild(inner);
    const delta=make('span',{class:'hp-delta'}),state=make('span',{class:'hp-state'});
    meter.appendChild(make('div',{class:'hp-meter-title'},'PUNCH METER'));meter.appendChild(dial);meter.appendChild(make('div',{class:'hp-meter-foot','aria-live':'polite'},delta,state));
    right.appendChild(home);right.appendChild(meter);header.appendChild(left);header.appendChild(right);
    const paragraph=make('div',{class:'hp-paragraph','aria-label':'Your opening paragraph'});
    const spans=scene.rows.map(()=>make('span',{}));
    const strip=make('div',{class:'hp-tabs','aria-label':'Writing elements'});
    const dots=[],tabs=labels.map((label,i)=>{const tab=button(label,'hp-tab',()=>switchTab(i));const dot=make('span',{class:'hp-dot','aria-hidden':'true'});dots.push(dot);tab.appendChild(dot);strip.appendChild(tab);return tab;});
    const work=make('div',{class:'hp-work'}),objective=make('h3',{}),question=make('p',{class:'hp-question'}),options=make('div',{class:'hp-options','aria-label':'Choose a passage'});
    const choices=[0,1,2].map((_,slot)=>{const b=button('','hp-choice',()=>{stageChoice(s,s.active,s.orders[s.active][slot]);paint(true);});options.appendChild(b);return b;});
    const tip=make('div',{class:'hp-tip',role:'status','aria-live':'polite'});
    const flow=button('','hp-flow',()=>{if(toggleFlow(s))paint();});
    const tipRow=make('div',{class:'hp-tip-row'},tip,flow);
    work.appendChild(objective);work.appendChild(question);work.appendChild(options);const typingHost=make('div',{class:'gt-host'});let typingController=null;const changeChoice=button('Change choice','gt-change',()=>{s.typing[s.active]=null;paint();});work.appendChild(typingHost);work.appendChild(changeChoice);work.appendChild(tipRow);
    const prev=button('← Previous','hp-nav',()=>switchTab(s.active-1));
    const next=button('Next →','hp-nav',()=>switchTab(s.active+1));
    const back=button('← Back','hp-back',opts.onBack);
    const submit=button('Forge opening','hp-finish',()=>{
      if(s.screenPassed){if(nextSet(s)){render(root,opts);return;}if(finish(s))opts.onComplete(s);return;}
      if(checkSet(s)==='passed'){if(opts.onCheckpoint&&s.cleared%2===0){if(s.cleared===6&&!finish(s))return;opts.onCheckpoint(s);return;}paint();}
    });
    const nav=make('footer',{class:'hp-footer'},back,make('div',{class:'hp-nav-pair'},prev,next),submit);
    [header,paragraph,strip,work,nav].forEach(n=>wrap.appendChild(n));root.appendChild(wrap);
    function switchTab(i){if(i<0||i>5)return;s.active=i;s.delta=null;paint();}
    function paint(focusTyping=false){
      const result=evaluate(scene,s.answers,s.alternateFlow,s.attempted),i=s.active,attempted=s.attempted.every(Boolean);
      const meterStatus=s.screenPassed?'Opening forged!':!s.attempted.some(Boolean)?'Choose your first passage':!attempted?'Building punch':status(result.score);
      percent.textContent=result.score+'%';meter.setAttribute('aria-valuenow',result.score);meter.setAttribute('aria-valuetext',result.score+' percent, '+meterStatus);
      fill.style.background='conic-gradient(from -90deg, #46a8ff 0deg, #66ebbb '+(result.score*1.8)+'deg, #24364d '+(result.score*1.8)+'deg, #24364d 180deg, transparent 180deg)';
      delta.textContent=s.delta===null?'':(s.delta>=0?'+':'')+s.delta+'%';delta.className='hp-delta '+(s.delta<0?'hp-negative':'');state.textContent=meterStatus;
      spans.forEach((span,j)=>{span.textContent=result.passages[j];span.className=j===i&&s.attempted[j]?'hp-active-text':'';});
      paragraph.replaceChildren(...result.flowOrder.filter(j=>s.attempted[j]).flatMap((j,k)=>k?[doc.createTextNode(' '),spans[j]]:[spans[j]]));
      tabs.forEach((tab,j)=>{const value=result.values[j],color=!s.attempted[j]?'grey':value>=85?'green':value>=65?'orange':'red';tab.className='hp-tab'+(j===i?' hp-selected':'');tab.setAttribute('aria-pressed',String(j===i));tab.setAttribute('aria-label',labels[j]+', '+({grey:'not attempted',green:'strong',orange:'could be stronger',red:'needs work'})[color]);dots[j].className='hp-dot hp-'+color;});
      objective.textContent=objectives[i];question.textContent=questions[i];
      choices.forEach((b,slot)=>{const j=s.orders[i][slot];b.textContent=scene.rows[i].choices[j];const picked=(s.typing[i]?.choice??s.answers[i])===j;b.className='hp-choice'+(picked?' hp-picked':'');b.setAttribute('aria-pressed',String(picked));b.disabled=s.screenPassed;});
  const pending=s.typing[i];options.hidden=!!pending;changeChoice.hidden=!pending;question.hidden=!!pending;typingController?.dispose();typingController=null;typingHost.replaceChildren();
  if(pending&&!s.screenPassed){typingController=global.ForgeTyping.mount(typingHost,{target:scene.rows[i].choices[pending.choice],value:pending.value,onInput:value=>{pending.value=value;},onComplete:value=>{typeChoice(s,i,value);paint();}});if(focusTyping)typingController.focus();}
      const issue=result.issues.find(x=>x.indices.includes(i)),v=result.values[i];
      tip.textContent=s.screenPassed?'Granny’s tip: Opening forged! +'+s.lastGain+' coins.':"Granny’s tip: "+(!s.attempted[i]?scene.rows[i].tip:issue?issue.tip:v<85?improve[i]+' '+scene.rows[i].tip:good[i]+' '+scene.rows[i].tip);
      flow.hidden=!flowScenes.has(scene.title)||![2,3].includes(i)||s.screenPassed;flow.textContent=s.alternateFlow?'Try action before atmosphere':'Try atmosphere before action';flow.setAttribute('aria-pressed',String(s.alternateFlow));
      if(!flow.hidden&&s.alternateFlow&&scene.title==='The town without sound')tip.textContent+=' This order also works: the scene sets up Granny’s test.';
      if(!s.screenPassed&&attempted&&result.score<PASS)tip.textContent+=' Aim for 75% to forge this opening.';
      prev.disabled=i===0;next.disabled=i===5;
      submit.disabled=!s.screenPassed&&(s.typing.some(Boolean)||!attempted||result.score<PASS);
      submit.textContent=s.screenPassed?(s.cleared===6?'Claim reward →':'Next scene →'):'Forge opening';
      submit.title=!attempted?'Try each of the six elements first.':result.score<PASS?'Aim for a Punch Meter score of 75%.':'';
      submit.setAttribute('aria-label',submit.disabled?submit.title:submit.textContent);
    }
    paint();
  }
  const api={startSession,render,choose,stageChoice,typeChoice,evaluate,checkSet,nextSet,finish,reviewText,toggleFlow,missions,sets:missions[0].sets,labels,objectives,PASS,PARAGON};
  global.ForgeHook=api;
  return api;
})(window,[["Alien Invasion",1,"Action openings, precise verbs and clear sequences"],["Strange Encounters",1,"Sensory openings: sound, sight, touch, smell and atmosphere"],["Unexplained Mysteries",2,"Curiosity, clues, unanswered questions and controlled revelation"],["Imminent Danger",2,"Tension, pacing, stakes and restrained atmosphere"],["Against All Odds",3,"Character, emotion, motivation and dialogue-led openings"],["Master Storyteller",3,"Choose and combine hook techniques; viewpoint, voice and cohesion"]]);
