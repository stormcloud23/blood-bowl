const path=require('node:path');
const projectPath=file=>path.resolve(__dirname,'..',file);
const fs=require('node:fs');
const {SKILL_CATALOG}=require('../src/engine/skills.cjs');
const counts=SKILL_CATALOG.reduce((r,s)=>(r[s.status]=(r[s.status]||0)+1,r),{});
const intro=`# Skills and traits coverage — v0.0.14

Updated October 30, 2026 using the owner's requested FFB BB2025 baseline. FFB code takes priority where it conflicts with earlier browser behavior. See [the comparison and remaining gaps](FFB-AUDIT.md), [all 108 FFB skill definitions](FFB-SKILL-MAP.md), and [FFB attribution](../THIRD_PARTY_NOTICES.md). This is a targeted port, not a claim of complete FFB parity.

Night Goblin adds Squig Rage and Squig Restraint from the [current trait definitions](https://bloodbowlbase.ru/bb2025/core_rules/skills_and_traits/#squig-rage-passive), reviewed November 21, 2026. Rage resolves before declaring an action or spending its allowance, including forced Jump Up and Wrangler Blocks, optional team-mate knockdowns and distraction. Standing Herders suppress the roll within three squares even while Distracted. These new rules extend the earlier FFB baseline.

The latest exhibition batch implements Kick Team-mate, Swoop, Lethal Flight, Animal Savagery, Trickster, Hit and Run, Dump-off, Punt, Monstrous Mouth, Pile Driver, On the Ball and Saboteur, and completes Chainsaw foul use. These share guarded decisions, attack/pass suspension, bounded reaction movement, per-Block knockdown outcomes, damage attribution and relocation restrictions. See [special actions and reaction contexts](SPECIAL-ACTIONS.md) for implementation boundaries, source paths, defaults and tests.

Diving Catch offers the active coach a catcher choice before the opposing coach, retaining delivery mode through re-rolls and bouncing failed adjacent catches from the catcher. Safe Pair of Hands offers an empty adjacent placement before eligible falls and prone placements, preserving actual knockdown turnovers while avoiding the Wrestle carrier-drop turnover. See [ball landing and placement](CATCH-PLACEMENT.md) for the pinned FFB differences and [the exhibition backlog](EXHIBITION-PARITY.md).

Diving Tackle offers the moving coach modifiers/re-rolls before the defender's selection, retains the final die and places one tackler prone without armour. Using it suppresses Shadowing; Pogo cancels its effect on jumps. Steady Footing offers a separate 6+ test before a fall, retaining any remaining movement checks and independent turnovers. Rushes precede Tentacles as in FFB. See [Diving Tackle and Steady Footing](DODGE-FOOTING.md).

Shadowing and Arm Bar use departure continuations before pickup or injury. Shadowing has one defender selection per exit and an MA-based attempt limit per turn. Arm Bar offers one selected defender's post-roll armour or injury modifier. The pinned FFB implementation suppresses both Arm Bar modifiers against Iron Hard Skin; Mighty Blow and Dirty Player injury modifiers remain available.

Earlier decisions include optional Break Tackle, Bullseye scatter re-rolls and Scatter (2) after a Superb Throw, and a team re-roll of a failed Pro check. Pro is once per player per turn; multiple team re-rolls on separate tests in one turn remain legal. Strong Arm modifies Throw Team-mate accuracy when enabled. Strong Arm and Bullseye require Throw Team-mate or Kick Team-mate in the laboratory. Lone Fouler may re-roll broken-armour doubles before injury. Argue the Call one forbids a Bribe for that send-off; other failed Bribes may be followed by further available Bribes.

Build with \`npm run build\` and verify all suites with \`npm test\`. This includes FFB-derived regression scenarios and tests that execute the actual inline browser UI against a small DOM harness.

Reviewed October 28, 2026 against the full [Blood Bowl 2025 Skills & Traits list](https://bloodbowlbase.ru/bb2025/core_rules/skills_and_traits/), [current FAQ](https://bloodbowlbase.ru/bb2025/core_rules/latest_faq/), [Foul / Argue the Call rules](https://bloodbowlbase.ru/bb2025/core_rules/the_game_of_blood_bowl/#foul-actions), and [Bribes](https://bloodbowlbase.ru/bb2025/core_rules/inducements/#0-3-bribes-0-6-for-teams-with-the-bribery-and-corruption-special-rule).

All ${SKILL_CATALOG.length} entries are accounted for: **${counts.Implemented||0} implemented**, **${counts.Partial||0} partial**, **${counts.Deferred||0} deferred**. Implemented describes support within the available actions, roster builder and local league progression. It does not certify complete FFB parity or every future roster interaction. Insignificant and Violent Innovator now have focused roster/SPP coverage; see [league skills](LEAGUE-SKILLS.md). This table and the app inventory share the same registry in src/engine/skills.cjs.

## How to try them

Select **Skills laboratory**, select a player, then use **Add a laboratory skill** in the side panel. The menu contains supported abilities and representative Loner, Animosity, and Hatred parameters. Incompatible combinations (Frenzy/Grab and Leap/Pogo) are rejected even when an owned skill is disabled. Existing matches keep their roster skills; the lab does not alter the published team profiles.

Optional benefits default on. The owning coach can switch an optional skill off before dice resolution using its side-panel control. Mandatory skills cannot be switched off. Re-rolls, Dirty Player / Mighty Blow choices, Stand Firm, Wrestle, Juggernaut, Taunt, Kick deviation and send-off decisions remain explicit. Numeric bonuses such as Extra Arms and Accurate apply when enabled. Passive effects remain applicable while prone/distracted; active effects require their stated status (with exceptions such as Jump Up and Mighty Blow during mutual knockdowns).

The **Foul / special action** button declares Foul, Stab, Projectile Vomit, Hypnotic Gaze, Breathe Fire, Chainsaw, Chomp or Punt when eligible. Foul, Hypnotic Gaze and Punt permit movement first. Use **Punt now** after moving or gaining possession. The other direct special actions do not grant a free Move. Eligible Blitz replacements appear beside the Block choices and cost one MA (with a Rush if needed); Chomp preserves Blitz continuation. Quick Foul preserves unused movement but permits no second foul; Pile Driver overrides it and ends the activation after the free foul and prone placement. Fumblerooski can be armed before the next move; Hail Mary can be selected explicitly for an in-range target and is used automatically beyond normal range.

## Coverage inventory

Throw Team-mate, Right Stuff, and Always Hungry now support declaration, movement before throwing, adjacent passenger selection, Quick/Short range, accuracy re-rolls, three-square scatter, fumbles, landing re-rolls, collision chains, crowd injury, carried balls, touchdowns, and the Troll's eating sequence. Select **Throw Team-mate practice** for a Troll and Goblin drill. Declare the action, choose the passenger in the side panel, then click a highlighted target twice. Throwing uses a separate once-per-turn allowance from Pass. Eaten players remain unavailable on later drives. Eaten players leave permanent rosters when the completed league fixture is saved.

Kick Team-mate uses a separate declaration allowance and shares the passenger/target controls. Swoop offers cardinal template and direction/distance choices; Lethal Flight supplies an opponent-only damage window. Dump-off, Trickster, On the Ball, Hit and Run and Pile Driver display the deciding coach and pause the parent action. Movement choices use square coordinates in the side panel. See SPECIAL-ACTIONS.md for FFB exceptions and remaining scope.

Sources: [Throw Team-mate and landing](https://bloodbowlbase.ru/bb2025/core_rules/the_game_of_blood_bowl/#throw-team-mate-actions), the range chart on that page, and the trait entries in the Skills & Traits list.

| Entry | Category | Use | Status | Coverage / remaining dependency |
| --- | --- | --- | --- | --- |
`;
const rows=SKILL_CATALOG.map(s=>`| ${s.name} | ${s.category} | ${s.kind}${s.mandatory?' *':''} | ${s.status} | ${s.notes.replaceAll('|','/')} |`).join('\n');
fs.writeFileSync(projectPath('docs/SKILLS.md'),intro+rows+`\n
## Validation and remaining work

Run \`npm run build\`, then \`node --test tests/rules/movement.test.cjs tests/rules/match.test.cjs tests/rules/skills.test.cjs\`. Tests use injected dice for movement, passing, activation traits, Block timing, Foul modifiers, send-offs, Bribes, end-of-drive Secret Weapon handling, Leader pools, and catalogue completeness. All browser engines are checked against their source and compiled together.

The in-memory interruption stack supports current reactions and airborne bomb continuations. Grouped damage, casualties/treatment, roster creation and local league progression have dedicated regression suites. Remaining exhibition and progression boundaries are recorded in EXHIBITION-PARITY.md and LEAGUES.md; coverage labels do not certify complete rules parity.

The latest pinned passing audit fumbles natural ones and modified totals below one, preserves PA 1+ success at modified one, and uses FFB interception geometry without an unsupported Stunty interception penalty. See PASSING-DRIVE-AUDIT.md for the executable-source comparison and fixtures.
`);
