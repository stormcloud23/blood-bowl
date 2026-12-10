# November 2026 rules audit

Source: [Blood Bowl Base — latest FAQ](https://bloodbowlbase.ru/bb2025/core_rules/latest_faq/), reviewed 9 December 2026. These rulings override older FFB parity expectations.

Implementation and regression coverage:

| Area | Tests |
| --- | --- |
| Roster corrections, declaration eligibility, rain, prerequisites, purchasing, hiring order | `november-2026-faq.test.cjs` |
| Passing and possession | `passing-audit.test.cjs`, `movement.test.cjs` |
| Dodge reactions and repeated jumps | `departure-reactions.test.cjs`, `skills.test.cjs` |
| Bullseye, Brawler, Lone Fouler | `ffb-regression.test.cjs`, `skills.test.cjs` |
| Bombs and Ball & Chain | `outliers.test.cjs` |
| Distracted defenders, Dump-off, Eye Gouge, Trickster, Pick-me-up, Stab, Pile Driver, Saboteur | `special-actions.test.cjs` |
| Simultaneous defensive assists and Grim Ironjaw | `multiple-block.test.cjs`, `star-injury.test.cjs` |
| Steady Footing and damage prevention | `dodge-footing.test.cjs`, `wizards.test.cjs` |
| Captain lifecycle and free Pro | `team-rules.test.cjs` |
| Interactive controls | `throw-ui.test.cjs`, `workspace-ui.test.cjs` |

Steady Footing follows the FAQ's explicit examples, including defending against a Block. It prevents knockdowns/falls, not direct armour attacks or prone placement. Successful prevention precedes armour and preserves continuation and independent turnover causes.

Existing team tiers already match the supplied eleven-a-side table. Tournament skill packs, Mega-star restrictions and Sevens have no playable mode here; their rulings do not add restrictions to exhibition or league play. Saved league profiles remain historical snapshots; new hires use the corrected catalogue.
