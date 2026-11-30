/* Sense Forge — 6 progressive missions, 36 scenes, 7 decisions per set.
 * Each scene has five targeted questions and two connected paragraph selections.
 * Question tuple: prompt, correct, distractor, distractor, teaching hint.
 * Sensory details are chosen for relevance, viewpoint and intended effect. */
(function(global){
  const packs=[
  {
    "id": "sense-mission-1",
    "title": "Sense Cadet",
    "level": 1,
    "opener": "Identify all five senses and distinguish physical sensations from feelings",
    "sets": [
      {
        "title": "Granny's kitchen",
        "brief": "Identify the sense used by each detail from the kitchen.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: Golden cupcakes lined the cooling rack.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: The timer chimed three times.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: Warm air brushed Granny's cheeks.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: Granny smelled vanilla drifting from the oven.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: Sweet icing melted on her tongue.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Granny opened the oven and smelled the vanilla.",
            "Granny thought the cakes were expensive.",
            "Granny remembered a recipe from last year.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "Granny heard the timer chime and placed the cupcakes on the rack.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "Vanilla is a smell; the timer supplies an audible cue."
          ]
        ]
      },
      {
        "title": "The garden",
        "brief": "Identify the sense used by each detail from the garden.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: Purple petals dotted the lawn.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: Bees buzzed around the lavender.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: Damp grass tickled Granny's ankles.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: Granny smelled fresh mint in the air.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: A ripe strawberry tasted sweet and tangy.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Granny stepped onto the damp grass and felt it tickle her ankles.",
            "Granny counted all the garden tools.",
            "Granny planned next week's shopping.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "She picked a ripe strawberry and tasted its sweet, tangy juice.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "Grass against skin is touch; the tasted juice supplies flavour."
          ]
        ]
      },
      {
        "title": "The beach",
        "brief": "Identify the sense used by each detail from the beach.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: White foam curled around the rocks.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: Waves crashed against the shore.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: Gritty sand rubbed between her toes.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: The sea breeze carried the scent of seaweed.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: Salt lingered on her lips.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Granny stepped onto the gritty sand as waves crashed against the rocks.",
            "Granny read the beach's name on a map.",
            "Granny calculated the distance home.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "Sea spray landed on her lips, leaving a salty taste.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "Sound and contact establish the beach; spray explains the taste."
          ]
        ]
      },
      {
        "title": "The workshop",
        "brief": "Identify the sense used by each detail from the workshop.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: Silver screws covered the bench.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: A drill whirred beside the door.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: The metal handle felt cold against her palm.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: The scent of machine oil hung in the air.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: Her lemon sweet tasted sour.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Granny heard the drill whirr as she entered the workshop.",
            "Granny wondered how much the tools cost.",
            "Granny planned a holiday next year.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "She picked up a spanner and felt the cool metal against her palm.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "The drill is audible and the metal provides a physical sensation."
          ]
        ]
      },
      {
        "title": "The picnic",
        "brief": "Identify the sense used by each detail from the picnic.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: Red apples filled the basket.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: Magpies warbled in the branches.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: The rough blanket scratched her knees.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: Cut grass scented the park.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: The apple's juice tasted sweet.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Magpies warbled above Granny as she spread the rough picnic blanket.",
            "Granny thought about her timetable.",
            "Granny counted the people who might arrive.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "She bit into an apple and tasted its sweet juice.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "Sound and touch establish the picnic; biting the apple makes taste relevant."
          ]
        ]
      },
      {
        "title": "The rainy afternoon",
        "brief": "Identify the sense used by each detail from the rainy afternoon.",
        "titles": [
          "1. Sight, sound or another sense?",
          "2. Identify the sense",
          "3. Identify the sense",
          "4. Identify the sense",
          "5. Identify the sense",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Name the sense: Raindrops streaked the window.",
            "Sight",
            "Sound",
            "Smell",
            "Sight is what you can see, such as colour, shape or movement."
          ],
          [
            "Name the sense: Granny heard rain drumming against the roof.",
            "Sound",
            "Touch",
            "Taste",
            "Sound is what you hear."
          ],
          [
            "Name the sense: A damp sleeve clung to her wrist.",
            "Touch",
            "Smell",
            "Sight",
            "Touch includes texture, pressure, vibration and temperature."
          ],
          [
            "Name the sense: Wet earth scented the air.",
            "Smell",
            "Taste",
            "Sound",
            "Smell describes a scent detected through the nose."
          ],
          [
            "Name the sense: Hot cocoa tasted rich and sweet.",
            "Taste",
            "Sight",
            "Touch",
            "Taste describes flavour, such as sweetness, saltiness or sourness."
          ],
          [
            "Choose an opening that describes a sensory experience in this setting.",
            "Rain drummed against the roof as Granny returned inside.",
            "Granny remembered yesterday's telephone call.",
            "Granny planned to buy a new calendar.",
            "Select the concrete detail that a character can sense in this scene."
          ],
          [
            "Continue with a connected sensory experience.",
            "She wrapped her cold hands around a warm cup and smelled the cocoa.",
            "Granny felt a feeling about something.",
            "The narrator described a distant event unrelated to Granny.",
            "The rain supplies sound; the cup and cocoa provide touch and smell."
          ]
        ]
      }
    ]
  },
  {
    "id": "sense-mission-2",
    "title": "Scene Scout",
    "level": 1,
    "opener": "Replace vague description with concrete, observable details",
    "sets": [
      {
        "title": "The alien landing",
        "brief": "A saucer has landed in Granny's garden.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Specificity",
          "5. Relevance",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which detail gives its colour and movement?",
            "Green sparks spun beneath the saucer.",
            "Something appeared.",
            "It looked strange.",
            "Colour and movement make the image concrete."
          ],
          [
            "Sound: Which describes a metallic impact?",
            "The saucer struck the fence with a clang.",
            "The saucer was noisy.",
            "The saucer looked silver.",
            "Clang names the quality of the sound."
          ],
          [
            "Touch: Granny stands on shaking paving stones. Which describes what she feels?",
            "The stones trembled beneath her boots.",
            "The fence was green.",
            "The air smelled smoky.",
            "Vibration is a physical sensation."
          ],
          [
            "Specificity: Replace “a bad smell” with the smell of overheated rubber.",
            "The air smelled of burnt rubber.",
            "The air smelled unusual.",
            "The air was quite nice.",
            "Name the source or quality of the smell."
          ],
          [
            "Relevance: Which detail belongs in the landing scene?",
            "A loose fence paling rattled beside the saucer.",
            "A mango tasted sweet at yesterday's picnic.",
            "A bird sang in another city.",
            "Choose a detail that helps the reader picture this event."
          ],
          [
            "Start with a visible change as the saucer lands.",
            "Green sparks sprayed across the lawn as the saucer settled.",
            "It was a very interesting thing.",
            "Granny was having lunch at school yesterday.",
            "A concrete action establishes the scene."
          ],
          [
            "Add a physical consequence of that landing.",
            "The paving stones shuddered beneath Granny's boots.",
            "A distant cake tasted sweet.",
            "The sky smelled blue.",
            "The vibration follows naturally from the landing."
          ]
        ]
      },
      {
        "title": "The market",
        "brief": "Granny walks through a busy market.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Smell",
          "5. Taste",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which detail describes the produce precisely?",
            "Scarlet peppers spilled over the wooden crates.",
            "There were lots of things.",
            "The market looked nice.",
            "Name the objects and their colour."
          ],
          [
            "Sound: Which detail captures overlapping voices?",
            "Traders called their prices over the chatter.",
            "It was loud somehow.",
            "The peppers were red.",
            "Voices and calls give the noise a source."
          ],
          [
            "Touch: Which describes the texture of a wicker basket?",
            "The rough weave scratched her wrist.",
            "The basket was attractive.",
            "The basket smelled of mangoes.",
            "Rough weave and scratching describe contact."
          ],
          [
            "Smell: Which detail identifies the scent of spices?",
            "The warm scent of roasted cumin drifted from a stall.",
            "The air smelled interesting.",
            "The air had a bright colour.",
            "A named spice makes the scent specific."
          ],
          [
            "Taste: Granny samples ripe mango. Which detail describes its flavour?",
            "The mango tasted sweet with a slight tang.",
            "The mango was yellow.",
            "The mango felt sticky in her hand.",
            "Sweet and tangy refer to flavour."
          ],
          [
            "Open with a clear image of the market.",
            "Scarlet peppers crowded the crates beside Granny.",
            "Granny saw many nice things.",
            "Granny stood on the Moon.",
            "Specific produce and location establish the market."
          ],
          [
            "Add a smell from the nearby stalls.",
            "The scent of roasted spices drifted between the stalls.",
            "Her cold helmet tasted bitter.",
            "The market looked very market-like.",
            "The scent belongs to the same setting."
          ]
        ]
      },
      {
        "title": "The mountain camp",
        "brief": "Granny wakes at a cold mountain campsite.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Smell",
          "5. Specificity",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which detail describes the shape and colour of the mountains?",
            "White snow edged the jagged peaks.",
            "The mountains looked good.",
            "The mountain was a thing.",
            "The shape and colour create a recognisable image."
          ],
          [
            "Sound: Which gives the wind an audible quality?",
            "Wind whistled between the tents.",
            "The weather was loud.",
            "The tents were blue.",
            "Whistled identifies the sound."
          ],
          [
            "Touch: Which describes the cold ground through contact?",
            "The icy ground numbed her toes.",
            "The clouds were grey.",
            "The fire smelled smoky.",
            "Numb toes convey cold through sensation."
          ],
          [
            "Smell: Which detail locates a scent at the campfire?",
            "Woodsmoke drifted from the embers.",
            "The camp was strange.",
            "The fire was red.",
            "Woodsmoke names a recognisable scent."
          ],
          [
            "Specificity: Which phrase describes the tea's bitter flavour?",
            "a bitter, smoky taste",
            "a brown cup",
            "a smooth handle",
            "Taste describes flavour, not appearance or texture."
          ],
          [
            "Describe the cold morning with a concrete sensation.",
            "The frozen grass crunched beneath Granny's boots.",
            "The morning was nice.",
            "A loud spaceship landed on the beach.",
            "The detail evokes the campsite through contact and sound."
          ],
          [
            "Add a nearby source of warmth and smell.",
            "Woodsmoke drifted from the glowing embers.",
            "The soup at home tasted sweet.",
            "The campsite was very campsite-like.",
            "The embers connect to the scene and contrast with the cold."
          ]
        ]
      },
      {
        "title": "The bakery contest",
        "brief": "Granny prepares cupcakes at a contest.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Smell",
          "5. Taste",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which detail describes the icing's appearance?",
            "Pale pink icing curled into neat peaks.",
            "The cupcakes looked good.",
            "The cakes were things.",
            "Colour and shape describe what can be seen."
          ],
          [
            "Sound: Which conveys the uneven applause?",
            "Claps broke out in scattered bursts.",
            "The people were loud.",
            "The frosting was sticky.",
            "Scattered bursts convey the rhythm."
          ],
          [
            "Touch: Which describes icing on Granny's skin?",
            "Sticky icing clung to her fingertips.",
            "The icing smelled of lemon.",
            "The icing was yellow.",
            "Stickiness is a texture."
          ],
          [
            "Smell: Which detail gives the room a baking scent?",
            "Warm cinnamon drifted from the ovens.",
            "The ovens were large.",
            "The hall seemed pleasant.",
            "Cinnamon identifies the smell."
          ],
          [
            "Taste: Which gives the flavour of lemon frosting?",
            "A sharp lemon tang cut through the sweetness.",
            "The frosting felt smooth.",
            "The frosting was pale yellow.",
            "Tang and sweetness describe taste."
          ],
          [
            "Establish the cupcakes through sight.",
            "Rows of pink cupcakes lined the judging table.",
            "The table had some stuff on it.",
            "Granny saw the ocean from a submarine.",
            "The specific objects orient the reader."
          ],
          [
            "Add a flavour as Granny samples her own frosting.",
            "She tasted a dab of frosting; a sharp lemon tang cut through the sugar.",
            "The frosting screamed at the judges.",
            "A rusty spanner felt cold.",
            "The tasting action makes the flavour relevant."
          ]
        ]
      },
      {
        "title": "The train station",
        "brief": "Granny waits as a train arrives.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Smell",
          "5. Relevance",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which identifies what reflects on the rails?",
            "Yellow platform lights glinted on the steel rails.",
            "The station looked good.",
            "There were many objects.",
            "Colour, material and location create an image."
          ],
          [
            "Sound: Which captures the brakes as the train slows?",
            "The brakes squealed along the platform.",
            "The train made a noise.",
            "The train was shiny.",
            "Squealed gives the sound a distinctive pitch."
          ],
          [
            "Touch: Which describes the wind caused by the arriving train?",
            "A gust tugged at Granny's coat.",
            "The train smelled of diesel.",
            "The doors were red.",
            "The tug is a physical sensation."
          ],
          [
            "Smell: Which detail belongs near a diesel train?",
            "Diesel fumes drifted past the platform.",
            "The train was long.",
            "The train felt exciting.",
            "The fumes identify a plausible smell."
          ],
          [
            "Relevance: Which detail makes the arrival more vivid?",
            "A gust pushed Granny's coat against her knees.",
            "The colour of her bedroom curtains was blue.",
            "Her breakfast last week tasted sweet.",
            "The gust is connected to the arrival."
          ],
          [
            "Open with the train approaching.",
            "Headlights swept across the tracks as the train rolled in.",
            "The station was a nice place.",
            "Granny read about butterflies.",
            "The moving lights show the train's arrival."
          ],
          [
            "Add the sound of slowing down.",
            "The brakes squealed as it came to a halt beside her.",
            "The floor tasted salty.",
            "The train went away yesterday.",
            "The sound matches the movement and follows the arrival."
          ]
        ]
      },
      {
        "title": "The duck pond",
        "brief": "Granny stands on the muddy bank.",
        "titles": [
          "1. Sight",
          "2. Sound",
          "3. Touch",
          "4. Smell",
          "5. Relevance",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Sight: Which detail makes the surface easy to picture?",
            "Ripples spread between the green reeds.",
            "The pond looked lovely.",
            "There was a lot of water.",
            "Ripples and reeds make the image specific."
          ],
          [
            "Sound: Which names the ducks' familiar call?",
            "Ducks quacked beside the bank.",
            "The ducks were noisy.",
            "The ducks were yellow.",
            "Quacked identifies the sound."
          ],
          [
            "Touch: Which describes mud under Granny's shoes?",
            "Cool mud sucked at the soles of her shoes.",
            "The mud smelled earthy.",
            "The ducks looked fluffy.",
            "The suction and temperature are physical sensations."
          ],
          [
            "Smell: Which gives the pond a concrete scent?",
            "The scent of wet leaves rose from the bank.",
            "The pond smelled like something.",
            "The pond was very big.",
            "Wet leaves identify the scent."
          ],
          [
            "Relevance: Which detail helps explain why Granny slips?",
            "The wet mud shifted beneath her shoe.",
            "The ducks' feathers were white.",
            "The picnic basket was red.",
            "The unstable mud explains the action."
          ],
          [
            "Begin with Granny approaching the water.",
            "Granny stepped between the reeds towards the rippling pond.",
            "The pond was quite nice.",
            "The train left the station.",
            "The location and action establish the scene."
          ],
          [
            "Add a sensation that explains her next movement.",
            "Cool mud slid beneath her shoe, and she grabbed a reed to steady herself.",
            "A cupcake tasted sweet in a distant bakery.",
            "A star shone above another planet.",
            "The sensation causes Granny's reaction."
          ]
        ]
      }
    ]
  },
  {
    "id": "sense-mission-3",
    "title": "Atmosphere Expert",
    "level": 2,
    "opener": "Choose details that create an intended mood, including quiet and contrast",
    "sets": [
      {
        "title": "The haunted attic",
        "brief": "Create unease without revealing a monster.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Contrast",
          "4. Touch",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which sight best creates unease?",
            "A long shadow shifted across the empty rafters.",
            "Sunlight warmed a colourful picnic rug.",
            "Bright balloons floated beside the door.",
            "The unexplained moving shadow suggests something unseen."
          ],
          [
            "Sound: Which quiet sound builds suspense?",
            "A single floorboard creaked behind her.",
            "Friends cheered at a party.",
            "Music played loudly from a visible radio.",
            "An isolated unexplained sound directs attention to a possible threat."
          ],
          [
            "Contrast: Why might silence after a creak be effective?",
            "It makes the reader wait for another sound.",
            "It proves the attic is safe.",
            "It identifies exactly what made the creak.",
            "Silence can delay an answer and increase uncertainty."
          ],
          [
            "Touch: Which detail reinforces the eerie setting?",
            "A cobweb brushed her cheek in the dark.",
            "A soft towel warmed her hands at a pool.",
            "A hot pie rested on a plate.",
            "The unexpected contact fits the dark attic."
          ],
          [
            "Restraint: Which revision creates unease without piling on adjectives?",
            "Something scraped slowly along the rafters.",
            "An unbelievably horrible, terrifying, dreadful thing was really scary.",
            "The attic was nice.",
            "Specific sound is stronger than repeated labels."
          ],
          [
            "Establish the unsettling attic.",
            "Long shadows stretched across the rafters as Granny lifted her torch.",
            "The attic was very scary and terrifying.",
            "Granny enjoyed the sunny beach.",
            "A visual detail establishes the dark setting."
          ],
          [
            "Add an unexplained sound and reaction.",
            "A floorboard creaked behind her. She held her breath.",
            "A party band began playing cheerful music.",
            "She ate a sweet at yesterday's picnic.",
            "The sound and reaction reinforce the intended mood."
          ]
        ]
      },
      {
        "title": "The hidden cave",
        "brief": "Create wonder, not horror.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Touch",
          "4. Word choice",
          "5. Contrast",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which detail best creates wonder?",
            "Pale crystals scattered tiny points of light across the ceiling.",
            "A bloodcurdling scream echoed from a monster.",
            "Rotting rubbish blocked the entrance.",
            "The glittering crystals suggest discovery and beauty."
          ],
          [
            "Sound: Which sound reinforces a peaceful cave?",
            "Water dripped gently into a still pool.",
            "Sirens screamed through a crowded street.",
            "A furious crowd shouted insults.",
            "The steady quiet sound supports calm wonder."
          ],
          [
            "Touch: Which sensation fits exploring the cave?",
            "Cool stone pressed against her fingertips.",
            "Hot tarmac burned her feet on a road.",
            "A soft pillow lay on her bed.",
            "Cool stone matches the place."
          ],
          [
            "Word choice: Which verb suggests gentle reflected light?",
            "shimmered",
            "exploded",
            "screeched",
            "Shimmered suggests light moving softly."
          ],
          [
            "Contrast: Which detail would change the intended mood towards fear?",
            "A growl came from the darkness behind her.",
            "Small crystals glinted in the torchlight.",
            "Water trickled softly nearby.",
            "An unidentified growl implies possible danger."
          ],
          [
            "Open with an image of discovery.",
            "Granny lifted her torch, revealing a ceiling scattered with pale crystals.",
            "The cave was terrifying for no reason.",
            "Granny disliked every cave.",
            "The reveal creates visual wonder."
          ],
          [
            "Add a quiet detail that sustains wonder.",
            "Water dripped into a pool, sending rings of reflected light across the walls.",
            "A monster roared and chased her.",
            "A phone rang in another country.",
            "The sound and light develop the peaceful mood."
          ]
        ]
      },
      {
        "title": "The abandoned arcade",
        "brief": "Create a lonely, deserted mood.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Smell",
          "4. Word choice",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which sight suggests a place once lively but now empty?",
            "Faded neon signs hung above dark machines.",
            "Children crowded around flashing games.",
            "Fresh balloons filled the entrance.",
            "The contrast with former activity conveys abandonment."
          ],
          [
            "Sound: Which detail emphasises the emptiness?",
            "A loose panel rattled in the otherwise silent room.",
            "Players shouted from every machine.",
            "A band played dance music.",
            "One small sound highlights the lack of people."
          ],
          [
            "Smell: Which scent fits a long-unused room?",
            "The musty smell of damp carpet.",
            "Freshly baked bread from a busy bakery.",
            "The sharp scent of a new orange.",
            "Damp carpet suggests neglect."
          ],
          [
            "Word choice: Which adjective describes colours that have lost their brightness?",
            "faded",
            "blazing",
            "glossy",
            "Faded describes diminished colour."
          ],
          [
            "Restraint: Which image implies neglect without stating “very abandoned”?",
            "Dust lay thick across the joysticks.",
            "It was abandoned, incredibly abandoned, very abandoned.",
            "It was a magnificent festival.",
            "Dust provides visible evidence."
          ],
          [
            "Open with the contrast between past fun and present neglect.",
            "A faded sign promised prizes above a row of dark machines.",
            "Every child cheered at the working games.",
            "The arcade was very very empty.",
            "The unused machines contrast with the promise of excitement."
          ],
          [
            "Add a sound that highlights silence.",
            "A loose panel rattled once, then the room fell silent again.",
            "The crowd sang a birthday song.",
            "Music thundered from a packed dance floor.",
            "The isolated sound accentuates loneliness."
          ]
        ]
      },
      {
        "title": "The forest at dusk",
        "brief": "Create uncertainty about what is beyond the path.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Viewpoint",
          "4. Touch",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which image best limits what Granny can see?",
            "Tree trunks merged into the gathering shadows.",
            "Sunlight lit every corner of a clearing.",
            "Bright floodlights illuminated the whole forest.",
            "Darkening shadows conceal details."
          ],
          [
            "Sound: Which detail suggests an unseen presence?",
            "A twig snapped somewhere beyond the path.",
            "A song played on Granny's visible phone.",
            "Granny heard her own footsteps on gravel.",
            "The unknown source invites a question."
          ],
          [
            "Viewpoint: Which observation avoids claiming she knows the source?",
            "Something rustled behind the trees.",
            "A fox that Granny could not see was definitely there.",
            "She knew every creature's thoughts.",
            "She can hear the sound without identifying its cause."
          ],
          [
            "Touch: Which physical detail fits her movement through the forest?",
            "A thorn caught the edge of her sleeve.",
            "A tiled floor cooled her feet.",
            "A hot teacup warmed her hand.",
            "The thorn connects to vegetation on the path."
          ],
          [
            "Restraint: Which line delays the answer?",
            "The rustling stopped when Granny stopped.",
            "A robot explained the noise immediately.",
            "The narrator identified every animal in the forest.",
            "The response suggests a mystery without solving it."
          ],
          [
            "Establish limited visibility.",
            "Dark trunks stood against the last strip of violet sky.",
            "The entire forest was bright as noon.",
            "The forest was nice and fine.",
            "The fading light makes the setting uncertain."
          ],
          [
            "Add a sound with an unknown source.",
            "A twig snapped beyond the path, and Granny stopped to listen.",
            "A visible orchestra played a familiar tune.",
            "The forest had been planted in rows.",
            "The sound and reaction build uncertainty."
          ]
        ]
      },
      {
        "title": "The frozen station",
        "brief": "Create a harsh, uncomfortable atmosphere.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Touch",
          "4. Word choice",
          "5. Contrast",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which detail conveys penetrating cold?",
            "Frost crept across the inside of the window.",
            "Sunlight warmed the soft carpet.",
            "Steam rose from a tropical pool.",
            "Frost inside suggests extreme cold."
          ],
          [
            "Sound: Which sound reinforces the frozen setting?",
            "Ice cracked beneath the platform.",
            "Seagulls squawked on a warm beach.",
            "A blender whirred in the kitchen.",
            "Cracking ice fits the temperature and may suggest strain."
          ],
          [
            "Touch: Which sensation conveys discomfort?",
            "The frozen rail stung Granny's fingertips.",
            "A warm blanket covered her lap.",
            "A breeze gently cooled her face on a hot day.",
            "Stinging contact conveys harsh cold."
          ],
          [
            "Word choice: Which word names involuntary shaking from cold?",
            "shivering",
            "sauntering",
            "gliding",
            "Shivering is a bodily response to cold."
          ],
          [
            "Contrast: Which detail offers a small sign of warmth without removing the cold?",
            "A thin thread of smoke rose from a distant chimney.",
            "The whole station became a tropical beach.",
            "Every surface was suddenly hot.",
            "Distant smoke suggests possible shelter."
          ],
          [
            "Open with the cold surroundings.",
            "Blue frost traced the window frames beside the empty platform.",
            "Granny basked in the midday heat.",
            "The station was quite pleasant.",
            "The visible frost establishes the harsh temperature."
          ],
          [
            "Add a physical sensation and response.",
            "The icy rail stung her palm, and she tucked both hands into her pockets.",
            "She tasted mango in another town.",
            "She danced in a warm swimming pool.",
            "The painful touch causes a natural response."
          ]
        ]
      },
      {
        "title": "The deserted palace",
        "brief": "Create a solemn, abandoned atmosphere.",
        "titles": [
          "1. Mood",
          "2. Sound",
          "3. Smell",
          "4. Word choice",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Mood: Which image suggests former splendour falling into ruin?",
            "Cracked mosaics gleamed in the moonlight.",
            "New decorations sparkled at a crowded celebration.",
            "A bright new shop opened its doors.",
            "The damaged mosaics suggest a grand past."
          ],
          [
            "Sound: Which detail makes the chamber seem empty?",
            "Each footstep returned as a lonely echo.",
            "Hundreds of dancers applauded.",
            "A busy orchestra filled the room.",
            "The echo highlights the absence of other activity."
          ],
          [
            "Smell: Which scent suggests age and disuse?",
            "Dust and stale incense lingered in the chamber.",
            "Fresh paint scented a new playground.",
            "Warm chips scented a crowded café.",
            "Dust and old incense suit the unused palace."
          ],
          [
            "Word choice: Which adjective best means solemn and majestic rather than cheerful?",
            "stately",
            "playful",
            "bubbly",
            "Stately suggests dignified grandeur."
          ],
          [
            "Restraint: Which detail maintains the mood without unnecessary horror?",
            "A torn banner hung motionless beside the throne.",
            "A shrieking monster smashed every wall.",
            "A clown juggled under flashing lights.",
            "The damaged still banner reinforces solemn decay."
          ],
          [
            "Open with former grandeur.",
            "Moonlight picked out gold tiles among the cracked mosaics.",
            "The palace was awesome and cool.",
            "A bustling modern market opened.",
            "The gold and cracks establish past splendour and decline."
          ],
          [
            "Add a detail that emphasises emptiness.",
            "Granny's footsteps echoed across the deserted chamber.",
            "Crowds cheered and danced beside the throne.",
            "A biscuit tasted sweet on the beach.",
            "The echo reinforces the lack of other people."
          ]
        ]
      }
    ]
  },
  {
    "id": "sense-mission-4",
    "title": "Show, Don't Tell",
    "level": 2,
    "opener": "Use actions, body language and physical sensations to imply emotion in context",
    "sets": [
      {
        "title": "The surprise party",
        "brief": "Granny discovers a party arranged for her.",
        "titles": [
          "1. Emotion",
          "2. Action",
          "3. Body language",
          "4. Context",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which detail in this context suggests delighted surprise?",
            "Granny gasped, then broke into a broad smile.",
            "Granny listed the number of chairs.",
            "Granny felt some kind of emotion.",
            "The gasp followed by a smile suggests positive surprise."
          ],
          [
            "Action: Which gesture shows affection for her friends?",
            "She pulled her friends into a hug.",
            "She counted the floor tiles.",
            "She slammed the door on them.",
            "The hug communicates warmth."
          ],
          [
            "Body language: Which detail shows her eyes responding to the surprise?",
            "Her eyes widened as the lights came on.",
            "Her eyes were brown.",
            "Her shoes were shiny.",
            "Widening eyes suggest surprise in context."
          ],
          [
            "Context: Why is “her hands trembled” alone ambiguous?",
            "It could suggest several feelings or physical causes.",
            "It always means happiness.",
            "It always means anger.",
            "Physical responses need context."
          ],
          [
            "Restraint: Which revision shows joy without repeating the label?",
            "She laughed and reached for her friends.",
            "She felt happy and joyful and very happy.",
            "She was a person at a party.",
            "The action allows readers to infer joy."
          ],
          [
            "Show the moment of discovery.",
            "Friends shouted “Surprise!” as the room burst into light.",
            "Granny felt an unspecified emotion.",
            "The cake was on sale yesterday.",
            "The sensory event provides context for the reaction."
          ],
          [
            "Show her delighted response.",
            "Her eyes widened, and she broke into a smile as she hugged them.",
            "She was happy and happy again.",
            "The curtains had been bought last year.",
            "The response implies joy in this situation."
          ]
        ]
      },
      {
        "title": "The runaway scooter",
        "brief": "Granny realises her brakes have failed.",
        "titles": [
          "1. Emotion",
          "2. Physical sensation",
          "3. Action",
          "4. Context",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which reaction suggests fear in this dangerous context?",
            "Her knuckles whitened around the handlebars.",
            "Her jacket was red.",
            "She felt a feeling.",
            "The tight grip suggests tension."
          ],
          [
            "Physical sensation: Which detail conveys her body's reaction?",
            "Her heart hammered as the bend rushed closer.",
            "Her helmet was green.",
            "The road was named after a bird.",
            "A racing heart conveys arousal in the danger context."
          ],
          [
            "Action: Which behaviour shows an attempt to regain control?",
            "She squeezed the brake lever again and again.",
            "She admired the trees.",
            "She wrote a shopping list.",
            "Repeated braking reveals urgency."
          ],
          [
            "Context: Why does the approaching bend matter?",
            "It explains why the tight grip suggests fear or urgency.",
            "It proves she is enjoying the ride.",
            "It makes the scooter's colour important.",
            "Context helps readers interpret body language."
          ],
          [
            "Restraint: Which revision avoids naming fear repeatedly?",
            "She clenched the grips as the speedometer needle climbed.",
            "She was scared, frightened and very terrified.",
            "She had an interesting scooter.",
            "A specific physical reaction shows the tension."
          ],
          [
            "Establish the cause of the fear.",
            "The brake lever went slack as the scooter raced towards the bend.",
            "The scooter was a nice colour.",
            "Granny had already arrived safely.",
            "The failed brakes and speed establish the danger."
          ],
          [
            "Show her physical response.",
            "Her knuckles whitened around the grips as she searched for a way to stop.",
            "She was very very very scared.",
            "She tasted ice cream in a shop.",
            "The tightened grip and urgent search imply fear."
          ]
        ]
      },
      {
        "title": "The missing kitten",
        "brief": "Granny finds a kitten she has been searching for.",
        "titles": [
          "1. Emotion",
          "2. Sound",
          "3. Touch",
          "4. Context",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which response suggests relief after a long search?",
            "She let out a long breath and scooped the kitten into her arms.",
            "She immediately started a new search for a dog.",
            "She counted her cupboard shelves.",
            "The release of tension and embrace suggest relief."
          ],
          [
            "Sound: Which detail signals the kitten is nearby?",
            "A faint meow came from the cupboard.",
            "A bus honked on the road.",
            "The refrigerator clicked off.",
            "The meow is a clue relevant to the search."
          ],
          [
            "Touch: Which detail reinforces the rescue?",
            "Soft fur brushed her fingers as she lifted it.",
            "A metal rail felt icy on the station.",
            "The table was red.",
            "The contact connects Granny with the kitten."
          ],
          [
            "Context: Which earlier detail makes her relief meaningful?",
            "She had searched every room for hours.",
            "She owned three cups.",
            "The floor was made of timber.",
            "The long search establishes prior worry."
          ],
          [
            "Restraint: Which shows relief rather than simply naming it?",
            "Her shoulders relaxed as the kitten purred against her.",
            "She was extremely relieved and very relieved.",
            "She felt something.",
            "The relaxed posture after finding the kitten conveys relief."
          ],
          [
            "Begin with the clue that ends the search.",
            "A faint meow sounded from the bottom of the cupboard.",
            "The cupboard was nice.",
            "A loud train arrived at another station.",
            "The sound directs Granny to the kitten."
          ],
          [
            "Show the release of her worry.",
            "Granny lifted the kitten, let out a long breath and held it close.",
            "Granny felt a strong unspecified feeling.",
            "The cupboard door was brown.",
            "The breath and embrace convey relief."
          ]
        ]
      },
      {
        "title": "The broken trophy",
        "brief": "Granny's treasured baking trophy breaks.",
        "titles": [
          "1. Emotion",
          "2. Physical sensation",
          "3. Motivation",
          "4. Action",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which action suggests disappointment in this context?",
            "She stared at the broken plaque and blinked back tears.",
            "She laughed and threw confetti.",
            "She counted her fingers.",
            "The tears and focus on the broken trophy suggest sadness."
          ],
          [
            "Physical sensation: Which detail conveys her response without naming it?",
            "A lump rose in her throat as she read her name on the plaque.",
            "The floor was made of tiles.",
            "The trophy was made of metal.",
            "A tight throat can accompany sadness in this context."
          ],
          [
            "Motivation: Which detail explains why the trophy matters?",
            "It was the first baking prize she had ever won.",
            "The display case was rectangular.",
            "The table had four legs.",
            "The personal history gives the loss significance."
          ],
          [
            "Action: Which gentle movement shows attachment?",
            "She traced her name on the cracked plaque.",
            "She tossed it away without looking.",
            "She kicked the pieces across the room for fun.",
            "Her careful touch suggests the object matters."
          ],
          [
            "Restraint: Which revision avoids melodrama while showing disappointment?",
            "She lowered her head and slowly gathered the pieces.",
            "She was the saddest person in the entire universe.",
            "She felt a very very bad thing.",
            "Specific restrained behaviour suggests sadness."
          ],
          [
            "Establish the loss with a sensory detail.",
            "A fragment of the trophy clinked onto the tiles beside her shoes.",
            "Granny felt an emotion.",
            "A spaceship soared over a distant planet.",
            "The sound shows the breakage."
          ],
          [
            "Show why the loss affects her.",
            "Granny lifted the cracked plaque and traced her name with a trembling finger.",
            "She was sad, sorrowful and sad again.",
            "The tiles were manufactured last year.",
            "The careful gesture suggests personal attachment."
          ]
        ]
      },
      {
        "title": "The final race",
        "brief": "Granny crosses the finish line first.",
        "titles": [
          "1. Emotion",
          "2. Sound",
          "3. Physical sensation",
          "4. Context",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which action suggests triumph?",
            "She punched the air and laughed as she crossed the line.",
            "She hid the result from everyone.",
            "She stared at a blank wall.",
            "The celebratory gesture follows success."
          ],
          [
            "Sound: Which detail provides context for her celebration?",
            "The spectators roared as she crossed the line.",
            "The distant office printer clicked.",
            "A lonely owl hooted at midnight.",
            "The cheering connects to the result."
          ],
          [
            "Physical sensation: Which detail conveys her exertion?",
            "Her chest rose and fell as she caught her breath.",
            "Her shoes were blue.",
            "Her helmet was new.",
            "Heavy breathing conveys physical effort."
          ],
          [
            "Context: Why could a racing heart suggest excitement rather than fear here?",
            "She has just won the race.",
            "A racing heart always means joy.",
            "A racing heart never happens during exercise.",
            "The successful result helps explain the sensation."
          ],
          [
            "Restraint: Which line shows pride without boasting or labels?",
            "She lifted the trophy and grinned at her team.",
            "She was very very extremely proud of herself.",
            "She had an emotional experience.",
            "The gesture communicates pride naturally."
          ],
          [
            "Establish the victory through sight and sound.",
            "The chequered flag dropped, and the crowd erupted in cheers.",
            "The race was a thing that happened.",
            "Granny waited for a bus yesterday.",
            "The flag and cheering establish the successful finish."
          ],
          [
            "Show her response.",
            "Granny punched the air, laughing as she struggled to catch her breath.",
            "She was ecstatic, happy, joyful and happy again.",
            "Her socks had been bought on sale.",
            "The gesture and breath express joy and effort."
          ]
        ]
      },
      {
        "title": "The sneaky robot",
        "brief": "Granny suspects someone is hiding beneath the table.",
        "titles": [
          "1. Emotion",
          "2. Sound",
          "3. Action",
          "4. Context",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Emotion: Which reaction suggests suspicion in this context?",
            "She narrowed her eyes and edged towards the sound.",
            "She closed her eyes and fell asleep.",
            "She danced without noticing the sound.",
            "Her focused gaze and cautious movement suggest suspicion."
          ],
          [
            "Sound: Which clue suggests a hidden machine?",
            "A faint motor hummed behind the curtain.",
            "Birdsong drifted from the open window.",
            "The rain fell on the roof.",
            "The motor suggests mechanical activity."
          ],
          [
            "Action: Which gesture shows Granny checking her suspicion?",
            "She lifted one corner of the curtain.",
            "She declared the room empty without looking.",
            "She ignored the sound and went shopping.",
            "The action tests her suspicion."
          ],
          [
            "Context: Why is narrowing her eyes not enough by itself to prove suspicion?",
            "She could also be reacting to bright light or concentrating.",
            "It always means she knows the truth.",
            "It always means she is angry.",
            "Gestures can have several explanations."
          ],
          [
            "Restraint: Which line conveys caution without overexplaining it?",
            "She moved slowly, keeping her eyes on the curtain.",
            "She was suspicious and suspicious and really suspicious.",
            "She was a woman who owned curtains.",
            "The movement suggests a cautious investigation."
          ],
          [
            "Establish the clue.",
            "A red light blinked beneath the table, followed by a faint mechanical hum.",
            "Granny felt something strange.",
            "A cake tasted sweet at breakfast.",
            "The light and sound suggest a hidden object."
          ],
          [
            "Show her response without claiming she knows what is hidden.",
            "Granny narrowed her eyes and crept towards the curtain.",
            "Granny instantly knew every detail of the robot's plan.",
            "Granny was really very suspicious.",
            "The cautious reaction reveals suspicion while preserving uncertainty."
          ]
        ]
      }
    ]
  },
  {
    "id": "sense-mission-5",
    "title": "Sensory Specialist",
    "level": 3,
    "opener": "Select relevant details, distinguish viewpoint, use figurative language carefully",
    "sets": [
      {
        "title": "The coral reef",
        "brief": "Granny observes the reef from a boat.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Relevance",
          "4. Restraint",
          "5. Selection",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Which detail could she see from the surface in clear shallow water?",
            "Turquoise fish flashed beneath the boat.",
            "She knew exactly what a fish was thinking.",
            "She saw through an opaque rock.",
            "The visible fish fit her position."
          ],
          [
            "Precision: Which simile describes the fish moving among coral?",
            "Fish flickered between the coral like quick blue sparks.",
            "The fish were like absolutely everything.",
            "The fish were like a loud smell.",
            "The simile links movement and flashes of colour."
          ],
          [
            "Relevance: Which detail establishes the boat's motion?",
            "Water lapped against the hull.",
            "A biscuit tasted sweet yesterday.",
            "A distant mountain was tall.",
            "Lapping water relates to the boat."
          ],
          [
            "Restraint: Which description is precise without exaggeration?",
            "The damp rope rasped against her palms.",
            "The rope was the roughest thing in the universe.",
            "The rope had magical feelings.",
            "Rasped conveys a specific rough sensation."
          ],
          [
            "Selection: Which detail is least relevant to her view of the reef?",
            "The flavour of her breakfast cereal yesterday.",
            "The fish flashing between coral.",
            "The clear water beneath the boat.",
            "The breakfast does not help describe the reef."
          ],
          [
            "Begin with a surface-level view.",
            "Granny leaned over the rail as turquoise fish flashed beneath the boat.",
            "Granny watched through solid rock into the deepest ocean.",
            "Everything was very colourful and nice.",
            "The view is plausible from the boat."
          ],
          [
            "Add a relevant physical sensation.",
            "Water rocked the boat gently, and the damp rope rasped against her palms.",
            "The reef tasted like cake although she never touched it.",
            "A loud train squealed in the mountains.",
            "Movement and contact locate the observer in the scene."
          ]
        ]
      },
      {
        "title": "The storm",
        "brief": "Granny stands sheltered under a porch.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Figurative language",
          "4. Relevance",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Which detail can she directly observe?",
            "Lightning forked across the clouds.",
            "She knew the exact thoughts of people miles away.",
            "She saw behind an opaque wall.",
            "Lightning is visible from the porch."
          ],
          [
            "Precision: Which verb best describes a low, prolonged sound of thunder?",
            "rolled",
            "sparkled",
            "whispered",
            "Rolled suggests a continuing rumbling sound."
          ],
          [
            "Figurative language: Which simile describes cold rain striking her cheeks?",
            "Raindrops stung like tiny needles.",
            "Rain was like a delicious smell.",
            "Rain was the loudest colour imaginable.",
            "The comparison conveys sharp repeated contact."
          ],
          [
            "Relevance: Which smell might follow rain on the road?",
            "The earthy scent of wet ground.",
            "A cake baking in a distant city.",
            "The smell of next year's garden.",
            "Wet ground belongs to the storm."
          ],
          [
            "Restraint: Which sentence avoids exaggeration and still suggests danger?",
            "A branch cracked and fell across the path.",
            "A billion trees exploded in the most terrifying storm ever.",
            "Weather happened.",
            "A specific fallen branch shows the hazard."
          ],
          [
            "Start with an observable change in the sky.",
            "A fork of lightning lit the clouds beyond the porch.",
            "Granny watched the weather inside every house.",
            "The storm was the biggest in the universe.",
            "Lightning provides a concrete visual detail."
          ],
          [
            "Add a detail that follows naturally.",
            "Thunder rolled over the roofs, and wind drove cold rain against her cheeks.",
            "The thunder tasted of chocolate.",
            "A warm sea breeze dried the road instantly.",
            "The sound and rain support the same weather event."
          ]
        ]
      },
      {
        "title": "The desert crossing",
        "brief": "Granny walks through dunes in the midday heat.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Figurative language",
          "4. Relevance",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Which detail describes how the heat affects her vision?",
            "Rippling heat blurred the distant dunes.",
            "She watched water beneath every grain of sand.",
            "She knew the future weather exactly.",
            "Heat distortion is observable."
          ],
          [
            "Precision: Which word describes her extremely dry throat?",
            "parched",
            "soaked",
            "frostbitten",
            "Parched conveys dryness."
          ],
          [
            "Figurative language: Which simile describes sand striking her legs?",
            "Sand stung her shins like tiny grains of glass.",
            "Sand tasted like a loud colour.",
            "Sand was literally a million dragons.",
            "The comparison conveys sharp repeated contact."
          ],
          [
            "Relevance: Which detail most directly increases the sense of heat?",
            "The hot sand radiated through her boots.",
            "The handle of her suitcase at home was blue.",
            "An old letter smelled of perfume.",
            "Heat through the boots relates to the crossing."
          ],
          [
            "Restraint: Which line avoids claiming an impossible temperature?",
            "Heat shimmered above the dunes.",
            "The sand was hotter than the centre of the Sun.",
            "The whole desert boiled into soup.",
            "The visual effect communicates heat without absurd exaggeration."
          ],
          [
            "Establish the heat through sight.",
            "Rippling heat blurred the distant dunes as Granny walked.",
            "Granny saw every grain of sand in the entire desert.",
            "The desert was hot hot hot.",
            "The distortion shows intense heat."
          ],
          [
            "Add a bodily sensation that fits the journey.",
            "Her throat felt parched, and hot sand pressed against the soles of her boots.",
            "The snow beneath her shoes was freezing.",
            "A cupcake smelled sweet in another country.",
            "Dryness and heat reinforce the crossing."
          ]
        ]
      },
      {
        "title": "The moon base",
        "brief": "Granny looks out from a pressurised observation room.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Figurative language",
          "4. Relevance",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Which sound could she hear inside the room?",
            "Ventilation fans hummed steadily.",
            "An explosion on the airless lunar surface travelled through the vacuum to her ears.",
            "A distant Earth street sounded clearly without a radio.",
            "Sound can travel through the air inside the room, not through a vacuum."
          ],
          [
            "Precision: Which detail describes Earth as seen through the window?",
            "A blue-and-white globe hung above the grey horizon.",
            "The entire universe was a big thing.",
            "She saw every building on Earth distinctly.",
            "The colour contrast and position are plausible from the Moon."
          ],
          [
            "Figurative language: Which comparison conveys Earth's appearance?",
            "Earth hung like a blue marble above the horizon.",
            "Earth sounded like a sour lemon.",
            "Earth was literally a tiny toy in her pocket.",
            "The simile compares appearance rather than claiming actual size."
          ],
          [
            "Relevance: Which physical sensation belongs inside a pressurised room?",
            "The cool window frame pressed against her fingertips.",
            "Lunar dust blew into her uncovered eyes through the sealed glass.",
            "The vacuum sounded like a loud siren.",
            "Contact with the window is plausible inside the room."
          ],
          [
            "Restraint: Which line preserves the observer's limits?",
            "She could make out broad white cloud bands.",
            "She could count individual people on Earth.",
            "She knew what every person on Earth was saying.",
            "The broad cloud patterns are more plausible at lunar distance."
          ],
          [
            "Open with a believable view.",
            "Earth hung like a blue marble beyond the observation window.",
            "Granny heard the wind howling directly through the lunar vacuum.",
            "The Moon was very spacey.",
            "The image establishes the lunar viewpoint."
          ],
          [
            "Add an interior sound to contrast with the view.",
            "Behind her, ventilation fans hummed steadily in the sealed room.",
            "Outside, an alien shouted and the vacuum carried every word unaided.",
            "A train rattled down the street in Brisbane.",
            "The fans make the interior setting concrete."
          ]
        ]
      },
      {
        "title": "The ancient library",
        "brief": "Granny examines a fragile old book.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Figurative language",
          "4. Relevance",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Which detail can she feel as she turns a page?",
            "Brittle paper crackled beneath her fingertips.",
            "The author whispered through the paper for certain.",
            "The books knew she was there.",
            "The texture and sound are observable."
          ],
          [
            "Precision: Which word describes a material that breaks easily?",
            "brittle",
            "elastic",
            "soaked",
            "Brittle describes fragile material."
          ],
          [
            "Figurative language: Which simile conveys the delicacy of the paper?",
            "The page was thin as a dried leaf.",
            "The page was like a thunderstorm of smells.",
            "The page was literally an ancient tree.",
            "The comparison gives a recognisable texture and thickness."
          ],
          [
            "Relevance: Which scent belongs among old books?",
            "The dry scent of paper and leather.",
            "The smell of a passing speedboat.",
            "A fresh pineapple on a tropical island.",
            "Paper and leather suit the library."
          ],
          [
            "Restraint: Which detail suggests age without making an unsupported claim?",
            "The gilt lettering had worn away at the corners.",
            "The book was definitely older than every book in existence.",
            "The book was a million billion years old.",
            "Wear is observable evidence, unlike an unsupported age claim."
          ],
          [
            "Start with a concrete sign of age.",
            "Faded gilt lettering glimmered on the worn leather cover.",
            "Granny knew every secret of the book before opening it.",
            "It was a very old old book.",
            "The worn cover suggests age through evidence."
          ],
          [
            "Add contact and sound as she opens it.",
            "A brittle page crinkled beneath her fingertips as she turned it.",
            "The book tasted like jam even though she did not taste it.",
            "A loud motorcycle raced through the sea.",
            "The sensation follows the action."
          ]
        ]
      },
      {
        "title": "The dragon's lair",
        "brief": "Granny discovers a dragon in a warm cavern.",
        "titles": [
          "1. Viewpoint",
          "2. Precision",
          "3. Figurative language",
          "4. Relevance",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Viewpoint: Granny stands behind a pillar. Which detail can she hear without seeing the dragon?",
            "A low growl echoed through the cavern.",
            "She saw through the solid pillar.",
            "She knew the dragon's entire life story.",
            "Sound can reach her even with the view blocked."
          ],
          [
            "Precision: Which word describes a sound repeating off the walls?",
            "echoed",
            "glittered",
            "melted",
            "Echoed refers to reflected sound."
          ],
          [
            "Figurative language: Which simile conveys the firelight on the scales?",
            "Amber scales glowed like polished copper.",
            "The scales smelled like a loud scream.",
            "The scales were literally made of sunlight.",
            "The simile conveys colour and reflected light."
          ],
          [
            "Relevance: Which physical sensation signals the nearby fire?",
            "Heat prickled against her forearms.",
            "A frozen lake chilled her boots in another place.",
            "The colour of her cup was green.",
            "Radiant heat connects to the fire."
          ],
          [
            "Restraint: Which line preserves uncertainty while Granny is behind the pillar?",
            "The growl seemed to come from beyond the pillar.",
            "She knew exactly how many teeth the unseen dragon had.",
            "She saw its entire body through the pillar.",
            "Seemed acknowledges the limits of her perception."
          ],
          [
            "Begin with a detail Granny hears before seeing the dragon.",
            "A low growl reverberated beyond the pillar.",
            "Granny described the dragon's every scale through solid rock.",
            "The cavern was very cavernous.",
            "Sound fits her obstructed viewpoint."
          ],
          [
            "Reveal the creature when Granny can see it.",
            "She peered around the stone and saw amber scales glowing in the firelight.",
            "She tasted the dragon's scales without touching them.",
            "She watched the dragon through the solid stone.",
            "The movement makes the visual detail possible."
          ]
        ]
      }
    ]
  },
  {
    "id": "sense-mission-6",
    "title": "Master of Senses",
    "level": 3,
    "opener": "Build coherent description with a purpose, select details and revise for effect",
    "sets": [
      {
        "title": "The floating garden",
        "brief": "Create wonder from the familiar garden in an impossible location.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Viewpoint",
          "4. Cohesion",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which detail best combines the ordinary and extraordinary?",
            "Stars glittered between the tomato vines.",
            "Granny owned a garden.",
            "A random alarm sounded on another planet.",
            "The familiar vines in space create wonder."
          ],
          [
            "Selection: Which detail would distract from the floating garden?",
            "A list of every breakfast Granny ate last week.",
            "The fence vibrating as the garden rose.",
            "Rooftops shrinking below the lawn.",
            "The breakfast list does not develop the scene."
          ],
          [
            "Viewpoint: Which detail belongs to Granny's experience?",
            "The fence vibrated beneath her palms.",
            "She knew what every distant astronaut thought.",
            "She saw through the entire planet.",
            "Contact with the fence is directly experienced."
          ],
          [
            "Cohesion: Which transition links the rising garden with what she sees next?",
            "As the lawn lifted, rooftops slipped below her.",
            "Last year she bought shoes.",
            "Meanwhile, an unrelated king ate dinner.",
            "The time clause connects the events."
          ],
          [
            "Restraint: Which revision creates wonder without excessive adjectives?",
            "Stars appeared between the leaves of her tomato plants.",
            "A truly utterly incredibly magnificent amazing sight happened.",
            "The garden was nice.",
            "The concrete impossible image is enough."
          ],
          [
            "Open with the garden's extraordinary movement.",
            "Granny gripped the fence as her lawn rose above the rooftops.",
            "Granny ate breakfast and nothing changed.",
            "The garden was an interesting place.",
            "The action establishes the premise."
          ],
          [
            "Add a detail and reaction that complete the moment.",
            "Stars glittered between the tomato vines, and she stared in wonder.",
            "A cake tasted sweet in a distant shop.",
            "She instantly understood the entire mechanism and forgot the garden.",
            "The image connects home and space."
          ]
        ]
      },
      {
        "title": "The time machine",
        "brief": "Create increasing tension as the machine activates.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Viewpoint",
          "4. Pacing",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which detail suggests the machine is accelerating?",
            "The rhythmic ticking quickened.",
            "The machine was blue.",
            "The machine had a pleasant shape.",
            "Quickening rhythm suggests increasing speed."
          ],
          [
            "Selection: Which detail is most relevant to the moment of activation?",
            "Static prickled along Granny's arms as the coils lit up.",
            "Her lunch yesterday tasted salty.",
            "A distant flower was pink.",
            "The sensation follows the machine's activity."
          ],
          [
            "Viewpoint: Which line avoids an unsupported explanation?",
            "She smelled a sharp electrical odour, but could not identify its source.",
            "She knew the exact molecular cause without any evidence.",
            "The narrator explained every circuit before it switched on.",
            "Observation can precede explanation."
          ],
          [
            "Pacing: Which short sentence highlights the instant it stops?",
            "The ticking stopped.",
            "The rhythmic ticking that had occurred over a lengthy interval finally ceased.",
            "The machine was built years ago.",
            "The short sentence marks a sudden change."
          ],
          [
            "Restraint: Which detail makes the scene tense without listing all five senses?",
            "The dial spun faster as static prickled along her arms.",
            "She tasted mint, smelled flowers, saw blue, heard music and felt a chair.",
            "She was very very tense.",
            "Two connected details serve the action better than a checklist."
          ],
          [
            "Establish the machine's increasing activity.",
            "Blue coils pulsed as the ticking quickened.",
            "The machine was quite nice.",
            "A train arrived at the beach.",
            "The light and rhythm create an escalating event."
          ],
          [
            "Finish with a sudden contrast and reaction.",
            "The ticking stopped. Granny held her breath as the dial froze.",
            "Granny ate a mint for no reason.",
            "A cheerful parade appeared in an unrelated city.",
            "Silence after acceleration builds tension."
          ]
        ]
      },
      {
        "title": "The glass city",
        "brief": "Create beauty with a hint of danger.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Figurative language",
          "4. Cohesion",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which image combines beauty and fragility?",
            "Rainbow reflections danced across a tower threaded with hairline cracks.",
            "A plain brick wall stood in another city.",
            "Everything was beautiful and scary.",
            "The reflections and cracks establish both aspects."
          ],
          [
            "Selection: Which detail supports the threat of fragile glass?",
            "A thin fracture spread beneath Granny's boot.",
            "A biscuit tasted salty at breakfast.",
            "A distant garden smelled of lavender.",
            "The fracture relates to immediate danger."
          ],
          [
            "Figurative language: Which comparison describes the crack's shape?",
            "The fracture branched like a spider's web.",
            "The fracture tasted like a loud bell.",
            "The fracture was literally an entire spider.",
            "The simile makes the branching pattern visible."
          ],
          [
            "Cohesion: Which sentence follows the appearance of a crack naturally?",
            "Granny shifted her weight onto a nearby stone step.",
            "Granny remembered a random recipe.",
            "A new character in another world went shopping.",
            "Her movement responds to the crack."
          ],
          [
            "Restraint: Which line keeps the intended contrast?",
            "The pavement glittered in the sunlight, but a crack spread beneath her feet.",
            "A terrifying horrible awful gorgeous dazzling magical thing was there.",
            "The city was nice and big.",
            "Specific beauty and danger work together."
          ],
          [
            "Begin with the city's beauty.",
            "Rainbow reflections scattered across the glass towers as Granny stepped onto the street.",
            "The city was a very beautiful thing.",
            "A loud explosion occurred on another planet.",
            "The reflections create a clear visual setting."
          ],
          [
            "Add a warning and a believable response.",
            "A hairline crack spread beneath her boot, and she moved towards a stone arch.",
            "She sampled a lemon drink for no reason.",
            "Every tower exploded before she arrived, though they stood intact.",
            "The crack adds danger and motivates movement."
          ]
        ]
      },
      {
        "title": "The space hangar",
        "brief": "Create a sense of scale and readiness for departure.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Viewpoint",
          "4. Cohesion",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which detail establishes the scale of the hangar?",
            "Rows of spacecraft stretched beneath the towering roof.",
            "Granny saw a thing.",
            "A tiny cup stood in her kitchen.",
            "The long rows and roof suggest size."
          ],
          [
            "Selection: Which sound signals impending departure?",
            "Engines rumbled behind the blast doors.",
            "Birdsong played in an unrelated garden.",
            "A clock ticked in her bedroom yesterday.",
            "Engines relate to the spacecraft."
          ],
          [
            "Viewpoint: Which contact detail belongs near the launch bay?",
            "The steel rail vibrated beneath Granny's hands.",
            "She touched a planet through the window.",
            "She felt what every pilot felt.",
            "The rail vibration is directly experienced."
          ],
          [
            "Cohesion: Which line connects the engine sound with her physical sensation?",
            "As the engines rumbled, the rail trembled beneath her palms.",
            "The engines rumbled; her breakfast last week tasted sweet.",
            "An unrelated dragon appeared.",
            "The vibration is connected to the nearby engines."
          ],
          [
            "Restraint: Which revision conveys scale without repeating synonyms?",
            "The spacecraft dwarfed the crew standing beside them.",
            "The huge gigantic enormous massive craft were very big.",
            "The craft were things.",
            "The size comparison makes the scale visible."
          ],
          [
            "Start with a view of the launch bay.",
            "Rows of spacecraft gleamed under the high white lamps.",
            "The hangar was awesome.",
            "Granny swam in a duck pond.",
            "The rows and lamps establish the setting."
          ],
          [
            "Add connected sound and touch.",
            "Engines rumbled behind the blast doors, sending a tremor through the rail under her hands.",
            "Her unrelated protein bar tasted nutty.",
            "The engines were silent and thundered simultaneously.",
            "The sound and vibration signal readiness."
          ]
        ]
      },
      {
        "title": "The secret orchard",
        "brief": "Create a peaceful, welcoming mood at dusk.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Viewpoint",
          "4. Cohesion",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which detail establishes the orchard's warmth and calm?",
            "Ripe oranges glowed in the last golden light.",
            "A siren screamed through the trees.",
            "A burning spaceship crashed into the branches.",
            "The ripe fruit and soft light support calm."
          ],
          [
            "Selection: Which scent belongs to the setting?",
            "The sweet scent of orange blossoms.",
            "Diesel fumes from an unrelated station.",
            "A distant laboratory's disinfectant.",
            "Orange blossoms reinforce the orchard."
          ],
          [
            "Viewpoint: Which detail makes tasting the fruit plausible?",
            "Granny picked an orange, peeled it and tasted a segment.",
            "She tasted fruit merely by looking at it.",
            "She knew the exact flavour of an unopened orange from across the field.",
            "An action makes the taste experience believable."
          ],
          [
            "Cohesion: Which line links the quiet setting with her response?",
            "As leaves rustled overhead, Granny lowered her shoulders and smiled.",
            "A monster attacked another planet.",
            "She was relaxed because the narrator said so repeatedly.",
            "The gentle sound and relaxed posture reinforce calm."
          ],
          [
            "Restraint: Which line avoids stuffing in unnecessary sensory details?",
            "Leaves rustled softly as the scent of blossoms drifted past.",
            "She saw green, heard sounds, tasted something, touched something and smelled a smell.",
            "The orchard was very very peaceful.",
            "Two meaningful details create a consistent mood."
          ],
          [
            "Begin with a peaceful visual detail.",
            "Ripe oranges glowed among dark leaves in the fading sunlight.",
            "The orchard was very nice.",
            "A warning alarm shattered the peaceful air for no reason.",
            "The soft light supports the intended mood."
          ],
          [
            "Add a relevant sensation and response.",
            "The scent of orange blossoms drifted past, and Granny sat quietly beneath the trees.",
            "The fruit tasted sweet without her tasting it.",
            "A crashing satellite destroyed every tree.",
            "The scent and quiet action sustain peace."
          ]
        ]
      },
      {
        "title": "Doompickle's palace",
        "brief": "Create an intimidating setting while showing Granny's determination.",
        "titles": [
          "1. Purpose",
          "2. Selection",
          "3. Viewpoint",
          "4. Character",
          "5. Restraint",
          "6. Build the scene"
        ],
        "questions": [
          [
            "Purpose: Which detail makes the throne room imposing?",
            "Emerald flames reflected along the vast marble floor towards the towering throne.",
            "A little picnic basket sat on a lawn.",
            "The palace was a thing.",
            "Scale, material and unusual light establish power."
          ],
          [
            "Selection: Which sound reinforces the threat?",
            "The throne's machinery clanked beneath the dais.",
            "A cheerful ice-cream truck played a tune outside another house.",
            "A friendly bird sang in a distant garden.",
            "The mechanical sound belongs to the threatening throne."
          ],
          [
            "Viewpoint: Which observation avoids claiming Granny can read Doompickle's mind?",
            "His fist tightened around the armrest.",
            "She knew every thought he had ever had.",
            "She could see his exact emotions through the wall.",
            "The physical gesture is observable; its meaning can be inferred."
          ],
          [
            "Character: Which response suggests Granny's determination?",
            "She straightened her back and met his gaze.",
            "She abandoned her goal without trying.",
            "She forgot why she was there.",
            "Her posture and gaze suggest resolve."
          ],
          [
            "Restraint: Which detail is least useful while Granny confronts the commander?",
            "The flavour of an unrelated mint she ate yesterday.",
            "The machinery clanking beneath the throne.",
            "The cold marble beneath her boots.",
            "The mint does not contribute to this confrontation."
          ],
          [
            "Open with an imposing sensory image.",
            "Emerald flames reflected across the marble floor as the throne's machinery clanked.",
            "The palace was very very big and scary.",
            "A sunny playground appeared in an unrelated town.",
            "The connected visual and sound details establish the setting."
          ],
          [
            "Conclude by showing Granny's response to the intimidation.",
            "Granny planted her boots on the cold marble, straightened her back and faced the commander.",
            "Granny tasted a lolly in another scene.",
            "Granny was determined and really very determined.",
            "The physical stance expresses resolve."
          ]
        ]
      }
    ]
  }
];
  const cfg=global.DIALOGUE_BUDGET||{perClear:14,cleanBonus:4,wrongPenalty:6,floor:40,cap:92,paragon:100};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const missions=packs.map(m=>({...m,strand:'sense',strandName:'Sense Forge',reward:'sense',sets:m.sets.map(q=>{
    const items=q.questions.map(([label,c,a,b,hint])=>({label,options:[c,a,b],correct:0,hint}));
    return {...q,groups:items.slice(0,5).map(c=>[c]).concat([items.slice(5)]),edits:items.slice(5),original:['',''],paragraph:a=>a.filter(Boolean).join(' ')};
  })}));
  missions.forEach(m=>global.SLICE_MISSIONS[m.id]=m);
  const getSet=s=>global.SLICE_MISSIONS[s.missionId].sets[s.screenIndex];
  const blocks=q=>q.groups;
  function reset(s){const q=getSet(s);s.answers=blocks(q).map((b,i)=>b.map(()=>null));s.orders=blocks(q).map(b=>b.map(c=>shuffle(c.options.map((_,j)=>j))));s.hints=blocks(q).map(b=>b.map(()=>false));s.results=Array(6).fill(null);s.screenPassed=false;s.screenHadWrong=false;}
  function startSession(m=missions[0]){const s={missionId:m.id,rewardId:'sense',screenIndex:0,cleared:0,bank:0,budget:0,wrongChecks:0,firstTryFail:false,paragon:false,done:false};reset(s);return s;}
  function ready(s,i){return s.answers[i].every(v=>v!==null);}
  function check(s,i){const q=getSet(s),a=s.answers[i];return blocks(q)[i].every((c,j)=>a[j]===c.correct);}
  function checkSet(s){if(s.screenPassed)return 'passed';if(!s.answers.every((_,i)=>ready(s,i)))return 'incomplete';s.results=s.answers.map((_,i)=>check(s,i));if(!s.results.every(Boolean)){blocks(getSet(s)).forEach((b,i)=>b.forEach((c,j)=>{if(s.answers[i][j]!==c.correct)s.hints[i][j]=true;}));s.wrongChecks++;s.firstTryFail=true;s.screenHadWrong=true;s.bank=Math.max(0,s.bank-cfg.wrongPenalty);return 'retry';}s.screenPassed=true;s.cleared++;s.lastGain=cfg.perClear+(s.screenHadWrong?0:cfg.cleanBonus);s.bank+=s.lastGain;s.paragon=s.cleared===6&&!s.firstTryFail;s.budget=s.cleared===6?(s.paragon?cfg.paragon:Math.max(cfg.floor,Math.min(cfg.cap,s.bank))):s.bank;return 'passed';}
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
    function paintHeader(){header.innerHTML='';if(opts.onHome)header.appendChild(forgeHomeRow(opts.onHome));const top=el('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'}},el('div',{class:'slice-kicker'},'Sense Forge · '+m.title));
      const hud=el('div',{class:'forge-hud',style:{position:'static',width:'auto',maxWidth:'100%'}});
      [['coins','Coins',s.cleared===6?s.budget:s.bank],['chats','Sets',s.cleared+' / 6'],['paragon','Paragon',s.firstTryFail?'OFF':'ON']].forEach(([file,label,value])=>hud.appendChild(el('div',{class:'forge-hud-card is-'+(file==='paragon'?'para '+(s.firstTryFail?'is-broken':'is-live'):file)},el('div',{class:'forge-hud-ico'},el('img',{src:'ui/hud/'+file+'.png',alt:''})),el('div',{class:'forge-hud-body'},el('div',{class:'forge-hud-label'},label),el('div',{class:'forge-hud-num'},String(value))))));
      top.appendChild(hud);header.appendChild(top);header.appendChild(el('h2',{class:'slice-title',style:{paddingRight:'0',minHeight:'0',fontSize:'24px'}},q.title));header.appendChild(el('p',{class:'slice-opener'},q.brief));header.appendChild(el('div',{class:'slice-status'},'Set '+(s.screenIndex+1)+' of 6 · '+s.results.filter(Boolean).length+' / 6 activities correct'));}
    function paint(i){const p=panels[i],a=s.answers[i],locked=s.results[i]===true,wrong=s.results[i]===false;p.innerHTML='';p.style.borderColor=locked?'#4ade80':wrong?'#ff5a7a':'';p.appendChild(el('div',{class:'forge-turn-speaker'},titles[i]+(locked?' ✓':'')));
      const changed=fn=>{fn();s.results[i]=null;paint(i);};
      const button=(label,selected,correct,fn)=>el('button',{type:'button',class:'forge-opt'+(selected?' selected':'')+((locked||wrong)&&selected?(correct?' correct':' wrong'):''),'aria-pressed':String(selected),disabled:locked,onclick:()=>changed(fn)},label);
      if(i===5)p.appendChild(el('p',{class:'slice-opener'},'Build a connected paragraph that matches the scene. You do not need to use every sense; choose details that serve the purpose.'));
      blocks(q)[i].forEach((c,j)=>{p.appendChild(el('p',{style:{margin:'6px 0 4px'}},c.label));const row=el('div',{class:'forge-opts',style:{marginBottom:'6px'}});s.orders[i][j].forEach(k=>row.appendChild(button(c.options[k],a[j]===k,k===c.correct,()=>a[j]=k)));p.appendChild(row);if(s.hints[i][j])p.appendChild(el('p',{class:'slice-opener',style:{color:'#ffe2a0',margin:'4px 0 10px'},role:'status'},'Granny’s tip: '+c.hint));});
      if(i===5){p.appendChild(el('div',{class:'forge-turn-speaker'},'Your descriptive paragraph'));p.appendChild(el('div',{class:'forge-live',style:{minHeight:'45px',lineHeight:'1.5',color:'#fff4e8'},role:'status','aria-live':'polite'},paragraph(s)||'Your scene appears here…'));}
      if(wrong)p.appendChild(el('p',{style:{color:'#ff8fa3',margin:'4px 0'}},'Review the red choices and Granny’s tips.'));}
    function submit(){if(celebrating||s.done)return;if(s.screenPassed){if(nextSet(s)){render(root,opts);root.scrollIntoView({block:'start'});}else{s.done=true;opts.onComplete(s);}return;}
      const result=checkSet(s);if(result==='incomplete'){feedback.textContent='Finish all six activities first.';panels[s.answers.findIndex((_,i)=>!ready(s,i))].scrollIntoView({block:'center',behavior:'smooth'});return;}
      paintHeader();panels.forEach((_,i)=>paint(i));feedback.style.color=result==='passed'?'#9dffc0':'#ff8fa3';feedback.textContent=result==='passed'?'Set cleared! +'+s.lastGain+' coins.':'Correct activities are locked. Fix the red activities.';
      if(result==='passed'){action.textContent=s.cleared===6?'Claim reward →':'Next set →';action.classList.add('forge-btn-pulse');celebrating=true;action.disabled=true;try{if(typeof confetti==='function')confetti(!s.firstTryFail?4200:2800,!s.firstTryFail?160:90);}catch(_){}if(typeof toast==='function')toast(!s.firstTryFail?'Paragon streak!':'Set cleared!',!s.firstTryFail?'💎':'🎉');setTimeout(()=>{celebrating=false;action.disabled=false;},!s.firstTryFail?2800:2300);}
      else panels[s.results.indexOf(false)].scrollIntoView({block:'center',behavior:'smooth'});}
    paintHeader();panels.forEach((_,i)=>paint(i));
  }
  global.ForgeSense={missions,startSession,checkSet,nextSet,check,paragraph,render,getSet,blocks};
})(window);
