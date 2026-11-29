/** Granny Boom — vertical-slice mission data (Dialogue Forge). */
window.SLICE_MISSIONS = window.SLICE_MISSIONS || {};

/** Per-forge reward identity — encourages visiting every strand. Paragon rules apply to all. */
window.FORGE_REWARDS = {
  sentence: {
    id: 'sentence_slug',
    name: 'Precision Slugs',
    blurb: 'Sentence Forge reward — 35% tighter aimed spread.',
    shopHint: 'Precision kit unlocked for this fight'
  },
  dialogue: {
    id: 'radio_channel',
    name: 'Radio Channel',
    blurb: 'Dialogue Forge reward — 25% longer intervals between ordinary enemy volleys.',
    shopHint: 'Radio Channel kit — spend your coins'
  },
  hook: {
    id: 'cold_open',
    name: 'Cold Open',
    blurb: 'Hook Forge reward — 28% shorter firing intervals for the first 10 seconds.',
    shopHint: 'Cold Open burst ready'
  },
  power: {
    id: 'vocab_charge',
    name: 'Vocab Charge',
    blurb: 'Power Words reward — Each cockpit projectile gains one damage point.',
    shopHint: 'Vocab Charge on the rack'
  },
  sense: {
    id: 'scanner_ping',
    name: 'Scanner Ping',
    blurb: 'Sense Forge reward — Enemy outlines pulse every seven seconds.',
    shopHint: 'Scanner Ping equipped'
  },
  fixit: {
    id: 'patch_kit',
    name: 'Patch Kit',
    blurb: 'Fix-It Forge reward — Automatically absorbs one damaging bullet or diving enemy.',
    shopHint: 'Patch Kit in the bay'
  }
};

/** Helper — line/tag option blocks stay compact in the screens below. */
function _dlg(correct, options) {
  return { correct: correct, options: options };
}

