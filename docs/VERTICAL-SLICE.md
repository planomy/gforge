# Vertical Slice Plan
## Mission: First Contact Quips (`dialogue-first-contact-quips`)

**Goal:** One next-gen mission playable end-to-end — strand entry → Dialogue Forge → loadout shop → 60 s Forge Invaders → save — without migrating all 36 Sentence Forge stories or building the other four new strands.

**Approval gate:** Do not expand to full content pass or monolith split until this slice is reviewed in-browser.

**Design source:** [`GDD.md`](GDD.md)

---

## Why this mission

- Proves a **new strand** (not only re-skinning Sentence Forge).
- Dialogue Forge UI is different enough from containers+type-out to validate the architecture.
- Sci-fi flavour keeps Granny Boom alien fantasy on-screen.
- Loadout shop + fight proves **forge quality → wave budget → agency**.

---

## What ships in the slice

| Include | Exclude (defer) |
|---------|-----------------|
| Hard-link home → Dialogue Forge → this one mission | Full 6-strand home grid |
| Dialogue Forge UI (quotes + tags + Check) | Sentence / Hook / Power / Sense / Fix-It forges |
| Wave budget from forge outcome | Full persistent economy rebalance |
| Loadout shop (4 spend items, Cadet kit free) | Full wing-gun / pet-assist roster |
| 60 s Forge Invaders using current canvas DNA + loadout modifiers | Grand-Daddy / Hyper Mode rework |
| Results: score, XP, mission complete flag | Strand mastery bars for all strands |
| `localStorage` `grannyboom.v2` + import name/XP from v1 if present | Full v1 save migration of pets/hangar |
| `?dev` skip-forge + max budget | Full How to Play rewrite (1 modal stub OK) |

---

## Screen flow (slice)

```
index.html
  └─ welcome / name
  └─ slice hub (single mission card)
  └─ forge-dialogue
  └─ loadout-shop
  └─ arcade (prep applied)
  └─ results
```

Minimal routing: linear state machine. No theme picker.

---

## Paper prototype — First Contact Quips

### Narrative opener
> *The mothership hails Granny. Pick the spoken lines and the tags so every quote is punched correctly — then power the guns with what you forged.*

### Forge shape (3 exchanges)

Each exchange:

1. **Speaker** slot (Granny / Alien Envoy / Radio Cadet)
2. **Spoken line** slot (correct vivid line vs flat / wrong punctuation baked into distractors)
3. **Tag** slot (`she yelled.` / `she said softly.` / missing comma traps)

Check validates the assembled dialogue block. Wrong picks turn red with a one-line `why` tip (same teaching pattern as v1).

**Lock-in:** after all exchanges pass Check, optional short type-out of one quoted sentence (reinforcement; can be skipped in slice if time-boxed).

### Economy

| Outcome | Wave budget |
|---------|-------------|
| Completed with 3+ wrong checks | 40 |
| Clean (0–2 wrong checks) | 70 |
| Paragon (all first-try) | 100 |

### Loadout shop (slice roster)

| Item | Cost | Effect |
|------|------|--------|
| Cadet kit | 0 | Default ship + base fire (always owned) |
| Ammo pack | 25 | +15% fire rate for the run |
| Shield charge | 30 | +1 life |
| Cupcake reserve | 40 | One AOE nuke on key press / button |
| Wing clip | 35 | Extra side pellet every 3rd shot |

### Wave (slice)

Reuse current Forge Invaders loop:

- 60 s, trickle → clump → mother telegraph if time remains
- Loadout modifiers applied at `startArcade`
- Score = aliens blasted; lives tracked; survive with lives > 0 to mark mission complete

---

## Build order

### Phase 1 — Docs locked (done when this file + GDD land)
- [x] `docs/GDD.md`
- [x] `docs/VERTICAL-SLICE.md`
- [x] README points at next-gen plan

### Phase 2 — Shell extract (slice only)
- [ ] `css/main.css` extracted or shared from critical `index.html` styles
- [ ] `js/app.js` — screen router + `grannyboom.v2` save
- [ ] Slice hub UI (one mission card)

### Phase 3 — Dialogue Forge
- [ ] `js/missions-data.js` — `dialogue-first-contact-quips`
- [ ] `js/forge-dialogue.js` — exchanges, Check, tips, budget calc
- [ ] Success → set `waveBudget`, `missionXp`, go to shop

### Phase 4 — Loadout shop
- [ ] `js/loadout-shop.js` — 4 items + free Cadet kit
- [ ] Persist run loadout into arcade start config

### Phase 5 — Arcade bridge
- [ ] Hook existing arcade engine (or thin `arcade-engine.js` extract) to accept loadout modifiers
- [ ] Results write mission complete + XP

### Phase 6 — Smoke test
- [ ] Desktop Chrome + one mobile viewport (375×667)
- [ ] Fresh save → forge → loadout → survive path under 12 min
- [ ] `?dev` skip-forge with max budget

**Total estimate:** ~5–7 dev days after docs approval.

---

## Acceptance checklist

- [ ] Player never sees Sport/Adventure theme grid on the slice path
- [ ] Wrong dialogue punctuation shows a teaching tip
- [ ] Higher forge quality clearly buys more shop power
- [ ] Fight feels different with vs without spend (ammo/shield/cupcake)
- [ ] Refresh restores name + mission-complete flag

---

## After slice approval

1. Migrate Sentence Forge (36 stories) behind strand tile #1  
2. Build remaining four forge modules + 6 missions each  
3. Full home strand grid + mastery  
4. Complete v1 → v2 save migration (pets, hangar, streaks)  
5. Split remaining monolith into modules listed in GDD  
