# Granny Boom — Product Roadmap

## Product loop

Each learning mission follows one shared rhythm:

1. Complete a focused English activity.
2. Turn forge quality into an Armoury budget.
3. Choose a small battle loadout.
4. Play a 60-second arcade reward.
5. Reach two visible combat checkpoints to earn 30 seconds each.
6. Complete the second checkpoint to activate the mode's power-fantasy finale.
7. Award XP, strand mastery and unlock progress.

The arcade reward lasts 60–120 seconds. Missing a checkpoint never removes learning XP.

## Six learning strands and arcade modes

| Strand | Learning focus | Arcade mode |
|---|---|---|
| Sentence Forge | Quality narrative paragraphs | Forge Invaders — formation shooter and turret construction |
| Dialogue Forge | Speech punctuation and attribution | Radio Rescue — convoy escort |
| Hook Forge | Compelling openings | Granny Sky Chase — checkpoint chase |
| Power Words | Precise vocabulary | Arsenal Assault — weapon-combination swarm arena |
| Sense Forge | Concrete sensory detail | Nebula Hunt — scanner combat against cloaked enemies |
| Fix-It Forge | Editing and grammar | Station Emergency — defend and repair failing systems |

All modes reuse the same controls: move, fire and one special action. They also share enemies, pickups, Armoury equipment, timing, scoring and progression wherever practical.

## Campaign arc

Each strand contains six missions:

1. Introduce the mode.
2. Add an enemy.
3. Add a hazard.
4. Introduce a strand-specific Armoury interaction.
5. Fight a mini-boss.
6. Defeat the strand boss and recover a reactor key.

Collecting all six reactor keys unlocks the warp to the alien homeland. That is a later world with new enemies, visual treatment, bosses and remixed modes.

## Delivery phases

### Phase 1 — Forge Invaders reward prototype

- [x] Dynamic desktop and mobile sizing
- [x] Actual turret visibly assembles as aliens are destroyed
- [x] 60-second starting clock
- [x] First kill checkpoint awards `+30 SEC`
- [x] Second kill checkpoint awards `+30 SEC` and activates the turret
- [x] Final stretch delivers dense, fragile alien swarms
- [x] Remove the competing dual-Granny capture reward
- [x] Localhost smoke test at desktop and 375×667

**Exit test:** the player can understand both checkpoint goals without instructions, feel the urgency near each target, and reach a maximum two-minute run.

### Phase 2 — Sentence Forge vertical slice

- Group the existing narrative activities under Sentence Forge.
- Add the six-strand console with only Sentence Forge enabled.
- Connect forge outcome to battle checkpoint difficulty and Armoury budget.
- Complete one mission end-to-end: Forge → Armoury → battle → results.

### Phase 3 — Armoury and progression

- Add persistent XP-based equipment unlocks.
- Add mission-only Armoury spending with a free Cadet Kit.
- Limit loadouts to weapon, defence and mode-special slots.
- Add strand mastery, mission results and save migration.

### Phase 4 — Prove the multi-mode architecture

- Build Dialogue Forge and Radio Rescue.
- Extract shared arcade systems from Forge Invaders.
- Verify that a second mode can reuse controls, enemies, equipment and results without duplicating the engine.

### Phase 5 — Complete the six-strand campaign

- Add Hook, Power Words, Sense and Fix-It learning activities.
- Add their four corresponding arcade modes.
- Build six missions and one boss path for every strand.

### Phase 6 — Alien homeland

- Unlock after all six reactor keys.
- Add a new enemy family and world presentation.
- Remix the six arcade modes with advanced encounters.
- Finish with the alien-homeworld campaign boss.

## Engagement principles

- Use visible goals, mastery, player choice and escalating spectacle.
- Keep learning XP independent from arcade dexterity.
- Prefer new encounter patterns over inflated enemy health.
- Keep preparation short and controls consistent.
- Do not use loot boxes, punishment streaks or compulsory grinding.