window.SLICE_MISSIONS['dialogue-first-contact-quips'] = {
  id: 'dialogue-first-contact-quips',
  strand: 'dialogue',
  strandName: 'Dialogue Forge',
  title: "Let's practice our dialogue",
  level: 1,
  opener:
    'Granny needs to boost her fire-power to take on the alien scum. Get the punctuation correct to help!',
  reward: 'dialogue',
  /**
   * Six full conversations (multi-speaker). Check each screen, then Next.
   * Reward after conversation 6. Paragon = zero wrong Checks across all six.
   */
  screens: [
    {
      id: 's1',
      title: 'Conversation 1 — First contact',
      turns: [
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"Put that ray gun away before I butter your antennas,"', why: null },
            { text: '"Put that ray gun away before I butter your antennas".', why: 'The closing speech mark belongs after the comma — punctuation stays inside the quote here.' },
            { text: 'Put that ray gun away before I butter your antennas,', why: 'Spoken words need speech marks around them.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny snapped.', why: null },
            { text: 'Granny snapped', why: 'A tag that ends the sentence needs a full stop.' },
            { text: ', Granny snapped.', why: 'You already closed the quote with a comma — don’t add another comma before the tag.' }
          ])
        },
        {
          speaker: 'Alien Envoy',
          line: _dlg(0, [
            { text: '"We come in peace, mostly,"', why: null },
            { text: '"We come in peace, mostly"', why: 'When a tag follows, end the quote with a comma inside the speech marks.' },
            { text: 'We come in peace, mostly,', why: 'Spoken words need speech marks around them.' }
          ]),
          tag: _dlg(1, [
            { text: 'the Alien Envoy yelled!', why: 'Don’t shout the tag with an exclamation mark — keep the energy inside the quote.' },
            { text: 'the Alien Envoy said softly.', why: null },
            { text: 'said the Alien Envoy softly', why: 'Finish the tag with a full stop.' }
          ])
        },
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Channel clear — cupcakes armed!"', why: null },
            { text: '"Channel clear — cupcakes armed!",', why: 'No comma after the closing speech mark when the quote ends the speech with !' },
            { text: 'Channel clear — cupcakes armed!', why: 'Dialogue needs speech marks around the spoken words.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet chirped.', why: null },
            { text: 'The Radio Cadet chirped.', why: 'After a closing quote, keep the tag lowercase unless it starts a new sentence on its own.' },
            { text: 'chirped the Radio Cadet!', why: 'Don’t add ! to the tag — the quote already carries the punch.' }
          ])
        }
      ]
    },
    {
      id: 's2',
      title: 'Conversation 2 — Sticky fingers',
      turns: [
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"One sticky finger on my frosting and you orbit the bin,"', why: null },
            { text: '"One sticky finger on my frosting and you orbit the bin".', why: 'Keep the comma inside the closing speech mark when a tag follows.' },
            { text: 'One sticky finger on my frosting and you orbit the bin,', why: 'Spoken words need speech marks around them.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny warned.', why: null },
            { text: 'Granny warned', why: 'End the tag with a full stop.' },
            { text: 'warned Granny.', why: 'Keep the name first here — Granny warned.' }
          ])
        },
        {
          speaker: 'Alien Envoy',
          line: _dlg(1, [
            { text: '"We only wanted a taste," the Envoy lied', why: 'The tag belongs outside — pick the spoken line alone here.' },
            { text: '"We only wanted a taste,"', why: null },
            { text: 'We only wanted a taste,', why: 'Wrap the spoken words in speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Alien Envoy lied.', why: null },
            { text: 'the Alien Envoy lied', why: 'Finish the tag with a full stop.' },
            { text: 'The Alien Envoy lied.', why: 'After a closing quote, keep the tag lowercase.' }
          ])
        },
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Copy that. Frosting is off-limits,"', why: null },
            { text: '"Copy that. Frosting is off-limits."', why: 'Use a comma inside the quote when a tag follows.' },
            { text: 'Copy that. Frosting is off-limits,', why: 'Spoken words need speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet confirmed.', why: null },
            { text: 'the Radio Cadet confirmed!', why: 'Don’t put ! on the tag.' },
            { text: ', the Radio Cadet confirmed.', why: 'No extra comma before the tag.' }
          ])
        }
      ]
    },
    {
      id: 's3',
      title: 'Conversation 3 — Treaty muffins',
      turns: [
        {
          speaker: 'Alien Envoy',
          line: _dlg(1, [
            { text: '"Perhaps a treaty, and also muffins"?', why: 'The question mark belongs inside the speech marks.' },
            { text: '"Perhaps a treaty, and also muffins?"', why: null },
            { text: 'Perhaps a treaty, and also muffins?', why: 'Questions that are spoken still need speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Alien Envoy asked.', why: null },
            { text: 'the Alien Envoy asked?', why: 'Don’t put a question mark on the tag — the quote already asks.' },
            { text: 'The Alien Envoy asked.', why: 'After a closing quote, keep the tag lowercase.' }
          ])
        },
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"Muffins after you put the lasers down,"', why: null },
            { text: '"Muffins after you put the lasers down".', why: 'Comma stays inside the closing speech mark.' },
            { text: 'Muffins after you put the lasers down,', why: 'Add speech marks around what Granny says.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny bargained.', why: null },
            { text: 'Granny bargained', why: 'End the tag with a full stop.' },
            { text: 'bargained Granny.', why: 'Name first — Granny bargained.' }
          ])
        },
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Logging muffin clause… done,"', why: null },
            { text: '"Logging muffin clause… done"', why: 'Add a comma inside the quote before the tag.' },
            { text: 'Logging muffin clause… done,', why: 'Speech marks, please.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet muttered.', why: null },
            { text: 'the Radio Cadet muttered', why: 'Full stop on the tag.' },
            { text: 'muttered the Radio Cadet.', why: 'Keep “the Radio Cadet muttered.”' }
          ])
        }
      ]
    },
    {
      id: 's4',
      title: 'Conversation 4 — Who blinks first',
      turns: [
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Sensors say they still have a finger on the trigger,"', why: null },
            { text: '"Sensors say they still have a finger on the trigger".', why: 'Comma inside the speech marks.' },
            { text: 'Sensors say they still have a finger on the trigger,', why: 'Needs speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet whispered.', why: null },
            { text: 'the Radio Cadet whispered', why: 'Add a full stop.' },
            { text: 'The Radio Cadet whispered.', why: 'Tag stays lowercase after the quote.' }
          ])
        },
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"Then we wait. I bake faster than they aim,"', why: null },
            { text: '"Then we wait. I bake faster than they aim."', why: 'Comma inside when a tag follows — not a full stop.' },
            { text: 'Then we wait. I bake faster than they aim,', why: 'Speech marks around the spoken words.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny grinned.', why: null },
            { text: 'Granny grinned', why: 'Full stop, please.' },
            { text: ', Granny grinned.', why: 'No extra comma before the tag.' }
          ])
        },
        {
          speaker: 'Alien Envoy',
          line: _dlg(0, [
            { text: '"Fine. Lasers powered down,"', why: null },
            { text: '"Fine. Lasers powered down"', why: 'Comma inside the quote before the tag.' },
            { text: 'Fine. Lasers powered down,', why: 'Add speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Alien Envoy sighed.', why: null },
            { text: 'the Alien Envoy sighed!', why: 'Keep the drama in the quote, not the tag.' },
            { text: 'sighed the Alien Envoy.', why: 'Use “the Alien Envoy sighed.”' }
          ])
        }
      ]
    },
    {
      id: 's5',
      title: 'Conversation 5 — Cupcake diplomacy',
      turns: [
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"Pass the tray slowly — no sudden moves,"', why: null },
            { text: '"Pass the tray slowly — no sudden moves".', why: 'Comma inside the closing speech mark.' },
            { text: 'Pass the tray slowly — no sudden moves,', why: 'Speech marks needed.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny ordered.', why: null },
            { text: 'Granny ordered', why: 'End with a full stop.' },
            { text: 'ordered Granny.', why: 'Granny ordered.' }
          ])
        },
        {
          speaker: 'Alien Envoy',
          line: _dlg(0, [
            { text: '"Is the pink one radioactive?"', why: null },
            { text: '"Is the pink one radioactive"?', why: 'Question mark goes inside the speech marks.' },
            { text: 'Is the pink one radioactive?', why: 'Spoken questions still get speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Alien Envoy squeaked.', why: null },
            { text: 'the Alien Envoy squeaked?', why: 'No question mark on the tag.' },
            { text: 'The Alien Envoy squeaked.', why: 'Lowercase tag after the quote.' }
          ])
        },
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Only mildly. Like a party sparkler,"', why: null },
            { text: '"Only mildly. Like a party sparkler."', why: 'Comma inside when a tag follows.' },
            { text: 'Only mildly. Like a party sparkler,', why: 'Add speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet joked.', why: null },
            { text: 'the Radio Cadet joked', why: 'Full stop on the tag.' },
            { text: ', the Radio Cadet joked.', why: 'No leading comma on the tag.' }
          ])
        }
      ]
    },
    {
      id: 's6',
      title: 'Conversation 6 — Deal sealed',
      turns: [
        {
          speaker: 'Radio Cadet',
          line: _dlg(0, [
            { text: '"Treaty logged. Cupcakes on standby,"', why: null },
            { text: '"Treaty logged. Cupcakes on standby."', why: 'When a tag follows, use a comma inside the quote — not a full stop.' },
            { text: 'Treaty logged. Cupcakes on standby,', why: 'Wrap the spoken words in speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Radio Cadet reported.', why: null },
            { text: 'the Radio Cadet reported', why: 'Finish the tag with a full stop.' },
            { text: ', the Radio Cadet reported.', why: 'No extra comma before the tag.' }
          ])
        },
        {
          speaker: 'Granny',
          line: _dlg(0, [
            { text: '"Good. Now get off my lawn — politely,"', why: null },
            { text: '"Good. Now get off my lawn — politely".', why: 'Comma inside the speech marks.' },
            { text: 'Good. Now get off my lawn — politely,', why: 'Speech marks, cadet.' }
          ]),
          tag: _dlg(0, [
            { text: 'Granny finished.', why: null },
            { text: 'Granny finished', why: 'Add a full stop.' },
            { text: 'finished Granny.', why: 'Granny finished.' }
          ])
        },
        {
          speaker: 'Alien Envoy',
          line: _dlg(0, [
            { text: '"Until next crumbs, Earth baker,"', why: null },
            { text: '"Until next crumbs, Earth baker"', why: 'Comma inside before the tag.' },
            { text: 'Until next crumbs, Earth baker,', why: 'Needs speech marks.' }
          ]),
          tag: _dlg(0, [
            { text: 'the Alien Envoy bowed.', why: null },
            { text: 'the Alien Envoy bowed', why: 'Full stop, please.' },
            { text: 'The Alien Envoy bowed.', why: 'Lowercase after the quote.' }
          ])
        }
      ]
    }
  ]
};

