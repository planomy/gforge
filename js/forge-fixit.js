/* Fix-It Forge: 6 missions, 36 screens, six editing activities each. */
(function(global){
  const packs=[
  [
    "Grammar Cadet",
    1,
    "Capitals, full stops and basic grammar",
    [
      [
        "The garden invasion",
        "alien",
        "aliens",
        "landed",
        "land",
        "the garden",
        "crashed",
        "the fence shook",
        "frightened",
        "Granny",
        "The alien"
      ],
      [
        "The missing cupcake",
        "robot",
        "robots",
        "grabbed",
        "grab",
        "the kitchen",
        "escaped",
        "the timer rang",
        "hungry",
        "Granny",
        "The robot"
      ],
      [
        "The runaway duck",
        "duck",
        "ducks",
        "splashed",
        "splash",
        "the pond",
        "quacked",
        "the water rippled",
        "noisy",
        "Granny",
        "The duck"
      ],
      [
        "The broken toaster",
        "toaster",
        "toasters",
        "sparked",
        "spark",
        "the kitchen",
        "smoked",
        "the alarm sounded",
        "dangerous",
        "Granny",
        "The toaster"
      ],
      [
        "The strange visitor",
        "visitor",
        "visitors",
        "knocked",
        "knock",
        "the hallway",
        "waited",
        "the door opened",
        "nervous",
        "Granny",
        "The visitor"
      ],
      [
        "The flying scooter",
        "scooter",
        "scooters",
        "zoomed",
        "zoom",
        "the driveway",
        "stopped",
        "the wheels squealed",
        "fast",
        "Granny",
        "The scooter"
      ]
    ]
  ],
  [
    "Tense Technician",
    1,
    "Keep verbs in the same tense",
    [
      [
        "The midnight rescue",
        "cadet",
        "cadets",
        "searched",
        "search",
        "the hangar",
        "called",
        "the radio crackled",
        "worried",
        "Granny",
        "The cadet"
      ],
      [
        "The pond mystery",
        "frog",
        "frogs",
        "jumped",
        "jump",
        "the pond",
        "croaked",
        "the reeds rustled",
        "small",
        "Granny",
        "The frog"
      ],
      [
        "The bakery raid",
        "thief",
        "thieves",
        "sneaked",
        "sneak",
        "the bakery",
        "hid",
        "the bell rang",
        "sneaky",
        "Granny",
        "The thief"
      ],
      [
        "The lost parcel",
        "courier",
        "couriers",
        "walked",
        "walk",
        "the porch",
        "paused",
        "the gate creaked",
        "tired",
        "Granny",
        "The courier"
      ],
      [
        "The noisy workshop",
        "mechanic",
        "mechanics",
        "worked",
        "work",
        "the workshop",
        "hammered",
        "the metal rattled",
        "busy",
        "Granny",
        "The mechanic"
      ],
      [
        "The rocket launch",
        "rocket",
        "rockets",
        "launched",
        "launch",
        "the spaceport",
        "roared",
        "the ground trembled",
        "powerful",
        "Granny",
        "The rocket"
      ]
    ]
  ],
  [
    "Sentence Surgeon",
    2,
    "Repair fragments and run-on sentences",
    [
      [
        "The haunted attic",
        "ghost",
        "ghosts",
        "floated",
        "float",
        "the attic",
        "vanished",
        "the floorboards creaked",
        "strange",
        "Granny",
        "The ghost"
      ],
      [
        "The mountain bridge",
        "climber",
        "climbers",
        "scrambled",
        "scramble",
        "the ravine",
        "slipped",
        "the rope snapped",
        "exhausted",
        "Granny",
        "The climber"
      ],
      [
        "The storm",
        "storm",
        "storms",
        "raged",
        "rage",
        "the valley",
        "intensified",
        "the trees swayed",
        "violent",
        "Granny",
        "The storm"
      ],
      [
        "The secret tunnel",
        "explorer",
        "explorers",
        "crawled",
        "crawl",
        "the tunnel",
        "stopped",
        "the torch flickered",
        "cautious",
        "Granny",
        "The explorer"
      ],
      [
        "The empty station",
        "train",
        "trains",
        "arrived",
        "arrive",
        "the station",
        "halted",
        "the brakes squealed",
        "late",
        "Granny",
        "The train"
      ],
      [
        "The dragon's cave",
        "dragon",
        "dragons",
        "roared",
        "roar",
        "the cavern",
        "stirred",
        "the stones trembled",
        "enormous",
        "Granny",
        "The dragon"
      ]
    ]
  ],
  [
    "Clutter Crusher",
    2,
    "Remove redundancy and repair agreement",
    [
      [
        "The icy greenhouse",
        "gardener",
        "gardeners",
        "shivered",
        "shiver",
        "the greenhouse",
        "stumbled",
        "the glass cracked",
        "cold",
        "Granny",
        "The gardener"
      ],
      [
        "The school race",
        "runner",
        "runners",
        "sprinted",
        "sprint",
        "the stadium",
        "finished",
        "the crowd cheered",
        "determined",
        "Granny",
        "The runner"
      ],
      [
        "The desert expedition",
        "traveller",
        "travellers",
        "trudged",
        "trudge",
        "the desert",
        "rested",
        "the wind howled",
        "weary",
        "Granny",
        "The traveller"
      ],
      [
        "The coral kingdom",
        "diver",
        "divers",
        "drifted",
        "drift",
        "the reef",
        "surfaced",
        "the waves splashed",
        "curious",
        "Granny",
        "The diver"
      ],
      [
        "The palace guard",
        "guard",
        "guards",
        "marched",
        "march",
        "the courtyard",
        "saluted",
        "the drums thundered",
        "alert",
        "Granny",
        "The guard"
      ],
      [
        "The midnight market",
        "merchant",
        "merchants",
        "shouted",
        "shout",
        "the market",
        "bargained",
        "the crowd murmured",
        "busy",
        "Granny",
        "The merchant"
      ]
    ]
  ],
  [
    "Precision Editor",
    3,
    "Apostrophes, commas and clear references",
    [
      [
        "The crystal city",
        "stranger",
        "strangers",
        "wandered",
        "wander",
        "the city",
        "paused",
        "the bells chimed",
        "bewildered",
        "Granny",
        "The stranger"
      ],
      [
        "The frozen base",
        "scientist",
        "scientists",
        "tested",
        "test",
        "the laboratory",
        "waited",
        "the machine hummed",
        "anxious",
        "Granny",
        "The scientist"
      ],
      [
        "The old library",
        "reader",
        "readers",
        "whispered",
        "whisper",
        "the library",
        "listened",
        "the pages rustled",
        "absorbed",
        "Granny",
        "The reader"
      ],
      [
        "The alien palace",
        "commander",
        "commanders",
        "paced",
        "pace",
        "the throne room",
        "shouted",
        "the doors slammed",
        "furious",
        "Granny",
        "The commander"
      ],
      [
        "The secret orchard",
        "picker",
        "pickers",
        "worked",
        "work",
        "the orchard",
        "rested",
        "the leaves rustled",
        "cheerful",
        "Granny",
        "The picker"
      ],
      [
        "The time machine",
        "engineer",
        "engineers",
        "experimented",
        "experiment",
        "the workshop",
        "hesitated",
        "the clock ticked",
        "uncertain",
        "Granny",
        "The engineer"
      ]
    ]
  ],
  [
    "Master Editor",
    3,
    "Polish complete paragraphs",
    [
      [
        "The final portal",
        "explorer",
        "explorers",
        "hurried",
        "hurry",
        "the palace",
        "hesitated",
        "the portal shimmered",
        "hopeful",
        "Granny",
        "The explorer"
      ],
      [
        "The floating garden",
        "astronaut",
        "astronauts",
        "floated",
        "float",
        "the space station",
        "landed",
        "the engines hummed",
        "astonished",
        "Granny",
        "The astronaut"
      ],
      [
        "The glass bridge",
        "traveller",
        "travellers",
        "crossed",
        "cross",
        "the canyon",
        "paused",
        "the glass creaked",
        "apprehensive",
        "Granny",
        "The traveller"
      ],
      [
        "The silent town",
        "messenger",
        "messengers",
        "rushed",
        "rush",
        "the town square",
        "stopped",
        "the clock chimed",
        "confused",
        "Granny",
        "The messenger"
      ],
      [
        "The lost signal",
        "pilot",
        "pilots",
        "landed",
        "land",
        "the airfield",
        "waited",
        "the radio crackled",
        "relieved",
        "Granny",
        "The pilot"
      ],
      [
        "Doompickle's return",
        "commander",
        "commanders",
        "stormed",
        "storm",
        "the command centre",
        "shouted",
        "the sirens wailed",
        "defiant",
        "Granny",
        "The commander"
      ]
    ]
  ]
];
  const cfg=global.DIALOGUE_BUDGET||{perClear:14,cleanBonus:4,wrongPenalty:6,floor:40,cap:92,paragon:100};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const choice=(label,correct,...others)=>({label,options:[correct,...others],correct:0});
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const lower=s=>s.charAt(0).toLowerCase()+s.slice(1);
  function build(row,k,level,missionIndex){
    const [title,noun,plural,past,base,place,second,event,adj,name,subject]=row;
    const singular='The '+noun, pluralSubject='The '+plural;
    const verbPhrase=(v)=>singular+' '+v+' near '+place+'.';
    const eventSentence=cap(event)+'.';
    const present=base.endsWith('sh')||base.endsWith('ch')||base.endsWith('s')||base.endsWith('x')?base+'es':base.endsWith('y')&&!/[aeiou]y$/.test(base)?base.slice(0,-1)+'ies':base+'s';
    const correctCapital=verbPhrase(past);
    const wrongCapital=lower(correctCapital);
    const punct=[choice('Fix the capital letter.',correctCapital,wrongCapital,correctCapital.replace('The ','the ').replace(/\.$/,'!')),
      choice('Finish the statement with a full stop.',eventSentence,cap(event)+'?',cap(event)+',')];
    const tense=[choice('Yesterday…',verbPhrase(past),verbPhrase(present),verbPhrase('will '+base)),
      choice('Every day…',pluralSubject+' '+base+' near '+place+'.',pluralSubject+' '+present+' near '+place+'.',pluralSubject+' '+past+' near '+place+'.')];
    const sentence=[choice('Fix the run-on sentence.',correctCapital+' '+eventSentence,correctCapital.slice(0,-1)+' '+event+'.',correctCapital.slice(0,-1)+', '+event+'.'),
      choice('Complete the sentence.',singular+' '+second+'.','Because '+lower(singular)+' '+second+'.','Near '+place+'.')];
    const grammar=[choice('Yesterday: choose the correct verb.',pluralSubject+' were '+adj+'.',pluralSubject+' was '+adj+'.',pluralSubject+' is '+adj+'.'),
      choice('One '+noun+' owns the bag.', 'The '+noun+'\'s bag was missing.','The '+plural+'\' bag was missing.','The '+noun+'s bag was missing.')];
    // irregular plural: wrong possessive is intentionally a different number.
    if(new Set(grammar[1].options).size!==3)grammar[1].options[2]='The '+noun+' bag were missing.';
    const clutter=[choice('Remove repeated meaning.',name+' returned to '+place+'.',name+' returned back to '+place+'.',name+' returned back again to '+place+'.'),
      choice('Keep the meaning without filler words.',name+' was '+adj+'.',name+' was really very '+adj+'.',name+' was just really very '+adj+'.')];
    const edits=[
      choice('Fix sentence 1.',correctCapital,wrongCapital,correctCapital.slice(0,-1)+','),
      choice('Fix sentence 2.',singular+' '+second+'.',singular+' will '+base+'.','Because '+lower(singular)+' '+second+'.'),
      choice('Fix sentence 3.',name+' was '+adj+'.',name+' were '+adj+'.',name+' was just really very '+adj+'.'),
      choice('Fix sentence 4.',eventSentence,lower(event)+'.',cap(event)+',')
    ];
    const original=[wrongCapital,singular+' will '+base+'.',name+' were '+adj+'.',lower(event)+'.'];
    // Rotate the first five activities by mission emphasis, keeping paragraph repair last.
    const blocks=[punct,tense,sentence,grammar,clutter];
    const titles=['Capitals and punctuation','Keep the tense','Repair the sentence','Grammar and apostrophes','Cut the clutter'];
    const order=[[0,1,2,3,4],[1,0,2,3,4],[2,0,1,3,4],[4,3,0,1,2],[3,0,1,2,4],[0,1,2,3,4]][missionIndex];
    return {title,level,groups:order.map(j=>blocks[j]).concat([edits]),titles:order.map((j,i)=>(i+1)+'. '+titles[j]).concat(['6. Paragraph repair']),edits,original,paragraph:a=>a.join(' ')};
  }
  const missions=packs.map((p,i)=>({id:'fixit-mission-'+(i+1),strand:'fixit',strandName:'Fix-It Forge',title:p[0],level:p[1],opener:p[2],reward:'fixit',sets:p[3].map((r,j)=>build(r,i*6+j,p[1],i))}));
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  const getSet=s=>global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];
  const blocks=q=>q.groups;
  function reset(s){const q=getSet(s);s.answers=blocks(q).map((b,i)=>b.map(()=>null));s.orders=blocks(q).map(b=>b.map(c=>shuffle(c.options.map((_,j)=>j))));s.results=Array(6).fill(null);s.screenPassed=false;s.screenHadWrong=false;}
  function startSession(m=missions[0]){const s={missionId:m.id,rewardId:'fixit',screenIndex:0,cleared:0,bank:0,budget:0,wrongChecks:0,firstTryFail:false,paragon:false,done:false};reset(s);return s;}
  function ready(s,i){return s.answers[i].every(v=>v!==null);}
  function check(s,i){const q=getSet(s),a=s.answers[i];return blocks(q)[i].every((c,j)=>a[j]===c.correct);}
  function checkSet(s){if(s.screenPassed)return 'passed';if(!s.answers.every((_,i)=>ready(s,i)))return 'incomplete';s.results=s.answers.map((_,i)=>check(s,i));if(!s.results.every(Boolean)){s.wrongChecks++;s.firstTryFail=true;s.screenHadWrong=true;s.bank=Math.max(0,s.bank-cfg.wrongPenalty);return 'retry';}s.screenPassed=true;s.cleared++;s.lastGain=cfg.perClear+(s.screenHadWrong?0:cfg.cleanBonus);s.bank+=s.lastGain;s.paragon=s.cleared===6&&!s.firstTryFail;s.budget=s.cleared===6?(s.paragon?cfg.paragon:Math.max(cfg.floor,Math.min(cfg.cap,s.bank))):s.bank;return 'passed';}
  function nextSet(s){if(!s.screenPassed||s.screenIndex===5)return false;s.screenIndex++;reset(s);return true;}
  function paragraph(s){const q=getSet(s);return q.paragraph(q.edits.map((c,j)=>s.answers[5][j]===null?q.original[j]:c.options[s.answers[5][j]]));}
  function render(root,opts){
    const s=opts.session,q=getSet(s),m=global.SLICE_MISSIONS[s.missionId],titles=q.titles;
    root.innerHTML='';const wrap=el('div',{class:'slice-screen forge-dialogue'});root.appendChild(wrap);
    const header=el('div',{style:{position:'sticky',top:'0',zIndex:'5',background:'#211426',padding:'8px 0',borderBottom:'1px solid rgba(126,203,255,.18)'}});wrap.appendChild(header);
    const body=el('div',{style:{display:'flex',flexDirection:'column',gap:'10px',marginTop:'10px'}});wrap.appendChild(body);
    const panels=titles.map(()=>{const p=el('div',{class:'forge-turn',style:{scrollMarginTop:'150px'}});body.appendChild(p);return p;});
    const feedback=el('p',{role:'status','aria-live':'polite'});wrap.appendChild(feedback);
    const action=el('button',{class:'btn primary lg',type:'button',onclick:submit},s.screenPassed?(s.cleared===6?'Claim reward →':'Next set →'):'Check');
    wrap.appendChild(el('div',{class:'forge-live-actions'},action));
    const foot=el('div',{class:'forge-footer',style:{display:'flex',gap:'8px',marginTop:'10px'}},el('button',{class:'btn',onclick:opts.onBack},'← Back'));wrap.appendChild(foot);
    let celebrating=false;
    function paintHeader(){header.innerHTML='';if(opts.onHome)header.appendChild(forgeHomeRow(opts.onHome));const top=el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'}},el('div',{class:'slice-kicker'},'Fix-It Forge · '+m.title));
      const hud=el('div',{class:'forge-hud',style:{position:'static',width:'auto',maxWidth:'100%'}});
      [['coins','Coins',s.cleared===6?s.budget:s.bank],['chats','Sets',s.cleared+' / 6'],['paragon','Paragon',s.firstTryFail?'OFF':'ON']].forEach(([file,label,value])=>hud.appendChild(el('div',{class:'forge-hud-card is-'+(file==='paragon'?'para '+(s.firstTryFail?'is-broken':'is-live'):file)},el('div',{class:'forge-hud-ico'},el('img',{src:'ui/hud/'+file+'.png',alt:''})),el('div',{class:'forge-hud-body'},el('div',{class:'forge-hud-label'},label),el('div',{class:'forge-hud-num'},String(value))))));
      top.appendChild(hud);header.appendChild(top);header.appendChild(el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}},q.title));header.appendChild(el('div',{class:'slice-status'},'Set '+(s.screenIndex+1)+' of 6 · '+s.results.filter(Boolean).length+' / 6 activities correct'));}
    function paint(i){const p=panels[i],a=s.answers[i],locked=s.results[i]===true,wrong=s.results[i]===false;p.innerHTML='';p.style.borderColor=locked?'#4ade80':wrong?'#ff5a7a':'';p.appendChild(el('div',{class:'forge-turn-speaker'},titles[i]+(locked?' ✓':'')));
      const changed=fn=>{fn();s.results[i]=null;paint(i);};
      const button=(label,selected,correct,fn)=>el('button',{type:'button',class:'forge-opt'+(selected?' selected':'')+((locked||wrong)&&selected?(correct?' correct':' wrong'):''),disabled:locked,onclick:()=>changed(fn)},label);
      if(i===5)p.appendChild(el('p',{style:{color:'#ffb2a8'}},q.original.join(' ')));
      blocks(q)[i].forEach((c,j)=>{p.appendChild(el('p',{style:{margin:'6px 0 4px'}},c.label));const row=el('div',{class:'forge-opts',style:{marginBottom:'6px'}});s.orders[i][j].forEach(k=>row.appendChild(button(c.options[k],a[j]===k,k===c.correct,()=>a[j]=k)));p.appendChild(row);});
      if(i===5){p.appendChild(el('div',{class:'forge-turn-speaker'},'Your repaired paragraph'));p.appendChild(el('div',{class:'forge-live',style:{minHeight:'45px',lineHeight:'1.5',color:'#fff4e8'},role:'status','aria-live':'polite'},paragraph(s)||'Your paragraph appears here…'));}
      if(wrong)p.appendChild(el('p',{style:{color:'#ff8fa3',margin:'4px 0'}},'Review the red choices.'));}
    function submit(){if(celebrating)return;if(s.screenPassed){if(nextSet(s)){render(root,opts);root.scrollIntoView({block:'start'});}else{s.done=true;opts.onComplete(s);}return;}
      const result=checkSet(s);if(result==='incomplete'){feedback.textContent='Finish all six activities first.';panels[s.answers.findIndex((_,i)=>!ready(s,i))].scrollIntoView({block:'center',behavior:'smooth'});return;}
      paintHeader();panels.forEach((_,i)=>paint(i));feedback.style.color=result==='passed'?'#9dffc0':'#ff8fa3';feedback.textContent=result==='passed'?'Set cleared! +'+s.lastGain+' coins.':'Correct activities are locked. Fix the red activities.';
      if(result==='passed'){action.textContent=s.cleared===6?'Claim reward →':'Next set →';action.classList.add('forge-btn-pulse');celebrating=true;action.disabled=true;try{if(typeof confetti==='function')confetti(!s.firstTryFail?4200:2800,!s.firstTryFail?160:90);}catch(_){}if(typeof toast==='function')toast(!s.firstTryFail?'Paragon streak!':'Set cleared!',!s.firstTryFail?'💎':'🎉');setTimeout(()=>{celebrating=false;action.disabled=false;},!s.firstTryFail?2800:2300);}
      else panels[s.results.indexOf(false)].scrollIntoView({block:'center',behavior:'smooth'});}
    paintHeader();panels.forEach((_,i)=>paint(i));
  }
  global.ForgeFixit={missions,startSession,checkSet,nextSet,check,paragraph,render,getSet,blocks};
})(window);
