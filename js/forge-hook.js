/* Hook Forge: one six-activity prototype. All objective choices are checked;
   original writing is checked for basic form only. */
(function (global) {
  const mission = {
    id: 'hook-crash-test', strand: 'hook', strandName: 'Hook Forge', level: 1,
    title: 'An unexpected landing',
    opener: "An alien spaceship has crashed in Granny’s backyard. Build an opening that makes readers want to know what happens next.",
    reward: 'hook'
  };
  global.SLICE_MISSIONS[mission.id] = mission;
  const items = [
    { title: '1. Hook Hunter', prompt: 'Which opening starts immediately with action?', choices: ['Granny lived in a house with a garden.', 'Granny dived behind the wheelbarrow as a spaceship tore through the fence.', 'The garden was usually quiet on Mondays.'], correct: 1 },
    { title: '2. Word Assassin', prompt: 'Remove exactly the two filler words that weaken this sentence. Keep the sentence grammatical.', words: ['Granny','was','really','very','worried','about','the','spaceship.'], remove: [2,3] },
    { title: '3. Verb Upgrade', prompt: 'Choose the verb that shows a fast, uncontrolled movement: The spaceship ___ across the lawn.', choices: ['travelled','hurtled','moved'], correct: 1 },
    { title: '4. Hook Builder', prompt: 'Build a dramatic opening with a loud sound, a forceful verb and a specific setting.', groups: [
      { choices: ['A faint hum','A deafening crash','A soft whisper'], correct: 1 },
      { choices: ['disturbed','shattered','interrupted'], correct: 1 },
      { choices: ['the silence.','the midnight silence in Granny’s garden.','the quiet.'], correct: 1 }
    ] },
    { title: '5. Sentence Scramble', prompt: 'Start with the crash, then show Granny’s reaction, then reveal the surprise.', parts: ['The spaceship smashed through the fence.','Granny dropped her watering can.','A tiny alien crawled out of the wreckage.'] },
    { title: '6. Your Turn', prompt: 'Write your own opening of 10–30 words about the crash. Start with action, sound or mystery. Use a capital letter and end punctuation.' }
  ];
  function shuffled(n) {
    const a = Array.from({length:n},(_,i)=>i);
    for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function startSession() {
    return {missionId:mission.id,rewardId:'hook',screenIndex:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,cleared:0,budget:0,done:false,answers:[null,[],null,[null,null,null],[],''],orders:[shuffled(3),null,shuffled(3),[shuffled(3),shuffled(3),shuffled(3)],shuffled(3)]};
  }
  function writingValid(s) {
    const t=s.trim(), n=(t.match(/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g)||[]).length;
    return n>=10&&n<=30&&/^[“"']?[A-Z]/.test(t)&&/[.!?][”"']?$/.test(t);
  }
  function check(s,i) {
    const a=s.answers[i], q=items[i];
    if(i===0||i===2)return a===q.correct;
    if(i===1)return a.length===q.remove.length&&q.remove.every(x=>a.includes(x));
    if(i===3)return q.groups.every((g,j)=>a[j]===g.correct);
    if(i===4)return a.length===3&&a.every((x,j)=>x===j);
    return writingValid(a);
  }
  function render(root,opts) {
    const s=opts.session;
    let checked=false, passed=false;
    const wrap=el('div',{class:'slice-screen forge-dialogue'});
    root.innerHTML='';root.appendChild(wrap);
    function paint() {
      wrap.innerHTML='';
      const i=s.screenIndex,q=items[i],a=s.answers[i];
      const top=el('div',{class:'forge-top'},el('div',{class:'slice-kicker'},'Hook Forge'));
      const hud=el('div',{class:'forge-hud'});
      [['coins','Coins',s.bank],['chats','Hooks',s.cleared+' / 6'],['paragon','Paragon',s.firstTryFail?'OFF':'ON']].forEach(([file,label,value])=>{
        hud.appendChild(el('div',{class:'forge-hud-card is-'+(file==='paragon'?'para '+(s.firstTryFail?'is-broken':'is-live'):file)},el('div',{class:'forge-hud-ico'},el('img',{src:'ui/hud/'+file+'.png',alt:''})),el('div',{class:'forge-hud-body'},el('div',{class:'forge-hud-label'},label),el('div',{class:'forge-hud-num'},String(value)))));
      });
      top.appendChild(hud);wrap.appendChild(top);
      wrap.appendChild(el('h2',{class:'slice-title'},mission.title));
      wrap.appendChild(el('p',{class:'slice-opener'},mission.opener));
      wrap.appendChild(el('div',{class:'slice-status'},'Prototype set 1 · Activity '+(i+1)+' of 6'));
      const panel=el('div',{class:'forge-turn'});
      panel.appendChild(el('div',{class:'forge-turn-speaker'},q.title));
      panel.appendChild(el('p',{},q.prompt));
      const row=()=>{const r=el('div',{class:'forge-opts',style:{marginBottom:'10px'}});panel.appendChild(r);return r;};
      const btn=(r,label,selected,correct,fn)=>r.appendChild(el('button',{type:'button',class:'forge-opt'+(selected?' selected':'')+(checked&&correct?' correct':'')+(checked&&selected&&!correct?' wrong':''),disabled:passed,onclick:()=>{fn();checked=false;paint();}},label));
      if(i===0||i===2){const r=row();s.orders[i].forEach(j=>btn(r,q.choices[j],a===j,j===q.correct,()=>s.answers[i]=j));}
      if(i===1){const r=row();q.words.forEach((w,j)=>btn(r,w,a.includes(j),q.remove.includes(j),()=>{s.answers[i]=a.includes(j)?a.filter(x=>x!==j):a.concat(j);}));panel.appendChild(el('p',{},q.words.filter((_,j)=>!a.includes(j)).join(' ')));}
      if(i===3){q.groups.forEach((g,k)=>{const r=row();s.orders[i][k].forEach(j=>btn(r,g.choices[j],a[k]===j,j===g.correct,()=>a[k]=j));});panel.appendChild(el('p',{},q.groups.map((g,k)=>a[k]==null?'…':g.choices[a[k]]).join(' ')));}
      if(i===4){const r=row();s.orders[i].filter(j=>!a.includes(j)).forEach(j=>btn(r,q.parts[j],false,false,()=>a.push(j)));panel.appendChild(el('p',{},a.map(j=>q.parts[j]).join(' ')));panel.appendChild(el('button',{class:'btn',disabled:passed,onclick:()=>{s.answers[i]=[];checked=false;paint();}},'Reset order'));}
      if(i===5){const input=el('textarea',{rows:3,placeholder:'Write your opening…',disabled:passed,style:{width:'100%',boxSizing:'border-box',font:'inherit',padding:'10px'},oninput:e=>{s.answers[i]=e.target.value;}});input.value=a;panel.appendChild(input);panel.appendChild(el('p',{class:'slice-opener'},'Only basic form is checked automatically, not the quality of your writing.'));}
      wrap.appendChild(panel);
      if(checked)wrap.appendChild(el('p',{role:'status',style:{color:passed?'#9dffc0':'#ff8fa3'}},passed?'Direct hit! +'+s.lastGain+' coins.':i===5?'Use 10–30 words, an opening capital and end punctuation.':i===4?'Put the crash first, Granny’s reaction second and the alien reveal last.':'Not quite. Review the choices and try again.'));
      wrap.appendChild(el('div',{class:'forge-live-actions',style:{marginTop:'12px'}},el('button',{class:'btn primary lg',onclick:()=>{
        if(passed){if(i===5){s.done=true;s.paragon=!s.firstTryFail;s.budget=s.paragon?100:Math.max(40,Math.min(92,s.bank));opts.onComplete(s);return;}s.screenIndex++;checked=false;passed=false;paint();return;}
        const v=s.answers[i];const ready=i===0||i===2?v!==null:i===1?v.length>0:i===3?v.every(x=>x!==null):i===4?v.length===3:v.trim().length>0;
        if(!ready){if(typeof toast==='function')toast('Complete the activity first','⚠️');return;}
        checked=true;passed=check(s,i);
        if(passed){s.cleared++;s.lastGain=s.hadWrong?14:18;s.bank+=s.lastGain;s.hadWrong=false;try{if(typeof confetti==='function')confetti(650,80);}catch(_){}}
        else{s.wrongChecks++;s.firstTryFail=true;s.hadWrong=true;s.bank=Math.max(0,s.bank-6);}
        paint();
      }},passed?(i===5?'Claim reward →':'Next activity →'):'Check')));
      wrap.appendChild(el('button',{class:'btn',style:{marginTop:'10px'},onclick:opts.onBack},'← Back'));
    }
    paint();
  }
  global.ForgeHook={startSession,render,check,writingValid,items};
})(window);
