const MODULE_ID = "dcc-saferoom";
const SETTING = "campaignData";
const clone = value => foundry.utils.deepClone(value);

function defaults() {
  return {
    schemaVersion: 1,
    campaign: { floor: 1, safeRoomName: "Current Safe Room" },
    safeRoom: { name: "Current Safe Room", gmNotes: "", facilities: [
      { id: foundry.utils.randomID(), name: "Bopca food service", notes: "GM-configured service." },
      { id: foundry.utils.randomID(), name: "Common-area entertainment", notes: "Shared screens and entertainment." },
      { id: foundry.utils.randomID(), name: "Rented magical beds", notes: "Availability and price set by GM." }
    ] },
    players: {}, requests: [], audit: [],
    catalog: [
      { id: "space-coupon", name: "Personal Space Coupon", category: "Room expansion", description: "GM defines the entitlement.", costGold: 0, costCoupons: 1, couponField: "personalSpaceCoupons", enabled: true },
      { id: "room-coupon", name: "Room expansion coupon", category: "Room expansion", description: "Record a room-type expansion; GM defines the room.", costGold: 0, costCoupons: 1, couponField: "roomCoupons", enabled: true },
      { id: "furnishing", name: "Furniture / specialized equipment", category: "Furnishing", description: "GM defines item and effect.", costGold: 0, costCoupons: 0, couponField: "", enabled: true },
      { id: "crafting-table", name: "Crafting table", category: "Crafting", description: "GM or Class determines table type and availability.", costGold: 0, costCoupons: 0, couponField: "", enabled: true },
      { id: "table-upgrade", name: "Crafting Table Upgrade Coupon", category: "Crafting", description: "Apply to an eligible table; GM records effect.", costGold: 0, costCoupons: 1, couponField: "craftingTableUpgradeCoupons", enabled: true }
    ]
  };
}
function data() { return game.settings.get(MODULE_ID, SETTING) ?? defaults(); }
async function save(value) { await game.settings.set(MODULE_ID, SETTING, value); return value; }
function spaceFor(d, userId = game.user.id) {
  d.players[userId] ??= { ownerId: userId, name: "Personal Space", description: "", unlocked: false, rooms: [], installations: [], resources: { gold: 0, personalSpaceCoupons: 0, roomCoupons: 0, craftingTableUpgradeCoupons: 0 }, gmNotes: "" };
  return d.players[userId];
}
async function askText(title, initial = "") {
  const result = await foundry.applications.api.DialogV2.prompt({
    window: { title },
    content: `<form><div class="form-group"><label>${foundry.utils.escapeHTML(title)}</label><input name="value" type="text" value="${foundry.utils.escapeHTML(initial)}"></div></form>`,
    ok: { label: "Save", callback: event => event.currentTarget.form?.elements.value?.value ?? "" },
    rejectClose: false
  });
  return result?.trim?.() || null;
}

