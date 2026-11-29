/* Sense Forge: six missions and 36 original sensory scenes. */
(function(global){
  const packs=[
  [
    "Sense Cadet",
    1,
    "Identify the five senses",
    [
      [
        "Granny's kitchen",
        "Golden cupcakes lined the cooling rack.",
        "The timer chimed three times.",
        "Warm air brushed Granny's cheeks.",
        "Vanilla drifted from the oven.",
        "Sweet icing melted on her tongue.",
        "Her mouth watered at the sight of the cupcakes."
      ],
      [
        "The garden",
        "Purple petals dotted the lawn.",
        "Bees buzzed around the lavender.",
        "Damp grass tickled Granny's ankles.",
        "Fresh mint scented the air.",
        "A ripe strawberry tasted sweet and tangy.",
        "Granny's shoulders relaxed."
      ],
      [
        "The beach",
        "White foam curled around the rocks.",
        "Waves crashed against the shore.",
        "Gritty sand rubbed between her toes.",
        "The sea breeze carried the scent of seaweed.",
        "Salt lingered on her lips.",
        "Granny squeezed her eyes shut against the spray."
      ],
      [
        "The workshop",
        "Silver screws covered the bench.",
        "A drill whirred beside the door.",
        "The metal handle felt cold against her palm.",
        "The scent of machine oil hung in the air.",
        "Her lemon sweet tasted sharp.",
        "Granny's fingers tightened around the spanner."
      ],
      [
        "The picnic",
        "Red apples filled the basket.",
        "Magpies warbled in the branches.",
        "The rough blanket scratched her knees.",
        "Cut grass scented the park.",
        "The apple tasted crisp and sweet.",
        "Granny grinned and reached for another slice."
      ],
      [
        "The rainy afternoon",
        "Raindrops streaked the window.",
        "Rain drummed against the roof.",
        "A damp sleeve clung to her wrist.",
        "Wet earth scented the air.",
        "Hot cocoa tasted rich and sweet.",
        "Granny shivered and pulled her cardigan closer."
      ]
    ]
  ],
  [
    "Scene Scout",
    1,
    "Concrete sights, sounds and textures",
    [
      [
        "The alien landing",
        "Green sparks flickered beneath the saucer.",
        "A metallic thud shook the fence.",
        "The paving stones trembled beneath her boots.",
        "The air smelled of burnt rubber.",
        "Granny's mint tasted cool.",
        "Her knees wobbled as she stared at the saucer."
      ],
      [
        "The market",
        "Scarlet peppers filled wooden crates.",
        "Traders called across the crowded aisle.",
        "A wicker basket scratched her arm.",
        "Roasted spices scented the stalls.",
        "A sample of mango tasted sugary.",
        "Granny rubbed her hands together eagerly."
      ],
      [
        "The mountain camp",
        "Snow capped the jagged peaks.",
        "Wind whistled between the tents.",
        "The icy ground numbed her toes.",
        "Woodsmoke drifted from the fire.",
        "Her tea tasted smoky and bitter.",
        "Granny tucked her hands under her arms."
      ],
      [
        "The bakery contest",
        "Rows of pink cakes sparkled beneath the lights.",
        "The crowd clapped in uneven bursts.",
        "Sticky icing coated her fingertips.",
        "Warm cinnamon scented the hall.",
        "Lemon frosting tasted pleasantly sour.",
        "Granny's cheeks lifted into a proud smile."
      ],
      [
        "The train station",
        "Yellow lights reflected on the tracks.",
        "Brakes squealed along the platform.",
        "A gust tugged at her coat.",
        "Diesel fumes hung near the platform.",
        "Her peppermint tasted sharp and cool.",
        "Granny bounced impatiently on her heels."
      ],
      [
        "The duck pond",
        "Ripples shimmered around the reeds.",
        "Ducks quacked beside the bank.",
        "Cool mud squelched beneath her shoes.",
        "The pond smelled of wet leaves.",
        "Her picnic sandwich tasted salty.",
        "Granny threw her head back and laughed."
      ]
    ]
  ],
  [
    "Atmosphere Expert",
    2,
    "Choose details that create a mood",
    [
      [
        "The haunted attic",
        "Long shadows stretched across the rafters.",
        "A floorboard creaked in the darkness.",
        "A cobweb brushed her forehead.",
        "The air smelled of stale timber.",
        "Her forgotten tea tasted bitter.",
        "Granny's breath caught in her throat."
      ],
      [
        "The hidden cave",
        "Pale crystals gleamed on the ceiling.",
        "Water dripped into a distant pool.",
        "Cold stone pressed against her fingertips.",
        "A musty scent rose from the damp walls.",
        "Her water tasted faintly mineral.",
        "Granny stood rigid, listening."
      ],
      [
        "The abandoned arcade",
        "Faded neon signs hung above dark machines.",
        "A loose panel rattled in the silence.",
        "Dust coated the joystick beneath her fingers.",
        "The room smelled of damp carpet.",
        "Her chewing gum had lost its sweetness.",
        "Granny glanced nervously over her shoulder."
      ],
      [
        "The forest at dusk",
        "Dark trunks stood against a violet sky.",
        "Twigs snapped beyond the path.",
        "A thorn snagged her sleeve.",
        "The scent of pine needles filled the air.",
        "A piece of dark chocolate tasted bitter.",
        "Granny's pulse quickened."
      ],
      [
        "The frozen station",
        "Blue frost traced the window frames.",
        "Ice cracked beneath the platform.",
        "The frozen rail stung her fingertips.",
        "A faint scent of smoke drifted from a chimney.",
        "Her hot soup tasted salty.",
        "Granny's teeth chattered."
      ],
      [
        "The deserted palace",
        "Cracked mosaics gleamed beneath the moonlight.",
        "An echo followed each footstep.",
        "Cold marble pressed beneath her palm.",
        "Dust and old incense scented the chamber.",
        "Her dry biscuit tasted bland.",
        "Granny drew a slow, uneasy breath."
      ]
    ]
  ],
  [
    "Show, Don't Tell",
    2,
    "Reveal feelings through physical reactions",
    [
      [
        "The surprise party",
        "Colourful streamers hung from the ceiling.",
        "Friends cheered as the door opened.",
        "Paper confetti brushed her hair.",
        "Chocolate cake scented the room.",
        "The birthday cake tasted sweet.",
        "Granny's face broke into a broad smile."
      ],
      [
        "The runaway scooter",
        "The speedometer needle swung to its limit.",
        "The motor screamed down the hill.",
        "The handlebars vibrated against her palms.",
        "Burnt rubber scented the road.",
        "Her mouth tasted dry and metallic.",
        "Granny's knuckles whitened around the grips."
      ],
      [
        "The missing kitten",
        "Tiny pawprints crossed the dusty floor.",
        "A faint meow came from the cupboard.",
        "Soft fur brushed her fingertips.",
        "The cupboard smelled of folded blankets.",
        "Her biscuit tasted buttery.",
        "Granny let out a long sigh and hugged the kitten."
      ],
      [
        "The broken trophy",
        "Cracks ran across the golden cup.",
        "A fragment clinked onto the tiles.",
        "A sharp edge pressed against her thumb.",
        "Furniture polish scented the display case.",
        "Her tea tasted bitter.",
        "Granny lowered her head and blinked back tears."
      ],
      [
        "The final race",
        "The finish line gleamed under floodlights.",
        "The spectators roared.",
        "Her gloves rubbed against the steering wheel.",
        "Hot tyres scented the track.",
        "Her sports drink tasted of orange.",
        "Granny punched the air and shouted with delight."
      ],
      [
        "The sneaky robot",
        "A red light blinked beneath the table.",
        "A motor hummed behind the curtain.",
        "The steel table felt icy beneath her hand.",
        "A whiff of machine oil drifted from the curtain.",
        "Her lemon lolly tasted sour.",
        "Granny narrowed her eyes and edged towards the sound."
      ]
    ]
  ],
  [
    "Sensory Specialist",
    3,
    "Select precise details without exaggeration",
    [
      [
        "The coral reef",
        "Turquoise fish threaded through branches of coral.",
        "Water lapped against the boat.",
        "The damp rope rasped against her palms.",
        "Sea spray carried a briny scent.",
        "Saltwater left a bitter tang on her lips.",
        "Granny leaned forward, fascinated."
      ],
      [
        "The storm",
        "Silver lightning forked across the clouds.",
        "Thunder rolled over the rooftops.",
        "Cold rain stung her cheeks.",
        "The sharp scent of wet asphalt rose from the road.",
        "Her water tasted faintly metallic.",
        "Granny flinched at every flash."
      ],
      [
        "The desert crossing",
        "Rippling heat blurred the distant dunes.",
        "Sand hissed against the tent fabric.",
        "The hot sand burned through her thin soles.",
        "Dry sage scented the breeze.",
        "Her warm drinking water tasted flat.",
        "Granny's eyelids drooped with exhaustion."
      ],
      [
        "The moon base",
        "Earth glowed blue through the observation window.",
        "Ventilation fans hummed steadily.",
        "The pressure suit squeezed her wrists.",
        "A faint scent of plastic lingered inside the helmet.",
        "Freeze-dried berries tasted tart.",
        "Granny pressed both hands against the window in wonder."
      ],
      [
        "The ancient library",
        "Gilt lettering glittered on leather spines.",
        "Pages rustled beneath a ceiling fan.",
        "The brittle paper crinkled beneath her fingertips.",
        "Old paper and leather scented the shelves.",
        "Her black tea tasted slightly bitter.",
        "Granny tilted her head, absorbed in the book."
      ],
      [
        "The dragon's lair",
        "Amber scales reflected the firelight.",
        "A low growl reverberated through the cavern.",
        "Heat prickled against her forearms.",
        "Sulphurous fumes stung her nostrils.",
        "Her water tasted faintly of minerals.",
        "Granny froze with her hand halfway to the torch."
      ]
    ]
  ],
  [
    "Master of Senses",
    3,
    "Build a balanced descriptive paragraph",
    [
      [
        "The floating garden",
        "Stars glittered beyond the floating flower beds.",
        "A distant engine hummed beneath the lawn.",
        "The fence vibrated beneath her palms.",
        "Lavender scented the enclosed garden.",
        "A freshly picked berry tasted sweet.",
        "Granny stared upwards, her mouth hanging open."
      ],
      [
        "The time machine",
        "Blue coils pulsed inside the machine.",
        "A rhythmic ticking quickened.",
        "Static prickled along her arms.",
        "The air carried a sharp electrical smell.",
        "Her peppermint tasted cool.",
        "Granny's heart hammered as the dial spun."
      ],
      [
        "The glass city",
        "Rainbow reflections scattered across the towers.",
        "Footsteps rang beneath the glass arches.",
        "Smooth glass felt cool against her fingers.",
        "The breeze carried the scent of jasmine.",
        "Her lemon drink tasted tart.",
        "Granny turned slowly, taking in the dazzling skyline."
      ],
      [
        "The space hangar",
        "Rows of spacecraft gleamed under white lamps.",
        "Engines rumbled behind the blast doors.",
        "The steel rail vibrated beneath her hands.",
        "Fuel fumes drifted through the hangar.",
        "Her protein bar tasted nutty.",
        "Granny straightened her back and smiled confidently."
      ],
      [
        "The secret orchard",
        "Ripe oranges glowed among dark green leaves.",
        "Leaves rustled in the evening breeze.",
        "Rough bark scraped against her palm.",
        "Orange blossoms perfumed the air.",
        "Fresh orange juice tasted sweet and acidic.",
        "Granny closed her eyes and smiled."
      ],
      [
        "Doompickle's palace",
        "Emerald flames reflected in the marble floor.",
        "The throne's machinery clanked beneath the dais.",
        "The stone floor felt cold beneath her knees.",
        "A smoky scent drifted from the braziers.",
        "Her last mint tasted sharp.",
        "Granny clenched her jaw and stood tall."
      ]
    ]
  ]
];
  const cfg=global.DIALOGUE_BUDGET||{perClear:14,cleanBonus:4,wrongPenalty:6,floor:40,cap:92,paragon:100};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const labels=['Sight','Sound','Touch','Smell','Taste'];
  const choice=(label,correct,...others)=>({label,options:[correct,...others],correct:0});
  function build(scene,k,level){
    const [title,sight,sound,touch,smell,taste,reaction]=scene;
    const details=[sight,sound,touch,smell,taste];
    const senses=details.map((d,j)=>choice(d,labels[j],labels[(j+1+k%2)%5],labels[(j+3)%5]));
    const choose=(j)=>choice('Choose the '+labels[j].toLowerCase()+' detail.',details[j],details[(j+1)%5],details[(j+3)%5]);
    const feeling=choice('Which shows a feeling through body language?',reaction,'Granny felt a strong emotion.','Granny had an emotional reaction.');
    const edits=[0,1,2,3].map(j=>choice('Add '+labels[j].toLowerCase()+'.',details[j],details[(j+1)%5],details[(j+2)%5]));
    return {title,level,groups:[senses.slice(0,level===1?3:5),[choose(0),choose(1)],[choose(2),choose(3),choose(4)],[choice('Choose the specific description.',sight,'Everything looked nice.','There were lots of things.')],[feeling],edits],edits,original:['','','',''],paragraph:a=>a.filter(Boolean).join(' ')};
  }
  const missions=packs.map((p,i)=>({id:'sense-mission-'+(i+1),strand:'sense',strandName:'Sense Forge',title:p[0],level:p[1],opener:p[2],reward:'sense',sets:p[3].map((r,j)=>build(r,i*6+j,p[1]))}));
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  const getSet=s=>global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];
  const blocks=q=>q.groups;
  function reset(s){const q=getSet(s);s.answers=blocks(q).map((b,i)=>b.map(()=>null));s.orders=blocks(q).map(b=>b.map(c=>shuffle(c.options.map((_,j)=>j))));s.results=Array(6).fill(null);s.screenPassed=false;s.screenHadWrong=false;}
  function startSession(m=missions[0]){const s={missionId:m.id,rewardId:'sense',screenIndex:0,cleared:0,bank:0,budget:0,wrongChecks:0,firstTryFail:false,paragon:false,done:false};reset(s);return s;}
  function ready(s,i){return s.answers[i].every(v=>v!==null);}
  function check(s,i){const q=getSet(s),a=s.answers[i];return blocks(q)[i].every((c,j)=>a[j]===c.correct);}
  function checkSet(s){if(s.screenPassed)return 'passed';if(!s.answers.every((_,i)=>ready(s,i)))return 'incomplete';s.results=s.answers.map((_,i)=>check(s,i));if(!s.results.every(Boolean)){s.wrongChecks++;s.firstTryFail=true;s.screenHadWrong=true;s.bank=Math.max(0,s.bank-cfg.wrongPenalty);return 'retry';}s.screenPassed=true;s.cleared++;s.lastGain=cfg.perClear+(s.screenHadWrong?0:cfg.cleanBonus);s.bank+=s.lastGain;s.paragon=s.cleared===6&&!s.firstTryFail;s.budget=s.cleared===6?(s.paragon?cfg.paragon:Math.max(cfg.floor,Math.min(cfg.cap,s.bank))):s.bank;return 'passed';}
  function nextSet(s){if(!s.screenPassed||s.screenIndex===5)return false;s.screenIndex++;reset(s);return true;}
  function paragraph(s){const q=getSet(s);return q.paragraph(q.edits.map((c,j)=>s.answers[5][j]===null?q.original[j]:c.options[s.answers[5][j]]));}
  function render(root,opts){
    const s=opts.session,q=getSet(s),m=global.SLICE_MISSIONS[s.missionId],titles=['1. Name the sense','2. See and hear','3. Touch, smell and taste','4. Add specific detail','5. Show the feeling','6. Build the scene'];
    root.innerHTML='';const wrap=el('div',{class:'slice-screen forge-dialogue'});root.appendChild(wrap);
    const header=el('div',{style:{position:'sticky',top:'0',zIndex:'5',background:'#211426',padding:'8px 0',borderBottom:'1px solid rgba(126,203,255,.18)'}});wrap.appendChild(header);
    const body=el('div',{style:{display:'flex',flexDirection:'column',gap:'10px',marginTop:'10px'}});wrap.appendChild(body);
    const panels=titles.map(()=>{const p=el('div',{class:'forge-turn',style:{scrollMarginTop:'150px'}});body.appendChild(p);return p;});
    const feedback=el('p',{role:'status','aria-live':'polite'});wrap.appendChild(feedback);
    const action=el('button',{class:'btn primary lg',type:'button',onclick:submit},s.screenPassed?(s.cleared===6?'Claim reward →':'Next set →'):'Check');
    wrap.appendChild(el('div',{class:'forge-live-actions'},action));
    const foot=el('div',{class:'forge-footer',style:{display:'flex',gap:'8px',marginTop:'10px'}},el('button',{class:'btn',onclick:opts.onBack},'← Back'));wrap.appendChild(foot);
    let celebrating=false;
    function paintHeader(){header.innerHTML='';if(opts.onHome)header.appendChild(forgeHomeRow(opts.onHome));const top=el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'}},el('div',{class:'slice-kicker'},'Sense Forge · '+m.title));
      const hud=el('div',{class:'forge-hud',style:{position:'static',width:'auto',maxWidth:'100%'}});
      [['coins','Coins',s.cleared===6?s.budget:s.bank],['chats','Sets',s.cleared+' / 6'],['paragon','Paragon',s.firstTryFail?'OFF':'ON']].forEach(([file,label,value])=>hud.appendChild(el('div',{class:'forge-hud-card is-'+(file==='paragon'?'para '+(s.firstTryFail?'is-broken':'is-live'):file)},el('div',{class:'forge-hud-ico'},el('img',{src:'ui/hud/'+file+'.png',alt:''})),el('div',{class:'forge-hud-body'},el('div',{class:'forge-hud-label'},label),el('div',{class:'forge-hud-num'},String(value))))));
      top.appendChild(hud);header.appendChild(top);header.appendChild(el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}},q.title));header.appendChild(el('div',{class:'slice-status'},'Set '+(s.screenIndex+1)+' of 6 · '+s.results.filter(Boolean).length+' / 6 activities correct'));}
    function paint(i){const p=panels[i],a=s.answers[i],locked=s.results[i]===true,wrong=s.results[i]===false;p.innerHTML='';p.style.borderColor=locked?'#4ade80':wrong?'#ff5a7a':'';p.appendChild(el('div',{class:'forge-turn-speaker'},titles[i]+(locked?' ✓':'')));
      const changed=fn=>{fn();s.results[i]=null;paint(i);};
      const button=(label,selected,correct,fn)=>el('button',{type:'button',class:'forge-opt'+(selected?' selected':'')+((locked||wrong)&&selected?(correct?' correct':' wrong'):''),disabled:locked,onclick:()=>changed(fn)},label);
      blocks(q)[i].forEach((c,j)=>{p.appendChild(el('p',{style:{margin:'6px 0 4px'}},c.label));const row=el('div',{class:'forge-opts',style:{marginBottom:'6px'}});s.orders[i][j].forEach(k=>row.appendChild(button(c.options[k],a[j]===k,k===c.correct,()=>a[j]=k)));p.appendChild(row);});
      if(i===5){p.appendChild(el('div',{class:'forge-turn-speaker'},'Your descriptive paragraph'));p.appendChild(el('div',{class:'forge-live',style:{minHeight:'45px',lineHeight:'1.5',color:'#fff4e8'},role:'status','aria-live':'polite'},paragraph(s)||'Your scene appears here…'));}
      if(wrong)p.appendChild(el('p',{style:{color:'#ff8fa3',margin:'4px 0'}},'Review the red choices.'));}
    function submit(){if(celebrating)return;if(s.screenPassed){if(nextSet(s)){render(root,opts);root.scrollIntoView({block:'start'});}else{s.done=true;opts.onComplete(s);}return;}
      const result=checkSet(s);if(result==='incomplete'){feedback.textContent='Finish all six activities first.';panels[s.answers.findIndex((_,i)=>!ready(s,i))].scrollIntoView({block:'center',behavior:'smooth'});return;}
      paintHeader();panels.forEach((_,i)=>paint(i));feedback.style.color=result==='passed'?'#9dffc0':'#ff8fa3';feedback.textContent=result==='passed'?'Set cleared! +'+s.lastGain+' coins.':'Correct activities are locked. Fix the red activities.';
      if(result==='passed'){action.textContent=s.cleared===6?'Claim reward →':'Next set →';action.classList.add('forge-btn-pulse');celebrating=true;action.disabled=true;try{if(typeof confetti==='function')confetti(!s.firstTryFail?4200:2800,!s.firstTryFail?160:90);}catch(_){}if(typeof toast==='function')toast(!s.firstTryFail?'Paragon streak!':'Set cleared!',!s.firstTryFail?'💎':'🎉');setTimeout(()=>{celebrating=false;action.disabled=false;},!s.firstTryFail?2800:2300);}
      else panels[s.results.indexOf(false)].scrollIntoView({block:'center',behavior:'smooth'});}
    paintHeader();panels.forEach((_,i)=>paint(i));
  }
  global.ForgeSense={missions,startSession,checkSet,nextSet,check,paragraph,render,getSet,blocks};
})(window);
