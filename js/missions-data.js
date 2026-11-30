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

// Dialogue missions are registered by forge-dialogue.js.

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
