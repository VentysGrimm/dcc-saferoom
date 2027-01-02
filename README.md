# DCC Safe Room & Personal Space — Rebuild 1.0.0

Clean Foundry VTT v14 implementation for the Dungeon Crawler Carl system.

## DCC HUD integration
When dcc-hud is active, this module registers a GM-only external interface with game.dccHud.registerInterface. The registration sets console:true, so Safe Room & Personal Space appears in the HUD GM Console under Module tools. The HUD owns the panel shell; this module owns the manager and campaign data. Standalone module menu and Ctrl+Shift+R remain available.

## Systems
- Shared Safe Room facility catalogue.
- Character-linked Personal Spaces.
- Guild Room records.
- Player upgrade requests and GM approval/rejection.
- Shared resource balances and campaign floor settings.
- Foundry Region assignment for Safe Room and outside locations.
- Actor class/race analysis with configurable data paths and review-only facility suggestions.
- Loot-box opening guard for the owning Actor item sheet while the owner token is inside a designated Safe Room or Personal Space Region.
- Resizable manager with independently scrollable content.

## Rulebook references
The character engine exposes Race 25 BP, Class 30 BP, up to 5 detriment bonus points per build, benefit costs Minor 1 / Moderate 2 / Major 3 / Extreme 4 / Epic 6, and Class Passive Skill limit 5. Full interactive custom-build editing remains a subsequent implementation stage.

## Compatibility and limitations
Targets Foundry v14 and dungeon-crawler-carl system 2.0.0. Actor paths default to system.class, system.race and system.level; configure them to match the installed system schema. Suggested facilities do not grant character abilities. A live Foundry world test is still required; third-party item-sheet actions and Actor paths have not been verified against every system build.
