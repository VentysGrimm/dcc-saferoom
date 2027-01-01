(() => {
  const ID = "dcc-saferoom";
  const CAPABILITIES = ["saferoom.facilities", "saferoom.personal-space", "saferoom.character-services"];
  let core;
  const emit = (topic, payload) => {
    try { core?.events.publish(topic, foundry.utils.deepClone(payload), { source: ID }); }
    catch (error) { core?.diagnostics.report("warn", "saferoom-bridge-publish", error.message, { topic }); }
  };
  Hooks.once("ready", () => {
    core = game.dccCore;
    if (!core) return console.info("DCC Safe Room | DCC Core not active; standalone mode retained.");
    const check = core.compatibility.check({ moduleId: ID, requiredApi: 1, minimumFoundry: 14, maximumFoundry: 14 });
    if (!check.compatible) { core.diagnostics.report("warn", "module-incompatible", ID + " cannot use this Core/Foundry version.", check); return; }
    core.registry.register(ID, { title: "DCC Safe Room", version: game.modules.get(ID)?.version ?? "unknown", apiVersion: 1, capabilities: CAPABILITIES });
    core.registry.setStatus(ID, "active");
    Hooks.on("updateSetting", setting => { if (setting.key === ID + ".campaignData") emit("saferoom.state.changed", { state: game.settings.get(ID, "campaignData") }); });
    for (const [hook, topic] of [
      ["dccSafeRoom:stateChanged", "saferoom.state.changed"],
      ["dccSafeRoom:requestCreated", "saferoom.request.created"],
      ["dccSafeRoom:requestResolved", "saferoom.request.resolved"],
      ["dccSafeRoom:personalSpaceUpdated", "saferoom.personal-space.updated"]
    ]) Hooks.on(hook, (...args) => emit(topic, { args: args.map(value => value?.id ? { id: value.id, name: value.name } : value) }));
    core.events.subscribe("systemai.announcement.created", event => Hooks.callAll("dccSafeRoom:systemAnnouncement", foundry.utils.deepClone(event.payload)), { owner: ID });
    emit("saferoom.bridge.ready", { version: game.modules.get(ID)?.version ?? null });
    console.info("DCC Safe Room | DCC Core bridge active.");
  });
})();