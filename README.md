# DCC Safe Room & Personal Space

A GM-assisted set of tools for managing Safe Rooms, Personal Spaces, character-related facilities, and upgrades in a Dungeon Crawler Carl campaign.

## Safe Room Management

- Manage shared Safe Room facilities and services.
- Control which facilities and upgrades are available to players.
- Unlock or lock facilities as the campaign progresses.
- Maintain a configurable catalog of rooms, installations, furniture, and upgrades.
- Set upgrade costs, coupon requirements, and floor restrictions.
- Review player upgrade requests and approve or reject them.
- Detect token targeting and untargeting activity on the active scene.
- Detect DCC attack rolls from their attack-card data and record the attacker and targeted tokens.\n- If an attack card does not identify its attacker, let the GM target the attacking token and resolve it through a fallback control.\n- Apply strike review to PC, NPC, and mob Actors, not only player characters.
- Select a painted Foundry Region as the Safe Room boundary and a second Region as the outside destination.\n- Notify the GM when a DCC attack card is detected inside the Safe Room and let the GM assign strike one, two, or three.\n- Lock the offending Actor after strike one or two until the GM releases the lock.\n- On strike three, teleport the offending token to the configured outside Region using Foundry Region teleportation.\n- Review pending strike notifications, locked Actors, and recent combat activity in the GM panel.

## Personal Spaces

- Link each Personal Space to its crawler's PC Actor and use the Actor's live DCC data for room activities.
- Present the Personal Space as an Actor-linked workspace with its rooms, crafting tables, installations, and character information.
- Configure room activities as Skill Checks, Stat Checks, or passive activities that do not require a roll.
- Roll configured Skill and Stat Checks through the DCC system's native roll engine.
- Show crafting-table tier bonuses alongside configured crafting checks so they can be included in the DCC roll dialog.
- Let the GM attach custom buff options to specific installed improvements.
- Apply selected buffs as DCC system Feature items on the linked Actor, so the system's normal modifier engine handles them.
- Keep GM-applied buffs active until the GM removes them.
- Track each player's Gold, Personal Space Coupons, Room Coupons, and Crafting Table Upgrade Coupons.
- Record purchases, redemptions, and upgrade history.
- Keep character resources and Personal Space upgrades organized separately for each player.

## Character Analysis

- Read a character's class and race from their Actor information.
- Compare the character against a reference collection of premade classes and races.
- Identify likely matches and surface uncertain matches for GM review.
- Use class, race, and character traits to suggest relevant Personal Space rooms, facilities, and upgrades.
- Treat suggested facilities as recommendations for GM approval; they do not automatically grant racial or class abilities.

## Custom Race and Class Build Lab

- Help players and GMs plan custom races and classes using the core rulebook's build-point framework.
- Keep Race and Class budgets separate: 25 Race Build Points and 30 Class Build Points.
- Reference benefit tiers and their build-point costs.
- Account for detriments that grant additional points, up to 5 bonus points per Race or Class build.
- Check the Class limit of 5 points spent on Passive Skills.
- Review a proposed build's point totals and flag rule-limit issues for GM adjudication.

## Class- and Race-Informed Facilities

Character analysis can suggest facilities that support a character's identity and abilities, including:

- Arcane study, spellcraft, and magical research spaces.
- Alchemy, potion-making, and specialized crafting facilities.
- Smithing, weapon training, and armor-related workspaces.
- Sapper workshops and engineering spaces.
- Tattoo artistry and other specialized trades.
- Performance spaces, shrines, and druidic gardens.
- Martial training, stealth, commerce, and necromancy facilities.
- Ancestry-inspired habitats and accommodations.

These are optional Personal Space features. A suggested room or facility does not create, improve, or replace a character ability.

## Merchant and Loot Integrations

### DCC System AI Merchant

- Browse shared merchant stock.
- Record purchases made through supported System AI merchants.
- Keep merchant purchase records associated with Personal Space upgrade activity.
- Gold deductions remain subject to the campaign's normal GM procedure.

### DCC Loot Forge

- Recognize Personal Space Upgrade Tickets imported through the supported Loot Forge connection.
- Make eligible tickets available for redemption through the Safe Room.
- Track redeemed tickets and apply their value to the selected Personal Space's ticket balance.
- Prevent the same Loot Forge ticket record from being redeemed more than once.

## GM Oversight

- Keep upgrade availability, costs, floor requirements, and approvals under GM control.
- Use configurable campaign rules where the core rulebook does not prescribe a universal price or upgrade list.
- Review character-based recommendations and custom race or class builds before approving campaign changes.

---

Unofficial fan-made utility; not affiliated with or endorsed by the Dungeon Crawler Carl rights holders. Users must supply their own legally obtained rulebook.
