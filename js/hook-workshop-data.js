/* Authored Hook Forge workshop material. Each scene contains a brief and six
   rows: three valid passages (developing / strong / standout) and a craft tip.
   Every passage is written to fit the same scene and paragraph role. */
(function(global){
const raw = [
`An unexpected landing|A spaceship crashes in Granny’s backyard.
Granny was working in her garden with her rake when the spaceship landed.|A spaceship dropped into Granny’s vegetable patch. She grabbed her rake.|Granny clutched her rake and dived behind the compost bin as a spaceship ploughed through her pumpkins.|Start with an action that makes us feel the impact.
The spaceship looked unusual.|A green light blinked through a crack in the hull.|The dented hull shivered, then a tiny hand pushed through a crack.|Reveal a surprising detail instead of explaining the ship.
Granny rested her rake against the hatch.|Granny crept towards the hatch and braced it with her rake.|Granny hooked her rake under the hatch and lifted it an inch.|Give Granny a definite action that develops the event.
The garden was a mess.|Dust drifted over the crushed pumpkins.|Dust hung in the air, and the smell of scorched leaves stung her nose.|Use details that help readers experience the crash.
Granny felt worried about the ship.|The hatch began to force itself open against her rake.|Something inside pushed so hard that Granny’s rake bent.|Make the danger physical and immediate.
Granny waited to see what would happen.|Granny tightened her grip as the hatch opened wider.|The rake snapped. The hatch flew open.|Finish at the moment of change, not after the danger is over.
# The garden shed|Something breaks out of the shed.
Granny walked towards her shed, carrying a broom.|Granny snatched up her broom as the shed door shook on its hinges.|BANG! Granny grabbed her broom as the shed door buckled.|Let the first action interrupt an ordinary moment.
The door looked odd.|A strange claw appeared through a split in the wood.|Three silver claws poked through a split in the wood.|Show a specific clue that makes us curious.
Granny wedged her broom against the shed door.|Granny braced her broom against the door latch.|Granny slid the broom handle through the latch to hold the door shut.|Give her a purposeful response to the strange clue.
It was unsettling near the shed.|The hinges squealed as the door strained against them.|Rust trickled from the hinges with every terrible creak.|Make the setting react to the pressure.
Granny knew the door might open.|The wooden latch began to split.|The latch cracked, and the broom handle bowed like a fishing rod.|Show the barrier failing instead of simply announcing danger.
Granny stepped back to wait.|Granny backed away as the final hinge tore loose.|The last hinge snapped. Something lunged.|Stop just as the threat is unleashed.
# The mysterious parcel|A parcel on the porch begins to spark.
Granny found a parcel on her porch.|Granny recoiled as a spark jumped from a parcel.|A crackling spark leapt from Granny’s parcel and singed her doormat.|Begin with an unexpected action and its effect.
The parcel seemed strange.|Blue light leaked from the tape.|The parcel’s address label flickered like a tiny screen.|Show a detail that does not belong on a normal parcel.
Granny examined the parcel.|Granny nudged the parcel with her broom.|Granny used her broom to slide the parcel away from the door.|Give her an action that makes sense before opening it.
The porch felt unusual.|A sharp smell rose from the smoking cardboard.|The smell of burnt paper curled through the warm afternoon air.|Use the smell to make the strange event feel real.
Granny became concerned about the parcel.|The cardboard bulged as sparks spread to its corners.|The parcel lurched towards the edge of the porch, trailing sparks.|Turn the strange parcel into a moving problem.
Granny wondered what was inside.|Granny held her breath as the tape peeled away.|The tape ripped itself open.|End as the secret is about to emerge.
# Cupcake catastrophe|An alien threatens Granny’s competition entry.
Granny carried her tray of cupcakes towards an alien at the competition table.|Granny jerked the tray back as an alien reached for her cupcakes.|A green alien’s tentacle whipped towards Granny’s prize cupcakes. She ducked.|Open with a quick action that makes the reader pay attention.
The alien looked unusual.|The alien’s eyes fixed on the icing.|Its three nostrils quivered as it leaned towards the tray.|Let a revealing physical detail show what the alien wants.
Granny held the tray close to protect the cupcakes.|Granny lifted the tray above the alien’s reach.|Granny spun behind the table, shielding the tray with her elbows.|Make the struggle for the tray visible.
The hall was busy.|Chairs scraped as the other competitors backed away.|The sweet smell of icing mingled with the alien’s sour breath.|Contrast the familiar competition with the intruder.
Granny worried about dropping the cakes.|The alien stretched another tentacle towards the tray.|The alien hooked a tentacle around Granny’s ankle.|Make the obstacle worse and more immediate.
Granny hoped her cakes would be safe.|Granny stumbled as she tried to keep the tray level.|The tray tipped. The cupcakes slid.|Stop at the moment when the outcome is uncertain.
# Abduction malfunction|Gravity fails aboard a spaceship.
Granny was inside a spaceship when gravity began to fail.|Granny grabbed a rail as her feet lifted off the floor.|Granny’s boots left the spaceship’s floor. Her stomach dropped.|Begin with the strange motion, not a long explanation.
The room seemed different.|Loose tools floated past Granny’s head.|Tea rose from a mug beside her in a perfect wobbling ball.|Choose a familiar object behaving in an impossible way.
Granny drifted towards the control panel and reached for its edge.|Granny pulled herself along the rail towards the controls.|Granny kicked gently off the wall and caught the control panel.|Show how she responds to the loss of gravity.
The ship was uncomfortable.|Red warning lights washed over the floating tools.|A low alarm pulsed while tools drifted through the red light.|Use the setting to make the malfunction feel urgent.
Granny worried as a toolbox drifted near the controls.|A drifting toolbox clipped the edge of the control panel and spun towards Granny.|A heavy toolbox drifted straight towards the control panel.|Introduce a problem that could make the situation worse.
Granny waited for gravity to return.|Granny reached out as the toolbox spun towards her.|The toolbox spun towards her fingers.|Leave the attempted solution unresolved.
# Doompickle’s showdown|Granny faces a malfunctioning throne in the alien palace.
Granny stood in front of Doompickle’s throne.|Granny leapt aside as the throne rolled towards her.|Doompickle’s throne shot across the palace floor. Granny hurled herself out of its path.|Start in the middle of the confrontation.
The throne’s legs began to twitch.|Sparks flickered beneath its wheels.|The throne’s mechanical legs unfolded like enormous claws.|Give the throne one surprising feature.
Granny tried to escape it.|Granny hurried behind a stone pillar.|Granny slid behind a pillar and searched for a way to stop it.|Give Granny a goal as well as a movement.
The palace seemed frightening.|Metal scraped against the stone floor.|Every scrape echoed through the enormous, empty hall.|Use sound to give the palace scale and menace.
Granny feared the throne might reach her.|The throne scraped past the pillar and turned.|The throne tore a chunk from the pillar and swung towards her.|Raise the stakes by making her shelter fail.
Granny prepared herself for what might happen.|Granny raised her arms to shield her face as the throne approached.|The throne charged. Granny stood her ground.|End at the confrontation rather than revealing its result.`,
`The midnight visitor|Granny hears someone at the door after midnight.
Granny woke to a noise at the front door.|Three soft taps woke Granny from a deep sleep.|Tap. Tap. Tap. Granny sat bolt upright.|Let the sound interrupt the quiet immediately.
Someone seemed to be at the door.|A faint scratching followed the knocks.|A soft scratching followed, then the front door creaked.|Add a second clue that is different from the first.
Granny took her torch into the hallway.|Granny took her torch and slipped towards the front door.|Granny took her torch and crept towards the front door.|Show the character investigating rather than explaining.
The hallway felt spooky.|The tiles were cold beneath Granny’s bare feet.|A draught brushed her ankles as the hallway sank into darkness.|Use touch and light to make the scene eerie.
Granny became nervous about the visitor.|The door handle began to turn.|The locked door handle turned slowly by itself.|Make the visitor do something that threatens Granny’s safety.
Granny waited in the hallway.|Granny raised the torch towards the door.|The latch clicked.|A tiny sound can be an effective cliffhanger.
# The singing toaster|An ordinary kitchen appliance suddenly behaves strangely.
Granny was making breakfast.|Granny froze when music burst from her toaster.|“Good morning!” sang the toaster. Granny dropped her knife.|Use an unexpected sound to interrupt a familiar routine.
The toaster was behaving strangely.|The toaster hummed the tune Granny had been whistling.|The toaster sang Granny’s favourite song in her own voice.|Make the odd sound personal and specific.
Granny switched off the toaster at the wall and unplugged it.|Granny pulled the plug from the wall.|Granny unplugged it and held the loose plug up to the light.|Give her a sensible way to test the impossible event.
The kitchen felt odd.|Warm toast smells filled the kitchen.|The buttery smell of toast drifted through the unnatural singing.|Contrast an ordinary smell with the strange sound.
Granny worried it might get worse.|The unplugged toaster began to rattle.|The unplugged toaster rattled so hard it edged towards the counter’s lip.|Escalate the mystery into a physical problem.
Granny watched it carefully.|Granny reached to catch the toaster.|The toaster sprang into the air.|Finish on a surprising action.
# The icy greenhouse|An unexpected frost spreads across the glass.
Granny entered her greenhouse.|Granny shivered as a patch of frost crept across the glass.|Granny stepped into her greenhouse. Her breath turned white on a summer afternoon.|Use a sensory contrast to make the opening surprising.
The greenhouse looked different.|Ice formed on the inside of the windows.|Tiny ice crystals climbed a tomato stem like silver fingers.|Show the impossible frost through a precise image.
Granny went closer to the plants.|Granny touched the frozen leaves with one finger.|Granny reached towards a leaf and jerked her hand back from the cold.|Show her experiencing the change.
The greenhouse felt cold.|The air smelled of damp soil and felt icy.|Cold air bit her cheeks, and the leaves crackled under their frosty coats.|Combine a relevant physical feeling with a small sound.
Granny worried about her plants.|The frost spread towards the door frame.|Ice sealed the door frame while Granny was still inside.|Give the spreading frost a consequence for the character.
Granny wondered how to get out.|Granny grabbed the handle before the ice could thicken.|The handle would not turn.|End with a clear obstacle still in place.
# The buzzing letterbox|Granny’s letterbox vibrates on its post.
Granny went outside for the mail.|Granny stopped when her letterbox began to buzz.|Bzzzz! Granny’s letterbox rattled so hard the post wobbled.|Use the familiar sound in an unfamiliar place.
The letterbox looked unusual.|A soft green glow showed through the slot.|Green light pulsed through the slot in time with the buzzing.|Link two sensory clues to deepen the strange event.
Granny picked up her garden trowel and went to investigate.|Granny lifted the flap a little with her garden trowel.|Granny held the flap open with the corner of a garden trowel.|Show a cautious test that suits the object.
Granny felt the post shake beneath her hand.|The post trembled beneath her fingers.|The vibrations tingled through her fingers and up her wrist.|Let readers feel the buzzing through Granny.
Granny grew concerned about the letterbox.|The post started to loosen in the soil.|The post jerked sideways, ripping its concrete footing from the soil.|Escalate the movement so there is a real problem.
Granny stepped back from the post.|Granny gripped the trowel as the letterbox shook harder.|The flap burst open.|Finish at a moment of possible discovery.
# The pond monster|Something enormous lurks beneath the duck pond.
Granny walked beside the duck pond.|Granny halted when a huge ripple rolled across the pond.|The ducks scattered. A dark hump rose beneath the water.|Let a change in the animals’ behaviour hint at something big.
The pond looked unusual.|A dark shape moved under the surface.|Two enormous eyes glimmered just below the murky water.|Show a distinctive clue without revealing the whole creature.
Granny went closer to look.|Granny crouched beside the reeds.|Granny crouched behind the reeds and followed the shape with her eyes.|Keep her investigation physical and believable.
The pond smelled unpleasant.|A muddy smell rose from the rippling water.|The reeds rustled, and the smell of rotten leaves drifted ashore.|Use the damp setting to create atmosphere.
Granny feared the creature might move closer.|The ripple grew as the shape approached the bank.|A wave washed over Granny’s boots as the creature approached the bank.|Make the danger reach the character.
Granny stepped away from the pond.|Granny scrambled backwards as the water heaved.|A claw gripped the bank.|Reveal just enough to make us want to see the rest.
# The invisible drummer|A mysterious rhythm shakes the lounge room.
Granny sat in her lounge room.|A sudden drumbeat made Granny look up from her book.|THUD-thud-thud. Granny’s teacup danced across its saucer.|Let the sound have a visible effect.
There was something odd about the noise.|The beat came from an empty corner.|The carpet jumped with each beat, although the corner was empty.|Use an impossible detail rather than explaining the drummer.
Granny went to look in the corner.|Granny followed the rhythm towards the corner.|Granny stretched her hand into the empty corner and felt the air shake.|Make her test the source of the sensation.
The room felt unsettled.|The windows trembled with each beat.|The windows hummed, and the floorboards vibrated beneath her slippers.|Use the effect on familiar objects to build atmosphere.
Granny worried the noise might grow louder.|The beat quickened and a shelf began to shake.|The beat accelerated until a heavy shelf shook on its brackets.|Increase the consequences as the rhythm intensifies.
Granny waited for the noise to stop.|Granny reached towards the trembling shelf.|The beat stopped. Something tapped her shoulder.|End with an unexpected change, not an explanation.`,
`The missing shadow|Granny’s shadow behaves impossibly.
Granny noticed something odd about her shadow on her walk.|Granny stopped when her shadow moved without her.|Granny stood perfectly still. Her shadow waved.|Start with evidence of the impossible event.
The shadow stretched towards a nearby gate.|The shadow stretched a hand towards a nearby gate.|The shadow pointed towards a gate Granny had never noticed.|Give the mystery a direction without revealing its cause.
Granny watched the shadow.|Granny raised one arm to see what it would do.|Granny raised one arm. Her shadow folded both arms across its chest.|Make the clue testable through Granny’s actions.
The path seemed eerie.|The evening light cast long shapes across the path.|Long shadows lay across the path, but only Granny’s kept moving.|Let the setting emphasise what makes the clue unusual.
Granny worried about the moving shadow.|The shadow began to slide away from Granny.|The shadow slipped beneath the gate, leaving Granny standing without a shadow.|Raise a new question or problem rather than explain the secret.
Granny wondered what to do.|Granny reached for the gate’s latch.|The gate swung open before she touched it.|End with a new unanswered event.
# The locked attic|Light shines from a room that has been locked for years.
Granny noticed a glow at the top of the stairs beneath the attic door.|From the hallway, Granny saw light beneath the locked attic door at the top of the stairs.|A ribbon of golden light shone from beneath the attic door at the top of Granny’s stairs. She had not opened it in years.|Put the contradiction directly in the opening.
The light seemed strange.|The light flickered as though someone moved inside.|A shadow crossed the beam, although Granny lived alone.|Offer evidence of a presence instead of naming it.
Granny took the attic key upstairs.|Granny fetched the attic key from its hook and climbed the stairs.|Granny checked the dusty key on its hook, then carried it upstairs.|Let her confirm that the door should still be locked.
The landing felt eerie.|The old stairs creaked under Granny’s feet.|Dust swirled through the golden beam as the stairs creaked behind her.|Use the old setting to make the mystery feel close.
Granny was worried about opening the door.|A slow scrape came from inside the attic.|The keyhole darkened as something on the other side blocked the light.|Suggest that something is approaching the door.
Granny stood by the door.|Granny reached towards the keyhole.|The lock clicked from inside.|End by overturning what Granny expects.
# The impossible footprints|Wet footprints appear inside a sealed room.
Granny looked into a room she had locked.|Granny unlocked the room and found a trail of wet footprints.|Granny opened the locked room. Fresh footprints glistened on the floor.|Make the evidence and the contradiction immediate.
The footprints looked strange.|The prints started in the middle of the room.|The trail began halfway across the floor, with no prints leading towards it.|Give the reader a specific clue to puzzle over.
Granny looked for an explanation.|Granny checked the window and found it locked.|Granny pressed the window latch, then looked back at the wet trail.|Let the character investigate without solving the mystery.
The room seemed eerie.|A damp smell hung in the otherwise dry room.|A chilly, damp smell drifted over the dry furniture.|Use the contrast between wet and dry to build atmosphere.
Granny worried that someone might be there.|A fresh print appeared at the end of the trail, closer to Granny.|A wet footprint appeared in the dust, one step closer to Granny.|Make the mystery develop in real time.
Granny waited to see another print.|Granny stepped backwards and watched the empty floor.|Another footprint appeared beside her boot.|Bring the mystery closer in the final line.
# The backwards clock|A clock runs backwards while everything else seems normal.
Granny glanced at her clock and noticed its hands moving strangely.|Granny blinked as the clock hands moved backwards.|Tick. The minute hand slipped backwards. Granny leaned closer.|Use a small impossible event as the hook.
The clock was behaving strangely.|The second hand ran the wrong way.|The second hand raced backwards while Granny’s watch ticked forwards.|Provide evidence that only this object is affected.
Granny tried to understand the clock.|Granny compared it with the time on her watch.|Granny took the battery out and held it in her palm.|Give her a test instead of an instant explanation.
The room felt strange.|The ticking sounded louder in the quiet room.|Each backwards tick echoed through the otherwise silent room.|Let the repeated sound build unease.
Granny was concerned about what the clock could do.|The clock’s hands began to spin faster.|The clock’s hands spun so fast that its glass began to rattle.|Change the pace to raise the stakes.
Granny watched the clock with concern.|Granny lifted a hand towards the spinning clock.|The hands stopped at midnight. Something knocked.|Leave a new question at the end.
# The empty envelope|An apparently empty envelope contains a secret.
Granny shook the empty envelope she had received.|Granny shook an empty envelope and heard a faint rattle.|An empty envelope rattled in Granny’s hands.|Start with a contradiction that makes readers curious.
A little bump moved beneath the paper.|A tiny bump pressed against the paper.|A small bump travelled across the paper without Granny moving it.|Show evidence of something hidden.
Granny examined the envelope.|Granny held the envelope up to the light.|Granny held the paper against the window and watched its shadow.|Show a deliberate search for the secret.
The room felt quiet.|The paper crackled in the still room.|The paper crackled like dry leaves, although the air was still.|Give the ordinary object an unsettling sensory quality.
Granny worried as the bump pressed against the paper and a tear began.|The paper stretched around the bump and began to tear.|The bump pressed so hard against the paper that a tiny tear appeared.|Raise the stakes by letting the hidden thing change the envelope.
Granny prepared to open the envelope further.|Granny leaned towards the widening tear.|Something blinked through the tear.|Offer a glimpse, not a complete answer.
# The mirror message|A message appears in Granny’s mirror.
Granny noticed unfamiliar writing on her bathroom mirror.|Granny froze when writing appeared on her mirror.|Letters formed across Granny’s mirror without a finger touching the glass.|Put the impossible event where the reader can see it.
The writing was strange.|The letters spelled out a warning.|The letters slowly formed the words DO NOT TURN AROUND.|Make the clue specific enough to create a question.
Granny tried to understand the message.|Granny wiped the glass with her sleeve.|Granny wiped the glass clean and watched the letters return.|Make her test whether the message is real.
The bathroom felt uncomfortable.|A cold draught moved through the bathroom.|Cold air brushed the back of her neck as the glass fogged again.|Use the setting to direct attention towards the unseen.
Granny grew nervous as a shape appeared in the mirror.|A new shape began to appear in the mirror.|A tall shape darkened the glass behind Granny’s reflection.|Bring the possible threat into the scene without explaining it.
Granny wondered whether she should turn around.|Granny gripped the sink and kept her eyes on the mirror.|The shape raised a hand.|End while the reader still needs to know what the shape is.`,
`The collapsing bridge|Granny crosses a damaged bridge.
Granny began to cross the bridge, but her boot caught in a plank.|Granny froze when a plank cracked beneath her foot.|CRACK. Granny’s boot sank through a bridge plank.|Open with immediate danger.
The bridge was in poor condition.|One of the ropes was fraying.|A rope unravelled strand by strand above the rushing river.|Show a clue that predicts a worse problem.
Granny gripped the side rope and pulled her boot free.|Granny caught the side rope and freed her boot.|Granny hooked her elbow around the rope and eased her boot free.|Show a practical response before the next danger.
The river was frightening.|The river roared beneath the bridge.|Spray struck Granny’s face as the river thundered below.|Use the sound and movement of the setting to intensify danger.
Granny worried the bridge might collapse.|Another plank broke, and the side rope sagged.|The rope snapped, and the bridge tilted towards the river.|Raise the stakes by removing Granny’s support.
Granny hoped she would reach the bank.|Granny grabbed the side rope and reached for a solid plank.|Granny’s hand slipped from the rope.|End with the outcome unresolved.
# The runaway scooter|Granny’s scooter is racing down a hill.
Granny was riding her scooter down a hill.|Granny squeezed the brakes as her scooter sped downhill.|Granny squeezed the brakes. The scooter went faster.|Begin with a problem that happens in the moment.
The scooter was not working properly.|The brake lever felt loose in her hand.|The brake lever swung uselessly against the handlebar.|Show the specific cause of Granny’s immediate danger.
Granny tried to slow the scooter.|Granny steered towards the grassy verge.|Granny leaned towards the grass and fought to turn the handlebars.|Give her a believable attempt to escape.
The hill was steep and scary.|Wind whipped past Granny as the hill steepened.|Wind stung her eyes, and the wheels rattled over the rough road.|Use physical details to make the speed feel real.
Granny worried about the road ahead.|A bend in the road came rushing towards her.|As the scooter rounded the bend, a wall loomed ahead.|Make the obstacle specific and increasingly close.
Granny hoped she could stop.|Granny hauled the handlebars towards the verge.|The front wheel hit the kerb.|Stop at the decisive moment.
# The flooding tunnel|Water rises in an underground passage.
Granny was walking through a tunnel.|Cold water splashed around Granny’s ankles.|A rush of icy water knocked Granny against the tunnel wall.|Start with the threat affecting her body.
The water was rising.|Water poured from a crack in the wall.|A narrow crack opened wider, spitting a jet of muddy water.|Show the source of the growing problem.
Granny hurried through the tunnel.|Granny followed the wall towards the exit.|Granny gripped a pipe on the wall and dragged herself towards the exit.|Give her a concrete action with a clear goal.
The tunnel felt unpleasant.|Water echoed through the dark passage.|The tunnel boomed with rushing water, and Granny’s torch flickered.|Make the environment intensify the danger.
Granny worried as a grate began to block the exit.|The water climbed above Granny’s knees as she approached the exit grate.|A metal grate dropped across the only exit.|Raise the stakes with a new obstacle.
Granny hoped she could get out.|Granny reached the grate and grabbed its bars.|The water lifted her off her feet.|Leave the danger unresolved.
# The falling satellite|A satellite falls towards the neighbourhood.
Granny looked up at the sky.|Granny pointed at a bright object falling through the sky.|A burning streak ripped across the sky. Granny dropped her shopping.|Begin with an immediate sight and reaction.
The falling object looked strange.|A metal shape tumbled at the head of the streak.|A broken antenna spun away from the falling object.|Give a specific clue to what the object might be.
Granny tried to warn people.|Granny waved the neighbours away from the street.|Granny raced along the footpath, waving people away from the street.|Give the character an urgent, purposeful response.
The street felt chaotic.|A low roar grew above the rooftops.|Windows rattled as the roar grew louder over the rooftops.|Let the setting react to the approaching danger.
Granny worried that the object might land nearby.|The falling object dipped towards the houses.|The satellite split in two directly above the street.|Make the approaching hazard grow more unpredictable.
Granny searched for a place to shelter.|Granny ducked as a shadow swept over her.|A flaming panel hurtled towards the road.|Stop just before the impact.
# The storm on the roof|Granny is caught on a roof in a fierce storm.
Granny held the gutter as a storm battered the roof.|Granny grabbed the gutter as a gust knocked her sideways.|A gust tore Granny’s ladder away. She clung to the gutter.|Start with the danger changing her situation.
The weather was unusual.|Lightning flashed over the nearby trees.|A sheet of lightning turned the rain silver for an instant.|Show the storm through a striking detail.
Granny tried to climb to safety.|Granny crawled towards the chimney.|Granny pressed herself against the tiles and crawled towards the chimney.|Make her movement fit the slippery conditions.
The roof felt uncomfortable.|Rain hammered the slippery tiles.|Rain lashed her face, and the tiles shuddered beneath her knees.|Use touch and sound to build the atmosphere.
Granny worried as the tiles began to shift beneath her feet.|A loose tile slid past Granny towards the gutter.|A roof tile slid away, and Granny’s foot slipped into the gap.|Give the danger a direct effect on her.
Granny hoped she could hold on.|Granny reached for the chimney with both hands.|The tile beneath her other foot moved.|End before we know whether she reaches safety.
# The closing airlock|An airlock threatens to trap Granny.
Granny entered the spaceship’s airlock as its door began to close.|Granny spun around as the airlock door began to close.|A warning light flashed. Granny lunged for the closing door.|Start with a sudden problem and immediate response.
The airlock was behaving strangely.|The control panel displayed a red warning.|The emergency button flashed, but the door kept moving.|Show a specific sign that the normal solution has failed.
Granny put her boot against the closing door.|Granny pressed the emergency button and wedged her boot against the door.|Granny held the emergency button down and jammed her boot against the door.|Give her a clear action that makes the stakes visible.
The airlock felt scary.|A sharp hiss filled the narrow chamber.|Air hissed around the seals, and cold metal pressed against her boot.|Use sensory details that fit the location.
Granny worried as the closing door trapped her boot.|The gap narrowed and caught Granny’s boot.|The gap narrowed until the door trapped her boot against the frame.|Escalate from possible danger to immediate danger.
Granny tried to pull herself free.|Granny tugged hard at her trapped boot.|The warning light went dark.|Leave the outcome uncertain with a sudden change.`,
`The last cupcake|Granny must protect her last cupcake.
Granny had one cupcake left, and an alien was eyeing it.|Granny pulled her last cupcake closer as an alien approached.|“Not this one,” Granny muttered, shielding her last cupcake.|Reveal what matters to her through action or voice.
The alien seemed interested.|The alien leaned towards the icing.|The alien sniffed the icing and gave Granny a hopeful smile.|Show the alien’s intention without spelling it out.
Granny moved her plate behind the teapot.|Granny slid the plate behind her teapot.|Granny tucked the plate behind the teapot, trying not to meet the alien’s eyes.|Let her actions show the conflict.
The kitchen seemed tense.|The sweet smell of icing filled the quiet kitchen.|The smell of vanilla hung between them as neither moved.|Make atmosphere support the standoff.
Granny worried as the alien reached for her cupcake.|The alien reached around the teapot.|The alien’s tiny stomach growled as its hand hovered above the plate.|Raise the emotional stakes by complicating Granny’s choice.
Granny wondered what to do with her cupcake.|Granny looked from the cupcake to the alien’s hopeful face.|Granny broke the cupcake in two, then stopped.|End at a decision that reveals character.
# The trapped duckling|Granny hears a frightened duckling in the reeds.
Granny heard a cheep as she walked beside the pond.|A frightened cheep made Granny stop beside the reeds.|Granny dropped her shopping at the sound of a desperate cheep.|Show what Granny cares about through her immediate reaction.
A duckling struggled against fishing line in the reeds.|A duckling’s head poked through reeds tangled with fishing line.|A tiny duckling struggled against a loop of tangled fishing line.|Give readers a specific reason to care.
Granny knelt by the fishing line to help the duckling.|Granny knelt beside the reeds and reached towards it.|“Hold on, little one,” Granny whispered, easing her fingers towards the line.|Let her voice and action reveal kindness.
The pond was muddy.|Cold water soaked Granny’s knees.|Mud sucked at Granny’s shoes as the duckling’s calls grew weaker.|Use the setting to make the rescue feel difficult.
Granny worried as the fishing line tightened.|The duckling slipped deeper into the reeds, pulling the line tight.|The fishing line tightened as the duckling struggled towards the water.|Raise the stakes for the creature she wants to protect.
Granny hoped she could free it.|Granny pinched the line and reached for her pocket scissors.|The duckling slipped beneath the reeds.|End before we know if the rescue succeeds.
# The broken trophy|Granny faces disappointment after the competition.
Granny was upset to see her broken trophy after the competition.|Granny stared at the trophy lying in pieces.|Granny picked up the engraved base. The rest of her trophy lay in pieces.|Begin with an object that carries emotional weight.
Something seemed odd about the break.|A fresh crack ran across the base.|A tiny green fingerprint marked the broken edge.|Give the disappointment a possible mystery.
Granny looked more closely.|Granny carefully collected the broken pieces.|Granny wrapped the pieces in her apron, refusing to leave any behind.|Show how much the object means to her.
The hall felt sad and quiet.|The hall had emptied, leaving only the scrape of chairs.|A single paper streamer drifted across the empty competition table.|Use the abandoned celebration to reflect her feelings.
Granny worried that a piece of the trophy might be missing.|The pieces did not fit together properly.|A small piece was missing from the centre of the trophy.|Make the problem harder to resolve.
Granny wondered what she should do.|Granny looked towards the dark doorway with the pieces in her hands.|A green finger beckoned from the doorway.|End with a new opportunity or question.
# The frightened robot|Granny discovers a tiny robot hiding beneath the workbench.
Granny heard a small noise under her workshop bench.|Granny heard a whimper beneath her workbench.|“Please don’t switch me off.” Granny dropped her screwdriver.|Let a surprising voice introduce a character who needs help.
The little robot seemed unusual.|A tiny robot with a bent arm peered out from beneath the bench.|A tiny robot clutched a broken metal arm against its chest.|Show the robot’s vulnerability through a concrete detail.
Granny put down her screwdriver and tried to help.|Granny set her screwdriver down, crouched and held out her hand.|Granny sat on the floor and put her screwdriver well out of reach.|Show that she understands the robot’s fear.
The workshop felt quiet.|Dust floated in the thin shaft of light beneath the bench.|The bench cast a dark shadow over the robot’s trembling legs.|Use the setting to emphasise the robot’s vulnerability.
Granny grew worried when someone approached the workshop door.|Heavy footsteps sounded outside the workshop.|The robot flinched as a heavy fist thumped against the workshop door.|Raise the stakes for the character Granny is protecting.
Granny wondered who was outside.|Granny stepped between the robot and the door.|“Don’t let them find me,” the robot whispered.|End with a reason for the reader to care what happens next.
# The lost cadet|Granny searches for a missing radio cadet.
Granny was searching for a missing cadet when her radio crackled.|Granny stopped when her radio crackled with a faint voice.|“Granny?” A tiny voice crackled through her radio.|Begin with a human connection and a question.
The signal was unusual.|The voice broke up before Granny could hear the location.|A familiar nickname emerged from the static, then the signal vanished.|Make the clue personal without solving the problem.
Granny tried to contact the cadet.|Granny pressed the talk button and asked for a location.|Granny lifted the aerial and whispered the cadet’s name into the radio.|Show her hope and determination through what she does.
The search area felt lonely.|Wind brushed the empty field around Granny.|Wind hissed through the grass, filling the silence between radio bursts.|Let the setting emphasise her isolation.
Granny worried as the signal briefly returned and faded.|A weak signal returned, then began to fade.|“It’s getting dark,” the voice said as the signal faded again.|Make time and the cadet’s fear matter.
Granny wondered where to look next.|Granny raised the radio and searched the darkening field.|A small light flashed on the far hillside.|End with a clue and a possible way forward.
# The unlikely ally|Granny has to trust an alien she once opposed.
Granny stood beside an alien she did not trust on a narrow platform.|Granny hesitated before taking the alien’s hand on the narrow platform.|“Don’t make me regret this.” Granny took the alien’s hand on the narrow platform.|Reveal distrust and character through action or dialogue.
The alien behaved differently than Granny expected.|The alien offered to help her across the platform.|The alien lowered its weapons and pointed towards the far end of the platform.|Show evidence that the old enemy might have changed.
Granny held the alien’s hand as they crossed the platform.|Granny held the alien’s hand and followed it across the platform.|Granny clasped the alien’s hand, watching its other hand as they edged across the platform.|Let her cautious action reveal the difficult choice.
The platform felt unsafe.|The metal creaked beneath their feet.|The metal groaned over the dark gap, and the alien tightened its grip.|Use the setting and body language to reinforce their shared danger.
Granny worried as the platform tipped beneath them.|The platform tilted sharply towards the gap.|The platform tipped, leaving Granny dangling from the alien’s hand.|Create a situation that forces her to trust the alien.
Granny hoped the alien would help her.|Granny reached for the alien’s other hand as the platform tipped.|Granny felt the alien’s grip begin to slip.|End at a moment when the relationship matters.`,
`The town without sound|All sound suddenly disappears from Granny’s town.
Granny rode into town on her scooter and noticed the unusual quiet.|Granny braked hard at the crossing. Something was wrong.|Granny slammed on the brakes. The tyres skidded silently.|Let a missing expected sound create the surprise.
People were speaking, but Granny could hear nothing.|A dog barked at Granny, but she heard nothing.|A dog opened its jaws to bark. Its throat moved, but Granny heard nothing.|Let the reader discover another strange clue.
Granny looked around, listening for the usual traffic noise.|Granny clapped her hands twice.|Granny pressed a hand against her throat and felt it vibrate as she spoke.|Let Granny test the mystery instead of explaining it.
The street felt strangely still despite the moving traffic.|Granny watched people mouthing words to one another.|Shop bells swung above the doors. People turned to one another in confusion.|Use visible details to make the unusual atmosphere real.
Granny noticed a truck approaching a child on the crossing.|A truck rolled towards a child on the busy crossing.|A truck sped towards a child on the crossing. No one heard its horn.|Make the silence have a dangerous consequence.
Granny wondered how to warn the people at the crossing.|Granny opened her mouth to shout a warning. Nothing.|Granny tried to scream. The truck kept coming.|End with an urgent problem that is not solved.
# The garden beneath the stars|Granny’s garden floats above the rooftops.
Granny stood in her garden as it rose into the air.|Granny gripped the fence as her garden rose into the sky.|Granny’s garden rose past the neighbour’s chimney. She grabbed the fence.|Make the impossible setting immediate through Granny’s experience.
The garden looked different from up there.|Carrots drifted past the upstairs windows.|The neighbour’s rooftop slid beneath Granny’s row of carrots.|Use a familiar object to make the impossible image striking.
Granny caught hold of the fence and moved towards the edge.|Granny held the fence and peered over the edge.|Granny crawled along the fence, keeping both hands on the posts.|Give her an action that fits her precarious position.
The air felt strange.|Her washing flapped above the rooftops.|Cold air tugged at the washing while stars appeared between the tomato vines.|Contrast the ordinary garden with its extraordinary surroundings.
Granny worried as the garden began to tilt.|The lawn began to tilt towards the rooftops.|The garden tilted until the wheelbarrow began rolling towards the edge.|Make the strange event have an immediate physical consequence.
Granny wondered how she could keep her grip on the fence.|Granny tightened her grip as the fence began to lean.|The fence post tore free in her hand.|End with an obstacle rather than an explanation.
# The time machine kettle|A kettle opens a window into a prehistoric world.
Granny was making tea when a dinosaur appeared in her kettle.|A dinosaur’s snout poked out of Granny’s kettle.|Granny reached for her teabag. A dinosaur’s snout poked out of the kettle and nudged her hand.|Let an everyday action collide with something extraordinary.
The dinosaur looked unusual in the kitchen.|The scaly snout sniffed Granny’s sugar bowl.|A nostril the size of Granny’s thumb twitched above the teacup.|Choose a specific detail that makes the visitor seem real.
Granny tried to deal with the dinosaur.|Granny reached for the kettle’s switch.|“I asked for tea,” Granny muttered, reaching for the switch.|Let Granny’s words reveal her personality while she acts.
The kitchen felt odd.|Steam swirled around the dinosaur’s snout.|Warm steam carried the smell of wet leaves instead of tea.|Build the prehistoric atmosphere inside a familiar kitchen.
Granny worried as the dinosaur shook the kettle near the counter’s edge.|The kettle rattled towards the counter’s edge as the snout pushed farther out.|The dinosaur sneezed, and the kettle slid towards the edge of the counter.|Raise the stakes through a consequence that fits the absurd scene.
Granny wondered how to stop it.|Granny lunged for the kettle before it fell.|A huge eye opened inside the kettle.|End on an intriguing glimpse rather than explaining the machine.
# The city of glass|Granny enters a fragile city made of glass.
Granny entered a city made of glass and heard a crack beneath her boots.|Hairline cracks spread beneath Granny’s boots.|Granny took one step. A crack raced across the glass street.|Start with a small action that hints at a large danger.
The street looked fragile.|The pavement was transparent beneath Granny’s feet.|Far below the transparent street, Granny saw an enormous empty space.|Give the fragile setting a concrete and unsettling detail.
Granny tried to avoid the cracks.|Granny lifted her boot and searched for solid ground.|Granny eased her weight onto her other foot and looked for a stone ledge.|Make her physical response match the danger.
The city seemed eerie.|Sunlight gleamed across the cracked glass.|Pale light scattered through a web of cracks beneath her feet.|Use a visual detail that reinforces the glass setting.
Granny worried as the glass cracked near her other boot.|The crack spread towards Granny’s other boot.|The glass beneath her other boot bowed towards the empty space.|Raise the stakes by threatening the last support.
Granny hoped she could reach safety.|Granny stretched her hand towards a stone ledge.|The glass gave way.|Use a short sentence at the decisive moment.
# The message from tomorrow|Granny receives a message from her future self.
Granny heard a warning about tomorrow from her radio.|“Don’t open the front door tomorrow,” said a voice on Granny’s radio.|“Don’t open the front door tomorrow.” Granny recognised her own voice.|Make the warning personal and immediately mysterious.
The voice sounded odd.|The voice paused, then repeated the warning in Granny’s familiar drawl.|The voice repeated a nickname only Granny’s family knew.|Give the message credibility through a private detail.
Granny checked what was happening.|Granny leaned over the radio and checked its switch.|Granny traced the radio cord to its unplugged end.|Let her discover evidence instead of explaining time travel.
The room felt unsettling.|Static whispered through the otherwise quiet room.|Static crackled through the empty kitchen as shadows stretched across the floor.|Use sound and light to create unease.
Granny worried the warning might be true.|The clock showed that midnight was approaching.|“You have one minute,” the voice said as the clock approached midnight.|Add a deadline that changes the warning into an urgent problem.
Granny wondered whether she should trust the voice.|Granny stared at the front door as the clock ticked.|Someone knocked at the front door.|End by bringing the warning into the present.
# The final portal|Granny finds a possible way home as the palace fails.
Granny saw a possible way home through the portal.|Her garden shimmered beyond the portal as the palace shook.|Granny saw her roses through the portal. A crack split the palace floor.|Combine what Granny wants with an immediate obstacle.
The view through the portal looked familiar.|Her garden rake lay beside the rose bushes.|Her battered rake lay where she had left it beside the rose bushes.|Use a familiar detail to make the goal emotionally meaningful.
Granny tried to reach the portal.|Granny hurried towards the shimmering doorway.|Granny gripped the broken railing and pulled herself towards the doorway.|Give the character a clear action towards her goal.
The palace felt dangerous.|Dust drifted through the flickering light.|Dust stung her eyes while the scent of roses drifted through the portal.|Contrast home with the danger of the palace.
Granny worried as cracks spread across the palace floor.|The portal shrank as a crack spread across the floor.|A gap tore open between Granny and the shrinking portal.|Make the goal harder to reach at the last moment.
Granny hesitated at the damaged floor, wondering whether she could reach her garden.|Granny braced herself to jump across the damaged floor.|Granny jumped. The portal flickered.|End at the decision point, before the result is known.`
];
global.HOOK_WORKSHOP_RAW=raw;
})(window);