/**
 * Wave budget the student can spend in the armoury.
 * Bank builds across conversations; Paragon (zero wrong Checks) pays 100.
 */
window.DIALOGUE_BUDGET = {
  start: 0,
  perClear: 14,
  cleanBonus: 4,
  wrongPenalty: 6,
  floor: 40,
  cap: 92,
  paragon: 100
};

window.sliceBudgetFromSession = function sliceBudgetFromSession(session) {
  if (!session) return window.DIALOGUE_BUDGET.floor;
  const cfg = window.DIALOGUE_BUDGET;
  const bank = Math.max(0, session.bank | 0);
  // While forging: show real coins earned (kids see the counter move)
  if (!session.done) return bank;
  if (session.paragon || (!session.firstTryFail && (session.wrongChecks | 0) === 0)) {
    return cfg.paragon;
  }
  return Math.max(cfg.floor, Math.min(cfg.cap, bank));
};

/** @deprecated — prefer sliceBudgetFromSession */
window.sliceBudgetForWrongChecks = function sliceBudgetForWrongChecks(wrongChecks, paragon) {
  if (paragon) return window.DIALOGUE_BUDGET.paragon;
  if ((wrongChecks | 0) >= 3) return window.DIALOGUE_BUDGET.floor;
  return 70;
};

window.forgeRewardFor = function forgeRewardFor(strandOrId) {
  const map = window.FORGE_REWARDS || {};
  return map[strandOrId] || null;
};