class SafeRoomApp extends foundry.applications.api.HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "dcc-saferoom", classes: ["dcc-saferoom"], tag: "section",
    window: { title: "DCC | Safe Room & Personal Space", icon: "fa-solid fa-door-open", resizable: true },
    position: { width: 920, height: 760 },
    actions: {
      saveSafeRoom: SafeRoomApp.prototype.saveSafeRoom,
      savePersonal: SafeRoomApp.prototype.savePersonal,
      unlockSpace: SafeRoomApp.prototype.unlockSpace,
      requestUpgrade: SafeRoomApp.prototype.requestUpgrade,
      approve: SafeRoomApp.prototype.approve,
      reject: SafeRoomApp.prototype.reject,
      addFacility: SafeRoomApp.prototype.addFacility
    }
  };
  static PARTS = { main: { template: `modules/${MODULE_ID}/templates/main.hbs` } };
  async _prepareContext() {
    const d = data(), me = spaceFor(d);
    const spaces = Object.entries(d.players).map(([userId, s]) => ({ ...s, userId, ownerName: game.users.get(userId)?.name ?? userId }));
    return { isGM: game.user.isGM, campaign: d.campaign, safeRoom: d.safeRoom, personal: me, personalUnlocked: me.unlocked,
      catalog: d.catalog.filter(x => x.enabled), allCatalog: d.catalog, spaces,
      requests: d.requests.map(r => ({ ...r, pending: r.status === "pending" })), floor: d.campaign.floor };
  }
  async _onRender(context, options) {
    await super._onRender(context, options);
    this.element.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => {
      this.element.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b === button));
      this.element.querySelectorAll("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== button.dataset.tab);
    }));
  }
  async saveSafeRoom(event, target) {
    if (!game.user.isGM) return;
    const fd = new FormData(target.closest("form")), d = data();
    d.safeRoom.name = String(fd.get("safeRoomName") || "Current Safe Room");
    d.safeRoom.gmNotes = String(fd.get("safeRoomNotes") || "");
    d.campaign.floor = Math.max(1, Number(fd.get("floor") || 1));
    d.campaign.safeRoomName = d.safeRoom.name;
    await save(d); ui.notifications.info("Safe Room saved."); this.render({ force: true });
  }
  async savePersonal(event, target) {
    const d = data(), s = spaceFor(d);
    if (!s.unlocked && !game.user.isGM) return ui.notifications.warn("Your Personal Space is locked.");
    const fd = new FormData(target.closest("form"));
    s.name = String(fd.get("personalName") || "Personal Space"); s.description = String(fd.get("personalDescription") || "");
    await save(d); ui.notifications.info("Personal Space saved."); this.render({ force: true });
  }
  async unlockSpace(event, target) {
    if (!game.user.isGM) return;
    const d = data(), s = spaceFor(d, target.dataset.userId);
    s.unlocked = !s.unlocked; await save(d); this.render({ force: true });
  }
  async addFacility() {
    if (!game.user.isGM) return;
    const name = await askText("Facility name"); if (!name) return;
    const d = data(); d.safeRoom.facilities.push({ id: foundry.utils.randomID(), name, notes: "" });
    await save(d); this.render({ force: true });
  }
  async requestUpgrade(event, target) {
    const d = data(), item = d.catalog.find(x => x.id === target.dataset.id && x.enabled), s = spaceFor(d);
    if (!item || !s.unlocked) return ui.notifications.warn("A GM must unlock your Personal Space first.");
    const note = await askText("Request details (optional)") ?? "";
    d.requests.push({ id: foundry.utils.randomID(), userId: game.user.id, playerName: game.user.name, itemId: item.id, name: item.name, description: item.description, note, status: "pending", createdAt: new Date().toISOString() });
    await save(d); ui.notifications.info("Request sent to the GM."); this.render({ force: true });
  }
  async approve(event, target) {
    if (!game.user.isGM) return;
    const d = data(), r = d.requests.find(x => x.id === target.dataset.id);
    if (!r || r.status !== "pending") return;
    const item = d.catalog.find(x => x.id === r.itemId), s = spaceFor(d, r.userId);
    if (!item) return ui.notifications.warn("Catalog item no longer exists.");
    const gold = Math.max(0, Number(item.costGold) || 0), coupons = Math.max(0, Number(item.costCoupons) || 0), field = item.couponField;
    if ((s.resources.gold || 0) < gold || (field && (s.resources[field] || 0) < coupons)) return ui.notifications.warn("Insufficient recorded resources.");
    s.resources.gold = (s.resources.gold || 0) - gold;
    if (field) s.resources[field] = (s.resources[field] || 0) - coupons;
    s.installations.push({ id: foundry.utils.randomID(), name: r.name, category: item.category, description: r.note || item.description, installedAt: new Date().toISOString() });
    r.status = "approved"; r.reviewedAt = new Date().toISOString(); r.reviewedBy = game.user.name;
    d.audit.push({ action: "approved", requestId: r.id, at: r.reviewedAt, by: game.user.name });
    await save(d); this.render({ force: true });
  }
  async reject(event, target) {
    if (!game.user.isGM) return;
    const d = data(), r = d.requests.find(x => x.id === target.dataset.id);
    if (!r || r.status !== "pending") return;
    r.status = "rejected"; r.reviewedAt = new Date().toISOString(); r.reviewedBy = game.user.name;
    await save(d); this.render({ force: true });
  }
}

let app;
Hooks.once("init", () => {
  game.settings.register(MODULE_ID, SETTING, { name: "DCC Safe Room data", scope: "world", config: false, type: Object, default: defaults() });
  game.settings.registerMenu(MODULE_ID, "manager", { name: "Safe Room Manager", label: "Open Manager", hint: "Manage Safe Rooms and Personal Spaces.", icon: "fa-solid fa-door-open", type: SafeRoomApp, restricted: false });
});
Hooks.once("ready", () => {
  game.dccSafeRoom = { open: () => { app ??= new SafeRoomApp(); return app.render({ force: true }); }, getData: data, saveData: save, version: "0.1.0" };
  game.keybindings.register(MODULE_ID, "open", { name: "Open Safe Room Manager", editable: [{ key: "KeyR", modifiers: ["CTRL", "SHIFT"] }], onDown: () => { game.dccSafeRoom.open(); return true; }, restricted: false });
});
