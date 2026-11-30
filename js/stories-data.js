/* Sentence Forge: authored five-sentence paragraphs with explicit writing goals.
 * Levels 1–3 progress from sentence basics to clause control and narrative craft.
 * Each sentence has one clearly specified choice, followed by typing practice. */
const TOPICS = [
  {
    "id": "sport",
    "name": "Sport",
    "emoji": "⚽"
  },
  {
    "id": "adventure",
    "name": "Adventure",
    "emoji": "🗺️"
  },
  {
    "id": "mystery",
    "name": "Mystery",
    "emoji": "🔍"
  },
  {
    "id": "scifi",
    "name": "Sci-Fi",
    "emoji": "🚀"
  },
  {
    "id": "fantasy",
    "name": "Fantasy",
    "emoji": "🐉"
  },
  {
    "id": "horror",
    "name": "Horror",
    "emoji": "🦇"
  }
];
const STORIES = [
  {
    "id": "final-shot",
    "topic": "sport",
    "level": 1,
    "title": "The Final Shot",
    "context": "Final seconds of the basketball championship — one shot to win.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Name the player and use a complete past-tense sentence.",
            "options": [
              {
                "text": "Marcus clutched the basketball as the final buzzer drew closer.",
                "correct": true
              },
              {
                "text": "Marcus clutching the basketball as the final buzzer drew closer.",
                "why": "The main clause needs a finite past-tense verb."
              },
              {
                "text": "Marcus clutch the basketball as the final buzzer drew closer.",
                "why": "The main clause needs a finite past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a pronoun that clearly refers to Marcus.",
            "options": [
              {
                "text": "He scanned the defenders for an opening.",
                "correct": true
              },
              {
                "text": "They scanned the defenders for an opening.",
                "why": "He refers back to the named player."
              },
              {
                "text": "She scanned the defenders for an opening.",
                "why": "He refers back to the named player."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show a quick movement to the left.",
            "options": [
              {
                "text": "Marcus darted left and launched a shot.",
                "correct": true
              },
              {
                "text": "Marcus wandered left and launched a shot.",
                "why": "Darted conveys rapid movement."
              },
              {
                "text": "Marcus stood still and launched a shot.",
                "why": "Darted conveys rapid movement."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the complete sentence describing the ball's flight.",
            "options": [
              {
                "text": "The ball brushed the rim before dropping through the net.",
                "correct": true
              },
              {
                "text": "The ball brushing the rim before dropping through the net.",
                "why": "A complete sentence needs a main clause."
              },
              {
                "text": "Before the ball dropped through the net.",
                "why": "A complete sentence needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the result to the crowd's reaction.",
            "options": [
              {
                "text": "When the ball dropped through the hoop, the crowd roared.",
                "correct": true
              },
              {
                "text": "When the ball dropped through the hoop.",
                "why": "The when clause needs a main clause; a comma alone cannot join two main clauses."
              },
              {
                "text": "The ball dropped through the hoop, the crowd roared.",
                "why": "The when clause needs a main clause; a comma alone cannot join two main clauses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wipeout",
    "topic": "sport",
    "level": 1,
    "title": "The Wipeout",
    "context": "A young surfer paddles out into a huge swell.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Kai and the approaching wave in the past tense.",
            "options": [
              {
                "text": "Kai paddled towards the towering wave.",
                "correct": true
              },
              {
                "text": "Kai paddling towards the towering wave.",
                "why": "Use the past-tense verb paddled."
              },
              {
                "text": "Kai paddle towards the towering wave.",
                "why": "Use the past-tense verb paddled."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Describe the board shaking under his feet.",
            "options": [
              {
                "text": "The board shuddered beneath his feet.",
                "correct": true
              },
              {
                "text": "The board floated motionless beneath his feet.",
                "why": "Shuddered describes shaking."
              },
              {
                "text": "The board vanished beneath his feet.",
                "why": "Shuddered describes shaking."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Begin with a time phrase and punctuate it clearly.",
            "options": [
              {
                "text": "For a moment, Kai balanced at the crest.",
                "correct": true
              },
              {
                "text": "For a moment Kai balancing at the crest.",
                "why": "The main clause has a subject and a past-tense verb."
              },
              {
                "text": "For a moment, Kai balance at the crest.",
                "why": "The main clause has a subject and a past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show what happened next using a complete sentence.",
            "options": [
              {
                "text": "Then the wave crashed over him.",
                "correct": true
              },
              {
                "text": "Then the wave crashing over him.",
                "why": "Crashed is the finite past-tense verb."
              },
              {
                "text": "Then the wave crash over him.",
                "why": "Crashed is the finite past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Make clear that Kai surfaced and laughed.",
            "options": [
              {
                "text": "When Kai surfaced, he gasped and laughed.",
                "correct": true
              },
              {
                "text": "When Kai surfaced.",
                "why": "The when clause is completed by the main clause."
              },
              {
                "text": "Kai surfaced, he gasped and laughed.",
                "why": "The when clause is completed by the main clause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "tackle",
    "topic": "sport",
    "level": 2,
    "title": "The Tackle",
    "context": "The defender has one last chance to save the match.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Complete the opening dependent clause.",
            "options": [
              {
                "text": "As the striker bore down on the goal, Jordan sprinted after him.",
                "correct": true
              },
              {
                "text": "As the striker bore down on the goal.",
                "why": "A dependent as clause needs a main clause."
              },
              {
                "text": "As the striker bore down on the goal, sprinting after him.",
                "why": "A dependent as clause needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a sentence with a clear subject for both actions.",
            "options": [
              {
                "text": "Jordan closed the gap and felt his lungs burning.",
                "correct": true
              },
              {
                "text": "Closing the gap, Jordan's lungs burned.",
                "why": "Jordan is the person running; his lungs cannot close the gap."
              },
              {
                "text": "Jordan's lungs closed the gap and burned.",
                "why": "Jordan is the person running; his lungs cannot close the gap."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use the conjunction to show that both actions belong to Jordan.",
            "options": [
              {
                "text": "He lunged sideways and clipped the ball away from the goal.",
                "correct": true
              },
              {
                "text": "He lunged sideways but because clipped the ball away.",
                "why": "And can join two verbs sharing a subject."
              },
              {
                "text": "He lunged sideways, he clipped the ball away.",
                "why": "And can join two verbs sharing a subject."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Repair the comma splice using two sentences.",
            "options": [
              {
                "text": "Jordan skidded across the grass. His shoulder struck the post.",
                "correct": true
              },
              {
                "text": "Jordan skidded across the grass, his shoulder struck the post.",
                "why": "Separate two independent clauses with a full stop."
              },
              {
                "text": "Jordan skidded across the grass his shoulder struck the post.",
                "why": "Separate two independent clauses with a full stop."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show that he celebrates despite the pain.",
            "options": [
              {
                "text": "Although his shoulder ached, Jordan raised a fist when the final whistle blew.",
                "correct": true
              },
              {
                "text": "Because his shoulder ached, Jordan abandoned the match before the whistle.",
                "why": "Although introduces a contrast and needs a main clause."
              },
              {
                "text": "Although his shoulder ached.",
                "why": "Although introduces a contrast and needs a main clause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sprint",
    "topic": "sport",
    "level": 2,
    "title": "The Sprint",
    "context": "A late comeback in the 100-metre final.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the introductory description to the runner.",
            "options": [
              {
                "text": "Crouched in the starting blocks, Tia waited for the gun.",
                "correct": true
              },
              {
                "text": "Crouched in the starting blocks, the gun sounded.",
                "why": "Tia is the one crouching, so name her immediately after the opener."
              },
              {
                "text": "Crouched in the starting blocks, the track felt rough.",
                "why": "Tia is the one crouching, so name her immediately after the opener."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the start signal to Tia's response.",
            "options": [
              {
                "text": "When the starter's gun cracked, Tia burst from the blocks.",
                "correct": true
              },
              {
                "text": "When the starter's gun cracked.",
                "why": "When makes the first clause dependent; complete it with a main clause."
              },
              {
                "text": "The starter's gun cracked, Tia burst from the blocks.",
                "why": "When makes the first clause dependent; complete it with a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a clear comparison to describe the other runner gaining on Tia.",
            "options": [
              {
                "text": "Halfway down the track, the leader drew level with Tia.",
                "correct": true
              },
              {
                "text": "Halfway down the track, Tia drew level with herself.",
                "why": "Drew level describes the runners reaching the same position."
              },
              {
                "text": "Halfway down the track, the leader was miles behind Tia.",
                "why": "Drew level describes the runners reaching the same position."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the modifier that describes Tia rather than the finish line.",
            "options": [
              {
                "text": "Driving her arms like pistons, Tia pulled ahead.",
                "correct": true
              },
              {
                "text": "Driving her arms like pistons, the finish line approached.",
                "why": "Tia is driving her arms; the modifier must attach to her."
              },
              {
                "text": "Driving her arms like pistons, the crowd roared.",
                "why": "Tia is driving her arms; the modifier must attach to her."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a dependent clause to connect victory to celebration.",
            "options": [
              {
                "text": "As Tia broke the tape, the crowd roared and she laughed.",
                "correct": true
              },
              {
                "text": "As Tia broke the tape.",
                "why": "The as clause connects the events without a comma splice."
              },
              {
                "text": "Tia broke the tape, the crowd roared and she laughed.",
                "why": "The as clause connects the events without a comma splice."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "last-wicket",
    "topic": "sport",
    "level": 3,
    "title": "The Last Wicket",
    "context": "A cricket final — one ball, one wicket, to win.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the opening that establishes Sam's specific goal.",
            "options": [
              {
                "text": "Sam rubbed the red ball against his thigh and studied a crack just outside off stump.",
                "correct": true
              },
              {
                "text": "Sam rubbed the ball and thought about unrelated holidays.",
                "why": "The crack gives the bowler a specific target and establishes the stakes."
              },
              {
                "text": "Sam had already won before he planned the delivery.",
                "why": "The crack gives the bowler a specific target and establishes the stakes."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a brief sentence that slows the action before the delivery.",
            "options": [
              {
                "text": "The crowd fell silent.",
                "correct": true
              },
              {
                "text": "The crowd was very very extremely quiet and silent.",
                "why": "A short sentence creates a pause before the decisive action."
              },
              {
                "text": "The crowd had been a group of people who watched cricket.",
                "why": "A short sentence creates a pause before the decisive action."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a participial opener whose subject is the person running.",
            "options": [
              {
                "text": "Pounding towards the crease, Sam whipped his arm over and released the ball.",
                "correct": true
              },
              {
                "text": "Pounding towards the crease, the ball left Sam's hand.",
                "why": "Sam is running towards the crease."
              },
              {
                "text": "Pounding towards the crease, the crowd watched Sam.",
                "why": "Sam is running towards the crease."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show the ball changing direction after landing.",
            "options": [
              {
                "text": "The ball jagged back off the seam and clipped the off bail into the air.",
                "correct": true
              },
              {
                "text": "The ball drifted away from the stumps and missed them completely.",
                "why": "The compound predicate links the delivery and its effect."
              },
              {
                "text": "The ball jagged back, the bail flew into the air.",
                "why": "The compound predicate links the delivery and its effect."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use two complete sentences to contrast silence and celebration.",
            "options": [
              {
                "text": "For one second, the stadium was silent. Then Sam's teammates rushed towards him.",
                "correct": true
              },
              {
                "text": "For one second, the stadium was silent, then Sam's teammates rushed towards him.",
                "why": "A full stop creates a decisive pause and avoids a comma splice."
              },
              {
                "text": "For one second, the stadium was silent then rushing towards him.",
                "why": "A full stop creates a decisive pause and avoids a comma splice."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "overtime-goal",
    "topic": "sport",
    "level": 3,
    "title": "The Overtime Goal",
    "context": "Sudden-death overtime in the cup final.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the participial opener to Diego.",
            "options": [
              {
                "text": "Trapping the ball on the half-turn, Diego felt the defender close behind him.",
                "correct": true
              },
              {
                "text": "Trapping the ball on the half-turn, the defender's breath warmed Diego's neck.",
                "why": "Diego traps the ball, so the opener must describe him."
              },
              {
                "text": "Trapping the ball on the half-turn, the goal waited.",
                "why": "Diego traps the ball, so the opener must describe him."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep both actions in sequence and in the past tense.",
            "options": [
              {
                "text": "He flicked the ball between the defender's legs and sprinted after it.",
                "correct": true
              },
              {
                "text": "He flicked the ball between the defender's legs and sprints after it.",
                "why": "Flicked and sprinted maintain the past and the intended sequence."
              },
              {
                "text": "He sprinted after it before flicking the ball between the defender's legs.",
                "why": "Flicked and sprinted maintain the past and the intended sequence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the sentence that raises the immediate obstacle.",
            "options": [
              {
                "text": "The goalkeeper raced off his line as Diego approached the penalty area.",
                "correct": true
              },
              {
                "text": "The goalkeeper had left the stadium hours earlier.",
                "why": "The approaching goalkeeper creates the next obstacle."
              },
              {
                "text": "Diego remembered a recipe for pasta.",
                "why": "The approaching goalkeeper creates the next obstacle."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a clear pronoun to refer to the ball, not the goalkeeper.",
            "options": [
              {
                "text": "Diego lifted the ball over the keeper's fingertips, sending it towards the net.",
                "correct": true
              },
              {
                "text": "Diego lifted the ball over the keeper's fingertips, sending him towards the net.",
                "why": "It refers to the ball; him refers to a person."
              },
              {
                "text": "Diego lifted the ball over the keeper's fingertips, sending them towards the net.",
                "why": "It refers to the ball; him refers to a person."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "End with the result followed by Diego's reaction.",
            "options": [
              {
                "text": "The ball struck the net, and Diego sank to his knees as the stadium erupted.",
                "correct": true
              },
              {
                "text": "The ball struck the net, Diego sank to his knees.",
                "why": "The conjunction and joins the two main clauses."
              },
              {
                "text": "The ball striking the net and Diego sinking to his knees.",
                "why": "The conjunction and joins the two main clauses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "hidden-chamber",
    "topic": "adventure",
    "level": 1,
    "title": "The Hidden Chamber",
    "context": "An explorer finds a sealed chamber deep in a desert cave.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete sentence to introduce the explorer.",
            "options": [
              {
                "text": "The explorer unfolded the fragile parchment and traced the faded route.",
                "correct": true
              },
              {
                "text": "The explorer unfolding the fragile parchment and tracing the faded route.",
                "why": "Unfolded and traced are past-tense verbs."
              },
              {
                "text": "The explorer unfold the fragile parchment.",
                "why": "Unfolded and traced are past-tense verbs."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Name the object she uses to see in the cave.",
            "options": [
              {
                "text": "She lifted her torch towards the painted walls.",
                "correct": true
              },
              {
                "text": "She lifted her compass towards the painted walls for light.",
                "why": "A torch provides light."
              },
              {
                "text": "She lifted her water bottle towards the painted walls for light.",
                "why": "A torch provides light."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the sentence in which the symbols are carved into the stone.",
            "options": [
              {
                "text": "Carved into the stone, strange symbols shimmered in the torchlight.",
                "correct": true
              },
              {
                "text": "Carved into the stone, the explorer lifted her torch.",
                "why": "The introductory phrase describes the symbols."
              },
              {
                "text": "Carved into the stone, the torch flickered.",
                "why": "The introductory phrase describes the symbols."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep the narration in the past.",
            "options": [
              {
                "text": "She pressed her palm against the warm carving.",
                "correct": true
              },
              {
                "text": "She presses her palm against the warm carving.",
                "why": "Pressed maintains past tense."
              },
              {
                "text": "She press her palm against the warm carving.",
                "why": "Pressed maintains past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect the movement of the wall to the discovery.",
            "options": [
              {
                "text": "The wall split apart, revealing a chamber filled with gold.",
                "correct": true
              },
              {
                "text": "The wall splitting apart, revealing a chamber filled with gold.",
                "why": "Revealing adds a result without another independent clause."
              },
              {
                "text": "The wall split apart, a chamber was filled with gold.",
                "why": "Revealing adds a result without another independent clause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "jungle-crossing",
    "topic": "adventure",
    "level": 1,
    "title": "The Jungle Crossing",
    "context": "A rope bridge over a misty jungle ravine.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Mira and the bridge in a complete sentence.",
            "options": [
              {
                "text": "Mira gripped the fraying ropes as she stepped onto the bridge.",
                "correct": true
              },
              {
                "text": "Mira gripping the fraying ropes as she stepped onto the bridge.",
                "why": "The as clause needs a main clause."
              },
              {
                "text": "As Mira stepped onto the bridge.",
                "why": "The as clause needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the specific detail that establishes the danger below.",
            "options": [
              {
                "text": "A foaming river roared far below the planks.",
                "correct": true
              },
              {
                "text": "A river flowed through a distant city unrelated to the bridge.",
                "why": "The river below the bridge establishes the height and danger."
              },
              {
                "text": "A flower grew inside a kitchen.",
                "why": "The river below the bridge establishes the height and danger."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a pronoun referring to Mira and a past-tense verb.",
            "options": [
              {
                "text": "She edged forward without looking down.",
                "correct": true
              },
              {
                "text": "They edge forward without looking down.",
                "why": "She refers to Mira; edged keeps the past tense."
              },
              {
                "text": "He edged forward without looking down.",
                "why": "She refers to Mira; edged keeps the past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the sentence showing a sudden new danger.",
            "options": [
              {
                "text": "A plank cracked beneath her left boot.",
                "correct": true
              },
              {
                "text": "A plank cracking beneath her left boot.",
                "why": "Cracked completes the sentence and shows a sudden event."
              },
              {
                "text": "A plank crack beneath her left boot.",
                "why": "Cracked completes the sentence and shows a sudden event."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the escape and her reaction clearly.",
            "options": [
              {
                "text": "Mira lunged for the bank and laughed with relief when she reached it.",
                "correct": true
              },
              {
                "text": "Mira lunged for the bank, she laughed with relief when she reached it.",
                "why": "And joins actions sharing a subject."
              },
              {
                "text": "When Mira reached the bank.",
                "why": "And joins actions sharing a subject."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mountain-pass",
    "topic": "adventure",
    "level": 2,
    "title": "The Mountain Pass",
    "context": "Caught in a blizzard on a narrow cliff trail.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish the blizzard through Theo's experience.",
            "options": [
              {
                "text": "As snow stung his lips, Theo pulled his hood closer.",
                "correct": true
              },
              {
                "text": "As snow stung his lips.",
                "why": "The main clause shows Theo's response to the snow."
              },
              {
                "text": "As snow stung his lips, his hood pulled Theo closer.",
                "why": "The main clause shows Theo's response to the snow."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a visual detail that fits near-zero visibility.",
            "options": [
              {
                "text": "Below the ledge, swirling snow hid the valley.",
                "correct": true
              },
              {
                "text": "Below the ledge, Theo could see every distant tree clearly through the thick blizzard.",
                "why": "The snow conceals the valley and the sentence has a finite verb."
              },
              {
                "text": "Below the ledge, swirling snow hiding the valley.",
                "why": "The snow conceals the valley and the sentence has a finite verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening phrase to the character it describes.",
            "options": [
              {
                "text": "Pressed against the rock, Theo inched along the icy ledge.",
                "correct": true
              },
              {
                "text": "Pressed against the rock, the valley disappeared.",
                "why": "Theo is pressed against the rock."
              },
              {
                "text": "Pressed against the rock, the wind roared.",
                "why": "Theo is pressed against the rock."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a conjunction to connect the two actions of the falling ice.",
            "options": [
              {
                "text": "A slab of ice broke free above him and tumbled past his shoulder.",
                "correct": true
              },
              {
                "text": "A slab of ice broke free above him, it tumbled past his shoulder.",
                "why": "And connects the verbs; both actions belong to the ice."
              },
              {
                "text": "A slab of ice breaking free above him and tumbling past his shoulder.",
                "why": "And connects the verbs; both actions belong to the ice."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show relief while retaining the continuing storm.",
            "options": [
              {
                "text": "When the path widened, Theo sagged against the rock, although the storm still howled.",
                "correct": true
              },
              {
                "text": "When the path widened, the storm had never occurred.",
                "why": "The main clause shows relief, while although preserves the ongoing danger."
              },
              {
                "text": "When the path widened, Theo sagging against the rock.",
                "why": "The main clause shows relief, while although preserves the ongoing danger."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sunken-wreck",
    "topic": "adventure",
    "level": 2,
    "title": "The Sunken Wreck",
    "context": "A young diver explores the wreck of a 17th-century galleon.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the diving action to Eli.",
            "options": [
              {
                "text": "Sinking through the green water, Eli saw the wreck emerge from the gloom.",
                "correct": true
              },
              {
                "text": "Sinking through the green water, the wreck emerged before Eli.",
                "why": "Eli is sinking as he explores the stationary wreck."
              },
              {
                "text": "Sinking through the green water, Eli's torchlight flickered.",
                "why": "Eli is sinking as he explores the stationary wreck."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete sentence showing movement through the hull.",
            "options": [
              {
                "text": "He slipped through the broken hull and brushed past a school of fish.",
                "correct": true
              },
              {
                "text": "He slipping through the broken hull and brushing past a school of fish.",
                "why": "Use finite verbs with a shared subject."
              },
              {
                "text": "He slipped through the broken hull, he brushed past a school of fish.",
                "why": "Use finite verbs with a shared subject."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Place the chest in the captain's cabin with a concrete detail.",
            "options": [
              {
                "text": "A battered chest leaned against the splintered timbers of the captain's cabin.",
                "correct": true
              },
              {
                "text": "A battered chest in the captain's cabin.",
                "why": "The complete sentence identifies the object and its location."
              },
              {
                "text": "A chest stood in an unrelated desert village.",
                "why": "The complete sentence identifies the object and its location."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use punctuation to separate the opening action from the reaction.",
            "options": [
              {
                "text": "Eli prised the rusted lid open an inch. He froze.",
                "correct": true
              },
              {
                "text": "Eli prised the rusted lid open an inch, he froze.",
                "why": "A full stop separates the main clauses and emphasises the reaction."
              },
              {
                "text": "Eli prising the rusted lid open an inch.",
                "why": "A full stop separates the main clauses and emphasises the reaction."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a believable underwater reaction.",
            "options": [
              {
                "text": "Coins spilled from the chest, and bubbles escaped from Eli's regulator as he laughed.",
                "correct": true
              },
              {
                "text": "Coins spilled from the chest, and Eli removed his regulator to breathe water.",
                "why": "The conjunction joins the clauses, and the bubbles fit the underwater setting."
              },
              {
                "text": "Coins spilled from the chest, Eli laughed.",
                "why": "The conjunction joins the clauses, and the bubbles fit the underwater setting."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lost-city",
    "topic": "adventure",
    "level": 3,
    "title": "The Lost City",
    "context": "After weeks in the jungle, an archaeologist breaks through the canopy.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep the discovery in the archaeologist's viewpoint.",
            "options": [
              {
                "text": "Dr Hale pushed the last vines aside and stared at a sunlit clearing.",
                "correct": true
              },
              {
                "text": "Dr Hale knew the exact thoughts of everyone who had built the city.",
                "why": "The sentence shows what she does and sees."
              },
              {
                "text": "Dr Hale pushing the last vines aside and staring at a sunlit clearing.",
                "why": "The sentence shows what she does and sees."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose an image that establishes the city's scale.",
            "options": [
              {
                "text": "Stone pyramids rose above the canopy, their stairways tangled with creepers.",
                "correct": true
              },
              {
                "text": "A city was very big, huge and enormous.",
                "why": "The pyramids and overgrown stairs give specific visual scale."
              },
              {
                "text": "A stone pyramid appeared inside her pocket without explanation.",
                "why": "The pyramids and overgrown stairs give specific visual scale."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Avoid claiming more than Dr Hale can know about earlier visitors.",
            "options": [
              {
                "text": "Her boots crunched on the lichen-covered steps, which looked untouched for years.",
                "correct": true
              },
              {
                "text": "She was definitely the first human to walk there in a thousand years, although she had no evidence.",
                "why": "Looked acknowledges her limited evidence."
              },
              {
                "text": "Her boots crunching on the steps.",
                "why": "Looked acknowledges her limited evidence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening action to the archaeologist.",
            "options": [
              {
                "text": "Bowing beneath the temple's lintel, Dr Hale raised her torch towards the carved jaguars.",
                "correct": true
              },
              {
                "text": "Bowing beneath the temple's lintel, the carved jaguars glittered.",
                "why": "Dr Hale is bowing."
              },
              {
                "text": "Bowing beneath the temple's lintel, her torch shone.",
                "why": "Dr Hale is bowing."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use two clauses to link her whisper and the unexpected response.",
            "options": [
              {
                "text": "Her voice came out as a whisper, and a thousand wings rustled in the darkness.",
                "correct": true
              },
              {
                "text": "Her voice came out as a whisper, a thousand wings rustled in the darkness.",
                "why": "And joins the main clauses."
              },
              {
                "text": "Her voice coming out as a whisper and wings rustling.",
                "why": "And joins the main clauses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "storm-at-sea",
    "topic": "adventure",
    "level": 3,
    "title": "The Storm at Sea",
    "context": "A teenage sailor steers a small yacht through a brewing storm.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish the sailor and the immediate threat.",
            "options": [
              {
                "text": "As a wave broke over the bow, Lina tightened her grip on the wheel.",
                "correct": true
              },
              {
                "text": "As a wave broke over the bow.",
                "why": "The as clause needs a complete main clause."
              },
              {
                "text": "As a wave broke over the bow, tightening her grip on the wheel.",
                "why": "The as clause needs a complete main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose an image that continues the storm's atmosphere.",
            "options": [
              {
                "text": "Lightning split the dark sky above the mast.",
                "correct": true
              },
              {
                "text": "A warm sun shone on a cloudless beach unrelated to the storm.",
                "why": "The concrete image continues the storm and the verb completes the sentence."
              },
              {
                "text": "Lightning splitting the dark sky above the mast.",
                "why": "The concrete image continues the storm and the verb completes the sentence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a sentence with clear cause and effect.",
            "options": [
              {
                "text": "As the yacht crested the next swell, the mainsail snapped taut and a rope whipped past her face.",
                "correct": true
              },
              {
                "text": "The yacht crested the next swell, the mainsail snapped taut.",
                "why": "The dependent clause connects the moment to the consequences."
              },
              {
                "text": "As the yacht crested the next swell.",
                "why": "The dependent clause connects the moment to the consequences."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep Lina as the subject of the opening modifier.",
            "options": [
              {
                "text": "Bracing herself against the wheel, Lina steered into the wave.",
                "correct": true
              },
              {
                "text": "Bracing herself against the wheel, the wave rose.",
                "why": "Lina is bracing herself."
              },
              {
                "text": "Bracing herself against the wheel, the spray struck Lina.",
                "why": "Lina is bracing herself."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show the storm easing without exaggeration.",
            "options": [
              {
                "text": "At dawn, a thin gold line appeared on the horizon, and Lina finally smiled.",
                "correct": true
              },
              {
                "text": "At dawn, the Sun guaranteed that no storm would ever return.",
                "why": "The image and action imply relief without unsupported claims."
              },
              {
                "text": "At dawn, a thin gold line appearing on the horizon.",
                "why": "The image and action imply relief without unsupported claims."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "empty-house",
    "topic": "mystery",
    "level": 1,
    "title": "The Empty House",
    "context": "A strange noise from the abandoned house on the corner.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Noah and the unexplained sound.",
            "options": [
              {
                "text": "Noah heard a scraping noise from the abandoned house across the street.",
                "correct": true
              },
              {
                "text": "Noah hearing a scraping noise from the abandoned house.",
                "why": "Heard is the past-tense verb."
              },
              {
                "text": "Noah hear a scraping noise from the abandoned house.",
                "why": "Heard is the past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a clear subject for the opening action.",
            "options": [
              {
                "text": "Tiptoeing across the road, Noah approached the dusty window.",
                "correct": true
              },
              {
                "text": "Tiptoeing across the road, the dusty window approached Noah.",
                "why": "Noah is tiptoeing."
              },
              {
                "text": "Tiptoeing across the road, the candle flickered.",
                "why": "Noah is tiptoeing."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a complete sentence that reveals an unexpected sight.",
            "options": [
              {
                "text": "A single candle flickered on the overturned piano.",
                "correct": true
              },
              {
                "text": "A single candle flickering on the overturned piano.",
                "why": "Flickered completes the sentence."
              },
              {
                "text": "A single candle flicker on the overturned piano.",
                "why": "Flickered completes the sentence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect Noah's action to the door's response.",
            "options": [
              {
                "text": "Noah pushed the door, and it groaned open.",
                "correct": true
              },
              {
                "text": "Noah pushed the door, it groaned open.",
                "why": "And joins two main clauses."
              },
              {
                "text": "Noah pushed the door and groaning open.",
                "why": "And joins two main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Preserve the mystery by not identifying the speaker.",
            "options": [
              {
                "text": "From the top of the stairs, a voice whispered his name.",
                "correct": true
              },
              {
                "text": "From the top of the stairs, Noah knew precisely who whispered despite not seeing anyone.",
                "why": "An unidentified voice leaves a question for the reader."
              },
              {
                "text": "From the top of the stairs, a voice whispering his name.",
                "why": "An unidentified voice leaves a question for the reader."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "missing-bike",
    "topic": "mystery",
    "level": 1,
    "title": "The Missing Bike",
    "context": "A new bike vanishes from the backyard overnight.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Ava and her reaction in past tense.",
            "options": [
              {
                "text": "On Saturday morning, Ava opened the gate and froze.",
                "correct": true
              },
              {
                "text": "On Saturday morning, Ava opens the gate and froze.",
                "why": "Opened and froze are finite past-tense verbs."
              },
              {
                "text": "On Saturday morning, Ava opening the gate and freezing.",
                "why": "Opened and froze are finite past-tense verbs."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose evidence that suggests where the bike went.",
            "options": [
              {
                "text": "A tyre track curved through the dew towards the fence.",
                "correct": true
              },
              {
                "text": "A red flower grew beside the house.",
                "why": "The tyre track indicates a possible route."
              },
              {
                "text": "A tyre track curving through the dew.",
                "why": "The tyre track indicates a possible route."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the crouching action to Ava.",
            "options": [
              {
                "text": "Crouching beside the muddy gap, Ava noticed a blue thread on the wire.",
                "correct": true
              },
              {
                "text": "Crouching beside the muddy gap, a blue thread appeared.",
                "why": "Ava is crouching."
              },
              {
                "text": "Crouching beside the muddy gap, the fence stood tall.",
                "why": "Ava is crouching."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a cautious claim because she has not confirmed the bike's identity.",
            "options": [
              {
                "text": "Three doors down, a bike that looked like hers leaned against a garage.",
                "correct": true
              },
              {
                "text": "Three doors down, Ava knew the stranger was definitely guilty without checking.",
                "why": "Looked like preserves uncertainty."
              },
              {
                "text": "Three doors down, a bike leaning against a garage.",
                "why": "Looked like preserves uncertainty."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a safe, complete response to the discovery.",
            "options": [
              {
                "text": "Ava told her parents what she had found and asked them to help.",
                "correct": true
              },
              {
                "text": "Ava confronting the stranger alone without telling anyone.",
                "why": "The sentence gives Ava a clear response and uses past tense."
              },
              {
                "text": "Ava tell her parents what she found.",
                "why": "The sentence gives Ava a clear response and uses past tense."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "locked-room",
    "topic": "mystery",
    "level": 2,
    "title": "The Locked Room",
    "context": "A teacher’s classroom is locked from the inside — but nobody is there.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the bell and the teacher's action with a dependent clause.",
            "options": [
              {
                "text": "When the bell rang, Mr Hardy tried the handle of Room 14.",
                "correct": true
              },
              {
                "text": "When the bell rang.",
                "why": "When introduces a dependent clause that needs a main clause."
              },
              {
                "text": "The bell rang, Mr Hardy tried the handle of Room 14.",
                "why": "When introduces a dependent clause that needs a main clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the listening action to Mr Hardy.",
            "options": [
              {
                "text": "Pressing his ear to the door, Mr Hardy heard chalk scratching inside.",
                "correct": true
              },
              {
                "text": "Pressing his ear to the door, the chalk scratched.",
                "why": "Mr Hardy is pressing his ear to the door."
              },
              {
                "text": "Pressing his ear to the door, the room was empty.",
                "why": "Mr Hardy is pressing his ear to the door."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Separate the action and the sudden silence.",
            "options": [
              {
                "text": "He eased the door open. The scratching stopped.",
                "correct": true
              },
              {
                "text": "He eased the door open, the scratching stopped.",
                "why": "Two short complete sentences highlight the sudden change."
              },
              {
                "text": "He easing the door open and the scratching stopping.",
                "why": "Two short complete sentences highlight the sudden change."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose punctuation that introduces the exact word on the board.",
            "options": [
              {
                "text": "A single word stood out in fresh white chalk: HELLO.",
                "correct": true
              },
              {
                "text": "A single word stood out in fresh white chalk HELLO.",
                "why": "A colon can introduce the word after a complete clause."
              },
              {
                "text": "A single word stood out in fresh white chalk, the word was HELLO.",
                "why": "A colon can introduce the word after a complete clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a conjunction to link two eerie events.",
            "options": [
              {
                "text": "The door clicked shut behind him, and the chalk began to scratch again.",
                "correct": true
              },
              {
                "text": "The door clicked shut behind him, the chalk began to scratch again.",
                "why": "And joins the independent clauses."
              },
              {
                "text": "The door clicking shut behind him and the chalk scratching.",
                "why": "And joins the independent clauses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "shadow-window",
    "topic": "mystery",
    "level": 2,
    "title": "The Shadow at the Window",
    "context": "A shape keeps appearing at the upstairs window of the house next door.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish the repeated observation without revealing the identity.",
            "options": [
              {
                "text": "Every night that week, Iris saw a still figure behind her neighbour's curtains.",
                "correct": true
              },
              {
                "text": "Every night that week, Iris knew exactly who stood there before investigating.",
                "why": "The repeated observation raises the mystery."
              },
              {
                "text": "Every night that week, Iris seeing a figure.",
                "why": "The repeated observation raises the mystery."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a pronoun with a clear antecedent.",
            "options": [
              {
                "text": "On the seventh evening, she photographed the figure through a gap in the curtains.",
                "correct": true
              },
              {
                "text": "On the seventh evening, they photographed the figure through a gap.",
                "why": "She refers to Iris; photographed is the finite verb."
              },
              {
                "text": "On the seventh evening, she photographing the figure.",
                "why": "She refers to Iris; photographed is the finite verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the action of zooming to Iris.",
            "options": [
              {
                "text": "When Iris zoomed in, she recognised her grandmother's missing coat.",
                "correct": true
              },
              {
                "text": "When the coat zoomed in, Iris recognised her grandmother.",
                "why": "The main clause describes what Iris discovers."
              },
              {
                "text": "When Iris zoomed in.",
                "why": "The main clause describes what Iris discovers."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a sentence showing her reaction rather than reading another character's mind.",
            "options": [
              {
                "text": "Her heart hammered as she crept down the stairs.",
                "correct": true
              },
              {
                "text": "She knew the figure's secret motives without any evidence.",
                "why": "The physical response is available to her viewpoint."
              },
              {
                "text": "Her heart hammering as she crept down the stairs.",
                "why": "The physical response is available to her viewpoint."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "End with the mystery still open.",
            "options": [
              {
                "text": "When Iris opened the front door, the missing coat lay folded on the doormat.",
                "correct": true
              },
              {
                "text": "When Iris opened the front door, the narrator explained every part of the mystery.",
                "why": "The unexplained coat creates a final unanswered question."
              },
              {
                "text": "When Iris opened the front door.",
                "why": "The unexplained coat creates a final unanswered question."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cipher",
    "topic": "mystery",
    "level": 3,
    "title": "The Cipher",
    "context": "A young codebreaker decodes a message slipped under the library door.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce Jude and the message without giving away its meaning.",
            "options": [
              {
                "text": "Jude unfolded the paper beneath the lamp and studied its rows of unfamiliar symbols.",
                "correct": true
              },
              {
                "text": "Jude immediately explained the sender's identity and every secret.",
                "why": "The opening introduces the mystery and uses complete verbs."
              },
              {
                "text": "Jude unfolding the paper beneath the lamp.",
                "why": "The opening introduces the mystery and uses complete verbs."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show his repeated attempts using parallel verb forms.",
            "options": [
              {
                "text": "He tested one substitution, crossed it out and tried another.",
                "correct": true
              },
              {
                "text": "He tested one substitution, crossing it out and try another.",
                "why": "Tested, crossed and tried form a parallel past-tense series."
              },
              {
                "text": "He tested one substitution, he crossed it out.",
                "why": "Tested, crossed and tried form a parallel past-tense series."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce the decoded message with a colon.",
            "options": [
              {
                "text": "Just past midnight, a message emerged from the symbols: MEET ME WHERE THE CLOCKS LIE.",
                "correct": true
              },
              {
                "text": "Just past midnight, a message emerged from the symbols MEET ME WHERE THE CLOCKS LIE.",
                "why": "A colon introduces the message after a complete clause."
              },
              {
                "text": "Just past midnight, a message emerging from the symbols.",
                "why": "A colon introduces the message after a complete clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a sentence that connects the clue to Jude's next action.",
            "options": [
              {
                "text": "Jude spread out his city map and searched for a place associated with clocks.",
                "correct": true
              },
              {
                "text": "Jude decided to forget the message and cook an unrelated dinner.",
                "why": "The map search follows logically from the clue."
              },
              {
                "text": "Jude spreading out his city map and searching.",
                "why": "The map search follows logically from the clue."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a final image that raises a further question.",
            "options": [
              {
                "text": "Beside the old clock tower, a tall figure waited in the shadows.",
                "correct": true
              },
              {
                "text": "Beside the old clock tower, the narrator solved every mystery before Jude arrived.",
                "why": "The unexplained figure keeps the reader curious."
              },
              {
                "text": "Beside the old clock tower, a tall figure waiting.",
                "why": "The unexplained figure keeps the reader curious."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vanishing",
    "topic": "mystery",
    "level": 3,
    "title": "The Vanishing",
    "context": "A best friend disappears from a school assembly without anyone noticing.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce the disappearance from Hana's viewpoint.",
            "options": [
              {
                "text": "During assembly, Hana noticed that the seat beside her was suddenly empty.",
                "correct": true
              },
              {
                "text": "During assembly, Hana knew every student's private thoughts.",
                "why": "The observation establishes the missing friend without omniscience."
              },
              {
                "text": "During assembly, Hana noticing the empty seat.",
                "why": "The observation establishes the missing friend without omniscience."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a comparison that suggests uncertainty, not a proven explanation.",
            "options": [
              {
                "text": "Her classmates looked puzzled when she mentioned Mia, as if they had never heard the name.",
                "correct": true
              },
              {
                "text": "Her classmates had definitely had their memories erased, although Hana had no evidence.",
                "why": "As if describes an impression, not a confirmed cause."
              },
              {
                "text": "Her classmates looking puzzled when she mentioned Mia.",
                "why": "As if describes an impression, not a confirmed cause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete sentence that moves the investigation forward.",
            "options": [
              {
                "text": "After the bell, Hana hurried to Mia's locker.",
                "correct": true
              },
              {
                "text": "After the bell, Hana hurrying to Mia's locker.",
                "why": "Hurried is a finite past-tense verb."
              },
              {
                "text": "After the bell, Hana hurry to Mia's locker.",
                "why": "Hurried is a finite past-tense verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening phrase to the padlock.",
            "options": [
              {
                "text": "Hanging from the metal door, a new white padlock replaced Mia's decorated one.",
                "correct": true
              },
              {
                "text": "Hanging from the metal door, Hana stared at the new padlock.",
                "why": "The padlock hangs from the door, not Hana."
              },
              {
                "text": "Hanging from the metal door, the corridor was quiet.",
                "why": "The padlock hangs from the door, not Hana."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use two sentences to create a pause before the response.",
            "options": [
              {
                "text": "Hana whispered Mia's name. Something behind the locker whispered back.",
                "correct": true
              },
              {
                "text": "Hana whispered Mia's name, something behind the locker whispered back.",
                "why": "The full stop separates main clauses and creates suspense."
              },
              {
                "text": "Hana whispering Mia's name and something whispering back.",
                "why": "The full stop separates main clauses and creates suspense."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "signal",
    "topic": "scifi",
    "level": 1,
    "title": "The Signal",
    "context": "A kid picks up a strange radio transmission in their garage.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Sasha and the radio in past tense.",
            "options": [
              {
                "text": "Sasha turned the radio dial through a wash of static.",
                "correct": true
              },
              {
                "text": "Sasha turning the radio dial through a wash of static.",
                "why": "Turned completes the sentence."
              },
              {
                "text": "Sasha turn the radio dial through a wash of static.",
                "why": "Turned completes the sentence."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the specific sound that introduces the mystery.",
            "options": [
              {
                "text": "Through the hiss, a voice repeated a slow pattern of numbers.",
                "correct": true
              },
              {
                "text": "Through the hiss, a voice repeating a slow pattern of numbers.",
                "why": "The voice and numbers make the sound specific."
              },
              {
                "text": "Through the hiss, the radio was a thing.",
                "why": "The voice and numbers make the sound specific."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Show Sasha recording the clue in a plausible way.",
            "options": [
              {
                "text": "She grabbed a pencil and wrote the numbers in her notebook.",
                "correct": true
              },
              {
                "text": "She grabbing a pencil and writing the numbers.",
                "why": "And joins two actions with the same subject."
              },
              {
                "text": "She grabbed a pencil, she wrote the numbers.",
                "why": "And joins two actions with the same subject."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Complete the dependent clause and show the discovery.",
            "options": [
              {
                "text": "When the voice stopped, Sasha recognised the digits of her street number.",
                "correct": true
              },
              {
                "text": "When the voice stopped.",
                "why": "A main clause completes the when clause."
              },
              {
                "text": "When the voice stopped, recognising the digits.",
                "why": "A main clause completes the when clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "End with an unexplained event outside the house.",
            "options": [
              {
                "text": "A single light flicked on at the end of her driveway.",
                "correct": true
              },
              {
                "text": "A single light flicking on at the end of her driveway.",
                "why": "Flicked completes the sentence and adds a mystery."
              },
              {
                "text": "A single light flick on at the end of her driveway.",
                "why": "Flicked completes the sentence and adds a mystery."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "robot",
    "topic": "scifi",
    "level": 1,
    "title": "The Robot",
    "context": "A boy discovers a still-working robot in his grandfather’s garage.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Name Leo and the object he discovers.",
            "options": [
              {
                "text": "Leo pulled away the grey sheet and uncovered a metal figure.",
                "correct": true
              },
              {
                "text": "Leo pulling away the grey sheet and uncovering a metal figure.",
                "why": "Pulled and uncovered are finite past-tense verbs."
              },
              {
                "text": "Leo pull away the grey sheet.",
                "why": "Pulled and uncovered are finite past-tense verbs."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Link the removal of dust to the new light.",
            "options": [
              {
                "text": "When he brushed away the dust, a green light began to blink.",
                "correct": true
              },
              {
                "text": "When he brushed away the dust.",
                "why": "The when clause connects cause and observation."
              },
              {
                "text": "He brushed away the dust, a green light began to blink.",
                "why": "The when clause connects cause and observation."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a complete sentence with a concrete movement.",
            "options": [
              {
                "text": "The robot tilted its dented head with a faint hum.",
                "correct": true
              },
              {
                "text": "The robot tilting its dented head with a faint hum.",
                "why": "Tilted is the finite verb."
              },
              {
                "text": "The robot tilt its dented head with a faint hum.",
                "why": "Tilted is the finite verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use dialogue punctuation correctly.",
            "options": [
              {
                "text": "“Leo,” he whispered into the quiet garage.",
                "correct": true
              },
              {
                "text": "“Leo.” he whispered into the quiet garage.",
                "why": "The comma is inside the speech marks before the tag."
              },
              {
                "text": "“Leo”, he whispered into the quiet garage.",
                "why": "The comma is inside the speech marks before the tag."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the complete sentence that reveals the surprise.",
            "options": [
              {
                "text": "After a long pause, the robot answered in his grandfather's voice.",
                "correct": true
              },
              {
                "text": "After a long pause, the robot answering in his grandfather's voice.",
                "why": "Answered completes the sentence."
              },
              {
                "text": "After a long pause, the robot answer in his grandfather's voice.",
                "why": "Answered completes the sentence."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "wormhole",
    "topic": "scifi",
    "level": 2,
    "title": "The Wormhole",
    "context": "A pilot’s test flight goes badly wrong.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Establish Rin's action as the danger increases.",
            "options": [
              {
                "text": "As the engines screamed, Cadet Rin eased back on the throttle.",
                "correct": true
              },
              {
                "text": "As the engines screamed.",
                "why": "The dependent clause needs a main clause."
              },
              {
                "text": "As the engines screamed, easing back on the throttle.",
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
            "role": "Attach the visual description to the stars.",
            "options": [
              {
                "text": "Beyond the cockpit glass, the stars stretched into long white streaks.",
                "correct": true
              },
              {
                "text": "Beyond the cockpit glass, the stars stretching into long white streaks.",
                "why": "Stars is plural; stretched maintains past tense."
              },
              {
                "text": "Beyond the cockpit glass, the stars stretches into long white streaks.",
                "why": "Stars is plural; stretched maintains past tense."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Connect the controls to the unexpected event.",
            "options": [
              {
                "text": "Rin pulled back harder, but the ship plunged into a knot of light.",
                "correct": true
              },
              {
                "text": "Rin pulled back harder, the ship plunged into a knot of light.",
                "why": "But joins contrasting main clauses."
              },
              {
                "text": "Rin pulled back harder but because the ship plunged.",
                "why": "But joins contrasting main clauses."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a brief sentence to mark a sudden change.",
            "options": [
              {
                "text": "Every console went dark.",
                "correct": true
              },
              {
                "text": "Every console, which was in the cockpit, went very very dark and unlit.",
                "why": "A short complete sentence marks the sudden change."
              },
              {
                "text": "Every console going dark.",
                "why": "A short complete sentence marks the sudden change."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose the ending that preserves Rin's uncertainty.",
            "options": [
              {
                "text": "When the screens relit, Rin saw two pale moons in an unfamiliar sky.",
                "correct": true
              },
              {
                "text": "When the screens relit, Rin knew exactly where she was without any evidence.",
                "why": "The unfamiliar sight establishes a new mystery."
              },
              {
                "text": "When the screens relit.",
                "why": "The unfamiliar sight establishes a new mystery."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "lab-escape",
    "topic": "scifi",
    "level": 2,
    "title": "The Lab Escape",
    "context": "A kid breaks out of a secret testing facility.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Join the warning lights to Vera's response.",
            "options": [
              {
                "text": "As the corridor lights flashed red, Vera hurried towards the exit.",
                "correct": true
              },
              {
                "text": "As the corridor lights flashed red.",
                "why": "The dependent clause needs a main clause."
              },
              {
                "text": "As the corridor lights flashed red, hurrying towards the exit.",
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
            "role": "Use a concrete sound that heightens tension.",
            "options": [
              {
                "text": "A voice crackled through the speakers, repeating Vera's name.",
                "correct": true
              },
              {
                "text": "A voice crackling through the speakers, repeating Vera's name.",
                "why": "The repeated name makes the announcement relevant to Vera."
              },
              {
                "text": "A voice spoke about unrelated cooking instructions.",
                "why": "The repeated name makes the announcement relevant to Vera."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the movement to the person using the keycard.",
            "options": [
              {
                "text": "Sliding around the corner, Vera pressed the keycard against the reader.",
                "correct": true
              },
              {
                "text": "Sliding around the corner, the keycard pressed against the reader.",
                "why": "Vera slides around the corner."
              },
              {
                "text": "Sliding around the corner, the reader lit up.",
                "why": "Vera slides around the corner."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a time clause to connect the door and the night air.",
            "options": [
              {
                "text": "When the door slid open, cold night air rushed against her face.",
                "correct": true
              },
              {
                "text": "When the door slid open.",
                "why": "When makes the first clause dependent."
              },
              {
                "text": "The door slid open, cold night air rushed against her face.",
                "why": "When makes the first clause dependent."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast to show Vera escaping despite the alarm.",
            "options": [
              {
                "text": "Sirens rose behind her, but Vera was already running towards the trees.",
                "correct": true
              },
              {
                "text": "Sirens rose behind her, Vera was already running towards the trees.",
                "why": "But connects the contrasting main clauses."
              },
              {
                "text": "Sirens rising behind her but Vera already running.",
                "why": "But connects the contrasting main clauses."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "first-contact",
    "topic": "scifi",
    "level": 3,
    "title": "The First Contact",
    "context": "A young xeno-linguist meets an alien at the edge of a forest crater.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Keep the opening in Yuna's observable experience.",
            "options": [
              {
                "text": "Yuna stood at the edge of the smoking crater, gripping her recorder.",
                "correct": true
              },
              {
                "text": "Yuna knew the exact thoughts of every alien inside the crater.",
                "why": "The action establishes her viewpoint and uses a finite verb."
              },
              {
                "text": "Yuna standing at the edge of the smoking crater.",
                "why": "The action establishes her viewpoint and uses a finite verb."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Choose a concrete description without revealing the alien's motives.",
            "options": [
              {
                "text": "A slender figure unfolded from the wreckage, its limbs the colour of moonlit metal.",
                "correct": true
              },
              {
                "text": "A slender figure emerged with a definitely hostile plan Yuna could not know.",
                "why": "The visible details establish the visitor without mind-reading."
              },
              {
                "text": "A slender figure unfolding from the wreckage.",
                "why": "The visible details establish the visitor without mind-reading."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening modifier to Yuna.",
            "options": [
              {
                "text": "Keeping her gaze on the visitor, Yuna extended an open palm.",
                "correct": true
              },
              {
                "text": "Keeping her gaze on the visitor, an open palm extended.",
                "why": "Yuna is keeping her gaze on the visitor."
              },
              {
                "text": "Keeping her gaze on the visitor, the crater smoked.",
                "why": "Yuna is keeping her gaze on the visitor."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a simile that compares the feel of the hand.",
            "options": [
              {
                "text": "The visitor touched her palm with a six-fingered hand as cool as river stone.",
                "correct": true
              },
              {
                "text": "The visitor touched her palm with a hand that was literally a river.",
                "why": "The simile conveys temperature and the sentence is complete."
              },
              {
                "text": "The visitor touching her palm with a six-fingered hand.",
                "why": "The simile conveys temperature and the sentence is complete."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use punctuation to introduce the visitor's exact words.",
            "options": [
              {
                "text": "At last, the visitor spoke in a familiar voice: “We have been waiting.”",
                "correct": true
              },
              {
                "text": "At last, the visitor spoke in a familiar voice “We have been waiting.”",
                "why": "The colon introduces a quotation after a complete clause."
              },
              {
                "text": "At last, the visitor speaking in a familiar voice.",
                "why": "The colon introduces a quotation after a complete clause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "reactor",
    "topic": "scifi",
    "level": 3,
    "title": "The Reactor Meltdown",
    "context": "A young engineer races to save the orbital station from going critical.",
    "sentences": [
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a dependent clause to establish the emergency.",
            "options": [
              {
                "text": "As red lights flashed, Tao pulled the access panel from the reactor wall.",
                "correct": true
              },
              {
                "text": "As red lights flashed.",
                "why": "As introduces a dependent clause."
              },
              {
                "text": "As red lights flashed, pulling the access panel from the wall.",
                "why": "As introduces a dependent clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Introduce the countdown with a colon.",
            "options": [
              {
                "text": "The station's warning system counted down: sixty, fifty-nine, fifty-eight.",
                "correct": true
              },
              {
                "text": "The station's warning system counted down sixty, fifty-nine, fifty-eight, it was urgent.",
                "why": "A colon introduces the numbers after a complete clause."
              },
              {
                "text": "The station's warning system counting down.",
                "why": "A colon introduces the numbers after a complete clause."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Attach the opening modifier to Tao.",
            "options": [
              {
                "text": "Forcing his fingers steady, Tao connected the bypass cable.",
                "correct": true
              },
              {
                "text": "Forcing his fingers steady, the bypass cable connected itself.",
                "why": "Tao steadies his own fingers."
              },
              {
                "text": "Forcing his fingers steady, the reactor flashed.",
                "why": "Tao steadies his own fingers."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use a clear time phrase to convey the deadline.",
            "options": [
              {
                "text": "With three seconds remaining, he pressed the emergency switch.",
                "correct": true
              },
              {
                "text": "With three seconds remaining, the emergency switch pressing him.",
                "why": "He is the subject who performs the action."
              },
              {
                "text": "With three seconds remaining, pressing the emergency switch.",
                "why": "He is the subject who performs the action."
              }
            ]
          }
        ]
      },
      {
        "opener": "",
        "slots": [
          {
            "role": "Use contrast and pacing to show the outcome.",
            "options": [
              {
                "text": "The alarms stopped. Tao slid down the wall, laughing with relief.",
                "correct": true
              },
              {
                "text": "The alarms stopped, Tao slid down the wall, laughing with relief.",
                "why": "Two complete sentences emphasise the silence and release."
              },
              {
                "text": "The alarms stopping and Tao sliding down the wall.",
                "why": "Two complete sentences emphasise the silence and release."
              }
            ]
          }
        ]
      }
    ]
  }
];
