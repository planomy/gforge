/* Hook Forge: five checked activities and a live, read-only review. */
(function (global) {
  const mission = {
    id: 'hook-crash-test', strand: 'hook', strandName: 'Hook Forge', level: 1,
    title: 'An unexpected landing',
    opener: "An alien spaceship has crashed in Granny’s backyard. Build an opening that makes readers want to know what happens next.",
    reward: 'hook'
  };
  global.SLICE_MISSIONS[mission.id] = mission;
  const firstItems = [
    { title: '1. Hook Hunter', prompt: 'Which opening starts immediately with action?', choices: ['Granny lived in a house with a garden.', 'Granny dived behind the wheelbarrow as a spaceship tore through the fence.', 'The garden was usually quiet on Mondays.'], correct: 1 },
    { title: '2. Word Assassin', prompt: 'Remove exactly the two filler words that weaken this sentence. Keep the sentence grammatical.', words: ['Granny','was','really','very','worried','about','the','spaceship.'], remove: [2,3] },
    { title: '3. Verb Upgrade', prompt: 'Choose the verb that shows a fast, uncontrolled movement: The spaceship ___ across the lawn.', choices: ['travelled','hurtled','moved'], correct: 1 },
    { title: '4. Hook Builder', prompt: 'Build a dramatic opening with a loud sound, a forceful verb and a specific setting.', groups: [
      { choices: ['A faint hum','A deafening crash','A soft whisper'], correct: 1 },
      { choices: ['disturbed','shattered','interrupted'], correct: 1 },
      { choices: ['the silence.','the midnight silence in Granny’s garden.','the quiet.'], correct: 1 }
    ] },
    { title: '5. Extend your hook', prompt: 'Click all three sentences in the order you prefer. They will appear after your hook to build an opening paragraph.', parts: ['Blue sparks danced across the spaceship’s battered hull.','A strange green glow spilled across the flower beds.','Granny stood beside her prized roses, clutching a garden rake.'] },
    { title: '6. Review your opening', prompt: 'Read your complete opening paragraph. Your hook comes first, followed by the three sentences in your chosen order. Review it before you Check.' }
  ];
  function makeSet(title, opener, choices, words, remove, verbPrompt, verbs, groups, parts) {
    return {title,opener,items:[
      {...firstItems[0],choices,correct:1},
      {...firstItems[1],words:words.split(' '),remove},
      {...firstItems[2],prompt:verbPrompt,choices:verbs,correct:1},
      {...firstItems[3],groups:groups.map(choices=>({choices,correct:1}))},
      {...firstItems[4],parts},
      {...firstItems[5]}
    ]};
  }
  const sets=[
    {title:mission.title,opener:mission.opener,items:firstItems},
    makeSet('The garden shed','Something strange is hiding inside Granny’s shed.',
      ['Granny owned a garden shed.','The shed door flew open as Granny leapt backwards.','It was a normal afternoon.'],
      'Granny was really very nervous about the shed.',[2,3],
      'Choose the verb that shows a sudden, violent movement: The creature ___ against the door.',
      ['moved','slammed','went'],
      [['A faint tap','A thunderous bang','A soft rustle'],['disturbed','shattered','interrupted'],['the quiet.','the evening silence behind Granny’s shed.','the silence.']],
      ['A pair of enormous eyes glowed inside the shed.','Granny gripped the handle of her broom.','Loose tools rattled on the wooden shelves.']),
    makeSet('The mysterious parcel','A mysterious parcel has appeared on Granny’s doorstep.',
      ['Granny received parcels sometimes.','Granny snatched her hand away as the parcel exploded into sparks.','The doorstep was made of concrete.'],
      'The parcel was really very unusual in appearance.',[3,4],
      'Choose the verb that shows a sudden, forceful movement: The lid ___ off the parcel.',
      ['moved','burst','went'],
      [['A faint tick','A deafening crack','A gentle hum'],['disturbed','shattered','interrupted'],['the quiet.','the morning silence on Granny’s porch.','the silence.']],
      ['Silver wires curled around the parcel’s edges.','Granny held a pair of kitchen tongs.','A purple light pulsed inside the cardboard box.']),
    makeSet('Cupcake catastrophe','Aliens have invaded the annual cupcake competition.',
      ['The competition happened every year.','Granny lunged across the table as an alien grabbed her cupcake.','There were several tables in the hall.'],
      'The judges were really very shocked by the aliens.',[3,4],
      'Choose the verb that shows a rapid, forceful movement: The alien ___ through the crowd.',
      ['walked','charged','travelled'],
      [['A quiet cough','A deafening shriek','A gentle whisper'],['disturbed','shattered','interrupted'],['the quiet.','the tense silence inside the competition hall.','the silence.']],
      ['Pink frosting covered the alien’s claws.','Granny stood beside her decorated cupcake tower.','The judges stared at a hovering silver saucer.']),
    makeSet('Abduction malfunction','Granny finds herself aboard a malfunctioning spaceship.',
      ['The spaceship had many rooms.','Granny grabbed a railing as the floor tilted beneath her.','Granny had never been on this spaceship before.'],
      'Granny was really very alarmed by the controls.',[2,3],
      'Choose the verb that shows a fast, uncontrolled movement: The spaceship ___ towards the moon.',
      ['travelled','hurtled','moved'],
      [['A faint beep','A deafening alarm','A soft hum'],['disturbed','shattered','interrupted'],['the quiet.','the tense silence inside the cockpit.','the silence.']],
      ['Red warning lights flashed across the control panel.','Granny clung to the steel railing.','Loose cables swung above the pilot’s seat.']),
    makeSet('Doompickle’s showdown','Granny faces Commander Doompickle in his enormous alien palace.',
      ['The palace was very large.','Granny rolled behind a pillar as Doompickle’s throne erupted in sparks.','Doompickle lived in a palace.'],
      'The commander was really very angry about his defeat.',[3,4],
      'Choose the verb that shows a sudden, powerful movement: Doompickle ___ his fist against the throne.',
      ['placed','slammed','put'],
      [['A faint murmur','A thunderous roar','A soft sigh'],['disturbed','shattered','interrupted'],['the quiet.','the uneasy silence inside Doompickle’s throne room.','the silence.']],
      ['Green flames flickered beneath the commander’s throne.','Granny stood beside a towering stone pillar.','A fleet of tiny drones hovered near the ceiling.'])
  ];
  function currentItems(s){return sets[s.screenIndex].items;}
  function resetSet(s){
    s.answers=[null,[],null,[null,null,null],[],''];
    s.orders=[shuffled(3),null,shuffled(3),[shuffled(3),shuffled(3),shuffled(3)],shuffled(3)];
    s.results=Array(6).fill(null);s.screenHadWrong=false;s.screenPassed=false;
  }
  function shuffled(n) {
    const a = Array.from({length:n},(_,i)=>i);
    for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function startSession() {
    const s={missionId:mission.id,rewardId:'hook',screenIndex:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,cleared:0,budget:0,done:false};resetSet(s);return s;
  }
  function reviewText(s) {
    const items=currentItems(s);
    const choices=s.answers[3];
    const hook=choices.every(j=>j!==null)?items[3].groups.map((g,i)=>g.choices[choices[i]]).join(' '):'';
    return [hook,...s.answers[4].map(j=>items[4].parts[j])].filter(Boolean).join(' ');
  }
  function writingValid(s) {
    const t=s.trim(), n=(t.match(/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g)||[]).length;
    return n>=10&&n<=30&&/^[“"']?[A-Z]/.test(t)&&/[.!?][”"']?$/.test(t);
  }
  function check(s,i) {
    const a=s.answers[i], q=currentItems(s)[i];
    if(i===0||i===2)return a===q.correct;
    if(i===1)return a.length===q.remove.length&&q.remove.every(x=>a.includes(x));
    if(i===3)return q.groups.every((g,j)=>a[j]===g.correct);
    if(i===4)return a.length===q.parts.length&&new Set(a).size===q.parts.length&&a.every(x=>Number.isInteger(x)&&x>=0&&x<q.parts.length);
    return writingValid(a);
  }
  function ready(s,i) {
    const v=s.answers[i];
    return i===0||i===2?v!==null:i===1?v.length>0:i===3?v.every(x=>x!==null):i===4?v.length===3:v.trim().length>0;
  }
  function checkSet(s) {
    if(s.screenPassed)return 'passed';
    const activities=currentItems(s).slice(0,5);
    if(!activities.every((_,i)=>ready(s,i)))return 'incomplete';
    s.results=activities.map((_,i)=>check(s,i));
    if(!s.results.every(Boolean)){
      s.wrongChecks++;s.firstTryFail=true;s.screenHadWrong=true;s.bank=Math.max(0,s.bank-6);
      return 'retry';
    }
    s.screenPassed=true;s.cleared++;
    s.lastGain=s.screenHadWrong?14:18;s.bank+=s.lastGain;
    s.paragon=!s.firstTryFail&&s.cleared===sets.length;
    s.budget=s.cleared===sets.length?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;
    return 'passed';
  }
  function nextSet(s){
    if(!s.screenPassed||s.screenIndex>=sets.length-1)return false;
    s.screenIndex++;resetSet(s);return true;
  }
  function render(root,opts) {
    const s=opts.session;
    const set=sets[s.screenIndex],items=set.items;
    s.results=s.results||items.map(()=>null);
    let passed=s.screenPassed,celebrating=false;
    const wrap=el('div',{class:'slice-screen forge-dialogue'});
    root.innerHTML='';root.appendChild(wrap);
    const header=el('div',{style:{position:'sticky',top:'0',zIndex:'5',background:'#211426',padding:'8px 0',borderBottom:'1px solid rgba(126,203,255,.18)'}});
    wrap.appendChild(header);
    const body=el('div',{style:{display:'flex',flexDirection:'column',gap:'12px',marginTop:'12px'}});
    wrap.appendChild(body);
    const composition=el('div',{style:{display:'flex',flexDirection:'column',gap:'10px',padding:'10px',border:'1px solid rgba(126,203,255,.3)',borderRadius:'12px',background:'rgba(126,203,255,.035)'}});
    composition.appendChild(el('div',{class:'slice-kicker',style:{paddingRight:'0'}},'Build your opening paragraph'));
    const panels=items.map((_,i)=>{const p=el('div',{class:'forge-turn',style:{scrollMarginTop:'150px'}});if(i===3)body.appendChild(composition);(i<3?body:composition).appendChild(p);return p;});
    const feedback=el('p',{role:'status','aria-live':'polite',style:{margin:'10px 0'}});
    wrap.appendChild(feedback);
    const action=el('button',{class:'btn primary lg',type:'button',onclick:submit},'Check');
    wrap.appendChild(el('div',{class:'forge-live-actions',style:{marginTop:'12px'}},action));
    const footer=el('div',{class:'forge-footer',style:{display:'flex',gap:'8px',marginTop:'10px',flexWrap:'wrap'}});
    footer.appendChild(el('button',{type:'button',class:'btn',onclick:opts.onBack},'← Back'));
    if(opts.onHome)footer.appendChild(el('button',{type:'button',class:'btn',onclick:opts.onHome},'⌂ Home'));
    wrap.appendChild(footer);
    function paintHeader(){
      header.innerHTML='';
      const top=el('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'8px'}},el('div',{class:'slice-kicker'},'Hook Forge'));
      const hud=el('div',{class:'forge-hud',style:{position:'static',width:'auto',maxWidth:'100%'}});
      [['coins','Coins',passed&&s.cleared===sets.length?s.budget:s.bank],['chats','Sets',s.cleared+' / '+sets.length],['paragon','Paragon',s.firstTryFail?'OFF':'ON']].forEach(([file,label,value])=>{
        hud.appendChild(el('div',{class:'forge-hud-card is-'+(file==='paragon'?'para '+(s.firstTryFail?'is-broken':'is-live'):file)},el('div',{class:'forge-hud-ico'},el('img',{src:'ui/hud/'+file+'.png',alt:''})),el('div',{class:'forge-hud-body'},el('div',{class:'forge-hud-label'},label),el('div',{class:'forge-hud-num'},String(value)))));
      });
      top.appendChild(hud);header.appendChild(top);
      header.appendChild(el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}},set.title));
      header.appendChild(el('p',{class:'slice-opener'},set.opener));
      header.appendChild(el('div',{class:'slice-status',style:{marginBottom:'0'}},'Set '+(s.screenIndex+1)+' of '+sets.length+' · '+s.results.filter(Boolean).length+' / 5 activities correct'));
    }
    function paintPanel(i){
      const q=items[i],a=s.answers[i],panel=panels[i],locked=s.results[i]===true,wrong=s.results[i]===false;
      panel.innerHTML='';
      panel.style.borderColor=locked?'#4ade80':wrong?'#ff5a7a':'';
      panel.appendChild(el('div',{class:'forge-turn-speaker'},q.title+(locked?' ✓':'')));
      panel.appendChild(el('p',{style:{margin:'0 0 10px'}},q.prompt));
      const row=()=>{const r=el('div',{class:'forge-opts',style:{marginBottom:'10px'}});panel.appendChild(r);return r;};
      const change=fn=>{fn();s.results[i]=null;paintPanel(i);if(i===3||i===4)paintPanel(5);};
      const btn=(r,label,selected,correct,fn)=>r.appendChild(el('button',{type:'button',class:'forge-opt'+(selected?' selected':'')+((locked||wrong)&&selected?(correct?' correct':' wrong'):'') ,disabled:locked,onclick:()=>change(fn)},label));
      if(i===0||i===2){const r=row();s.orders[i].forEach(j=>btn(r,q.choices[j],a===j,j===q.correct,()=>s.answers[i]=j));}
      if(i===1){const r=row();q.words.forEach((w,j)=>btn(r,w,a.includes(j),q.remove.includes(j),()=>{s.answers[i]=a.includes(j)?a.filter(x=>x!==j):a.concat(j);}));panel.appendChild(el('p',{},q.words.filter((_,j)=>!a.includes(j)).join(' ')));}
      if(i===3){q.groups.forEach((g,k)=>{const r=row();s.orders[i][k].forEach(j=>btn(r,g.choices[j],a[k]===j,j===g.correct,()=>a[k]=j));});panel.appendChild(el('p',{},q.groups.map((g,k)=>a[k]==null?'…':g.choices[a[k]]).join(' ')));}
      if(i===4){const r=row();s.orders[i].forEach(j=>{const position=a.indexOf(j);const b=el('button',{type:'button',class:'forge-opt'+(position>=0?' selected':''),disabled:locked||position>=0,onclick:()=>change(()=>a.push(j))},(position>=0?(position+1)+'. ':'')+q.parts[j]);r.appendChild(b);});panel.appendChild(el('button',{class:'btn',disabled:locked,onclick:()=>change(()=>s.answers[i]=[])},'Reset order'));}
      if(i===5){panel.appendChild(el('div',{class:'forge-live',role:'status','aria-live':'polite',style:{minHeight:'60px',marginBottom:'10px',lineHeight:'1.5',color:reviewText(s)?'#fff4e8':'var(--muted)'}},reviewText(s)||'Your hook and supporting sentences will appear here…'));}
      if(wrong)panel.appendChild(el('p',{class:'hook-feedback',style:{color:'#ff8fa3',margin:'4px 0 8px'}},i===5?'Use 10–30 words, an opening capital and end punctuation.':i===4?'Select each of the three supporting sentences once.':'Not quite. Review the choices and try again.'));
    }
    function submit(){
      if(celebrating)return;
      if(passed){if(nextSet(s)){render(root,opts);root.scrollIntoView({block:'start'});return;}s.done=true;opts.onComplete(s);return;}
      const result=checkSet(s);
      if(result==='incomplete'){
        feedback.style.color='#ffd27a';feedback.textContent='Complete all five activities before checking.';
        panels[items.slice(0,5).findIndex((_,i)=>!ready(s,i))].scrollIntoView({block:'center',behavior:'smooth'});return;
      }
      passed=result==='passed';
      paintHeader();panels.forEach((_,i)=>paintPanel(i));
      feedback.style.color=passed?'#9dffc0':'#ff8fa3';
      feedback.textContent=passed?'Set cleared! +'+s.lastGain+' coins.':'Correct activities are locked. Fix the red activities and check again.';
      if(passed){
        action.textContent=s.cleared===sets.length?'Claim reward →':'Next set →';
        action.classList.add('forge-btn-pulse');
        celebrating=true;action.disabled=true;
        try{if(typeof confetti==='function')confetti(!s.firstTryFail?4200:2800,!s.firstTryFail?160:90);}catch(_){}
        if(typeof toast==='function')toast(!s.firstTryFail?'Paragon streak! Zero errors!':'Set cleared!',!s.firstTryFail?'💎':'🎉');
        setTimeout(()=>{celebrating=false;action.disabled=false;},!s.firstTryFail?2800:2300);
      }else{
        panels[s.results.indexOf(false)].scrollIntoView({block:'center',behavior:'smooth'});
      }
    }
    paintHeader();panels.forEach((_,i)=>paintPanel(i));
  }
  global.ForgeHook={startSession,render,check,checkSet,nextSet,reviewText,writingValid,sets,items:firstItems};
})(window);
