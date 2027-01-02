# DCC Safe Room & Personal Space — 1.7.0

Foundry VTT v14 module for the Dungeon Crawler Carl system.

## GM Console integration
When DCC HUD is active, Safe Room registers a GM-only external interface with `game.dccHud.registerInterface` and `console: true`. It appears in the HUD GM Console. The module also provides its own Foundry settings menu and Ctrl+Shift+R keybinding.

## Operational panels
- **Overview:** campaign resource ledger, facility counts, activity log and integration status.
- **Safe Room:** create, enable, disable and delete shared facilities.
- **Personal Spaces:** create a space for a player character, assign its Foundry Region, add rooms and upgrades, and edit its resource balances.
- **Guild Rooms:** create guild headquarters, add crawler members, rooms and upgrades.
- **Requests:** submit player requests and approve or reject them as GM.
- **Loot Forge:** read the DCC System AI loot board and award available records to crawler PCs through the System AI API. Loot Forge-generated records must first be imported to the System AI board.
- **Merchants:** create System AI merchant records and add stock through the System AI merchant API.
- **Character:** read configured Actor class/race/level paths and add review-only facility suggestions.

## DCC suite integrations
- **DCC HUD:** GM Console interface registration.
- **DCC Core:** module registry, compatibility check and event publication.
- **DCC System AI:** Loot Board award operations and Merchant Directory / stock operations.
- Safe Room changes publish the `saferoom.changed` DCC Core event when Core is available.

## Region-gated loot boxes
The module intercepts the configured `data-action="openBox"` action for an Actor-owned Item of type `box`. The owning crawler token must be inside the campaign Safe Room Region or that Actor's assigned Personal Space Region. This is a compatibility-sensitive hook and still needs validation against the installed DCC item sheet.

## Rulebook build references
The character engine exposes the rulebook's custom build constants: Race 25 BP, Class 30 BP, maximum +5 detriment bonus points per build, benefit costs Minor 1 / Moderate 2 / Major 3 / Extreme 4 / Epic 6, and a Class Passive Skill limit of 5. The interactive custom race/class builder and automatic application of benefits are not implemented yet. Character suggestions are advisory and do not grant abilities.

## Important implementation notes
- Campaign resources and costs are GM-managed ledgers. Upgrade costs are entered by the GM; the module does not infer prices from the rulebook.
- Adding an upgrade records its selected resource cost and description. It does not automatically create an Active Effect or alter an Actor's stats.
- Merchant stock and purchases are managed by System AI; this module does not independently deduct undocumented Actor gold fields.
- Actor paths default to `system.class`, `system.race` and `system.level`. Configure them to match the installed system schema.
- Foundry runtime validation remains necessary, especially for item-sheet action compatibility and Region containment behavior.


## Version 1.2.0 button wiring

- Loot Board records are loaded asynchronously and normalized for award-button availability; merchant records support array or wrapped API responses.
- Region selectors now retain the currently assigned Safe Room and Outside Region selections.
- Personal Space managers can create a GM-defined Foundry Active Effect on the owning Actor from the new **Add Check / Buff** action. The GM supplies an exact `system.*` data path, modifier mode/value, and optional round duration. This uses Foundry Active Effects; whether a particular DCC check consumes the chosen data path depends on the DCC System data model.
- Guild member names now render from each guild's own member list.

Live Foundry v14 and DCC System AI integration testing is still required.


## Version 1.3.0 — Custom Race / Class Workshop

- Added GM actions to create Race (25 BP) and Class (30 BP) drafts, add benefits, add detriments, remove entries, validate totals, and delete drafts.
- Benefit tiers use the rulebook costs: Minor 1, Moderate 2, Major 3, Extreme 4, Epic 6 BP. The Character tab now displays example benefit categories by tier.
- Detriments are capped at +5 BP per build. Stat penalties calculate 1 BP per 2 points of penalty; skill and other detriments require GM-assessed BP. Class Passive Skill benefits are capped at 5 BP.
- Validated custom build names are included when matching Actor class/race values. Validation checks arithmetic and caps only; GM review is still required for theme, prerequisites, stacking, detriment severity, and final rules interpretation. The builder does not overwrite Actor class/race fields or automatically grant benefits.
- Build drafts are stored in the module's world campaign settings.

Live Foundry testing remains necessary, especially to confirm the DCC Actor field paths and the exact Active Effect keys used by system checks.


## Version 1.4.0 — Protected Region declarations and three-strike rule

- GM Settings now declares the campaign Safe Room Region, optional Outside / ejection destination Region, and a separate Region for each Personal Space.
- Personal Space Region assignments can be set in GM Settings or from the Personal Spaces panel. These assignments are used by the loot-box gate and the strike ejection rule.
- Added a GM-managed three-strike ledger per Actor. Select exactly one crawler token and use **Issue Strike** to record a reason. On the third strike, the selected token is moved outside the protected Safe Room or its owner's Personal Space Region.
- The ejection routine first tries the declared Outside Region, then scene corners, and verifies that the token is no longer inside the protected Region. If no valid destination is found, it restores the original position and reports the failure.
- GM can disable enforcement, reset a selected Actor's strikes, and choose whether successful ejection resets the counter. The threshold is fixed at three.
- Strikes are deliberately GM-issued; this version does not infer combat, theft, or other misconduct automatically. That keeps enforcement tied to the table's interpretation of a strike.

Live Foundry v14 testing is required to verify Region bounds, token document containment checks, and token movement in the installed system.


## Version 1.5.0 — Targeted attack detection and GM-approved random ejection

- Uses the DCC system's actual attack-card flags: `dcc.isToHit` identifies weapon attack rolls and `dcc.hasTarget` confirms a target was selected and resolved on the attack card.
- When the attacking token is inside the campaign Safe Room Region or its own Personal Space Region, the active GM is asked whether to eject the attacker.
- The prompt identifies the attacker, target name and protected Region. No token moves unless the GM approves.
- On approval, the attacker is moved once to a random, grid-snapped, unoccupied position outside all of that Actor's protected Regions. The destination is checked using Foundry v14 token containment test points and Region `testPoint` before the token is moved.
- The action is written to the campaign audit log. The feature can be disabled in GM Settings.
- Detection is limited to DCC weapon attack cards carrying both system flags. Skill checks, spell checks, attack-bonus-only rolls, untargeted attacks and damage rolls do not trigger it.

The implementation was checked against the DCC system's current public source, including `rolls-weapon-mixin.mjs` and `enhanced-attack-card.mjs`, and Foundry v14 Region/Token API documentation. A live Foundry session is still required to verify end-to-end behavior with the exact installed DCC system build and any combat/chat customizations.


## Version 1.7.0 — Safe Room sheet routing and facility options

- The DCC HUD GM Console Safe Room button now opens the module window directly on the Safe Room sheet instead of the Overview panel.
- The public API supports `game.dccSafeRoom.open("safe")` to open the Safe Room panel directly; the default still opens Overview.
- Shared Safe Room facilities now support type, tier, capacity, description/access rules and service/benefit details, plus editing, room creation, and upgrade creation. Existing resource ledger costs apply to shared facility upgrades.
- Safe Room, Personal Space and Guild interfaces remain resizable and scrollable.
