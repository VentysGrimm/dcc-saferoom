# DCC Safe Room & Personal Space

Foundry VTT v14 module for GM-assisted Safe Room and Personal Space management in the Dungeon Crawler Carl system.

## v0.5.0
- Added live PC Actor analysis using configurable class/race data paths and automatic assigned-character / controlled-token resolution.
- Added a Character Analysis panel with premade class/race matching and GM-reviewed facility proposals; Actor updates refresh the analysis.
- Added a Custom Build Lab with Race (25 BP) / Class (30 BP) budgets, tier references, detriment bonus limits and Passive Skill cap validation.
- Added individual world settings for Actor class, race, class type and specialization paths.

# v0.4.0
- Added an Actor-analysis and character-build rules engine in `scripts/character-engine.js`.
- Reads class, race, class type and specialization from configurable Actor data paths; returns exact/possible premade matches and flags uncertain matches for GM review.
- Includes a structured starter reference index of premade race/class archetypes and trait tags used to generate Personal Space facility proposals.
- Adds custom Race (25 BP) and Class (30 BP) build validation, separate budgets, detriment cap (5 extra BP), tier costs, and Class Passive Skill cap (5).
- Generated facilities are proposals only; they do not grant character abilities or install upgrades automatically.

## v0.3.0
- Class/race-aware room and upgrade recommendations based on the core rulebook's character creation section.
- Class and race profile fields; recommendations cover arcane crafting, alchemy, smithing, sapper workshops, tattoo artistry, performance, shrines, druidic gardens, martial training, stealth, commerce, necromancy and ancestry-specific habitats.
- Class-granted crafting tables are floor-gated to Floor 4 by default, matching the rulebook's statement that class tables appear when a Personal Space is acquired (Fourth Floor or later).
- Race accommodations are optional facilities and do not automatically grant racial benefits.

## v0.2.0
- Personal Space progression records, rooms, installations and crafting tables.
- Configurable upgrade catalog, Floor gates, coupon / gold / ticket costs and GM approval.
- DCC System AI Merchant & Shop Manager integration: browse shared merchant stock and record crawler purchases through the published `game.dccSystemAI.merchants` API.
- Loot Forge ticket integration through the System AI Loot Board: imported Personal Space Upgrade Tickets can be redeemed into a Personal Space ticket balance.
- Per-player resource ledgers and purchase / redemption audit records.
- Existing Safe Room facilities and player request workflow retained.

## Integrations
### DCC System AI
Requires the optional `dcc-systemai` module to be enabled for merchant and Loot Board integration. Merchant transactions use `game.dccSystemAI.merchants.recordPurchase(shopId, data)`; ticket redemption uses `game.dccSystemAI.loot.getRecords()` and `award(recordId, actorId)`.

System AI deliberately does not modify the DCC Actor's gold field. The module preserves this behavior: the merchant purchase is recorded and the upgrade installed, but the GM must apply the gold deduction using the DCC system's normal procedure.

### DCC Loot Forge
Loot Forge remains optional and communicates through System AI's existing `game.dccSystemAI.loot.importLootForgeResult({items, source, floor})` bridge. Records whose name/category/description identify them as Personal Space upgrade tickets are listed in the Safe Room manager. Redeeming a ticket marks the Loot Board record awarded and adds ticket credits to the selected Personal Space. Ticket records are deduplicated by source loot record ID.

## Rules and GM configuration
The tabletop core rulebook references Personal Spaces, furniture, specialized equipment, Bopcas and coupon types but does not provide a complete universal price list or comprehensive upgrade catalog. Upgrade costs, floor gates and effects therefore remain configurable and GM adjudicated. The Personal Space unlock floor defaults to 3 and can be changed by the GM.

## Install
Install this repository as `Data/modules/dcc-saferoom` or use the manifest:
`https://raw.githubusercontent.com/VentysGrimm/dcc-saferoom/main/module.json`

Enable the Dungeon Crawler Carl game system (2.0.0+) and this module. Enable DCC System AI for merchant and Loot Forge integration.

## Limitations
- Currency is not automatically changed on Actor Sheets; apply gold deductions through the DCC system's supported procedures.
- This build is not yet verified in a live Foundry v14 world.
- Merchant purchase records and Personal Space installations are persisted separately; if a world save fails between operations, the GM should reconcile the transaction history.
- Ticket matching uses identifying text in Loot Board name/category/description/source. Configure Loot Forge ticket output with an explicit Personal Space Upgrade Ticket name or category.

Unofficial fan-made utility; not affiliated with or endorsed by the Dungeon Crawler Carl rights holders. Users must supply their own legally obtained rulebook.


## Character rules engine (v0.4.0)
The rules engine exposes `game.dccSafeRoom.characterBuilder` with `analyze(actor)`, `validateBuild(build, type)`, `rules`, `benefits`, `detriments`, and `database`. Actor data paths default to `system.class`, `system.race`, `system.classType`, and `system.specialization`; worlds using a different DCC system schema should set `game.settings.set('dcc-saferoom', 'actorFieldPaths', {class: '...', race: '...', classType: '...', specialization: '...'})` to the actual dot paths. The Character Analysis panel reads directly from a selected or automatically resolved PC Actor. It is shown in the Safe Room manager rather than injected into the system-owned Actor sheet UI. The Custom Build Lab currently validates JSON-entered benefit/detriment selections; it does not automatically apply abilities to Actors. The premade index is a starter matching reference, not a complete transcription of every published option.
