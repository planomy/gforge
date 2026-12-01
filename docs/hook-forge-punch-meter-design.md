# Hook Forge — Punch Meter workshop
Approved design direction, 1 December 2026. This is a design specification, not an implemented feature.

## Approved layout
One compact, single-screen writing cockpit (desktop first; responsive on smaller screens). Preserve the approved clean navy prototype, rather than the previous scrolling worksheet.
- Header: small Hook Forge / Master Storyteller label, scene title on the left, prominent semicircular Punch Meter on the right, always visible. Show percentage, immediate signed score change after a choice, and brief status. No "Opening 1 of 6" label.
- Directly below: a generous, stable reading surface containing the complete opening paragraph. Highlight ONLY the passage currently being edited in blue; keep all other text neutral. Keep the paragraph visible throughout.
- Directly below: six tabs in one horizontal strip, no tab numbers. Active tab blue, independent small strength dot underneath each label: green strong, orange could be stronger, red needs work, grey not attempted. No bottom colour key.
- Below tabs: selected writing objective in full, one plain-English question, three full-width plausible alternatives, selected choice outlined blue, short Granny tip specific to the choice. Previous/Next navigation, no page jump. Keep dimensions steady as choices change.
- No additional decorative clutter. On small screens keep the dial and paragraph accessible; allow local scrolling rather than clipping text.

## Six elements (exact sequence)
| Tab | Learning objective | Example plain-English question |
|---|---|---|
| Grab | Grab the reader's attention | Which opening grabs you immediately? |
| Intrigue | Show something strange to create curiosity | What could make the reader wonder what's going on? |
| Develop | Develop the event further | What could Granny do next? |
| Atmosphere | Build atmosphere to deepen the mystery | How can we make the street feel more mysterious? |
| Tension | Create tension by raising the stakes | How could things get worse for Granny? |
| Cliffhanger | Leave the reader hanging for more | Which ending makes you want to read on? |

## Learning mechanics
Every selection contributes actual text to the same paragraph. Changes instantly update the paragraph, active blue highlight, individual strength dot, overall dial and signed score delta. No wrong-answer penalty, no checking button during exploration, no coin loss for revision. Let students revisit any tab. Alternatives must be believable and grammatically valid, differing in effect rather than absurd wrong answers. Reward precise, concise writing as well as longer descriptive writing. Allow multiple strong combinations. Score individual craft AND coherence across choices (e.g. repetition, cause and effect, tension supported by ending). Authored heuristic scoring, not objective AI grading. Green means effective for the current writing goal, not universally correct. Consider orange for moderately effective options; red only for genuinely weak options. An excellent paragraph need not have all green dots.

Where event sequencing is pedagogically useful, provide a compact optional reordering interaction with graded flow scores and immediate feedback; preserve the logical roles of opening, stakes and ending. Do not impose a single correct sequence if others work.

## Approved prototype example: The town without sound
Opening: Granny slammed on the brakes. Not a sound.
Intrigue: A dog opened its jaws to bark. Silence.
Develop: Granny clapped her hands twice.
Atmosphere alternatives: The street felt strange. / Granny watched people talking in complete silence. / All around her, mouths moved and shop bells swung in an eerie, soundless world.
Tension: A truck sped towards a child on the crossing. No one heard its horn.
Cliffhanger: Granny tried to scream. The truck kept coming.
All text changes live, including signed change in meter reading. Improve cross-choice cohesion and pronoun references before implementation; avoid rewarding repetition of the same silence clue.

## Next steps (proposed, not yet approved as implementation details)
1. Build a reusable workshop component for Mission 6 (Master Storyteller), first scenario only, ideally as a clearly isolated pilot. Preserve original other missions and all progression/XP/coin/egg systems.
2. Agree on a completion mechanism and green threshold (e.g. explicit Forge opening action after all six elements attempted, with multiple qualifying combinations; experimentation never reduces rewards). Keep a visible but unobtrusive exit/finish control. Do not grant completion simply for opening a prefilled paragraph.
3. Test all 729 three-choice combinations for score range, coherence and qualifying alternatives; verify tab switching, feedback, reward once-only, desktop viewport fit, Safari/Chrome and keyboard accessibility.
4. Test the pilot with children and refine. Only then extend to all six Master Storyteller scenarios and consider applying the pattern to earlier missions. Other forges should retain their own appropriate interactions, not become copies of Hook Forge.
