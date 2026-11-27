# Granny Boom — Next-Gen Game Design Document (v2)

**Product:** Granny Boom  
**Platform:** Static browser (HTML/CSS/JS, GitHub Pages → grannyboom.com)  
**Audience:** Ages 8–12 · native English speakers (Australian Years 3–6 focus)  
**Session target:** 8–12 minutes per mission  
**Quality bar:** Match [Siege Tactics](https://siege.grannyboom.com) — skill strands, modular code, forge-as-gate, tactical payoff  

**Repo note:** GitHub repo remains `gforge`; public brand is Granny Boom.

---

## Fantasy & hook

Kids forge sharper writing to power Granny’s defence against alien invaders. Writing is the gate; the arcade is the celebration *and* the test — forge quality funds loadout and fight power.

**Tagline (current):** *The game that lets you slay aliens while you improve your writing.*  
**Next-gen tagline:** *Forge the words. Load the guns. Hold the sky.*

---

## What changes from v1

| v1 (today) | v2 (next-gen) |
|------------|---------------|
| Topics = Sport / Adventure / Mystery / Sci-Fi / Fantasy / Horror | Topics become **flavour skins** inside strands |
| One forge pattern for every story | **Six writing strands**, each with its own forge rules |
| Arcade = pure twitch shooter reward | Arcade = **prep → 60s fight**; forge score → wave budget / loadout |
| Monolith `index.html` (~7.5k lines) | Modular JS/CSS like Siege Tactics |
| Meta bolted on (pets, hangar, streaks) | Meta kept; progression keyed to **strand mastery** |

**Preserve from v1:** brand art, Granny cupcake nukes, pets/eggs, hangar ships, My Stories gallery, localStorage-first, How to Play, daily specials.

---

## Session loop

```mermaid
flowchart LR
  home[Home] --> strand[Pick writing strand]
  strand --> mission[Pick mission]
  mission --> forge[Technique-specific forge]
  forge --> prep[Loadout shop]
  prep --> fight[60s Forge Invaders]
  fight --> results[XP mastery unlock]
  results --> home
```

**Micro-win cadence:** forge CHECK (~2–4 min) → loadout (~1–2 min) → fight payoff (~1 min) → results (~30 s).

---

## Writing strands (locked — 6 total)

Current story activities roll into **Sentence Forge**. Five new technique strands teach other craft kids need. Themes (sport, adventure, mystery, scifi, fantasy, horror) remain available as **content flavour** inside a strand, not as top-level navigation.

### 1. Sentence Forge (rolled from v1)

| Field | Value |
|-------|-------|
| Kid name | Sentence Forge |
| Craft | Precise nouns/verbs, show-not-tell, filter-word avoidance, 5-sentence narrative paragraph |
| Forge UI | Fixed opener + choice containers → Check → type-out reinforcement (v1 pattern) |
| Content | Existing 36 stories (6 themes × 6, L1–L3) migrated as missions |
| Output | Full paragraph saved to My Stories |

### 2. Dialogue Forge

| Field | Value |
|-------|-------|
| Kid name | Dialogue Forge |
| Craft | Speech marks, speaker tags, who-said-what, punctuation inside quotes |
| Forge UI | Assemble spoken lines + tag choices; Check validates marks + tag placement |
| Content | 6 missions (L1–L3) across mixed themes |
| Output | Short dialogue beat (4–6 lines) |

### 3. Hook Forge

| Field | Value |
|-------|-------|
| Kid name | Hook Forge |
| Craft | Openings that grab — tension, curiosity, in-media-res vs flat starts |
| Forge UI | Build / rank first lines; pick the strongest hook and justify via distractor `why` tips |
| Content | 6 missions |
| Output | Opening sentence + 2 follow-on beats |

### 4. Power Words

| Field | Value |
|-------|-------|
| Kid name | Power Words |
| Craft | Upgrade weak/vague vocabulary without purple prose |
| Forge UI | Replace highlighted weak words; meaning must stay; distractors include overblown synonyms |
| Content | 6 missions |
| Output | Upgraded sentence or short paragraph |

### 5. Sense Forge

| Field | Value |
|-------|-------|
| Kid name | Sense Forge |
| Craft | Sensory detail (see / hear / touch / smell / feel) |
| Forge UI | Scene frame + 3–5 sense slots; Check rewards concrete sensory language |
| Content | 6 missions |
| Output | Sensory scene paragraph |

### 6. Fix-It Forge

| Field | Value |
|-------|-------|
| Kid name | Fix-It Forge |
| Craft | Editing — tense, agreement, clutter, run-ons |
| Forge UI | Spot-and-correct errors in a draft; wrong fixes show red with teaching tip |
| Content | 6 missions |
| Output | Cleaned draft (before/after reveal) |

**v2 content target:** 36 Sentence Forge missions (migrated) + 30 new missions (5 strands × 6) = **66 missions**. Vertical slice ships one new-strand mission before the content pass.

**Level meaning (all strands):** L1 = clear labels / obvious correct; L2 = two-step craft reasoning; L3 = multi-step / thinner scaffolding.

---

## Forge → fight economy (locked)

Forge quality grants:

1. **Persistent XP** — ships, skill tree, pet shop, streak systems (existing meta).
2. **Wave budget** — mission-only currency spent in the loadout shop before the fight.
3. **Performance modifiers** — Paragon / first-try clean forge arms a short fight boost (extends v1 Paragon Overdrive).

| Forge outcome | Wave budget | Fight modifier |
|---------------|-------------|----------------|
| Complete, many wrong checks | Base budget | None |
| Clean forge (few retries) | Base + bonus | Optional small fire-rate buff |
| Paragon (all sentences first-try perfect where applicable) | Max budget tier | Paragon Overdrive for that run |

Replay of a completed mission pays reduced persistent XP (keep v1 25% replay rule) but still grants a usable wave budget so practice stays fun.

---

## Arcade DNA (locked) — Forge Invaders v2

Keep the **space-shooter fantasy** (ships, aliens, Granny cupcakes, mother ship, Grand-Daddy). Raise it to Siege Tactics’ standard by adding **agency before the timer**.

### Prep (new)

After a successful forge, player enters a **short loadout shop** (~60–90 s of attention):

| Spend | Role |
|-------|------|
| Ammo packs | Extra clip / faster reload |
| Shield charge | One free hit (or +1 life) |
| Wing guns | Temporary extra barrel for this wave |
| Cupcake reserve | One Granny-style AOE nuke (even on non-Granny ships) |
| Sidekick feed | If a critter is equipped, pay to activate pet assist for the run |

Budget comes from the forge just completed. Cannot start the fight with zero spends *and* empty default loadout — default Cadet kit is always free so the shop never soft-locks.

### Fight (evolved v1)

- **Duration:** 60 s (90 s if Extended Round streak unlock is owned — preserve v1).
- **Phases:** trickle → clump → elite / mother telegraph → (after mastery) boss path.
- **Controls:** move + fire (touch + keyboard); pause; 1× / 2× speed.
- **Win condition:** survive the clock with lives > 0 **or** score-based clear matching mission `waveConfig` (mission data chooses mode).
- **Granny drop-in:** keep random surprise Granny runs + streak Favour cadence from v1.

### Results

Score, aliens blasted, XP earned, strand mastery tick, unlock next mission, optional pet/egg progress (theme completion still drives eggs for Sentence Forge skins).

**Not v2 arcade:** full tower-defence grid (that’s Siege Tactics), endless mode, multiplayer.

---

## Navigation & chrome

- **Home:** strand tiles (6), not theme tiles.
- **Strand screen:** mission grid with L1–L3 badges + flavour theme chips where relevant.
- **Topbar:** brand, XP, How to Play, My Stories, Skill Tree, Progress, Trophies, Hangar, Pet nest/shop, link to Siege Tactics.
- **How to Play:** carousel updated for strands + loadout shop.

---

## Architecture target (match Siege Tactics)

Modular static app (incremental extract from today’s monolith):

```
gforge/
├── index.html              # shell
├── css/main.css
├── js/
│   ├── app.js              # state, routing, save/load
│   ├── strands-data.js     # strand definitions
│   ├── missions-data.js    # all missions (migrate stories-*)
│   ├── forge-sentence.js   # strand 1 UI
│   ├── forge-dialogue.js
│   ├── forge-hook.js
│   ├── forge-power.js
│   ├── forge-sense.js
│   ├── forge-fixit.js
│   ├── loadout-shop.js     # wave budget spend
│   ├── arcade-engine.js    # Forge Invaders v2
│   ├── economy.js
│   ├── pets.js
│   ├── hangar.js
│   ├── streak.js
│   └── dev.js
├── docs/
│   ├── GDD.md              # this file
│   └── VERTICAL-SLICE.md
└── assets/…                # existing art folders
```

`localStorage` key: migrate `grannyboom` / legacy keys → `grannyboom.v2` with a one-shot importer for v1 saves (name, XP, completed Sentence Forge stories, pets, ships).

---

## Engagement goals

| Goal | Implementation |
|------|----------------|
| Micro-wins every 60–90 s | Slot Check, forge complete, loadout buy, first kill, phase change |
| Clear choice | Strand tiles → mission grid |
| Visible progression | XP, strand mastery bars, ship unlocks, eggs |
| 60 s reward burst | Forge Invaders with loadout agency |
| Low reading load | Short Granny lines, role labels on slots |
| "I built something" | My Stories + visible loadout → fight power |

**Not v2:** worksheet packs, accounts, payments, AI free-write grading.

---

## Curriculum / craft map (informal)

| Strand | Writing focus |
|--------|----------------|
| Sentence Forge | Word choice, show-not-tell, paragraph cohesion |
| Dialogue Forge | Speech punctuation and attribution |
| Hook Forge | Audience engagement / openings |
| Power Words | Vocabulary precision |
| Sense Forge | Imagery / sensory detail |
| Fix-It Forge | Editing and grammar in context |

---

## Success criteria

1. A Year 5 class completes one next-gen mission (forge → loadout → fight) in **under 12 minutes** without teacher help.
2. Kids can name the strand they are in (“I’m in Dialogue Forge”) — not only the theme art.
3. Forge quality is felt in the fight (“I got more ammo because I forged clean”).
4. Same engagement bar as Siege Tactics: *“one more mission.”*

---

## Out of scope (v2)

- Replacing the shooter with tower defence
- Teacher dashboards / class accounts
- Free-form AI writing coach
- Rewriting all pet/hangar art
- Content pass for all 30 new missions before vertical slice ships
