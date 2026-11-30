/* Sentence Forge: Fantasy and Horror story pack. */
const EXTRA_STORIES = [
  {
    "id": "dragon-hatch",
    "topic": "fantasy",
    "level": 1,
    "title": "The Dragon Egg",
    "context": "A girl discovers a warm egg glowing under the roots of an old oak.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Mira and the light in the past tense.",
            "options": [
              {
                "text": "Mira noticed a faint pulse of light beneath the oak roots.",
                "correct": true
              },
              {
                "text": "Mira noticing a faint pulse of light beneath the oak roots.",
                "why": "Noticed is a precise, valid past-tense verb."
              },
              {
                "text": "Mira notice a faint pulse of light beneath the oak roots.",
                "why": "Noticed is a precise, valid past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a pronoun that clearly refers to Mira.",
            "options": [
              {
                "text": "She knelt and brushed the damp leaves aside.",
                "correct": true
              },
              {
                "text": "They knelt and brushed the damp leaves aside.",
                "why": "She refers to Mira; knelt and brushed are past tense."
              },
              {
                "text": "She kneel and brushed the damp leaves aside.",
                "why": "She refers to Mira; knelt and brushed are past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening phrase to the egg.",
            "options": [
              {
                "text": "Nestled in the hollow, an egg glowed with veins of gold.",
                "correct": true
              },
              {
                "text": "Nestled in the hollow, Mira brushed the leaves away.",
                "why": "The egg is nestled in the hollow."
              },
              {
                "text": "Nestled in the hollow, the oak grew tall.",
                "why": "The egg is nestled in the hollow."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a complete sentence showing the first crack.",
            "options": [
              {
                "text": "Mira felt the warm shell crack against her palms.",
                "correct": true
              },
              {
                "text": "Mira feeling the warm shell crack against her palms.",
                "why": "Felt is a valid finite verb for physical sensation."
              },
              {
                "text": "Mira feel the warm shell crack against her palms.",
                "why": "Felt is a valid finite verb for physical sensation."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use parallel actions to describe the dragon.",
            "options": [
              {
                "text": "A tiny dragon unfurled its wings and blinked at her.",
                "correct": true
              },
              {
                "text": "A tiny dragon unfurled its wings and blinking at her.",
                "why": "Unfurled and blinked are parallel past-tense verbs."
              },
              {
                "text": "A tiny dragon unfurl its wings and blinked at her.",
                "why": "Unfurled and blinked are parallel past-tense verbs."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "spellbook-shop",
    "topic": "fantasy",
    "level": 1,
    "title": "The Spellbook Shop",
    "context": "A nervous apprentice buys her first real spellbook from a crooked little shop.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the introductory detail to Lena.",
            "options": [
              {
                "text": "With her last silver coin in her fist, Lena pushed open the shop door.",
                "correct": true
              },
              {
                "text": "With her last silver coin in her fist, the shop door opened.",
                "why": "Lena holds the coin."
              },
              {
                "text": "With her last silver coin in her fist, the books leaned.",
                "why": "Lena holds the coin."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a complete sentence with a concrete image.",
            "options": [
              {
                "text": "Dusty stacks of books leaned over the aisles like sleeping giants.",
                "correct": true
              },
              {
                "text": "Dusty stacks of books leaning over the aisles like sleeping giants.",
                "why": "Stacks is plural and leaned is past tense."
              },
              {
                "text": "Dusty stacks of books leans over the aisles.",
                "why": "Stacks is plural and leaned is past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use correct punctuation for a question followed by a tag.",
            "options": [
              {
                "text": "“First spell, little spark?” a voice asked.",
                "correct": true
              },
              {
                "text": "“First spell, little spark?”, a voice asked.",
                "why": "The question mark is inside the speech marks, without an extra comma."
              },
              {
                "text": "“First spell, little spark”? a voice asked.",
                "why": "The question mark is inside the speech marks, without an extra comma."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep the action in the past tense.",
            "options": [
              {
                "text": "Lena slid a thin green book from the beginners' shelf.",
                "correct": true
              },
              {
                "text": "Lena slides a thin green book from the beginners' shelf.",
                "why": "Slid maintains past tense."
              },
              {
                "text": "Lena sliding a thin green book from the beginners' shelf.",
                "why": "Slid maintains past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect the touch to the magical reaction.",
            "options": [
              {
                "text": "When she touched the cover, silver letters formed her name.",
                "correct": true
              },
              {
                "text": "When she touched the cover.",
                "why": "The when clause connects the two events."
              },
              {
                "text": "She touched the cover, silver letters formed her name.",
                "why": "The when clause connects the two events."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "enchanted-bridge",
    "topic": "fantasy",
    "level": 2,
    "title": "The Enchanted Bridge",
    "context": "A knight must cross a bridge guarded by a creature who speaks in riddles.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete main clause after the opening phrase.",
            "options": [
              {
                "text": "As mist curled off the river, Sir Rowan stopped before the rope bridge.",
                "correct": true
              },
              {
                "text": "As mist curled off the river.",
                "why": "The as clause needs a main clause; stopped is accurate."
              },
              {
                "text": "As mist curled off the river, stopping before the rope bridge.",
                "why": "The as clause needs a main clause; stopped is accurate."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a modifier that describes the creature.",
            "options": [
              {
                "text": "Blocking the far side, a winged creature emerged from the mist.",
                "correct": true
              },
              {
                "text": "Blocking the far side, Sir Rowan watched the creature from the near bank.",
                "why": "The creature blocks the far side."
              },
              {
                "text": "Blocking the far side, the mist curled.",
                "why": "The creature blocks the far side."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a comma after the reporting clause before the spoken words.",
            "options": [
              {
                "text": "Rowan called, “I seek the Crystal Vale.”",
                "correct": true
              },
              {
                "text": "Rowan called “I seek the Crystal Vale.”",
                "why": "The reporting clause takes a comma and the spoken statement ends inside the marks."
              },
              {
                "text": "Rowan called, “I seek the Crystal Vale”.",
                "why": "The reporting clause takes a comma and the spoken statement ends inside the marks."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Separate the creature's action from the bridge's response and speech.",
            "options": [
              {
                "text": "The creature tapped the rope. The bridge fell still. “Answer truly, or fall.”",
                "correct": true
              },
              {
                "text": "The creature tapped the rope, the bridge fell still, and whispered, “Answer truly, or fall.”",
                "why": "The separate sentences avoid a comma splice and make the action clear."
              },
              {
                "text": "The creature tapped the rope the bridge fell still.",
                "why": "The separate sentences avoid a comma splice and make the action clear."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time clause to connect the answer to the reward.",
            "options": [
              {
                "text": "When Rowan gave the correct answer, the bridge blazed with starlight.",
                "correct": true
              },
              {
                "text": "When Rowan gave the correct answer.",
                "why": "When establishes the connection and needs a main clause."
              },
              {
                "text": "Rowan gave the correct answer, the bridge blazed with starlight.",
                "why": "When establishes the connection and needs a main clause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wizard-trial",
    "topic": "fantasy",
    "level": 2,
    "title": "The Wizard's Trial",
    "context": "An apprentice faces three magical doors in the tower of the High Wizard.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use correct agreement for three doors.",
            "options": [
              {
                "text": "Three doors stood at the top of the spiral stairs.",
                "correct": true
              },
              {
                "text": "Three doors stands at the top of the spiral stairs.",
                "why": "Stood is a finite past-tense verb with a plural subject."
              },
              {
                "text": "Three doors standing at the top of the spiral stairs.",
                "why": "Stood is a finite past-tense verb with a plural subject."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce the wizard's instruction with correct punctuation.",
            "options": [
              {
                "text": "The High Wizard called, “Choose the door that chooses you.”",
                "correct": true
              },
              {
                "text": "The High Wizard called “Choose the door that chooses you.”",
                "why": "Use a comma after the introductory tag."
              },
              {
                "text": "The High Wizard called, “Choose the door that chooses you”.",
                "why": "Use a comma after the introductory tag."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to distinguish the doors.",
            "options": [
              {
                "text": "The middle door felt warm, while the other two were icy cold.",
                "correct": true
              },
              {
                "text": "The middle door felt warm, the other two were icy cold.",
                "why": "While introduces a dependent contrast clause."
              },
              {
                "text": "The middle door feeling warm while the other two were cold.",
                "why": "While introduces a dependent contrast clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the opening of the door to its effect.",
            "options": [
              {
                "text": "When Kai turned the handle, a gust smelling of rain swept through the room.",
                "correct": true
              },
              {
                "text": "When Kai turned the handle.",
                "why": "The when clause establishes the timing."
              },
              {
                "text": "Kai turned the handle, a gust swept through the room.",
                "why": "The when clause establishes the timing."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose dialogue with a separate action beat.",
            "options": [
              {
                "text": "The wizard pinned a silver badge to Kai's chest. “Apprentice no more.”",
                "correct": true
              },
              {
                "text": "The wizard pinned a silver badge to Kai's chest, “Apprentice no more.”",
                "why": "Pinning is an action, not a speech tag."
              },
              {
                "text": "“Apprentice no more,” the wizard pinned a silver badge.",
                "why": "Pinning is an action, not a speech tag."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "crown-of-stars",
    "topic": "fantasy",
    "level": 3,
    "title": "The Crown of Stars",
    "context": "A sky-pirate captain races the moon to claim a crown woven from fallen stars.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the sailing action to the captain.",
            "options": [
              {
                "text": "As the eclipse darkened the horizon, Captain Vesper hauled the sky-sail tight.",
                "correct": true
              },
              {
                "text": "As the eclipse darkened the horizon.",
                "why": "The as clause needs a finite main clause."
              },
              {
                "text": "As the eclipse darkened the horizon, hauling the sky-sail tight.",
                "why": "The as clause needs a finite main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish the crown's position relative to Vesper.",
            "options": [
              {
                "text": "Above the cloud sea, the crown drifted just beyond her grappling hook's reach.",
                "correct": true
              },
              {
                "text": "Above the cloud sea, the crown was already safely in her hands.",
                "why": "The position introduces the obstacle."
              },
              {
                "text": "Above the cloud sea, the crown drifting beyond her reach.",
                "why": "The position introduces the obstacle."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening phrase to the person moving.",
            "options": [
              {
                "text": "Teeth bared against the wind, Vesper scrambled along the bow rope.",
                "correct": true
              },
              {
                "text": "Teeth bared against the wind, the bow rope swung.",
                "why": "Vesper bears her teeth, not the rope or boots."
              },
              {
                "text": "Teeth bared against the wind, her boots sparked.",
                "why": "Vesper bears her teeth, not the rope or boots."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a simile to convey the magical effect without claiming a literal bell.",
            "options": [
              {
                "text": "Her fingers closed around the crown, and the night shuddered like a struck bell.",
                "correct": true
              },
              {
                "text": "Her fingers closed around the crown, the night shuddered like a struck bell.",
                "why": "And joins the clauses; like introduces a comparison."
              },
              {
                "text": "Her fingers closing around the crown and the night shuddering.",
                "why": "And joins the clauses; like introduces a comparison."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "End with the eclipse lifting and the crew's reaction.",
            "options": [
              {
                "text": "When the eclipse broke, her crew cheered as she raised the blazing crown.",
                "correct": true
              },
              {
                "text": "When the eclipse broke.",
                "why": "The time clause links the resolution to the celebration."
              },
              {
                "text": "Her crew cheered, she raised the blazing crown.",
                "why": "The time clause links the resolution to the celebration."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "dragon-oath",
    "topic": "fantasy",
    "level": 3,
    "title": "The Dragon's Oath",
    "context": "A rider and her dragon must seal a bond before the volcano wakes.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Ryn and the volcano's warning signs.",
            "options": [
              {
                "text": "As ash drifted from the sky, Ryn climbed towards the smoking crater.",
                "correct": true
              },
              {
                "text": "As ash drifted from the sky.",
                "why": "The dependent clause needs a main clause."
              },
              {
                "text": "As ash drifted from the sky, climbing towards the smoking crater.",
                "why": "The dependent clause needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a description that conveys heat and the dragon's appearance.",
            "options": [
              {
                "text": "The dragon landed beside her, its dark scales shimmering in the heat.",
                "correct": true
              },
              {
                "text": "The dragon landed beside her, its scales shimmered in the heat.",
                "why": "The phrase its dark scales shimmering adds detail without a second finite clause."
              },
              {
                "text": "The dragon landing beside her, its scales shimmering.",
                "why": "The phrase its dark scales shimmering adds detail without a second finite clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show Ryn's deliberate, non-injurious oath gesture.",
            "options": [
              {
                "text": "Ryn placed her hand over her heart and spoke the ancient vow.",
                "correct": true
              },
              {
                "text": "Ryn placed her hand over her heart and speaking the ancient vow.",
                "why": "Placed and spoke are parallel past-tense verbs."
              },
              {
                "text": "Ryn placing her hand over her heart and speaking the ancient vow.",
                "why": "Placed and spoke are parallel past-tense verbs."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use two main clauses joined by a conjunction.",
            "options": [
              {
                "text": "The dragon bowed its head, and a ring of harmless golden light formed around them.",
                "correct": true
              },
              {
                "text": "The dragon bowed its head, a ring of golden light formed around them.",
                "why": "And joins two complete main clauses."
              },
              {
                "text": "The dragon bowing its head and golden light forming.",
                "why": "And joins two complete main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect the renewed danger to their escape.",
            "options": [
              {
                "text": "When the volcano rumbled, Ryn and her dragon rose above the ridge together.",
                "correct": true
              },
              {
                "text": "When the volcano rumbled.",
                "why": "The dependent clause establishes when they escape."
              },
              {
                "text": "The volcano rumbled, Ryn and her dragon rose above the ridge together.",
                "why": "The dependent clause establishes when they escape."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "attic-whisper",
    "topic": "horror",
    "level": 1,
    "title": "The Attic Whisper",
    "context": "A child hears something breathing in the attic on a stormy night.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete sentence to introduce the unsettling sound.",
            "options": [
              {
                "text": "Ellis heard a slow scratching sound when the power failed.",
                "correct": true
              },
              {
                "text": "Ellis hearing a slow scratching sound when the power failed.",
                "why": "Heard is a finite past-tense verb."
              },
              {
                "text": "Ellis hear a slow scratching sound when the power failed.",
                "why": "Heard is a finite past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening action to Ellis.",
            "options": [
              {
                "text": "Clutching a torch, Ellis climbed the attic ladder.",
                "correct": true
              },
              {
                "text": "Clutching a torch, the attic ladder creaked.",
                "why": "Ellis is holding the torch."
              },
              {
                "text": "Clutching a torch, the light flickered.",
                "why": "Ellis is holding the torch."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a description that preserves uncertainty.",
            "options": [
              {
                "text": "A covered heap seemed to shift in the dim light.",
                "correct": true
              },
              {
                "text": "A covered heap definitely contained a monster that Ellis could not see.",
                "why": "Seemed preserves what Ellis can observe."
              },
              {
                "text": "A covered heap seeming to shift in the dim light.",
                "why": "Seemed preserves what Ellis can observe."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect his action to the unexpected discovery.",
            "options": [
              {
                "text": "He pulled the sheet away and found only his winter coat.",
                "correct": true
              },
              {
                "text": "He pulled the sheet away, he found only his winter coat.",
                "why": "And joins the actions of the same subject."
              },
              {
                "text": "He pulling the sheet away and finding his winter coat.",
                "why": "And joins the actions of the same subject."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose an ending that preserves the unanswered question.",
            "options": [
              {
                "text": "A whisper from the open trapdoor spoke his name.",
                "correct": true
              },
              {
                "text": "A whisper from the open trapdoor speaking his name.",
                "why": "Spoke completes the sentence and leaves the speaker unknown."
              },
              {
                "text": "A whisper from the open trapdoor speak his name.",
                "why": "Spoke completes the sentence and leaves the speaker unknown."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "bus-stop-shadow",
    "topic": "horror",
    "level": 1,
    "title": "The Bus Stop Shadow",
    "context": "Waiting alone after dark, a girl notices her shadow is one step behind.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Priya and the setting using past tense.",
            "options": [
              {
                "text": "Priya waited beneath the flickering streetlamp for the late bus.",
                "correct": true
              },
              {
                "text": "Priya waiting beneath the flickering streetlamp for the late bus.",
                "why": "Waited completes the sentence."
              },
              {
                "text": "Priya wait beneath the flickering streetlamp for the late bus.",
                "why": "Waited completes the sentence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time clause to introduce the impossible observation.",
            "options": [
              {
                "text": "When Priya glanced down, her shadow lagged one step behind.",
                "correct": true
              },
              {
                "text": "When Priya glanced down.",
                "why": "When connects the action and observation."
              },
              {
                "text": "Priya glanced down, her shadow lagged one step behind.",
                "why": "When connects the action and observation."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show the shadow behaving independently.",
            "options": [
              {
                "text": "Priya lifted one hand, but the shadow lifted both.",
                "correct": true
              },
              {
                "text": "Priya lifted one hand, the shadow lifted both.",
                "why": "But joins the contrasting main clauses."
              },
              {
                "text": "Priya lifting one hand but the shadow lifting both.",
                "why": "But joins the contrasting main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a concrete detail that introduces the approaching bus.",
            "options": [
              {
                "text": "Headlights swept around the corner and lit the shelter.",
                "correct": true
              },
              {
                "text": "Headlights sweeping around the corner and lighting the shelter.",
                "why": "Swept and lit maintain past tense."
              },
              {
                "text": "Headlights sweep around the corner and lit the shelter.",
                "why": "Swept and lit maintain past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Complete the final time clause and maintain the mystery.",
            "options": [
              {
                "text": "As she boarded, Priya saw a second silhouette still waiting at the shelter.",
                "correct": true
              },
              {
                "text": "As she boarded.",
                "why": "The main clause completes the as clause and reveals the anomaly."
              },
              {
                "text": "She boarded, Priya saw a second silhouette at the shelter.",
                "why": "The main clause completes the as clause and reveals the anomaly."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mirror-hall",
    "topic": "horror",
    "level": 2,
    "title": "The Mirror Hall",
    "context": "A museum guard walks a corridor of antique mirrors after closing time.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Marco and the sounds of his movement.",
            "options": [
              {
                "text": "Marco walked through the mirror hall, his keys chiming in the silence.",
                "correct": true
              },
              {
                "text": "Marco walked through the mirror hall, his keys chimed in the silence.",
                "why": "The phrase his keys chiming adds detail without a comma splice."
              },
              {
                "text": "Marco walking through the mirror hall.",
                "why": "The phrase his keys chiming adds detail without a comma splice."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time comparison to show the reflection is delayed.",
            "options": [
              {
                "text": "His reflection waved a second after Marco lowered his hand.",
                "correct": true
              },
              {
                "text": "His reflection copied him perfectly at exactly the same instant.",
                "why": "The delayed wave establishes the anomaly."
              },
              {
                "text": "His reflection waving a second after Marco lowered his hand.",
                "why": "The delayed wave establishes the anomaly."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use correct dialogue punctuation after the action.",
            "options": [
              {
                "text": "Marco marked each mirror and whispered, “Not real.”",
                "correct": true
              },
              {
                "text": "Marco marked each mirror and whispered “Not real.”",
                "why": "A reporting clause before speech takes a comma."
              },
              {
                "text": "Marco marked each mirror and whispered, “Not real”.",
                "why": "A reporting clause before speech takes a comma."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show the mirror contradicting reality.",
            "options": [
              {
                "text": "Marco stood before the last mirror, but it reflected an empty corridor.",
                "correct": true
              },
              {
                "text": "Marco stood before the last mirror, it reflected an empty corridor.",
                "why": "But joins the two main clauses."
              },
              {
                "text": "Marco standing before the last mirror but it reflecting a corridor.",
                "why": "But joins the two main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect his arrival at the exit to the disturbing final image.",
            "options": [
              {
                "text": "When Marco reached the exit, every mirror showed him still walking towards it.",
                "correct": true
              },
              {
                "text": "When Marco reached the exit.",
                "why": "When joins the events in a clear complex sentence."
              },
              {
                "text": "Marco reached the exit, every mirror showed him still walking towards it.",
                "why": "When joins the events in a clear complex sentence."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "basement-steps",
    "topic": "horror",
    "level": 2,
    "title": "The Basement Steps",
    "context": "A girl goes down to reset a tripped fuse and finds wet footprints ascending.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a dependent clause to establish Hana's next action.",
            "options": [
              {
                "text": "When the lights went out, Hana grabbed a torch and headed downstairs.",
                "correct": true
              },
              {
                "text": "When the lights went out.",
                "why": "The dependent clause needs a complete main clause."
              },
              {
                "text": "The lights went out, Hana grabbed a torch and headed downstairs.",
                "why": "The dependent clause needs a complete main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a concrete physical detail that matches the setting.",
            "options": [
              {
                "text": "Halfway down, the cold air stung her cheeks and her torch beam shook.",
                "correct": true
              },
              {
                "text": "Halfway down, the cold air stinging her cheeks and her torch beam shaking.",
                "why": "And joins the main clauses."
              },
              {
                "text": "Halfway down, the cold air stung her cheeks, her torch beam shook.",
                "why": "And joins the main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep the unexplained footprints in Hana's viewpoint.",
            "options": [
              {
                "text": "Wet footprints appeared on the steps ahead of her, one after another.",
                "correct": true
              },
              {
                "text": "Hana knew precisely which invisible creature made the footprints without seeing it.",
                "why": "The visible footprints create mystery without unsupported knowledge."
              },
              {
                "text": "Wet footprints appearing on the steps ahead of her.",
                "why": "The visible footprints create mystery without unsupported knowledge."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a detail that maintains tension above her.",
            "options": [
              {
                "text": "A floorboard groaned overhead, sending dust into the torch beam.",
                "correct": true
              },
              {
                "text": "A floorboard groaned overhead, dust floated into the torch beam.",
                "why": "Sending adds a consequence without a comma splice."
              },
              {
                "text": "A floorboard groaning overhead.",
                "why": "Sending adds a consequence without a comma splice."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time clause and a complete main clause to show the result.",
            "options": [
              {
                "text": "When Hana reached the fuse box, she reset the switch and the lights came on.",
                "correct": true
              },
              {
                "text": "When Hana reached the fuse box.",
                "why": "The when clause connects the events."
              },
              {
                "text": "Hana reached the fuse box, she reset the switch.",
                "why": "The when clause connects the events."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "last-lantern",
    "topic": "horror",
    "level": 3,
    "title": "The Last Lantern",
    "context": "A lantern-bearer must cross a fog-choked village before the lights go out forever.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Marta's goal through a concrete object.",
            "options": [
              {
                "text": "Marta lifted the village's last working lantern as fog swallowed the lane.",
                "correct": true
              },
              {
                "text": "Marta lifting the village's last working lantern as fog swallowed the lane.",
                "why": "The lantern establishes the stakes and the sentence has a main clause."
              },
              {
                "text": "Marta knew exactly what every figure in the fog wanted without evidence.",
                "why": "The lantern establishes the stakes and the sentence has a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use figurative language without making an unsupported literal claim.",
            "options": [
              {
                "text": "Doors clicked shut along the street, as if the village were holding its breath.",
                "correct": true
              },
              {
                "text": "Doors clicked shut along the street because the village literally had lungs.",
                "why": "As if creates a comparison while preserving uncertainty."
              },
              {
                "text": "Doors clicking shut along the street.",
                "why": "As if creates a comparison while preserving uncertainty."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a sentence that stays within Marta's viewpoint.",
            "options": [
              {
                "text": "Shapes gathered in the fog, and Marta could hear scraping on the stones.",
                "correct": true
              },
              {
                "text": "Shapes gathered in the fog, Marta could hear scraping on the stones.",
                "why": "And joins the clauses; the details are observable."
              },
              {
                "text": "Marta knew every hidden figure's thoughts and life story.",
                "why": "And joins the clauses; the details are observable."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the protective action to Marta.",
            "options": [
              {
                "text": "Shielding the flame with her body, Marta ran towards the chapel.",
                "correct": true
              },
              {
                "text": "Shielding the flame with her body, the chapel stood ahead.",
                "why": "Marta shields the flame."
              },
              {
                "text": "Shielding the flame with her body, the fog swirled.",
                "why": "Marta shields the flame."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time clause to connect her arrival to the change outside.",
            "options": [
              {
                "text": "When she burst through the chapel doors, the lantern flared and the fog began to thin.",
                "correct": true
              },
              {
                "text": "When she burst through the chapel doors.",
                "why": "The when clause links the arrival and the changing conditions."
              },
              {
                "text": "She burst through the chapel doors, the lantern flared.",
                "why": "The when clause links the arrival and the changing conditions."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "locked-graveyard",
    "topic": "horror",
    "level": 3,
    "title": "The Locked Graveyard",
    "context": "A boy finds the cemetery gate open on a night it should be sealed.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to establish Felix's decision after curfew.",
            "options": [
              {
                "text": "Although the town bell had rung, Felix followed the strange tune to the cemetery gate.",
                "correct": true
              },
              {
                "text": "Although the town bell had rung.",
                "why": "Although shows his action despite the curfew and needs a main clause."
              },
              {
                "text": "Because the town bell had rung, Felix stayed inside and never went to the gate.",
                "why": "Although shows his action despite the curfew and needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose observable evidence that the gate is no longer secure.",
            "options": [
              {
                "text": "The iron gate stood ajar, its broken lock hanging from a chain.",
                "correct": true
              },
              {
                "text": "The iron gate stood ajar, its broken lock hung from a chain.",
                "why": "The non-finite phrase describes the lock without a comma splice."
              },
              {
                "text": "The iron gate standing ajar, its lock hanging.",
                "why": "The non-finite phrase describes the lock without a comma splice."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show the impossible candles.",
            "options": [
              {
                "text": "Candles flickered between the stones, but none cast a shadow.",
                "correct": true
              },
              {
                "text": "Candles flickered between the stones, none cast a shadow.",
                "why": "But joins the contrasting main clauses."
              },
              {
                "text": "Candles flickering between the stones but none casting a shadow.",
                "why": "But joins the contrasting main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use Australian spelling and a complete sentence to reveal the clue.",
            "options": [
              {
                "text": "Felix recognised his own name on a stone dated tomorrow.",
                "correct": true
              },
              {
                "text": "Felix recognise his own name on a stone dated tomorrow.",
                "why": "Recognised is the Australian spelling and a finite past-tense verb."
              },
              {
                "text": "Felix recognising his own name on a stone dated tomorrow.",
                "why": "Recognised is the Australian spelling and a finite past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "End with two connected events and an unresolved mystery.",
            "options": [
              {
                "text": "Felix stumbled into the street, and the gate clicked shut behind him.",
                "correct": true
              },
              {
                "text": "Felix stumbled into the street, the gate clicked shut behind him.",
                "why": "And connects the events without a comma splice."
              },
              {
                "text": "Felix stumbling into the street and the gate clicking shut.",
                "why": "And connects the events without a comma splice."
              }
            ]
          }
        ]
      }
    ]
  }
];
if (typeof STORIES !== 'undefined' && Array.isArray(STORIES)) STORIES.push(...EXTRA_STORIES);
