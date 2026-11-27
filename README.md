# Granny Boom

**The game that lets you slay aliens while you improve your writing.**

A guided writing tool for 8–12 year-old native English speakers who need help moving past basic sentences into sharper, more vivid prose — with a 60-second arcade chaser starring Granny and her cupcake nukes.

Live: [grannyboom.com](https://grannyboom.com)  
Repo name: `gforge` (retained from early testing)

---

## Next-gen (Siege Tactics standard)

Product direction is locked in the design docs — writing **strands** (current forge rolled into Sentence Forge + five technique strands), and an arcade upgrade where **forge quality funds a loadout shop** before the 60s fight.

| Doc | Purpose |
|-----|---------|
| [`docs/GDD.md`](docs/GDD.md) | Locked strands, session loop, forge→fight economy, arcade DNA, architecture target |
| [`docs/VERTICAL-SLICE.md`](docs/VERTICAL-SLICE.md) | First build: Dialogue Forge mission → loadout → fight |

**Do not expand into the full content pass until the vertical slice is reviewed.**

Quality bar: match [Siege Tactics](https://siege.grannyboom.com) — skill taxonomy, modular code, forge-as-gate, tactical payoff.

---

## How it works (live v1)

- Pick a topic (**Sport, Adventure, Mystery, Sci-Fi, Fantasy, Horror**) and a story.
- Each story is a **5-sentence narrative paragraph**.
- For each sentence, you're shown a fixed opener and a few containers of word/phrase choices.
- Pick the **best option** in each container — distractors teach against vague nouns, basic verbs, filter words and tell-not-show writing.
- Press **Check**. Wrong picks turn red so you can fix them.
- Once the sentence is correct, **type it out** word-for-word as reinforcement.
- After all 5 sentences, your **full paragraph** is revealed and saved to **My Stories**.
- Finishing a story unlocks a **60-second Forge Invaders arcade reward**.

## Forge Invaders (live v1)

A retro space-shooter you earn the right to play. Features:

- Four player ships unlocked with XP (Mk I → Vanguard Mk IV).
- **Granny Boom** can drop in as a surprise ship — she lobs nuke cupcakes with curving trajectories, smoke trails and a wide AOE blast.
- Five distinct monster ranks, a swooping mother ship, and the **Grand-Daddy** boss who arrives after five cleared waves.
- Beat the boss to enter **HYPER MODE** — faster, twitchier, hotter.

## Stories (live v1)

36 stories total — 6 per topic across six themes, split across 3 difficulty levels (L1, L2, L3). Theme-complete eggs unlock when every story in that theme is forged. In next-gen these become **Sentence Forge** missions; themes stay as flavour skins.

## Run locally

Just open `index.html` in a browser. All state is saved in `localStorage`.

## Deployment

Hosted on GitHub Pages at https://planomy.github.io/gforge/  
Custom domain: https://grannyboom.com  

Deploy workflow: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
