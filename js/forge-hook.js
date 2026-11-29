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
  const packs=[
  [
    "Strange Encounters",
    1,
    "Sound and sensory details",
    [
      [
        "The midnight visitor",
        "Granny hears a visitor at midnight.",
        "Granny sprang from her chair as the doorbell screamed.",
        "startled",
        "The visitor ___ against the front door.",
        [
          "knocked",
          "hammered",
          "tapped"
        ],
        [
          "A distant hum",
          "A thunderous pounding",
          "A faint rustle"
        ],
        "the midnight silence in the hallway.",
        [
          "A silver helmet gleamed through the glass.",
          "The porch light flickered above the steps.",
          "Granny clutched a wooden spoon."
        ]
      ],
      [
        "The singing toaster",
        "Granny’s toaster starts making strange noises.",
        "Granny ducked as a slice of toast shot towards the ceiling.",
        "alarmed",
        "The toast ___ out of the toaster.",
        [
          "rose",
          "rocketed",
          "moved"
        ],
        [
          "A quiet click",
          "A piercing screech",
          "A gentle buzz"
        ],
        "the breakfast-time silence in the kitchen.",
        [
          "Golden crumbs littered the bench.",
          "The toaster’s buttons glowed purple.",
          "Granny stood beside the fridge."
        ]
      ],
      [
        "The icy greenhouse",
        "A strange frost covers the greenhouse.",
        "Granny jerked her hand away as ice raced across the glass.",
        "cold",
        "The frost ___ across the glass.",
        [
          "spread",
          "crept",
          "appeared"
        ],
        [
          "A faint tap",
          "A deafening crack",
          "A soft sigh"
        ],
        "the stillness inside the greenhouse.",
        [
          "White crystals coated the tomato plants.",
          "A blue light glimmered beneath the soil.",
          "Granny’s breath hung in the air."
        ]
      ],
      [
        "The buzzing letterbox",
        "A letterbox begins to vibrate.",
        "Granny jumped aside as the letterbox rattled on its post.",
        "curious",
        "The metal lid ___ against its frame.",
        [
          "moved",
          "clattered",
          "shifted"
        ],
        [
          "A soft whistle",
          "A furious buzzing",
          "A faint hum"
        ],
        "the afternoon quiet beside the footpath.",
        [
          "Tiny antennae poked through the slot.",
          "A red glow lit the metal interior.",
          "Granny held a bundle of unopened letters."
        ]
      ],
      [
        "The pond monster",
        "Something enormous lurks in the duck pond.",
        "Granny stumbled backwards as water erupted above the pond.",
        "frightened",
        "Water ___ over the stones.",
        [
          "went",
          "surged",
          "moved"
        ],
        [
          "A faint ripple",
          "A thunderous splash",
          "A gentle trickle"
        ],
        "the morning calm around the pond.",
        [
          "Ripples covered the muddy water.",
          "Two enormous eyes gleamed beneath the reeds.",
          "Granny stood on the slippery bank."
        ]
      ],
      [
        "The invisible drummer",
        "A mysterious rhythm shakes the lounge room.",
        "Granny grabbed the mantelpiece as the furniture began to jump.",
        "confused",
        "The windows ___ in their frames.",
        [
          "moved",
          "rattled",
          "shifted"
        ],
        [
          "A faint click",
          "A deafening drumbeat",
          "A soft tap"
        ],
        "the evening quiet inside the lounge room.",
        [
          "Picture frames trembled on the wall.",
          "The carpet bulged beneath the coffee table.",
          "Granny stared at the empty armchair."
        ]
      ]
    ]
  ],
  [
    "Unexplained Mysteries",
    2,
    "Curiosity and suspense",
    [
      [
        "The missing shadow",
        "Granny’s shadow has vanished.",
        "Granny spun around as her shadow detached itself from the pavement.",
        "puzzled",
        "The shadow ___ beneath the gate.",
        [
          "went",
          "slithered",
          "moved"
        ],
        [
          "A faint whisper",
          "A chilling hiss",
          "A gentle sigh"
        ],
        "the uneasy quiet beside the gate.",
        [
          "The pavement lay bare beneath Granny’s feet.",
          "A dark shape curled around the fence post.",
          "Sunlight flooded the empty driveway."
        ]
      ],
      [
        "The locked attic",
        "A locked attic contains a mysterious light.",
        "Granny recoiled as a beam of light burst through the keyhole.",
        "uneasy",
        "The light ___ the darkness.",
        [
          "entered",
          "pierced",
          "reached"
        ],
        [
          "A soft tick",
          "A thunderous knock",
          "A faint hum"
        ],
        "the silence above Granny’s staircase.",
        [
          "Dust floated beneath the attic hatch.",
          "A brass key rested on the windowsill.",
          "Granny held a flickering torch."
        ]
      ],
      [
        "The impossible footprints",
        "Footprints appear inside a locked room.",
        "Granny lurched backwards as wet footprints appeared across the carpet.",
        "confused",
        "The footprints ___ across the rug.",
        [
          "went",
          "snaked",
          "spread"
        ],
        [
          "A faint hum",
          "A sharp crack",
          "A soft whisper"
        ],
        "the midnight silence in the spare room.",
        [
          "Mud stained the pale carpet.",
          "The window latch remained firmly closed.",
          "A cold draught touched Granny’s ankles."
        ]
      ],
      [
        "The backwards clock",
        "A clock runs in reverse.",
        "Granny grabbed the clock as its hands spun wildly backwards.",
        "startled",
        "The clock hands ___ around the dial.",
        [
          "moved",
          "whirled",
          "went"
        ],
        [
          "A soft tick",
          "A deafening chime",
          "A quiet click"
        ],
        "the stillness of Granny’s study.",
        [
          "The clock face glowed pale green.",
          "Books stood neatly on the shelves.",
          "Granny’s watch showed twelve o’clock."
        ]
      ],
      [
        "The empty envelope",
        "An apparently empty envelope contains a secret.",
        "Granny dropped the envelope as glowing letters burst from its flap.",
        "surprised",
        "The glowing letters ___ above the desk.",
        [
          "floated",
          "swirled",
          "moved"
        ],
        [
          "A faint rustle",
          "A piercing whistle",
          "A soft tap"
        ],
        "the quiet of Granny’s study.",
        [
          "Tiny symbols floated above the paper.",
          "The desk lamp cast a narrow circle of light.",
          "Granny’s fingers rested on the empty envelope."
        ]
      ],
      [
        "The mirror message",
        "Granny sees a message in a mirror.",
        "Granny stumbled away as crimson words crawled across the mirror.",
        "uneasy",
        "The letters ___ across the glass.",
        [
          "moved",
          "crept",
          "went"
        ],
        [
          "A soft sigh",
          "A chilling shriek",
          "A faint hum"
        ],
        "the silence inside the bathroom.",
        [
          "Crimson letters glowed on the glass.",
          "The bathroom tiles gleamed in the torchlight.",
          "Granny stood beside the closed door."
        ]
      ]
    ]
  ],
  [
    "Imminent Danger",
    2,
    "Tension and atmosphere",
    [
      [
        "The collapsing bridge",
        "Granny crosses a damaged bridge.",
        "Granny lunged for the rail as the bridge buckled beneath her.",
        "terrified",
        "The wooden planks ___ beneath Granny’s boots.",
        [
          "moved",
          "splintered",
          "shifted"
        ],
        [
          "A faint creak",
          "A thunderous crack",
          "A quiet tap"
        ],
        "the uneasy silence above the ravine.",
        [
          "Loose ropes swung above the rushing river.",
          "Granny gripped the wooden rail.",
          "Grey clouds gathered over the mountains."
        ]
      ],
      [
        "The runaway scooter",
        "Granny’s scooter is racing downhill.",
        "Granny seized the handlebars as the scooter shot down the hill.",
        "alarmed",
        "The scooter ___ down the steep road.",
        [
          "went",
          "hurtled",
          "moved"
        ],
        [
          "A faint beep",
          "A piercing screech",
          "A soft hum"
        ],
        "the quiet of the hillside.",
        [
          "The speedometer needle trembled near its limit.",
          "Trees lined the narrow road.",
          "Granny’s fingers tightened around the handlebars."
        ]
      ],
      [
        "The flooding tunnel",
        "Water enters an underground tunnel.",
        "Granny scrambled onto a ledge as water burst through the tunnel.",
        "worried",
        "Water ___ through the tunnel.",
        [
          "went",
          "surged",
          "moved"
        ],
        [
          "A soft drip",
          "A thunderous roar",
          "A faint trickle"
        ],
        "the silence of the underground tunnel.",
        [
          "Brown water churned beneath the ledge.",
          "Emergency lamps glowed along the ceiling.",
          "Granny held her torch above her head."
        ]
      ],
      [
        "The falling satellite",
        "A satellite falls towards the neighbourhood.",
        "Granny dived beneath a bench as a satellite streaked across the sky.",
        "frightened",
        "The satellite ___ towards the rooftops.",
        [
          "went",
          "plummeted",
          "moved"
        ],
        [
          "A faint whistle",
          "A deafening boom",
          "A quiet hum"
        ],
        "the evening calm above the suburb.",
        [
          "Orange trails streaked across the clouds.",
          "The streetlights flickered along the road.",
          "Granny crouched beneath the park bench."
        ]
      ],
      [
        "The storm on the roof",
        "Granny is caught in a fierce storm.",
        "Granny grabbed the chimney as a gust ripped tiles from the roof.",
        "anxious",
        "The wind ___ against the chimney.",
        [
          "blew",
          "slammed",
          "gusted"
        ],
        [
          "A soft patter",
          "A thunderous rumble",
          "A faint hiss"
        ],
        "the tense silence above Granny’s house.",
        [
          "Rain lashed the slippery tiles.",
          "Black clouds crowded the horizon.",
          "Granny clung to the chimney’s brickwork."
        ]
      ],
      [
        "The closing airlock",
        "An airlock threatens to trap Granny.",
        "Granny flung herself sideways as the steel doors slid together.",
        "desperate",
        "The steel doors ___ shut.",
        [
          "moved",
          "slammed",
          "went"
        ],
        [
          "A faint click",
          "A deafening alarm",
          "A soft beep"
        ],
        "the tense silence inside the spacecraft.",
        [
          "Red warning lights flashed above the doorway.",
          "Steel panels lined the cramped corridor.",
          "Granny stood beside the emergency lever."
        ]
      ]
    ]
  ],
  [
    "Against All Odds",
    3,
    "Character and emotion",
    [
      [
        "The last cupcake",
        "Granny must protect her last cupcake.",
        "Granny threw herself across the counter as a robotic claw descended.",
        "determined",
        "The robotic claw ___ towards the plate.",
        [
          "moved",
          "lunged",
          "went"
        ],
        [
          "A soft buzz",
          "A piercing screech",
          "A faint hum"
        ],
        "the tense silence inside the bakery.",
        [
          "A single cupcake rested on a china plate.",
          "Granny’s jaw was clenched.",
          "The robot’s metal fingers glinted beneath the lights."
        ]
      ],
      [
        "The trapped duckling",
        "Granny tries to rescue a frightened duckling.",
        "Granny plunged into the pond as the duckling vanished beneath the reeds.",
        "worried",
        "Granny ___ into the cold water.",
        [
          "went",
          "plunged",
          "moved"
        ],
        [
          "A soft chirp",
          "A desperate cry",
          "A faint peep"
        ],
        "the stillness around the duck pond.",
        [
          "Wet reeds crowded the muddy bank.",
          "Granny’s hands trembled in the water.",
          "A tiny yellow head bobbed among the leaves."
        ]
      ],
      [
        "The broken trophy",
        "Granny faces disappointment at the competition.",
        "Granny lunged for the trophy as it tumbled off the table.",
        "upset",
        "The trophy ___ towards the floor.",
        [
          "went",
          "plummeted",
          "moved"
        ],
        [
          "A faint tap",
          "A deafening crash",
          "A soft rustle"
        ],
        "the uneasy quiet inside the hall.",
        [
          "A cracked plaque lay on the table.",
          "Granny’s lips were pressed tightly together.",
          "Gold ribbons hung from the judging stand."
        ]
      ],
      [
        "The frightened robot",
        "Granny discovers a trembling robot.",
        "Granny raced across the workshop as the tiny robot toppled from its stand.",
        "concerned",
        "The robot ___ beneath the workbench.",
        [
          "went",
          "scuttled",
          "moved"
        ],
        [
          "A gentle buzz",
          "A piercing squeal",
          "A faint hum"
        ],
        "the stillness inside the workshop.",
        [
          "The robot’s green eyes blinked rapidly.",
          "Granny knelt beside the scattered screws.",
          "A small dent marked the robot’s metal shoulder."
        ]
      ],
      [
        "The lost cadet",
        "Granny searches for a missing radio cadet.",
        "Granny sprinted through the hangar as a distress signal crackled from the speakers.",
        "anxious",
        "Granny ___ through the hangar.",
        [
          "went",
          "sprinted",
          "moved"
        ],
        [
          "A faint whisper",
          "A piercing alarm",
          "A gentle hum"
        ],
        "the tense silence inside the hangar.",
        [
          "Empty helmets hung beside the doorway.",
          "Granny’s knuckles whitened around the radio.",
          "A red beacon flashed on the control desk."
        ]
      ],
      [
        "The unlikely ally",
        "Granny must trust an alien stranger.",
        "Granny seized the alien’s hand as the platform tilted into the darkness.",
        "nervous",
        "The platform ___ towards the abyss.",
        [
          "moved",
          "lurched",
          "went"
        ],
        [
          "A faint click",
          "A thunderous groan",
          "A soft sigh"
        ],
        "the uneasy silence above the abyss.",
        [
          "The alien’s fingers curled around Granny’s wrist.",
          "A narrow beam stretched between the platforms.",
          "Granny’s boots scraped against the steel floor."
        ]
      ]
    ]
  ],
  [
    "Master Storyteller",
    3,
    "Combining opening techniques",
    [
      [
        "The town without sound",
        "The town suddenly falls silent.",
        "Granny slammed on the brakes as every sound in the street vanished.",
        "perplexed",
        "Granny ___ to a halt beside the empty shops.",
        [
          "came",
          "skidded",
          "drew"
        ],
        [
          "A faint tick",
          "A piercing scream",
          "A soft whisper"
        ],
        "the unnatural silence along the deserted street.",
        [
          "Empty cars stood beside the kerb.",
          "Granny’s reflection stared back from a shop window.",
          "A single red balloon hovered above the road."
        ]
      ],
      [
        "The garden beneath the stars",
        "Granny’s garden floats into space.",
        "Granny clutched the fence as her entire garden lifted into the sky.",
        "amazed",
        "The garden ___ above the rooftops.",
        [
          "went",
          "soared",
          "moved"
        ],
        [
          "A faint hum",
          "A thunderous rumble",
          "A soft rustle"
        ],
        "the midnight stillness above the rooftops.",
        [
          "Stars glittered beyond the floating flower beds.",
          "Granny’s garden rake rested against the fence.",
          "A pale moon illuminated the vegetable patch."
        ]
      ],
      [
        "The time machine kettle",
        "Granny’s kettle opens a window into another age.",
        "Granny leapt aside as a dinosaur’s snout burst through a cloud of steam.",
        "astonished",
        "The steam ___ around the kitchen.",
        [
          "went",
          "billowed",
          "moved"
        ],
        [
          "A quiet click",
          "A deafening roar",
          "A soft hiss"
        ],
        "the breakfast-time quiet inside the kitchen.",
        [
          "Steam curled around the kitchen cupboards.",
          "A scaly snout hovered above the bench.",
          "Granny clutched a chipped teacup."
        ]
      ],
      [
        "The city of glass",
        "Granny enters a city made entirely of glass.",
        "Granny flung her arms over her head as glass fragments rained onto the street.",
        "alarmed",
        "Glass fragments ___ onto the pavement.",
        [
          "fell",
          "cascaded",
          "dropped"
        ],
        [
          "A faint tap",
          "A thunderous crash",
          "A soft rustle"
        ],
        "the uneasy silence among the glass towers.",
        [
          "Reflections shimmered across the transparent walls.",
          "Granny stood beneath a narrow stone arch.",
          "Sunlight scattered into rainbows across the pavement."
        ]
      ],
      [
        "The message from tomorrow",
        "A message arrives from Granny’s future self.",
        "Granny jerked away as her own face flashed across the radio screen.",
        "confused",
        "The image ___ across the radio screen.",
        [
          "appeared",
          "flickered",
          "showed"
        ],
        [
          "A faint hum",
          "A piercing burst of static",
          "A soft click"
        ],
        "the midnight silence inside the radio room.",
        [
          "Granny’s face glowed on the tiny screen.",
          "A clock above the desk showed midnight.",
          "Granny’s hand rested beside the radio controls."
        ]
      ],
      [
        "The final portal",
        "Granny discovers a portal leading home.",
        "Granny dived through the doorway as the alien palace trembled around her.",
        "hopeful",
        "The portal ___ across the doorway.",
        [
          "appeared",
          "blazed",
          "formed"
        ],
        [
          "A faint whisper",
          "A thunderous roar",
          "A soft hum"
        ],
        "the uneasy silence within the palace.",
        [
          "Golden light spilled across the marble floor.",
          "Granny’s familiar garden shimmered beyond the doorway.",
          "Doompickle’s abandoned crown rested beside a pillar."
        ]
      ]
    ]
  ]
];
  const missions=[{...mission,title:'Alien Invasion',opener:'Action and powerful verbs.',sets},...packs.map((p,i)=>({...mission,id:'hook-mission-'+(i+2),title:p[0],level:p[1],opener:p[2]+'.',sets:p[3].map(a=>{
    const [title,opener,action,emotion,verb,verbs,sounds,setting,parts]=a;
    const item=makeSet(title,opener,['It was an ordinary day.',action,opener],'Granny was really very '+emotion+'.',[2,3],'Choose the verb that best conveys the movement or sound: '+verb,verbs,[sounds,['disturbed','shattered','interrupted'],['the quiet.',setting,'the silence.']],parts);
    item.items[3].prompt='Build a dramatic opening with a striking sound, a forceful verb and a specific setting.';
    return item;
  })}))];
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  function missionSets(s){const m=global.SLICE_MISSIONS[s.missionId];return m&&m.sets?m.sets:sets;}
  function currentItems(s){return missionSets(s)[s.screenIndex].items;}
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
  function startSession(selected=missions[0]) {
    const s={missionId:selected.id,rewardId:'hook',screenIndex:0,wrongChecks:0,firstTryFail:false,paragon:false,bank:0,cleared:0,budget:0,done:false};resetSet(s);return s;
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
    s.paragon=!s.firstTryFail&&s.cleared===missionSets(s).length;
    s.budget=s.cleared===missionSets(s).length?(s.paragon?100:Math.max(40,Math.min(92,s.bank))):s.bank;
    return 'passed';
  }
  function nextSet(s){
    if(!s.screenPassed||s.screenIndex>=missionSets(s).length-1)return false;
    s.screenIndex++;resetSet(s);return true;
  }
  function render(root,opts) {
    const s=opts.session;
    const sets=missionSets(s),set=sets[s.screenIndex],items=set.items;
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
  global.ForgeHook={startSession,render,check,checkSet,nextSet,reviewText,writingValid,sets,missions,items:firstItems};
})(window);
