# DCC Safe Room & Personal Space

A GM-assisted set of tools for managing Safe Rooms, Personal Spaces, character-related facilities, and upgrades in a Dungeon Crawler Carl campaign. All Safe Room module workspaces can be resized. The active workspace scrolls vertically, navigation scrolls horizontally when needed, and content adapts to narrower windows without forcing the entire application beyond its bounds.

## Safe Room Management

- Manage shared Safe Room facilities and services.
- Control which facilities and upgrades are available to players.
- Unlock or lock facilities as the campaign progresses.
- Maintain a configurable catalog of rooms, installations, furniture, and upgrades.
- Set upgrade costs, coupon requirements, and floor restrictions.
- Review player upgrade requests and approve or reject them.
- Detect token targeting and untargeting activity on the active scene.
- Detect DCC attack rolls from their attack-card data and record the attacker and targeted tokens.
- If an attack card does not identify its attacker, let the GM target the attacking token and resolve it through a fallback control.
- Apply strike review to PC, NPC, and mob Actors, not only player characters.
- Select a painted Foundry Region as the Safe Room boundary and a second Region as the outside destination.
- Notify the GM when a DCC attack card is detected inside the Safe Room and let the GM assign strike one, two, or three.
- Lock the offending Actor after strike one or two until the GM releases the lock.
- On strike three, teleport the offending token to the configured outside Region using Foundry Region teleportation.
- Review pending strike notifications, locked Actors, and recent combat activity in the GM panel.

## Personal Spaces

- Link each Personal Space to its crawler's PC Actor.
- Display the character's race, class, Stats, Skills, and Spells alongside the rooms and facilities they own.
- Let the GM configure Skill Checks, Stat Checks, custom roll-formula checks, and passive activities for each installed room or facility.
- Let the GM add related buff options while creating custom checks, then apply or remove those buffs on the linked character.
- Assign a painted Foundry Region to each Personal Space for location-based access.
- Roll Skill and Stat Checks using the character's DCC rules and current character data.
- Show crafting-table tier bonuses for crafting checks.
- Let the GM define buff options for individual improvements and apply or remove those buffs on the linked character.
- Keep each character's rooms, crafting facilities, upgrades, and resources organized in one place.
- Track Gold, Personal Space Coupons, Room Coupons, Crafting Table Upgrade Coupons, and upgrade tickets.
- Record purchases, redemptions, and upgrade history.

## Loot Box Access

- Restrict the opening action to the specific loot box's own item sheet.
- Verify that the selected box is an actual embedded item in a character Actor's inventory.
- Keep the box locked until its owning character's token is inside a GM-designated Safe Room Region or that character's assigned Personal Space Region on the active Scene.
- The GM remains responsible for placing the box and preparing its contents; Loot Forge creation and placement are not restricted.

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

## DCC HUD Integration

When **Dungeon Crawler Carl HUD** (`dcc-hud`) is active, Safe Room & Personal Space registers a GM-only interface in the HUD's GM Console under **Module tools**. The interface provides a launch button for the full resizable Safe Room Manager. The standalone Foundry scene-control and module settings entry points remain available when the HUD is not installed.

## GM Oversight

- Keep upgrade availability, costs, floor requirements, and approvals under GM control.
- Use configurable campaign rules where the core rulebook does not prescribe a universal price or upgrade list.
- Review character-based recommendations and custom race or class builds before approving campaign changes.

---

Unofficial fan-made utility; not affiliated with or endorsed by the Dungeon Crawler Carl rights holders. Users must supply their own legally obtained rulebook.
