/** Dialogue Forge: six progressive missions, six sets each, six decisions per set.
 * Double speech marks are used consistently for this course; single marks are also a valid convention.
 * Each turn has a complete dialogue selection and a separate, contextual craft check. */
(function (global) {
  const SLOT_ORDER=['line','tag'];
  const packs=[
  [
    "First Contact",
    1,
    "Speech marks, statements and reporting clauses after speech",
    "# First contact\nafter|Granny|Put that ray gun away|Granny snapped\nafter|Alien|We come in peace|the alien replied\nafter|Cadet|The scanner is clear|the cadet reported\n# Sticky fingers\nafter|Granny|Leave my cupcakes alone|Granny warned\nafter|Alien|I only wanted one|the alien admitted\nafter|Cadet|The tray is missing|the cadet whispered\n# Treaty muffins\nafter|Alien|We would like a treaty|the alien explained\nafter|Granny|You can have muffins after the treaty|Granny said\nafter|Cadet|I will write that down|the cadet promised\n# Who blinks first\nafter|Cadet|The lasers are still charged|the cadet reported\nafter|Granny|Then we will wait|Granny replied\nafter|Alien|I have switched them off|the alien muttered\n# Cupcake diplomacy\nafter|Granny|Pass the tray slowly|Granny instructed\nafter|Alien|The pink one looks delicious|the alien remarked\nafter|Cadet|It tastes like strawberries|the cadet explained\n# Deal sealed\nafter|Cadet|The treaty is signed|the cadet announced\nafter|Granny|Now you can leave my lawn|Granny said\nafter|Alien|We will return next year|the alien promised"
  ],
  [
    "Garden Patrol",
    1,
    "Questions, exclamations and reporting clauses before speech",
    "# Missing rake\nquestion|Granny|Where is my rake|Granny asked\nbefore|Alien|I borrowed it for the antenna|The alien explained\nexclaim|Granny|Bring it back immediately|Granny shouted\n# Duck pond\nbeforeQuestion|Granny|Why are the ducks following you|Granny asked\nafter|Alien|I have a pocket full of crumbs|the alien confessed\nbeforeExclaim|Granny|Stop feeding them cupcakes|Granny cried\n# Letterbox\nquestion|Cadet|Who sent this parcel|the cadet asked\nbefore|Alien|The label says Doompickle|The alien replied\nbeforeExclaim|Granny|Open it carefully|Granny called\n# The lawn\nexclaim|Granny|Stop digging up my roses|Granny yelled\nbefore|Alien|I thought they were radio towers|The alien admitted\nquestion|Granny|Do radio towers have petals|Granny asked\n# Greenhouse\nbeforeQuestion|Granny|Did you water the tomatoes with rocket fuel|Granny asked\nafter|Alien|That may explain the smoke|the alien muttered\nexclaim|Cadet|Turn off the pump|the cadet shouted\n# Back gate\nbeforeExclaim|Granny|Close the gate before the ducks escape|Granny cried\nbefore|Alien|The latch is broken|The alien explained\nquestion|Cadet|Where is the spanner|the cadet asked"
  ],
  [
    "Alien Interviews",
    2,
    "Split dialogue: interruptions within a sentence and between sentences",
    "# First interview\nsplit|Granny|If you came from the Moon|why did you land in my compost heap|Granny asked|?\nbetween|Alien|The steering failed|I could not avoid the garden|the alien admitted|.\nsplit|Cadet|When we repair your ship|you can try again|the cadet explained|.\n# The disguise\nsplit|Granny|If you want to blend in|you need to hide that antenna|Granny advised|.\nbetween|Alien|I borrowed your hat|It almost fits|the alien explained|.\nsplit|Cadet|Although the hat is enormous|the antenna still sticks out|the cadet observed|.\n# Strange language\nbetween|Granny|I cannot understand you|Do you speak English|Granny said|?\nsplit|Alien|If you speak slowly|I can translate your words|the alien replied|.\nbetween|Cadet|The translator is working|Try a simple question|the cadet suggested|.\n# The souvenir\nsplit|Alien|Before I leave|may I take a souvenir|the alien asked|?\nsplit|Granny|If you touch my garden gnome|you will regret it|Granny warned|.\nbetween|Alien|I understand|I will take a photograph instead|the alien replied|.\n# Space map\nbetween|Cadet|Here is the map|Which planet is yours|the cadet said|?\nsplit|Alien|If you look beside the red star|you will see my home|the alien explained|.\nsplit|Granny|When you mark the route|avoid the asteroid belt|Granny advised|.\n# Farewell\nsplit|Granny|If you return next year|will you bring your friends|Granny asked|?\nbetween|Alien|Perhaps|They love your cooking|the alien replied|.\nbetween|Cadet|The engines are ready|Have a safe journey|the cadet announced|!"
  ],
  [
    "Emergency Channel",
    2,
    "Distinguish action beats from speech tags; vary their position",
    "# The alarm\nbeatAfter|Cadet|The northern fence has fallen|The cadet pointed at the monitor|.\nbeatBefore|Granny|Sound the alarm|Granny grabbed her helmet|!\ntagBeat|Alien|I can repair the fence|the alien promised|The alien lifted a toolbox|.\n# Overheating\nbeatBefore|Granny|Is the engine overheating|Granny studied the gauge|?\nbeatAfter|Cadet|The temperature is rising|The cadet wiped his forehead|.\ntagBeat|Alien|Switch off the power|the alien shouted|The alien reached for the switch|!\n# Airlock\nbeatAfter|Granny|Can you reach the emergency lever|Granny pressed her face to the window|?\nbeatBefore|Cadet|The door is stuck|The cadet tugged the handle|.\ntagBeat|Alien|Stand back|the alien called|The alien raised a shield|!\n# Rescue\nbeatBefore|Granny|Where is the missing pilot|Granny scanned the horizon|?\nbeatAfter|Alien|I can hear a radio signal|The alien adjusted his headset|.\ntagBeat|Cadet|Follow that sound|the cadet urged|The cadet ran towards the hangar|!\n# Storm\nbeatAfter|Granny|Are the windows secure|Granny glanced at the clouds|?\ntagBeat|Alien|The latch is loose|the alien explained|The alien gripped the window frame|.\nbeatBefore|Cadet|Hold on tightly|The cadet pulled the safety strap across his chest|!\n# Landing\nbeatBefore|Granny|Can we land on that field|Granny pointed through the windscreen|?\nbeatAfter|Alien|The ground looks clear|The alien lowered the scanner|.\ntagBeat|Cadet|Lower the landing gear|the cadet ordered|The cadet moved the lever|!"
  ],
  [
    "Secret Signals",
    3,
    "Speaker changes, paragraph breaks, clear attribution and purposeful dialogue",
    "# Codebook\nGranny|Choose the sentence with correctly punctuated speech.|\"What does this symbol mean?\" Granny asked.|\"What does this symbol mean?\", Granny asked.|\"What does this symbol mean\"? Granny asked.|Keep the question mark inside the speech marks; do not add a comma.|The alien replies. Where should its reply begin?|In a new paragraph|In the middle of Granny's speech|Inside Granny's speech marks|A change of speaker normally starts a new paragraph.\nAlien|Choose the clear reply.|\"It marks the hidden entrance,\" the alien explained.|\"It marks the hidden entrance.\" the alien explained.|\"It marks the hidden entrance,\" The alien explained.|Use a comma before a following speech tag and lowercase the common noun.|What useful information does the alien's reply supply?|The symbol identifies an entrance.|The alien has lost the book.|The entrance is already open.|Dialogue can give readers information needed for the next event.\nCadet|Choose the correctly punctuated action beat.|The cadet closed the book. \"Keep this safe.\"|The cadet closed the book, \"Keep this safe.\"|The cadet closed the book \"Keep this safe.\"|Closing a book is an action; finish that sentence before the speech.|Only the cadet is holding the book. Which detail shows who is speaking without a tag?|The cadet closed the book.|Someone made a sound.|A light flashed outside.|A nearby action by a named character can identify the speaker.\n# Invisible scout\nGranny|Choose Granny's complete question.|\"Can anyone see the scout?\" Granny asked.|\"Can anyone see the scout,\" Granny asked?|\"Can anyone see the scout?\" granny asked.|A direct spoken question takes a question mark, and a proper name keeps its capital.|Which reply advances the search rather than changing the subject?|I can see fresh footprints.|I enjoy eating cake.|My radio is blue.|Useful dialogue contributes to the current problem.\nAlien|Choose the correctly written reply.|\"I can see its footprints,\" the alien said.|\"I can see its footprints.\" the alien said.|\"I can see its footprints,\" the alien said,|A comma joins statement speech to its tag; finish the tag with a full stop.|In this two-person exchange, Granny asks and the alien answers in a new paragraph. When could the tag be omitted?|When the alternating speakers are unmistakable|Whenever the reply has a comma|Only when the character is shouting|Tags can be omitted when the reader can confidently identify the speaker.\nCadet|Choose the cadet's warning.|\"Watch the doorway!\" the cadet called.|\"Watch the doorway!\", the cadet called.|\"Watch the doorway\"! the cadet called.|Keep the exclamation mark inside the speech marks with no extra comma.|A third speaker joins the exchange. What helps avoid confusion?|Identify the cadet in the new paragraph.|Remove all speaker names.|Put the warning in the alien's paragraph.|When another speaker joins, clear attribution matters.\n# Locked room\nGranny|Choose the correct tag before speech.|Granny asked, \"Who has the spare key?\"|Granny asked. \"Who has the spare key,\"|Granny asked \"Who has the spare key?\"|A tag before speech takes a comma; the question mark closes the spoken question.|Which reply gives a useful clue about the missing key?|I left it on the bench.|I have three cousins.|The floor is made of wood.|Dialogue should contribute relevant information.\nAlien|Choose the reply with an action beat after it.|\"I left it on the bench.\" The alien checked his pockets.|\"I left it on the bench,\" the alien checked his pockets.|\"I left it on the bench.\" the alien checked his pockets.|Checking pockets is an action, not a reporting clause.|What does checking his pockets suggest, without proving it?|He may be unsure where the key is.|He has definitely destroyed the key.|He has never seen a key.|An action can hint at a character's uncertainty.\nCadet|Choose a correctly punctuated direction.|\"Check under the radio,\" the cadet suggested.|\"Check under the radio\". the cadet suggested.|\"Check under the radio,\" The cadet suggested.|Use a comma inside the speech marks and lowercase the common noun in the tag.|The alien finds the key after this direction. Which reply moves the story forward?|Found it! Let's open the door.|I wonder what a radio is.|I used to own a bench.|The next reply should respond to the discovery and move the plot along.\n# Disappearing map\nGranny|Choose the correctly punctuated question.|\"Did the map just vanish?\" Granny asked.|\"Did the map just vanish\"? Granny asked.|\"Did the map just vanish?\" Granny asked,|The question mark belongs inside; the reporting clause ends with a full stop.|Which reply provides evidence of the problem?|The screen has turned blank.|The map is my favourite colour.|I like your boots.|A relevant response makes an exchange coherent.\nAlien|Choose the line with an action before the speech.|The alien tapped the screen. \"It has turned blank.\"|The alien tapped the screen, \"It has turned blank.\"|The alien tapped the screen. \"it has turned blank.\"|A separate action ends with a full stop and the new spoken sentence starts with a capital.|What is the effect of the tapping action?|It shows the alien attempting to investigate.|It proves the map was stolen.|It identifies Granny as the speaker.|An action can reveal an attempt or reaction without explaining it.\nCadet|Choose the correct reply with a split tag.|\"If the main screen has failed,\" the cadet suggested, \"try the backup switch.\"|\"If the main screen has failed,\" the cadet suggested. \"try the backup switch.\"|\"If the main screen has failed\", the cadet suggested, \"Try the backup switch.\"|Commas surround the tag inside one interrupted sentence; continue with lowercase try.|Why is this reply useful?|It proposes a solution to the problem.|It repeats the problem without adding anything.|It tells the reader the cadet's age.|Dialogue can introduce the next action.\n# Strange recording\nGranny|Choose the properly punctuated question.|\"Is that my voice?\" Granny asked.|\"Is that my voice,\" Granny asked.|\"Is that my voice?\" Granny asked?|A direct question keeps its question mark in speech; the tag ends with a full stop.|The alien answers after Granny. Choose the standard layout.|Start the alien's reply in a new paragraph.|Continue inside Granny's quotation.|Write the reply before Granny's question.|Give a new speaker a new paragraph.\nAlien|Choose the reply with a speech tag before it.|The alien replied, \"It sounds like a recording.\"|The alien replied \"It sounds like a recording.\"|The alien replied, \"it sounds like a recording.\"|Use a comma after the introductory tag and capitalise the spoken sentence.|Which replacement for said explicitly shows that this line responds to a question?|replied|shouted|sang|Replied describes a response; the other verbs describe manner of delivery.\nCadet|Choose the correctly written command and action.|\"Play it again.\" The cadet reached for the controls.|\"Play it again,\" the cadet reached for the controls.|\"Play it again.\" the cadet reached for the controls.|The cadet's movement is a new sentence, not a speech tag.|What does the command and movement together reveal?|The cadet intends to investigate further.|The cadet has solved the mystery.|The cadet cannot hear.|Speech and action can show a character's intention.\n# Secret password\nGranny|Choose the properly punctuated question.|Granny asked, \"What is the password?\"|Granny asked \"What is the password?\"|Granny asked, \"What is the password\"?|Put a comma after the opening tag and the question mark inside speech.|Which answer creates a useful mystery?|The clue is on the cupcake.|I had breakfast at seven.|There are five chairs in the room.|A relevant clue creates a question the reader wants answered.\nAlien|Choose the clear reply with a following tag.|\"The clue is on the cupcake,\" the alien whispered.|\"The clue is on the cupcake.\" the alien whispered.|\"The clue is on the cupcake\", the alien whispered.|A statement before a following tag takes a comma inside the speech marks.|The clue is a secret. Which reporting verb best conveys a quiet voice?|whispered|bellowed|announced|Whispered explicitly describes quiet speech.\nCadet|Choose the correct warning.|\"Do not eat the clue!\" the cadet cried.|\"Do not eat the clue!\", the cadet cried.|\"Do not eat the clue!\" The cadet cried.|Keep the exclamation inside and the common-noun reporting clause lowercase.|Which continuation preserves the humour and progresses the search?|The alien froze with the cupcake halfway to his mouth.|The cadet explained the history of spoons.|Granny began describing the weather.|A relevant action can deliver humour while advancing the scene."
  ],
  [
    "Final Negotiations",
    3,
    "Edit narrative dialogue for punctuation, tension, character and plot",
    "# Palace gate\nGranny|Choose the opening that combines action and dialogue correctly.|Granny gripped the gate. \"Who guards the palace?\"|Granny gripped the gate, \"Who guards the palace?\"|Granny gripped the gate. \"Who guards the palace\"?|A physical action is its own sentence; put the question mark inside speech.|Which detail best suggests Granny is tense without naming the emotion?|Her knuckles whitened around the bars.|The gate was made of metal.|She had visited last Tuesday.|A physical reaction can show tension indirectly.\nAlien|Choose the answer with a split reporting clause.|\"Although the gate is locked,\" the alien explained, \"Doompickle is waiting inside.\"|\"Although the gate is locked,\" the alien explained. \"Doompickle is waiting inside.\"|\"Although the gate is locked\", the alien explained, \"Doompickle is waiting inside.\"|A single interrupted sentence needs commas around its reporting clause.|What does this answer establish for the reader?|Doompickle is present, but access is blocked.|Doompickle has left the palace.|The gate is already open.|The exchange sets up an obstacle and the next goal.\nCadet|Choose the line that correctly combines speech and a following action.|\"Tell him Granny has arrived!\" The cadet knocked on the gate.|\"Tell him Granny has arrived!\", the cadet knocked on the gate.|\"Tell him Granny has arrived!\" the cadet knocked on the gate.|Knocking is a separate action and starts with a capital.|Which response would increase suspense while the visitors wait?|A bolt slid back somewhere in the darkness.|The cadet listed his favourite school subjects.|Granny explained how to make toast.|An unseen movement creates anticipation at the gate.\n# The treaty\nGranny|Choose the correctly written opening question.|\"Will you stop invading my garden?\" Granny asked.|\"Will you stop invading my garden\", Granny asked?|\"Will you stop invading my garden?\" Granny asked,|A question mark belongs inside the speech marks, and the tag ends with a full stop.|Which action would best suggest Granny refuses to be intimidated?|She planted both feet and met his gaze.|She counted three flowerpots.|She looked up the word garden.|Purposeful body language can suggest confidence.\nDoompickle|Choose the correctly punctuated statement and action.|\"I need somewhere to park.\" Doompickle folded his arms.|\"I need somewhere to park,\" Doompickle folded his arms.|\"I need somewhere to park.\" doompickle folded his arms.|Folding arms is an action, not a speaking verb.|Which detail would reveal a practical motive rather than pure malice?|My fleet has nowhere to refuel.|I enjoy destroying everything.|I never need fuel.|Dialogue can reveal the reason behind a character's behaviour.\nGranny|Choose the offer with the tag in the middle.|\"If you leave my garden alone,\" Granny proposed, \"you can use the empty paddock.\"|\"If you leave my garden alone,\" Granny proposed. \"you can use the empty paddock.\"|\"If you leave my garden alone\", Granny proposed, \"you can use the empty paddock.\"|Commas separate an interruption in one conditional sentence.|How does Granny's offer advance the plot?|It gives Doompickle a reason to agree to peace.|It introduces a completely unrelated problem.|It makes the conflict worse without offering anything.|A conditional offer can move a negotiation towards resolution.\n# Cupcake bargain\nDoompickle|Choose the correctly punctuated question.|Doompickle asked, \"How many cupcakes can I have?\"|Doompickle asked \"How many cupcakes can I have?\"|Doompickle asked, \"How many cupcakes can I have\"?|A tag before speech takes a comma and the question mark goes inside.|Which detail would show that Doompickle is eager?|He eyed the tray and licked his lips.|He turned his back on the tray.|He complained about the weather.|A small action can reveal desire.\nGranny|Choose the correct exchange with an action between sentences.|\"Three.\" Granny pulled the tray closer. \"Not six.\"|\"Three,\" Granny pulled the tray closer, \"Not six.\"|\"Three.\" granny pulled the tray closer. \"Not six.\"|The action is a complete sentence between two separately punctuated spoken sentences.|What do Granny's short replies suggest?|She is firm about the limit.|She has forgotten the number.|She is asking for more cupcakes.|Short, decisive speech can reveal a character's attitude.\nDoompickle|Choose the line with correct punctuation.|\"Three will do,\" Doompickle conceded.|\"Three will do.\" Doompickle conceded.|\"Three will do\", Doompickle conceded.|Conceded is a reporting verb; place the comma inside the speech marks.|Which verb most precisely suggests that he has given up his original demand?|conceded|whispered|asked|Conceded indicates reluctant agreement or acceptance.\n# Peace talks\nGranny|Choose the correctly punctuated interrupted question.|\"If we sign this treaty,\" Granny asked, \"will your fleet leave Earth?\"|\"If we sign this treaty,\" Granny asked. \"Will your fleet leave Earth?\"|\"If we sign this treaty\", Granny asked, \"will your fleet leave Earth?\"|A split conditional question remains one sentence with commas around the tag.|Which statement would most clearly establish Granny's goal?|I want your fleet to leave Earth peacefully.|I want a different colour of pen.|I wonder how tall the palace is.|A clear goal helps readers understand the stakes.\nDoompickle|Choose the correct reply with an action beat.|Doompickle studied the treaty. \"We will return to the Moon.\"|Doompickle studied the treaty, \"We will return to the Moon.\"|Doompickle studied the treaty. \"we will return to the Moon.\"|Separate the physical action and capitalise the spoken sentence.|Which action most strongly signals he accepts the agreement?|He signed his name beneath Granny's.|He folded the unsigned treaty and walked away.|He hid the pen under his chair.|An action can confirm a decision without more explanatory dialogue.\nCadet|Choose the correctly written report.|\"The treaty is signed,\" the cadet announced.|\"The treaty is signed.\" the cadet announced.|\"The treaty is signed,\" The cadet announced.|Use a comma before the lowercase reporting clause.|What does the report contribute to the scene?|It confirms the agreement is complete.|It introduces a new enemy.|It explains the treaty has failed.|A brief report can mark a turning point in the plot.\n# The apology\nGranny|Choose the correct line.|\"Who broke the greenhouse?\" Granny asked.|\"Who broke the greenhouse?\", Granny asked.|\"Who broke the greenhouse?\" Granny asked?|A spoken question takes its own question mark; the tag ends with a full stop.|Which reply directly accepts responsibility?|My robot did it. I gave the wrong instructions.|Greenhouses are made of glass.|I like your tomatoes.|A response that acknowledges responsibility develops the conflict.\nDoompickle|Choose the line with a tag between two spoken sentences.|\"My robot broke it,\" Doompickle admitted. \"I am sorry.\"|\"My robot broke it,\" Doompickle admitted, \"I am sorry.\"|\"My robot broke it\", Doompickle admitted. \"I am sorry.\"|The tag ends the first sentence; the next spoken sentence begins with a capital.|Which action reinforces the apology without telling readers he is sorry again?|He collected the broken glass and fetched a repair kit.|He kicked another pane of glass.|He laughed and walked away.|An action consistent with an apology can demonstrate sincerity.\nGranny|Choose the correct speech and action.|\"Please repair the glass.\" Granny handed him a broom.|\"Please repair the glass,\" Granny handed him a broom.|\"Please repair the glass.\" granny handed him a broom.|Handing over a broom is an action, not a speech tag.|Which continuation resolves the greenhouse problem?|Doompickle replaced the broken panes before sunset.|The broken glass remained scattered across the garden.|Granny forgot that the greenhouse existed.|A resolution addresses the problem raised earlier.\n# Return home\nCadet|Choose the correctly written opening question.|\"Are we ready to go home?\" the cadet asked.|\"Are we ready to go home?\" The cadet asked.|\"Are we ready to go home,\" the cadet asked?|The common noun in a following tag stays lowercase, even after a question mark.|Which detail connects this ending to the earlier emergency?|The repaired engines hummed steadily.|A strange new castle appeared.|The cadet began a lesson on fractions.|A reference to a resolved problem can give the ending cohesion.\nAlien|Choose the correct response with an action before speech.|The alien checked the gauges. \"The engines are charged.\"|The alien checked the gauges, \"The engines are charged.\"|The alien checked the gauges. \"the engines are charged.\"|Separate the action and begin the spoken sentence with a capital.|What does the gauge check add to the dialogue?|It gives a reason to trust the alien's report.|It proves a new invasion has begun.|It changes who is speaking.|An action can support the credibility of a spoken claim.\nGranny|Choose the correct final line.|\"Next stop, my garden!\" Granny announced.|\"Next stop, my garden!\", Granny announced.|\"Next stop, my garden\"! Granny announced.|Keep the exclamation mark inside the quotation marks, without an extra comma.|Which ending echoes Granny's original concern and closes the story?|She smiled. \"And nobody touches my cupcakes.\"|She began an unrelated lecture on trains.|A new villain appeared without explanation.|Echoing an earlier concern can provide a satisfying narrative ending."
  ]
];
  const slot=(prompt,correct,wrong1,wrong2,hint)=>({prompt,correct:0,hint,options:[{text:correct},{text:wrong1,why:hint},{text:wrong2,why:hint}]});
  const quote=s=>'"'+s+'"';
  const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
  function foundational(parts){
    const [type,speaker,spoken,tag]=parts;
    const before=type.startsWith('before');
    const punct=/question/i.test(type)?'?':/exclaim/i.test(type)?'!':'.';
    const end=before?punct:punct==='.'?',':punct;
    const line=before?tag+', '+quote(spoken+end):quote(spoken+end)+' '+tag+'.';
    const bad1=before?tag+' '+quote(spoken+end):quote(spoken)+end+' '+tag+'.';
    const bad2=before?tag+', '+quote(spoken)+end:spoken+end+' '+tag+'.';
    const hint=before?'Use a comma after the introductory speech tag, then enclose the spoken sentence and its punctuation in speech marks.':'Enclose spoken words in speech marks. '+(punct==='.'?'Use a comma inside the closing speech mark before a following tag.':'Keep the '+(punct==='?'?'question mark':'exclamation mark')+' inside the speech marks; do not add a comma.')+' Finish the tag with a full stop.';
    const craft=before?slot('Which part is the reporting clause?',tag,spoken,spoken.split(' ').slice(-1)[0],'The reporting clause identifies who speaks and may describe how they speak. Here it comes before the quotation.'):
      punct==='?'?slot('Which punctuation belongs inside the speech marks at the end of this question?','Question mark (?)','Full stop (.)','Comma (,)','A direct spoken question ends with a question mark even when a reporting clause follows.'):
      punct==='!'?slot('Which mark preserves the force of this exclamation?','Exclamation mark (!)','Question mark (?)','Comma (,)','An exclamation mark can show forceful speech; keep it inside the speech marks.'):
      slot('Which is the correctly finished reporting clause?',tag+'.',tag,tag+',','Finish the reporting clause with a full stop. The words spoken aloud are inside the speech marks.');
    return {speaker,line:slot('Choose the correctly punctuated dialogue.',line,bad1,bad2,hint),tag:craft};
  }
  function splitTurn(parts){
    const [type,speaker,a,b,tag,end]=parts;
    const between=type==='between';
    const correct=quote(a+',')+' '+tag+(between?'. ':', ')+quote(b+end);
    const wrong1=quote(a)+', '+tag+(between?'. ':', ')+quote(b+end);
    const wrong2=quote(a+',')+' '+tag+(between?', ':'. ')+quote(b+end);
    const hint=between?'The reporting clause ends the first spoken sentence. Use a full stop after the tag and begin the next spoken sentence with a capital.':'This is one interrupted sentence. Put a comma inside the first speech marks and another after the tag, then continue the sentence with lowercase.';
    return {speaker,line:slot('Choose the correct split dialogue.',correct,wrong1,wrong2,hint),tag:slot('What happens immediately after the reporting clause?',between?'A full stop, then a new spoken sentence':'A comma, then the continuation of the same sentence',between?'A comma, then the continuation of the same sentence':'A full stop, then a new spoken sentence','A question mark outside the speech marks',hint)};
  }
  function actionTurn(parts){
    const [type,speaker,spoken,tagOrBeat,beatOrEnd,maybeEnd]=parts;
    const both=type==='tagBeat', before=type==='beatBefore', end=both?maybeEnd:beatOrEnd;
    const beat=both?beatOrEnd:tagOrBeat;
    let correct,wrong1,wrong2;
    if(both){
      correct=quote(spoken+(end==='.'?',':end))+' '+tagOrBeat+'. '+beat+'.';
      wrong1=quote(spoken+(end==='.'?',':end))+' '+tagOrBeat+', '+beat+'.';
      wrong2=quote(spoken+(end==='.'?',':end))+', '+tagOrBeat+'. '+beat+'.';
    }else if(before){
      correct=beat+'. '+quote(spoken+end);
      wrong1=beat+', '+quote(spoken+end);
      wrong2=beat+' '+quote(spoken+end);
    }else{
      correct=quote(spoken+end)+' '+beat+'.';
      wrong1=quote(spoken+(end==='.'?',':end))+', '+beat+'.';
      wrong2=quote(spoken+(end==='.'?',':end))+' '+beat.charAt(0).toLowerCase()+beat.slice(1)+'.';
      // Proper names stay capitalised even in erroneous variants; ensure distinct, unambiguously broken option.
      if(end!=='.')wrong2=quote(spoken)+end+' '+beat+'.';
      else if(wrong2===correct)wrong2=quote(spoken)+'. '+beat+'.';
    }
    const hint='An action beat describes what a character does, not how they speak. Give the action its own complete sentence. '+(both?'The speech tag connects to the quotation; the action follows as a separate sentence.':'Do not connect the action to speech with a reporting-clause comma.');
    return {speaker,line:slot('Choose the dialogue with the action beat correctly punctuated.',correct,wrong1,wrong2,hint),tag:both?slot('Which part is the action beat?',beat,tagOrBeat,spoken,'The action beat describes physical movement; the reporting clause identifies the act of speaking.'):slot('Which sentence describes an action rather than speech?',beat,spoken,'The character said something','An action beat describes what the character does, not what they say.')};
  }
  function authored(parts){
    const [speaker,p,c,a,b,h,p2,c2,a2,b2,h2]=parts;
    return {speaker,line:slot(p,c,a,b,h),tag:slot(p2,c2,a2,b2,h2)};
  }
  const missions=packs.map(([title,level,opener,data],i)=>({
    id:i===0?'dialogue-first-contact-quips':'dialogue-mission-'+(i+1),strand:'dialogue',strandName:'Dialogue Forge',title,level,opener,reward:'dialogue',
    screens:data.trim().split(/^# /m).filter(Boolean).map((block,j)=>{
      const [title,...rows]=block.trim().split('\n');
      return {id:'s'+(j+1),title,turns:rows.map(row=>{
        const p=row.split('|');
        return i<2?foundational(p):i===2?splitTurn(p):i===3?actionTurn(p):authored(p);
      })};
    })
  }));
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  function screensOf(mission) {
    return (mission && mission.screens) || [];
  }

  // Shuffle once per mission, never during a repaint or answer check.
  function shuffledScreens(mission) {
    function shuffle(items) {
      const result = items.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }
    const source = screensOf(mission);
    const turns = source.reduce((n, screen) => n + (screen.turns || []).length, 0);
    // Balance the three correct positions across the mission, independently for lines and tags.
    const positions = {};
    for (const k of SLOT_ORDER) {
      positions[k] = shuffle(Array.from({ length: turns }, (_, i) => i % 3));
    }
    return source.map(screen => ({
      ...screen,
      turns: (screen.turns || []).map(turn => {
        const result = { ...turn };
        for (const k of SLOT_ORDER) {
          const slot = turn[k];
          const correctOption = slot.options[slot.correct];
          const options = shuffle(slot.options.filter((_, i) => i !== slot.correct));
          const correct = slot.options.length === 3 ? positions[k].pop() : Math.floor(Math.random() * slot.options.length);
          options.splice(correct, 0, correctOption);
          result[k] = { ...slot, options, correct };
        }
        return result;
      })
    }));
  }

  function blankPicks(mission) {
    return screensOf(mission).map(screen =>
      (screen.turns || []).map(() => ({ line: null, tag: null }))
    );
  }

  function budgetCfg() {
    return global.DIALOGUE_BUDGET || {
      start: 0, perClear: 14, cleanBonus: 4, wrongPenalty: 6, floor: 40, cap: 92, paragon: 100
    };
  }

  function calcBudget(session) {
    if (global.sliceBudgetFromSession) return global.sliceBudgetFromSession(session);
    const cfg = budgetCfg();
    if (session && session.paragon && session.done) return cfg.paragon;
    const bank = Math.max(0, (session && session.bank) | 0);
    if (((session && session.cleared) | 0) <= 0) return bank;
    return Math.max(cfg.floor, Math.min(cfg.cap, bank));
  }

  function awardClear(session) {
    const cfg = budgetCfg();
    let gain = cfg.perClear;
    if (!session.screenHadWrong) gain += cfg.cleanBonus;
    session.bank = Math.max(0, (session.bank | 0) + gain);
    session.cleared = (session.cleared | 0) + 1;
    session._lastGain = gain;
    return gain;
  }

  function applyWrongPenalty(session) {
    const cfg = budgetCfg();
    const before = session.bank | 0;
    session.bank = Math.max(0, before - (cfg.wrongPenalty | 0));
    session._lastGain = session.bank - before; // negative
  }

  function assembledTurn(turn, picks) {
    if (!turn || !picks) return null;
    const ln = picks.line != null ? turn.line.options[picks.line] : null;
    return ln ? ln.text : null;
  }

  function renderForge(root, opts) {
    const mission = opts.mission;
    const session = opts.session;
    const onComplete = opts.onComplete;
    const onBack = opts.onBack;
    if (!root || !mission) return;
    const screens = session.screens || screensOf(mission);

    root.innerHTML = '';
    const wrap = el('div', { class: 'slice-screen forge-dialogue' });

    // Top strip: kicker left · counters right (same row = less height)
    const header = el('div',{style:{position:'sticky',top:'0',zIndex:'5',background:'#211426',padding:'8px 0',borderBottom:'1px solid rgba(126,203,255,.18)'}});
    const topStrip = el('div', { class: 'forge-top',style:{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'} });
    topStrip.appendChild(el('div', { class: 'slice-kicker' }, 'Dialogue Forge · '+mission.title));
    const bankBar = el('div', { class: 'forge-hud', role: 'status', 'aria-live': 'polite',style:{position:'static',width:'auto',maxWidth:'100%'} });
    topStrip.appendChild(bankBar);
    if(opts.onHome)header.appendChild(forgeHomeRow(opts.onHome));
    header.appendChild(topStrip);

    const headCopy = el('div', { class: 'forge-head-copy' });
    const screenTitle=el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}});
    headCopy.appendChild(screenTitle);
    const status = el('div', { class: 'slice-status' });
    headCopy.appendChild(status);
    header.appendChild(headCopy);wrap.appendChild(header);

    const tipBox = el('div', { class: 'slice-tip', hidden: true });
    wrap.appendChild(tipBox);

    const list = el('div', { class: 'forge-turns' });
    wrap.appendChild(list);

    const live = el('div', { class: 'forge-live' });
    live.appendChild(el('div', { class: 'forge-live-label' }, 'Your conversation'));
    const liveBody = el('div', { class: 'forge-live-body' });
    live.appendChild(liveBody);
    const actions = el('div', { class: 'forge-live-actions' });
    const checkBtn = el('button', {
      type: 'button',
      class: 'btn primary lg',
      onclick: () => runCheck()
    }, 'Check');
    const nextBtn = el('button', {
      type: 'button',
      class: 'btn warn lg forge-btn-hidden',
      onclick: () => goNext()
    }, 'Next →');
    actions.appendChild(checkBtn);
    actions.appendChild(nextBtn);
    live.appendChild(actions);
    wrap.appendChild(live);

    const foot = el('div', { class: 'forge-footer' });
    if (onBack) {
      foot.appendChild(el('button', { type: 'button', class: 'btn', onclick: onBack }, '← Back'));
    }

    wrap.appendChild(foot);

    let clearTimer = null;
    let celebrating = false;

    function screenIdx() {
      return session.screenIndex | 0;
    }

    function currentScreen() {
      return screens[screenIdx()];
    }

    function currentPicks() {
      return session.picks[screenIdx()] || [];
    }

    function refreshBank(flashGain) {
      const n = screens.length;
      const cleared = session.cleared | 0;
      const coins = cleared===n ? (!session.firstTryFail?budgetCfg().paragon:Math.max(budgetCfg().floor,Math.min(budgetCfg().cap,session.bank))) : session.bank;
      const stillParagon = !session.firstTryFail && (session.wrongChecks | 0) === 0;

      bankBar.innerHTML = '';
      bankBar.classList.remove('flash-up', 'flash-down');

      const v = (typeof ASSET_VERSION !== 'undefined' ? ASSET_VERSION : '9');
      const ico = (file, alt) => el('div', { class: 'forge-hud-ico' },
        el('img', { src: `ui/hud/${file}.png?v=${v}`, alt: alt, draggable: false })
      );

      // Coins counter
      const coinCard = el('div', { class: 'forge-hud-card is-coins' });
      coinCard.appendChild(ico('coins', 'Coins'));
      const coinBody = el('div', { class: 'forge-hud-body' });
      coinBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Coins'));
      const coinRow = el('div', { class: 'forge-hud-row' });
      coinRow.appendChild(el('span', { class: 'forge-hud-num' }, String(coins)));
      if (flashGain != null && flashGain !== 0) {
        coinRow.appendChild(el('span', {
          class: 'forge-hud-delta' + (flashGain > 0 ? ' is-up' : ' is-down')
        }, flashGain > 0 ? `+${flashGain}` : String(flashGain)));
      }
      coinBody.appendChild(coinRow);
      coinCard.appendChild(coinBody);
      bankBar.appendChild(coinCard);

      // Conversations progress
      const chatCard = el('div', { class: 'forge-hud-card is-chats' });
      chatCard.appendChild(ico('chats', 'Chats'));
      const chatBody = el('div', { class: 'forge-hud-body' });
      chatBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Sets'));
      chatBody.appendChild(el('div', { class: 'forge-hud-row' },
        el('span', { class: 'forge-hud-num' }, `${cleared}`),
        el('span', { class: 'forge-hud-of' }, `/ ${n}`)
      ));
      const dots = el('div', { class: 'forge-hud-dots', 'aria-hidden': 'true' });
      for (let i = 0; i < n; i++) {
        dots.appendChild(el('i', {
          class: 'forge-hud-dot' + (i < cleared ? ' is-on' : '') + (i === screenIdx() && !session.screenPassed ? ' is-now' : '')
        }));
      }
      chatBody.appendChild(dots);
      chatCard.appendChild(chatBody);
      bankBar.appendChild(chatCard);

      // Paragon counter
      const paraCard = el('div', {
        class: 'forge-hud-card is-para' + (stillParagon ? ' is-live' : ' is-broken')
      });
      paraCard.appendChild(ico('paragon', 'Paragon'));
      const paraBody = el('div', { class: 'forge-hud-body' });
      paraBody.appendChild(el('div', { class: 'forge-hud-label' }, 'Paragon'));
      paraBody.appendChild(el('div', { class: 'forge-hud-row' },
        el('span', { class: 'forge-hud-num forge-hud-para-state' }, stillParagon ? 'ON' : 'OFF')
      ));
      paraCard.appendChild(paraBody);
      bankBar.appendChild(paraCard);

      if (flashGain != null && flashGain !== 0) {
        void bankBar.offsetWidth;
        bankBar.classList.add(flashGain > 0 ? 'flash-up' : 'flash-down');
        setTimeout(() => bankBar.classList.remove('flash-up', 'flash-down'), 900);
      }
    }

    function refreshStatus() {
      const n = screens.length;
      const i = screenIdx() + 1;
      screenTitle.textContent=currentScreen().title.replace(/^Conversation \d+\s*—\s*/,'');
      status.textContent = 'Set '+i+' of '+n;
    }

    function showTip(text) {
      if (!text) { tipBox.hidden = true; tipBox.textContent = ''; return; }
      tipBox.hidden = false;
      tipBox.textContent = text;
    }

    function pickOption(turnIdx, slotKey, oi) {
      if (session.done || session.screenPassed) return;
      const picks = currentPicks()[turnIdx];
      if(picks._reveal && picks._reveal[slotKey] && picks[slotKey]===currentScreen().turns[turnIdx][slotKey].correct)return;
      picks[slotKey] = oi;
      // Changing an answer clears reveal for that slot until next Check
      if (picks._reveal) {
        delete picks._reveal[slotKey];
        if (!Object.keys(picks._reveal).length) delete picks._reveal;
      }
      if (picks._wrong) {
        delete picks._wrong[slotKey];
        if (!Object.keys(picks._wrong).length) delete picks._wrong;
      }
      showTip('');
      paint();
    }

    function renderTurn(turnIdx) {
      const turn = currentScreen().turns[turnIdx];
      const picks = currentPicks()[turnIdx];
      const revealed = !!picks._reveal;
      const section = el('div', {
        class: 'forge-turn' + (picks._wrong ? ' has-wrong' : '')
      });
      section.appendChild(el('div', { class: 'forge-turn-speaker' }, `${turn.speaker}:`));

      for (const slotKey of SLOT_ORDER) {
        const slot = turn[slotKey];
        const row = el('div', { class: 'forge-slot' });
        row.appendChild(el('p', {class:'slice-opener',style:{margin:'6px 0 4px'}},slot.prompt));
        const optsRow = el('div', { class: 'forge-opts' });
        const showReveal = revealed && picks._reveal && picks._reveal[slotKey];
        slot.options.forEach((opt, oi) => {
          const selected = picks[slotKey] === oi;
          const isCorrect = oi === slot.correct;
          const wrongFlash = picks._wrong && picks._wrong[slotKey] === oi;
          let cls = 'forge-opt';
          if (selected) cls += ' selected';
          if (showReveal && isCorrect && selected) cls += ' correct';
          if (wrongFlash) cls += ' wrong';
          const btn = el('button', {
            type: 'button',
            class: cls,
            'aria-pressed': String(selected),
            disabled: !!session.screenPassed || !!(showReveal && picks[slotKey]===slot.correct),
            onclick: () => pickOption(turnIdx, slotKey, oi)
          }, opt.text);
          optsRow.appendChild(btn);
        });
        row.appendChild(optsRow);
        if(picks._hints && picks._hints[slotKey]) row.appendChild(el('p',{class:'slice-opener',style:{color:'#ffe2a0',margin:'6px 0'},role:'status'},'Granny’s tip: '+slot.hint));
        section.appendChild(row);
      }
      return section;
    }

    function paintLive() {
      liveBody.innerHTML = '';
      let anyLine = false;
      // Current conversation only — only rows with text
      screens.forEach((screen, si) => {
        if (si !== screenIdx()) return;
        const picksArr = session.picks[si] || [];
        (screen.turns || []).forEach((turn, ti) => {
          const picks = picksArr[ti] || { line: null, tag: null };
          const line = assembledTurn(turn, picks);
          if (!line) return;
          anyLine = true;
          const locked = si < screenIdx() || (si === screenIdx() && session.screenPassed);
          const row = el('div', {
            class: 'forge-live-line'
              + (picks._wrong ? ' is-wrong' : '')
              + (picks.line != null && picks.tag != null && !picks._wrong ? ' is-filled' : '')
              + (locked ? ' is-locked' : '')
          });
          row.appendChild(el('span', { class: 'forge-live-who' }, turn.speaker));
          row.appendChild(el('span', { class: 'forge-live-text' }, line));
          liveBody.appendChild(row);
        });
      });
      if (!anyLine) {
        liveBody.appendChild(el('div', { class: 'forge-live-empty' },
          'Choose each dialogue line and answer the craft question. The conversation builds here.'));
      }

      const last = screenIdx() >= screens.length - 1;
      if (session.screenPassed) {
        checkBtn.classList.add('forge-btn-hidden');
        // Next stays hidden until celebration finishes (unless already revealed)
        if (!celebrating && session._nextReady) {
          nextBtn.classList.remove('forge-btn-hidden');
          nextBtn.classList.add('forge-btn-pulse');
        } else if (celebrating) {
          nextBtn.classList.add('forge-btn-hidden');
          nextBtn.classList.remove('forge-btn-pulse');
        }
        nextBtn.textContent = last ? 'Claim reward →' : 'Next set →';
      } else {
        checkBtn.classList.remove('forge-btn-hidden');
        nextBtn.classList.add('forge-btn-hidden');
        nextBtn.classList.remove('forge-btn-pulse');
        checkBtn.textContent = 'Check';
        session._nextReady = false;
      }
    }

    function clearBurst() {
      const old = wrap.querySelector('.forge-clear-burst');
      if (old) old.remove();
    }

    function spawnCelebrateFx(burst, paragon) {
      const fx = el('div', { class: 'forge-fx-layer' });
      ['', 's2', 's3'].forEach((cls, i) => {
        fx.appendChild(el('div', { class: 'forge-shock' + (cls ? ' ' + cls : '') }));
      });
      const rayN = paragon ? 10 : 6;
      for (let i = 0; i < rayN; i++) {
        const ray = el('div', { class: 'forge-ray' });
        ray.style.setProperty('--rot', `${(360 / rayN) * i}deg`);
        ray.style.animationDelay = `${0.05 + i * 0.03}s`;
        fx.appendChild(ray);
      }
      const sparkN = paragon ? 36 : 22;
      const colors = paragon
        ? ['#ffe45a', '#fff7c2', '#ffc24a', '#ff8a3d', '#4ade80', '#ff77b7']
        : ['#ff8a3d', '#ffc24a', '#ffd166', '#ff5a3d', '#4ade80'];
      for (let i = 0; i < sparkN; i++) {
        const ang = (Math.PI * 2 * i) / sparkN + Math.random() * 0.4;
        const dist = 90 + Math.random() * (paragon ? 160 : 110);
        const sp = el('div', { class: 'forge-spark' });
        sp.style.background = colors[i % colors.length];
        sp.style.color = sp.style.background;
        sp.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
        sp.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
        sp.style.animationDelay = `${Math.random() * 0.12}s`;
        sp.style.width = sp.style.height = `${6 + Math.random() * 8}px`;
        fx.appendChild(sp);
      }
      burst.appendChild(fx);
    }

    function celebrateClear() {
      clearBurst();
      if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
      celebrating = true;
      session._nextReady = false;
      nextBtn.classList.add('forge-btn-hidden');
      nextBtn.classList.remove('forge-btn-pulse');

      const last = screenIdx() >= screens.length - 1;
      const stillParagon = !session.firstTryFail && (session.wrongChecks | 0) === 0;
      const n = screenIdx() + 1;
      const total = screens.length;
      const gain = session._lastGain | 0;
      const spend = stillParagon && last ? budgetCfg().paragon : calcBudget(session);

      const boomTitles = ['BOOM!', 'YES!', 'LOCKED IN!', 'CRUSHED IT!', 'FIRE!'];
      const cleanTitles = ['CLEAN HIT!', 'FIRST TRY!', 'SHARP!', 'ON TARGET!'];
      const paraTitles = last
        ? ['LEGENDARY PARAGON!', 'ZERO ERRORS!', 'UNTOUCHABLE!']
        : ['PARAGON!', 'ZERO ERRORS!', 'FLAWLESS!'];

      let stamp = 'Cleared';
      let kicker = `Conversation ${n} of ${total}`;
      let title = boomTitles[Math.floor(Math.random() * boomTitles.length)];
      let sub = 'Punctuation locked. Guns getting hotter.';
      let gem = '💥';
      let paragon = false;

      if (stillParagon) {
        paragon = true;
        gem = last ? '👑' : '💎';
        stamp = last ? 'Perfect run' : 'Paragon';
        kicker = last ? 'Full forge · Paragon' : 'Paragon streak · Zero errors';
        title = paraTitles[Math.floor(Math.random() * paraTitles.length)];
        sub = last
          ? 'Not a single wrong Check. One hundred coins — load the guns!'
          : `Still perfect · ${n}/${total} · Keep the streak alive!`;
      } else if (!session.screenHadWrong) {
        gem = '🎯';
        stamp = 'Clean clear';
        title = cleanTitles[Math.floor(Math.random() * cleanTitles.length)];
        sub = 'First-check win. Granny is grinning.';
      } else {
        gem = '🔥';
        stamp = 'Recovered';
        sub = 'You fixed it — coins still land in the jar.';
      }

      const burst = el('div', {
        class: 'forge-clear-burst is-shake' + (paragon ? ' is-paragon' : ''),
        role: 'status',
        'aria-live': 'polite'
      });
      spawnCelebrateFx(burst, paragon);

      const card = el('div', { class: 'forge-clear-card' });
      card.appendChild(el('div', { class: 'forge-clear-stamp' }, stamp));
      card.appendChild(el('div', { class: 'forge-clear-gem' }, gem));
      card.appendChild(el('div', { class: 'forge-clear-kicker' }, kicker));
      card.appendChild(el('div', { class: 'forge-clear-title' }, title));
      card.appendChild(el('p', { class: 'forge-clear-sub' }, sub));

      const chips = el('div', { class: 'forge-clear-chips' });
      if (gain > 0) chips.appendChild(el('span', { class: 'forge-chip up' }, `+${gain} coins`));
      chips.appendChild(el('span', { class: 'forge-chip spend' }, `🪙 ${spend}`));
      if (paragon) chips.appendChild(el('span', { class: 'forge-chip para' }, last ? 'MAX 100' : 'STREAK'));
      card.appendChild(chips);

      burst.appendChild(card);
      wrap.appendChild(burst);

      // Full-screen confetti — go hard for Paragon
      try {
        if (typeof confetti === 'function') {
          confetti(paragon ? 4200 : 2800, paragon ? 160 : 90);
        }
      } catch (_) {}
      try {
        if (typeof toast === 'function') {
          toast(
            paragon
              ? (last ? 'PARAGON — Zero errors! Max budget!' : 'Paragon streak! Zero errors!')
              : (gain > 0 ? `+${gain} coins!` : 'Conversation cleared!'),
            paragon ? '💎' : '🎉'
          );
        }
      } catch (_) {}

      const hold = paragon ? 2800 : 2300;
      clearTimer = setTimeout(() => {
        burst.classList.remove('is-shake');
        burst.classList.add('is-out');
        setTimeout(() => {
          if (burst.parentNode) burst.remove();
          celebrating = false;
          session._nextReady = true;
          nextBtn.classList.remove('forge-btn-hidden');
          nextBtn.classList.add('forge-btn-pulse');
          nextBtn.focus && nextBtn.focus();
        }, 420);
      }, hold);
    }

    function runCheck() {
      if (session.screenPassed || session.done || celebrating) return;
      const screen = currentScreen();
      const picksArr = currentPicks();
      const missing = picksArr.some(p => p.line == null || p.tag == null);
      if (missing) {
        showTip('Choose a dialogue line and answer each craft question before checking.');
        return;
      }

      let ok = true;
      let tip = '';
      screen.turns.forEach((turn, i) => {
        const picks = picksArr[i];
        const wrong = {};
        const reveal = {};
        for (const k of SLOT_ORDER) {
          reveal[k] = true;
          if (picks[k] !== turn[k].correct) {
            ok = false;
            wrong[k] = picks[k];
            picks._hints = picks._hints || {};
            picks._hints[k] = true;
            const why = turn[k].hint;
            if (why && !tip) tip = why;
          }
        }
        picks._reveal = reveal;
        if (Object.keys(wrong).length) picks._wrong = wrong;
        else delete picks._wrong;
      });

      if (!ok) {
        session.wrongChecks = (session.wrongChecks | 0) + 1;
        session.firstTryFail = true;
        session.screenHadWrong = true;
        applyWrongPenalty(session);
        showTip(tip || 'Red is wrong, green is right — tap a better choice, then Check again.');
        refreshBank(session._lastGain);
        refreshStatus();
        paint();
        return;
      }

      session.screenPassed = true;
      picksArr.forEach(p => { delete p._wrong; });
      const gain = awardClear(session);
      showTip('');
      refreshBank(gain);
      refreshStatus();
      paint();
      celebrateClear();
    }

    function goNext() {
      if (session.done || !session.screenPassed || celebrating) return;
      nextBtn.classList.remove('forge-btn-pulse');
      clearBurst();
      const last = screenIdx() >= screens.length - 1;
      if (last) {
        finishForge();
        return;
      }
      session.screenIndex = screenIdx() + 1;
      session.screenPassed = false;
      session.screenHadWrong = false;
      session._nextReady = false;
      showTip('');
      paint();
      refreshBank();
    }

    function finishForge() {
      if(session.done)return;
      session.paragon = !session.firstTryFail && (session.wrongChecks | 0) === 0;
      session.done = true;
      session.budget = calcBudget(session);
      session.rewardId = mission.reward || mission.strand || 'dialogue';
      if (typeof onComplete === 'function') onComplete(session);
    }

    function paint() {
      list.innerHTML = '';
      const screen = currentScreen();
      if (!screen) return;

      (screen.turns || []).forEach((_, i) => list.appendChild(renderTurn(i)));
      paintLive();
      refreshStatus();
    }

    paint();
    refreshBank();
    root.appendChild(wrap);
  }

  function startSession(mission) {
    const cfg = budgetCfg();
    return {
      missionId: mission.id,
      screens: shuffledScreens(mission),
      picks: blankPicks(mission),
      screenIndex: 0,
      screenPassed: false,
      screenHadWrong: false,
      _nextReady: false,
      wrongChecks: 0,
      firstTryFail: false,
      paragon: false,
      bank: cfg.start | 0,
      cleared: 0,
      _lastGain: 0,
      budget: cfg.start | 0,
      rewardId: mission.reward || mission.strand || 'dialogue',
      done: false
    };
  }

  global.ForgeDialogue = {
    missions,
    startSession,
    render: renderForge,
    calcBudget,
    assembledTurn
  };
})(window);
