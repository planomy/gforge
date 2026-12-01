# Hook Forge Punch Meter implementation validation

Branch: `hook-punch-meter-validation`. Main is deliberately not updated until a real browser verifies the complete application.

## Implementation decisions
- All 36 authored scenarios, six per original mission ID. Mission levels, reward IDs and save records are unchanged.
- Explicit completion after each of the six elements is attempted and the final score is at least 75%. Paragon requires at least 90% for each accepted opening in the mission. Choices can be revised freely before acceptance. These thresholds were not finalised in the approved design; they are provisional implementation choices.
- Existing reward router and its XP, coin, replay, egg and battle paths remain in place. Hook-specific hub instructions reflect the new Paragon criterion.
- All roles stay fixed except the optional Develop/Atmosphere swap in The locked attic and The town without sound, with live flow scoring.
- Author-assigned craft values, mission-focus weights, and targeted cross-choice rules are heuristics, not AI essay marking. The scoring suite cannot establish semantic coherence for every possible paragraph.
- Content was refined for independent context, antecedents, continuity and precise details. No other forge engine or data was changed.

## Executed
Run `node tests/hook-punch-meter.test.cjs` from the repository root. The saved test suite was also executed against the committed branch sources in a JavaScript runtime:
- 26,244 standard combinations and 1,458 alternate flow combinations.
- 42 scenes exercised through simulated DOM events, 7 mission runs, including a replay, plus abandonment.
- 30,895 passing assertions; reward router invoked with mocked game state, storage, egg queue and battle launch.
- Mission IDs, script load order, no credit before completion, no revision penalty, no duplicate set award, XP and coin payouts, replay discounts, Hook egg queue, Cold Open hand-off, and persistence checked.

## Required browser gate
Use the actual game in Chrome and Safari, with a normal desktop viewport and a narrow viewport. Verify paragraph and meter visibility, tab strength dots and highlight, choice/tip stability, the optional flow control, focus/tab navigation, no horizontal overflow, and the real shop/battle/egg animation. Compare to the approved prototype visually. Simulated DOM tests do not verify layout, browser compatibility or the actual arcade. Main must not be advanced until these checks pass.
