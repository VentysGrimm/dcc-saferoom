# DCC Safe Room & Personal Space

Unofficial fan-made Foundry VTT v14 module for GM-assisted management of Safe Rooms and crawler Personal Spaces.

## Project direction
- Foundry VTT v14, system-agnostic integration.
- GM manages shared Safe Room configuration and approves player upgrade requests.
- Each Foundry user has a Personal Space record; module-managed resources are not synchronized to Actor inventories.
- Rulebook-backed features are distinguished from GM-defined campaign options. The core rulebook does not provide a universal price list or complete room/upgrade catalog, so costs and effects remain configurable.

## Roadmap
1. Safe Room dashboard, facilities, floor and GM notes.
2. Personal Space access, rooms, furniture and specialized equipment.
3. Gold and coupon ledgers with approval-time validation.
4. Upgrade catalog and player request / GM approval workflow.
5. Crafting-table records and upgrade tracking.
6. Optional communal spaces, Safe Room safety rules and floor-specific timers.

## Development
Targets Foundry VTT v14 ApplicationV2 and avoids assumptions about a specific DCC system ID or Actor schema. Validate in a live v14 world before production use.

## Install
Use the manifest URL in Foundry's Install Module dialog, or clone this repository into `Data/modules/dcc-saferoom`.

## Intellectual property
Unofficial fan-made utility; not affiliated with or endorsed by the Dungeon Crawler Carl rights holders. Users must supply their own legally obtained rulebook.
