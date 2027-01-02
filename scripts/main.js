const MODULE_ID = "dcc-saferoom";
const SETTING = "campaignData";
const SYSTEM_AI_ID = "dcc-systemai";
const deep = value => foundry.utils.deepClone(value);
const now = () => new Date().toISOString();

function defaultCatalog() {
  return [
    {id:"room-bedroom",name:"Bedroom / sleeping area",kind:"room",category:"Bedroom",description:"A dedicated private sleeping area.",costGold:0,costTickets:0,costCoupons:0,couponField:"roomCoupons",minFloor:3,enabled:true},
    {id:"room-kitchen",name:"Kitchen",kind:"room",category:"Kitchen",description:"A kitchen room or kitchen installation.",costGold:0,costTickets:0,costCoupons:0,couponField:"roomCoupons",minFloor:3,enabled:true},
    {id:"room-training",name:"Training Room",kind:"room",category:"Training",description:"A GM-configured training room.",costGold:0,costTickets:0,costCoupons:0,couponField:"roomCoupons",minFloor:3,enabled:true},
    {id:"room-crafting",name:"Crafting Studio",kind:"room",category:"Crafting",description:"A dedicated crafting area.",costGold:0,costTickets:0,costCoupons:0,couponField:"roomCoupons",minFloor:3,enabled:true},
    {id:"table-engineer",name:"Engineer's Table",kind:"table",category:"Crafting Table",tableType:"engineer",description:"Specialized fabrication and modification table.",costGold:0,costTickets:0,costCoupons:0,couponField:"craftingTableUpgradeCoupons",minFloor:4,enabled:true},
    {id:"table-sapper",name:"Sapper's Table",kind:"table",category:"Crafting Table",tableType:"sapper",description:"Specialized explosives, traps and poisons table.",costGold:0,costTickets:0,costCoupons:0,couponField:"craftingTableUpgradeCoupons",minFloor:4,enabled:true},
    {id:"table-armorer",name:"Armorer's Table",kind:"table",category:"Crafting Table",tableType:"armorer",description:"Specialized armor crafting and modification table.",costGold:0,costTickets:0,costCoupons:0,couponField:"craftingTableUpgradeCoupons",minFloor:4,enabled:true},
    {id:"furniture",name:"Furniture / specialized equipment",kind:"installation",category:"Furnishing",description:"GM-defined furnishing or equipment.",costGold:0,costTickets:0,costCoupons:0,couponField:"",minFloor:3,enabled:true},
    {id:"table-upgrade",name:"Crafting Table Upgrade",kind:"tableUpgrade",category:"Crafting Table",description:"GM records the table upgrade and its effect.",costGold:0,costTickets:0,costCoupons:1,couponField:"craftingTableUpgradeCoupons",minFloor:4,enabled:true},
{"id":"classrace-arcane-lab","name":"Arcanist Atelier","kind":"room","category":"Arcane Crafting","description":"Magical item workshop and recipe archive.","classTags":["arcanist","mage"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-alchemy-lab","name":"Alchemy Laboratory","kind":"room","category":"Alchemy","description":"Ventilated potion, poison and infusion laboratory.","classTags":["alchemist","arcanist","mage"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-smithy","name":"Smithy & Magical Forge","kind":"room","category":"Smithing","description":"Forge, anvil and heat-resistant fabrication area.","classTags":["infernocrafter","fighter","barbarian"],"raceTags":["igneous"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-sapper","name":"Sapper Workshop","kind":"room","category":"Explosives & Traps","description":"Trap assembly, blast-rated storage and demolition range.","classTags":["rogue","fighter"],"raceTags":["hobgoblin"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-tattoo","name":"Tattoo & Inscription Studio","kind":"room","category":"Arcane Artistry","description":"Tattoo chair, inks, stencils and calligraphy workspace.","classTags":["prison tattoo artist","arcanist","mage"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-performance","name":"Performance Hall","kind":"room","category":"Performance","description":"Practice stage, acoustics and instrument storage.","classTags":["bard","merchant"],"raceTags":["arachnid","cat girl/cat boy","pterolykos","skyfowl"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-shrine","name":"Personal Shrine","kind":"room","category":"Devotion","description":"Deity-specific shrine for daily offerings and prayer.","classTags":["cleric","paladin"],"raceTags":["changbi demon"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-greenhouse","name":"Greenhouse & Apothecary Garden","kind":"room","category":"Nature","description":"Cultivation beds and botanical reagent storage.","classTags":["druid","alchemist"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-dojo","name":"Dojo & Sparring Floor","kind":"room","category":"Martial Training","description":"Practice dummies, padded flooring and weapon racks.","classTags":["monk","fighter","barbarian","paladin"],"raceTags":["amazonian","cat","changbi demon"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-library","name":"Arcane Library","kind":"room","category":"Research","description":"Spellbook, lore, recipe and research archive.","classTags":["mage","arcanist","cleric","druid"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-hideout","name":"Infiltration & Lockwork Den","kind":"room","category":"Stealth","description":"Disguise station, lockwork bench and hidden compartments.","classTags":["rogue","merchant"],"raceTags":["changeling","arachnid","pocket kuma"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-counting","name":"Merchant Counting Room","kind":"room","category":"Commerce","description":"Ledger desk, strongbox and negotiation space.","classTags":["merchant","bard"],"raceTags":["caprid"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-reliquary","name":"Necromantic Reliquary","kind":"room","category":"Necromancy","description":"Controlled space for death magic and spirit research.","classTags":["necromancer","mage"],"raceTags":["changbi demon"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-aerie","name":"Flight Loft & Aerie","kind":"room","category":"Flight","description":"High ceilings, launch platform and roosting ledges.","classTags":["bard","druid","fighter"],"raceTags":["skyfowl","pterolykos"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-silk","name":"Silkweaver's Loft","kind":"room","category":"Arachnid Craft","description":"Ceiling anchors, silk loom and web practice area.","classTags":["bard","rogue"],"raceTags":["arachnid"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-pool","name":"Aquatic Habitat","kind":"room","category":"Aquatic","description":"Deep-water pool and submerged storage.","classTags":["druid","fighter"],"raceTags":["crocodilian","fathom dwarf"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-vertical","name":"Vertical Agility Course","kind":"room","category":"Agility","description":"Wall runs, ceiling routes and compact obstacle course.","classTags":["rogue","monk"],"raceTags":["pocket kuma","cat"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-ice","name":"Cryogenic Practice Chamber","kind":"room","category":"Cold Magic","description":"Temperature-controlled frost magic chamber.","classTags":["mage","cleric"],"raceTags":["frost maiden"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-forge","name":"Heatproof Foundry Annex","kind":"room","category":"Fire Craft","description":"Heatproof chamber for fire magic and thermal crafting.","classTags":["arcanist","fighter"],"raceTags":["igneous"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-chain","name":"Chain Weapon Range","kind":"room","category":"Weapon Training","description":"Anchored chain lanes and moving targets.","classTags":["fighter","rogue","barbarian"],"raceTags":["changbi demon"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-alchemy-table","name":"Alchemy Table","kind":"table","category":"Crafting Table","tableType":"Crafting Table","description":"Alchemy workbench for potions, poisons and infusion.","classTags":["alchemist","arcanist"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"craftingTableUpgradeCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-arcanist-table","name":"Arcanist Table","kind":"table","category":"Crafting Table","tableType":"Crafting Table","description":"Arcane crafting station for magical items and recipes.","classTags":["arcanist","mage"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"craftingTableUpgradeCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-smithing-table","name":"Smithing Table","kind":"table","category":"Crafting Table","tableType":"Crafting Table","description":"Forge table for smithing and fire-based item work.","classTags":["infernocrafter","fighter"],"raceTags":["igneous"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"craftingTableUpgradeCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-tattoo-chair","name":"Tattoo Chair","kind":"table","category":"Crafting Table","tableType":"Crafting Table","description":"Chair for functional magical tattoos and inscription work.","classTags":["prison tattoo artist","arcanist"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"craftingTableUpgradeCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-sapper-table","name":"Hobgoblin Sapper Workshop","kind":"table","category":"Crafting Table","tableType":"Crafting Table","description":"Specialized trap and explosive workshop access.","classTags":["rogue","fighter"],"raceTags":["hobgoblin"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"craftingTableUpgradeCoupons","minFloor":4,"enabled":true,"recommendationOnly":true},
{"id":"classrace-racial-fixtures","name":"Race-Adapted Furnishings","kind":"installation","category":"Ancestry Support","description":"Adjustable fixtures, access routes and environmental supports.","classTags":[],"raceTags":["arachnid","amazonian","cat","cat girl/cat boy","crocodilian","pocket kuma","pterolykos","skyfowl","igneous"],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true},
{"id":"classrace-class-archive","name":"Class Archive & Recipe Index","kind":"installation","category":"Research","description":"Organized class manuals, recipes, spell notes and training records.","classTags":["arcanist","mage","cleric","druid"],"raceTags":[],"costGold":0,"costTickets":0,"costCoupons":0,"couponField":"roomCoupons","minFloor":3,"enabled":true,"recommendationOnly":true}
  ];
}
function defaults() {
  return {
    schemaVersion:7,
    campaign:{floor:1,safeRoomName:"Current Safe Room",personalSpaceUnlockFloor:3},
    safeRoom:{name:"Current Safe Room",gmNotes:"",regionId:"",exitRegionId:"",facilities:[
      {id:foundry.utils.randomID(),name:"Bopca food service",notes:"GM-configured service."},
      {id:foundry.utils.randomID(),name:"Common-area entertainment",notes:"Shared screens and entertainment."},
      {id:foundry.utils.randomID(),name:"Rented magical beds",notes:"Availability and price set by GM."}
    ]},
    players:{},requests:[],audit:[],catalog:defaultCatalog(),redeemedTicketIds:[],combatEvents:[],pendingStrikes:[],actorLocks:{}
  };
}
function migrate(d) {
  const base=defaults();
  d.schemaVersion=7;
  d.campaign={...base.campaign,...(d.campaign??{})};
  d.safeRoom={...base.safeRoom,...(d.safeRoom??{})};
  d.players??={}; d.requests??=[]; d.audit??=[]; d.catalog??=base.catalog;
  for(const item of base.catalog)if(!d.catalog.some(existing=>existing.id===item.id))d.catalog.push(deep(item));
  d.redeemedTicketIds??=[]; d.combatEvents??=[]; d.pendingStrikes??=[]; d.actorLocks??={};
  for(const [id,s] of Object.entries(d.players)) {
    s.ownerId??=id; s.actorId??=""; s.regionId??=""; s.profile={className:"",raceName:"",notes:"",...(s.profile??{})}; s.rooms??=[]; s.installations??=[]; s.craftingTables??=[]; s.tickets??=[];
    for(const item of [...s.rooms,...s.installations,...s.craftingTables]){item.activities??=[];item.buffs??=[];}
    for(const table of s.craftingTables)for(const upgrade of table.upgrades??[]){upgrade.activities??=[];upgrade.buffs??=[];}
    s.resources={gold:0,personalSpaceCoupons:0,roomCoupons:0,craftingTableUpgradeCoupons:0,personalSpaceUpgradeTickets:0,...(s.resources??{})};
  }
  return d;
}
function data(){return migrate(deep(game.settings.get(MODULE_ID,SETTING)??defaults()));}
async function save(d){await game.settings.set(MODULE_ID,SETTING,migrate(d));return d;}
function spaceFor(d,userId=game.user.id){
  d.players[userId]??={ownerId:userId,actorId:"",name:"Personal Space",description:"",unlocked:false,level:1,rooms:[],installations:[],craftingTables:[],tickets:[],resources:{gold:0,personalSpaceCoupons:0,roomCoupons:0,craftingTableUpgradeCoupons:0,personalSpaceUpgradeTickets:0},gmNotes:"",profile:{className:"",raceName:"",notes:""}};
  const s=d.players[userId];s.actorId??="";s.regionId??="";s.profile={className:"",raceName:"",notes:"",...(s.profile??{})};s.rooms??=[];s.installations??=[];s.craftingTables??=[];s.tickets??=[];
  for(const item of [...s.rooms,...s.installations,...s.craftingTables]){item.activities??=[];item.buffs??=[];}
  for(const table of s.craftingTables)for(const upgrade of table.upgrades??[]){upgrade.activities??=[];upgrade.buffs??=[];}
  s.resources={gold:0,personalSpaceCoupons:0,roomCoupons:0,craftingTableUpgradeCoupons:0,personalSpaceUpgradeTickets:0,...(s.resources??{})};
  return s;
}
function systemAI(){return game.modules.get(SYSTEM_AI_ID)?.active&&game.dccSystemAI?game.dccSystemAI:null;}
function isTicket(record){
  const text=[record?.name,record?.category,record?.description,record?.source,record?.itemData?.name,record?.itemData?.system?.description?.value].join(" ").toLowerCase();
  return text.includes("personal space")&&(text.includes("ticket")||text.includes("upgrade"));
}
function notifyError(error){ui.notifications.error(error?.message??String(error));}
function ownerForActor(actorId){
  const actor=game.actors.get(actorId);
  if(!actor)return game.user.id;
  return game.users.find(u=>!u.isGM&&actor.testUserPermission(u,"OWNER"))?.id??game.user.id;
}
async function promptValue(title,initial=""){
  const value=window.prompt(title,initial);
  return value===null?null:String(value).trim();
}
function applyCatalogItem(space,item,source="GM approval",details={}) {
  const entry={id:foundry.utils.randomID(),catalogId:item.id,name:item.name,category:item.category,description:details.description??item.description??"",source,installedAt:now(),floor:details.floor??null,merchant:details.merchant??null,tableId:details.tableId??null,activities:deep(item.activities??[]),buffs:deep(item.buffs??[])};
  if(item.kind==="room")space.rooms.push({...entry,roomType:item.category,level:details.level??1});
  else if(item.kind==="table")space.craftingTables.push({...entry,tableType:item.tableType??item.category,tableLevel:1,upgrades:[]});
  else if(item.kind==="tableUpgrade"){
    const table=space.craftingTables.find(t=>t.id===details.tableId);
    if(table)table.upgrades.push({id:foundry.utils.randomID(),name:item.name,description:item.description,installedAt:now()});
    else space.installations.push(entry);
  } else space.installations.push(entry);
  return entry;
}

class SafeRoomApp extends foundry.applications.api.HandlebarsApplicationMixin(foundry.applications.api.ApplicationV2) {
  static DEFAULT_OPTIONS={
    id:"dcc-saferoom",classes:["dcc-saferoom"],tag:"section",
    window:{title:"DCC | Safe Room & Personal Space",icon:"fa-solid fa-door-open",resizable:true},
    position:{width:1040,height:820,minWidth:420,minHeight:320},
    actions:{
      saveSafeRoom:SafeRoomApp.prototype.saveSafeRoom,
      savePersonal:SafeRoomApp.prototype.savePersonal,
      addSpaceActivity:SafeRoomApp.prototype.addSpaceActivity,
      removeSpaceActivity:SafeRoomApp.prototype.removeSpaceActivity,
      rollSpaceCheck:SafeRoomApp.prototype.rollSpaceCheck,
      addSpaceBuff:SafeRoomApp.prototype.addSpaceBuff,
      applySpaceBuff:SafeRoomApp.prototype.applySpaceBuff,
      removeSpaceBuff:SafeRoomApp.prototype.removeSpaceBuff,
      unlockSpace:SafeRoomApp.prototype.unlockSpace,
      addFacility:SafeRoomApp.prototype.addFacility,
      requestUpgrade:SafeRoomApp.prototype.requestUpgrade,
      approve:SafeRoomApp.prototype.approve,
      reject:SafeRoomApp.prototype.reject,
      saveResources:SafeRoomApp.prototype.saveResources,
      buyMerchantStock:SafeRoomApp.prototype.buyMerchantStock,
      redeemTicket:SafeRoomApp.prototype.redeemTicket,
      addCatalogItem:SafeRoomApp.prototype.addCatalogItem,
      updateFloor:SafeRoomApp.prototype.updateFloor,
      assignStrike:SafeRoomApp.prototype.assignStrike,
      bindAttackerToTarget:SafeRoomApp.prototype.bindAttackerToTarget,
      releaseActorLock:SafeRoomApp.prototype.releaseActorLock,
    }
  };
  static PARTS={main:{template:`modules/${MODULE_ID}/templates/main.hbs`}};
  async _prepareContext(){
    const d=data();
    const defaultOwnerId=game.user.isGM?(this._selectedSpaceOwnerId??Object.keys(d.players).find(id=>!game.users.get(id)?.isGM)??game.user.id):game.user.id;
    if(game.user.isGM&&!this._selectedSpaceOwnerId)this._selectedSpaceOwnerId=defaultOwnerId;
    const me=spaceFor(d,defaultOwnerId);
    const spaces=Object.entries(d.players).map(([userId,s])=>({...s,userId,ownerName:game.users.get(userId)?.name??userId}));
    const spaceOwnerChoices=game.users.contents.filter(u=>!u.isGM).map(u=>({id:u.id,name:u.name,selected:u.id===defaultOwnerId}));
    const spaceActorChoices=game.actors.contents.filter(a=>["pc","character"].includes(a.type)&&(game.user.isGM||a.testUserPermission(game.user,"OWNER")) ).map(a=>({id:a.id,name:a.name,selected:a.id===me.actorId}));
    const linkedActor=me.actorId?game.actors.get(me.actorId):null;
    const linkedActorStats=linkedActor?Object.entries(linkedActor.system?.stats??{}).map(([key,stat])=>({key,label:stat.label??key.toUpperCase(),value:stat.value,mod:stat.mod})):[];
    const linkedActorSkills=linkedActor?linkedActor.items.filter(i=>["skill","spell"].includes(i.type)).map(i=>({id:i.id,name:i.name,rank:(Object.values(linkedActor.system?.skills??{}).find(entry=>entry.itemId===i.id)?.rank??i.system.rank??0),type:i.type})).sort((a,b)=>a.name.localeCompare(b.name)):[];
    const linkedActorClass=linkedActor?.items?.get(linkedActor.system?.class)?.name??"";
    const linkedActorRace=linkedActor?.items?.get(linkedActor.system?.race)?.name??"";
    const decorateImprovement=item=>({...item,activities:(item.activities??[]).map(activity=>({...activity})),buffs:(item.buffs??[]).map(buff=>({...buff,appliedItemId:linkedActor?.items?.find(i=>i.getFlag(MODULE_ID,"spaceBuffId")===buff.id)?.id??""}))});
    me.rooms=me.rooms.map(decorateImprovement);me.craftingTables=me.craftingTables.map(table=>({...decorateImprovement(table),upgrades:(table.upgrades??[]).map(decorateImprovement)}));me.installations=me.installations.map(decorateImprovement);
    const api=systemAI();
    const shops=api?.merchants?.getAll?.()??[];
    const loot=api?.loot?.getRecords?.()??[];
    const tickets=loot.filter(isTicket).filter(t=>!d.redeemedTicketIds.includes(t.id)&&t.status==="available");
    const actors=game.actors.contents.filter(a=>a.type==="pc").map(a=>({id:a.id,name:a.name}));
    const regions=(canvas.scene?.regions?.contents??[]).map(r=>({id:r.id,name:r.name||r.id,safeSelected:r.id===d.safeRoom.regionId,exitSelected:r.id===d.safeRoom.exitRegionId,personalSelected:r.id===me.regionId}));
    const pendingStrikes=[...(d.pendingStrikes??[])].filter(x=>x.status==="pending").reverse();
    const actorLocks=Object.entries(d.actorLocks??{}).map(([actorUuid,lock])=>({actorUuid,actorName:game.actors.get(lock.actorId)?.name??lock.actorName??actorUuid,strikes:lock.strikes??0,lockedAt:lock.lockedAt}));
    const players=game.users.contents.filter(u=>!u.isGM).map(u=>({id:u.id,name:u.name}));
    const selectedActor=game.dccSafeRoom?.characterBuilder?.getActor(this._selectedCharacterActorId);
    const actorAnalysis=selectedActor?game.dccSafeRoom.characterBuilder.analyze(selectedActor):null;
    const characterActors=game.actors.contents.filter(a=>a.type==="pc"&&(game.user.isGM||a.testUserPermission(game.user,"OWNER"))).map(a=>({id:a.id,name:a.name,selected:a.id===selectedActor?.id}));
    const actorPathStatus=game.settings.get(MODULE_ID,"actorFieldPaths")??{class:"system.class",race:"system.race"};
    const ck=String(me.profile.className||"").toLowerCase(),rk=String(me.profile.raceName||"").toLowerCase();
    const recommended=d.catalog.filter(x=>x.enabled&&Number(x.minFloor??1)<=Number(d.campaign.floor??1)&&((x.classTags||[]).some(t=>ck&&ck.includes(t))||(x.raceTags||[]).some(t=>rk&&rk.includes(t))));
    return {isGM:game.user.isGM,campaign:d.campaign,safeRoom:d.safeRoom,personal:me,personalUnlocked:me.unlocked,spaceOwnerChoices,spaceActorChoices,linkedActor:linkedActor?{id:linkedActor.id,name:linkedActor.name,type:linkedActor.type,uuid:linkedActor.uuid,items:linkedActor.items.contents.filter(i=>i.getFlag(MODULE_ID,"spaceBuffId")).map(i=>({id:i.id,name:i.name,description:i.system.description}))}:null,linkedActorStats,linkedActorSkills,linkedActorClass,linkedActorRace,
      catalog:d.catalog.filter(x=>x.enabled&&Number(x.minFloor??1)<=Number(d.campaign.floor??1)),recommended,allCatalog:d.catalog,spaces,
      requests:d.requests.map(r=>({...r,pending:r.status==="pending"})),floor:d.campaign.floor,
      systemAIActive:!!api,shops:shops.filter(s=>s.status==="open"||game.user.isGM&&s.status!=="hidden"),
      tickets,actors,players,characterActors,selectedActorId:selectedActor?.id??"",actorAnalysis,actorPathStatus,
      buildRules:game.dccSafeRoom?.characterBuilder?.rules,buildBenefits:game.dccSafeRoom?.characterBuilder?.benefits??[],
      buildDetriments:game.dccSafeRoom?.characterBuilder?.detriments??[],
      apiVersion:api?"connected":"not-connected",redeemedTickets:d.redeemedTicketIds.length,combatEvents:[...(d.combatEvents??[])].slice(-40).reverse(),regions,pendingStrikes,actorLocks};
  }
  async _onRender(context,options){
    await super._onRender(context,options);
    this.element.querySelectorAll("[data-character-actor]").forEach(select=>select.addEventListener("change",()=>{this._selectedCharacterActorId=select.value||null;this.render({force:true});}));
    this.element.querySelectorAll("[data-space-owner]").forEach(select=>select.addEventListener("change",()=>{this._selectedSpaceOwnerId=select.value||null;this.render({force:true});}));
    const buildForm=this.element.querySelector("[data-build-form]");
    if(buildForm)buildForm.addEventListener("submit",event=>{event.preventDefault();this.validateCharacterBuild(event,event.submitter??buildForm.querySelector("[data-action=validateCharacterBuild]"));});
    this.element.querySelectorAll("[data-tab]").forEach(button=>button.addEventListener("click",()=>{
      this.element.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b===button));
      this.element.querySelectorAll("[data-panel]").forEach(p=>p.hidden=p.dataset.panel!==button.dataset.tab);
    }));
  }
  async validateCharacterBuild(event,target){
    const builder=game.dccSafeRoom?.characterBuilder;if(!builder)return ui.notifications.error("Character build engine is not ready.");
    const form=target.closest("form"),fd=new FormData(form),type=String(fd.get("buildType")||"race");
    let benefits=[],detriments=[];
    try{benefits=JSON.parse(String(fd.get("benefitsJson")||"[]"));detriments=JSON.parse(String(fd.get("detrimentsJson")||"[]"));if(!Array.isArray(benefits)||!Array.isArray(detriments))throw new Error("Benefits and detriments must be JSON arrays.");}
    catch(error){return ui.notifications.error("Invalid build JSON: "+error.message);}
    const result=builder.validateBuild({benefits,detriments},type);
    const output=form.querySelector("[data-build-result]");
    output.textContent=JSON.stringify(result,null,2);
    output.classList.toggle("dccsr-valid",result.valid);output.classList.toggle("dccsr-invalid",!result.valid);
  }
  async saveSafeRoom(event,target){
    if(!game.user.isGM)return;
    const fd=new FormData(target.closest("form")),d=data();
    d.safeRoom.name=String(fd.get("safeRoomName")||"Current Safe Room");
    d.safeRoom.gmNotes=String(fd.get("safeRoomNotes")||"");
    d.safeRoom.regionId=String(fd.get("safeRoomRegionId")||"");
    d.safeRoom.exitRegionId=String(fd.get("exitRegionId")||"");
    d.campaign.floor=Math.max(1,Math.trunc(Number(fd.get("floor")||1)));
    d.campaign.personalSpaceUnlockFloor=Math.max(1,Math.trunc(Number(fd.get("unlockFloor")||3)));
    d.campaign.safeRoomName=d.safeRoom.name;
    await save(d);ui.notifications.info("Safe Room saved.");this.render({force:true});
  }
  async savePersonal(event,target){
    const d=data(),ownerId=game.user.isGM?(this._selectedSpaceOwnerId??game.user.id):game.user.id,s=spaceFor(d,ownerId);
    if(!s.unlocked&&!game.user.isGM)return ui.notifications.warn("Your Personal Space is locked.");
    const fd=new FormData(target.closest("form"));
    if(fd.has("personalName"))s.name=String(fd.get("personalName")||"Personal Space");if(fd.has("personalDescription"))s.description=String(fd.get("personalDescription")||"");
    if(fd.has("className")||fd.has("raceName")||fd.has("profileNotes"))s.profile={className:String(fd.get("className")??s.profile.className).trim(),raceName:String(fd.get("raceName")??s.profile.raceName).trim(),notes:String(fd.get("profileNotes")??s.profile.notes).trim()};
    if(fd.has("actorId")){const actorId=String(fd.get("actorId")??"");const actor=actorId?game.actors.get(actorId):null;if(actor&&!["pc","character"].includes(actor.type))return ui.notifications.warn("Link a PC / Character Actor to this Personal Space.");if(actor&&!game.user.isGM&&!actor.testUserPermission(game.user,"OWNER"))return ui.notifications.warn("You can only link an Actor you own.");s.actorId=actorId;}
    if(game.user.isGM&&fd.has("personalRegionId"))s.regionId=String(fd.get("personalRegionId")??"");
    await save(d);ui.notifications.info("Personal Space saved.");this.render({force:true});
  }
  findSpaceImprovement(space,kind,id){
    if(kind==="room")return space.rooms.find(x=>x.id===id);
    if(kind==="table")return space.craftingTables.find(x=>x.id===id);
    if(kind==="installation")return space.installations.find(x=>x.id===id);
    if(kind==="tableUpgrade")for(const table of space.craftingTables){const found=(table.upgrades??[]).find(x=>x.id===id);if(found)return found;}
    return null;
  }
  async addSpaceActivity(event,target){
    if(!game.user.isGM)return;
    const d=data(),ownerId=target.dataset.userId||this._selectedSpaceOwnerId||game.user.id,space=spaceFor(d,ownerId);
    const item=this.findSpaceImprovement(space,target.dataset.kind,target.dataset.id);
    if(!item)return ui.notifications.warn("Personal Space improvement not found.");
    const name=await promptValue("Room activity / check name");if(!name)return;
    const kind=String(await promptValue("Check type: skill, stat, custom roll formula, or passive","skill")??"").toLowerCase();
    if(!["skill","stat","roll","passive"].includes(kind))return ui.notifications.warn("Check type must be skill, stat, roll, or passive.");
    let skillName="",statKey="",formula="",difficulty=null;
    if(kind==="skill"){skillName=await promptValue("Required Skill or Spell name");if(!skillName)return;}
    if(kind==="stat"){statKey=String(await promptValue("Stat key: str, dex, con, int, or cha","dex")??"").toLowerCase();if(!["str","dex","con","int","cha"].includes(statKey))return ui.notifications.warn("Unknown Stat key.");}
    if(kind==="roll"){formula=await promptValue("Roll formula (supports the linked Actor's DCC roll data, e.g. 1d20 + @stats.dex.mod)");if(!formula)return;try{new Roll(formula,space.actorId?game.actors.get(space.actorId)?.getRollData?.()??{}:{});}catch(error){return ui.notifications.warn("Invalid roll formula: "+error.message);}}
    if(["skill","stat"].includes(kind)){const raw=await promptValue("Difficulty (leave blank for the DCC roll dialog default)","");if(raw===null)return;if(raw.trim()!==""){difficulty=Number(raw);if(!Number.isFinite(difficulty)||difficulty<0)return ui.notifications.warn("Difficulty must be a non-negative number.");}}
    const tableTierBonus=target.dataset.kind==="table"?Math.max(0,Number(item.tableLevel)||1):0;
    const activity={id:foundry.utils.randomID(),name,kind,skillName,statKey,formula,difficulty,tableTierBonus,description:"",relatedBuffName:""};
    const related=await promptValue("Optional related buff name (leave blank to skip)","");
    if(related){
      const targetType=String(await promptValue("Related buff type: stat, skillRank, or resource","skillRank")??"");
      if(!["stat","skillRank","resource"].includes(targetType))return ui.notifications.warn("Unsupported related buff type.");
      const buffTarget=await promptValue(targetType==="stat"?"Stat key: str, dex, con, int, cha":targetType==="resource"?"Resource: dr, move, step, hb.max, mana.max":"Skill name");
      if(!buffTarget)return;
      if(targetType==="stat"&&!["str","dex","con","int","cha"].includes(buffTarget.toLowerCase()))return ui.notifications.warn("Unknown Stat key.");
      if(targetType==="resource"&&!["dr","move","step","hb.max","mana.max"].includes(buffTarget))return ui.notifications.warn("Unsupported resource target.");
      const value=await promptValue("Related buff bonus value","1");
      if(value===null||!Number.isFinite(Number(value))||Number(value)===0)return ui.notifications.warn("Buff value must be a non-zero number.");
      const buff={id:foundry.utils.randomID(),name:related,targetType,target:targetType==="skillRank"?buffTarget:buffTarget.toLowerCase(),mode:"add",value:String(value),description:"Related to check: "+name};
      item.buffs??=[];item.buffs.push(buff);activity.relatedBuffName=related;activity.relatedBuffId=buff.id;
    }
    item.activities??=[];item.activities.push(activity);
    await save(d);this.render({force:true});
  }
  async removeSpaceActivity(event,target){
    if(!game.user.isGM)return;
    const d=data(),ownerId=target.dataset.userId||this._selectedSpaceOwnerId||game.user.id,space=spaceFor(d,ownerId);
    const item=this.findSpaceImprovement(space,target.dataset.kind,target.dataset.id);
    if(!item)return;
    const activity=item.activities?.find(x=>x.id===target.dataset.activityId);
    if(!activity)return;
    item.activities=item.activities.filter(x=>x.id!==activity.id);
    if(activity.relatedBuffId)item.buffs=(item.buffs??[]).filter(x=>x.id!==activity.relatedBuffId);
    await save(d);this.render({force:true});
  }
  async rollSpaceCheck(event,target){
    const d=data(),ownerId=target.dataset.userId||this._selectedSpaceOwnerId||game.user.id,space=spaceFor(d,ownerId);
    const item=this.findSpaceImprovement(space,target.dataset.kind,target.dataset.id);
    const activity=item?.activities?.find(x=>x.id===target.dataset.activityId);
    if(!activity)return ui.notifications.warn("Room activity was not found.");
    if(!space.unlocked&&!game.user.isGM)return ui.notifications.warn("This Personal Space is locked.");
    if(!space.actorId)return ui.notifications.warn("Link a PC Actor to this Personal Space first.");
    const actor=game.actors.get(space.actorId);
    if(!actor)return ui.notifications.warn("The linked Actor could not be found.");
    if(!game.user.isGM&&!actor.testUserPermission(game.user,"OWNER"))return ui.notifications.warn("You do not own the linked Actor.");
    if(activity.kind==="passive")return ui.notifications.info(activity.name+": Passive activities do not require a Skill Check.");
    if(activity.kind==="roll"){
      try{const roll=await new Roll(activity.formula,actor.getRollData()).evaluate({async:true});return roll.toMessage({speaker:ChatMessage.getSpeaker({actor}),flavor:activity.name});}
      catch(error){return ui.notifications.error("Custom check failed: "+error.message);}
    }
    const dice=game.carlrpg?.CarlDice;
    if(!dice)return ui.notifications.warn("The DCC system roll API is not available.");
    if(activity.kind==="stat")return dice.rollStatCheck(actor,activity.statKey,{difficulty:activity.difficulty===null?null:Number(activity.difficulty),title:activity.name});
    const normalize=value=>String(value??"").toLowerCase().replace(/[^a-z0-9]/g,"");
    const skill=actor.items.find(i=>["skill","spell"].includes(i.type)&&normalize(i.name)===normalize(activity.skillName));
    if(!skill)return ui.notifications.warn("The linked Actor does not have "+activity.skillName+" on its sheet.");
    const tableTierBonus=target.dataset.kind==="table"?Math.max(0,Number(item.tableLevel)||Number(activity.tableTierBonus)||0):Number(activity.tableTierBonus)||0;
    const guidance=[activity.difficulty!==null&&activity.difficulty!==undefined?"Set Difficulty to "+activity.difficulty:null,tableTierBonus>0?"Add the crafting table tier bonus of +"+tableTierBonus+" to the situational modifier":null].filter(Boolean);
    if(guidance.length)ui.notifications.info(guidance.join("; ")+".");
    return dice.rollSkillCheck(actor,skill);
  }
  async addSpaceBuff(event,target){
    if(!game.user.isGM)return;
    const d=data(),ownerId=target.dataset.userId||this._selectedSpaceOwnerId||game.user.id,space=spaceFor(d,ownerId);
    const item=this.findSpaceImprovement(space,target.dataset.kind,target.dataset.id);
    if(!item)return ui.notifications.warn("Personal Space improvement not found.");
    const name=await promptValue("Buff name");if(!name)return;
    const targetType=String(await promptValue("Buff type: stat, skillRank, or resource","skillRank")??"");
    if(!["stat","skillRank","resource"].includes(targetType))return ui.notifications.warn("Buff type must be stat, skillRank, or resource.");
    const targetName=await promptValue(targetType==="stat"?"Stat key: str, dex, con, int, or cha":targetType==="resource"?"Resource: dr, move, step, hb.max, or mana.max":"Skill name");
    if(!targetName)return;
    if(targetType==="stat"&&!["str","dex","con","int","cha"].includes(targetName.toLowerCase()))return ui.notifications.warn("Unknown Stat key.");
    if(targetType==="resource"&&!["dr","move","step","hb.max","mana.max"].includes(targetName))return ui.notifications.warn("Unsupported resource target.");
    const value=await promptValue("Bonus value (number)","1");if(value===null)return;
    if(!Number.isFinite(Number(value))||Number(value)===0)return ui.notifications.warn("Buff value must be a non-zero number.");
    const normalizedTarget=targetType==="skillRank"?targetName:targetName.toLowerCase();
    item.buffs??=[];item.buffs.push({id:foundry.utils.randomID(),name,targetType,target:normalizedTarget,mode:"add",value:String(value),description:"GM-configured Personal Space benefit."});
    await save(d);this.render({force:true});
  }
  async applySpaceBuff(event,target){
    if(!game.user.isGM)return;
    const d=data(),ownerId=target.dataset.userId||this._selectedSpaceOwnerId||game.user.id,space=spaceFor(d,ownerId);
    const improvement=this.findSpaceImprovement(space,target.dataset.kind,target.dataset.id);
    const buff=improvement?.buffs?.find(x=>x.id===target.dataset.buffId);
    const actor=space.actorId?game.actors.get(space.actorId):null;
    if(!buff||!actor)return ui.notifications.warn("The buff or linked Actor could not be found.");
    const existing=actor.items.find(i=>i.getFlag(MODULE_ID,"spaceBuffId")===buff.id&&i.getFlag(MODULE_ID,"spaceOwnerId")===ownerId);
    if(existing)return ui.notifications.info("This Personal Space buff is already applied to the linked Actor.");
    const description=foundry.utils.escapeHTML(buff.description||("Granted by "+improvement.name+"."));
    const itemData={name:buff.name,type:"feature",img:"icons/svg/aura.svg",system:{description:"<p>"+description+"</p>",changes:[{id:foundry.utils.randomID(),label:buff.name,targetType:buff.targetType,target:buff.target,mode:buff.mode||"add",value:String(buff.value),conditions:[]}]},flags:{[MODULE_ID]:{spaceBuffId:buff.id,spaceOwnerId:ownerId,improvementId:improvement.id,improvementName:improvement.name}}};
    try{const [created]=await actor.createEmbeddedDocuments("Item",[itemData]);if(created){ui.notifications.info(buff.name+" applied to "+actor.name+".");this.render({force:true});}}catch(error){notifyError(error);}
  }
  async removeSpaceBuff(event,target){
    if(!game.user.isGM)return;
    const actor=await fromUuid(target.dataset.actorUuid).catch(()=>null);
    const item=actor?.items?.get(target.dataset.itemId);
    if(!item||!item.getFlag(MODULE_ID,"spaceBuffId"))return ui.notifications.warn("Personal Space buff item not found.");
    await item.delete();ui.notifications.info("Personal Space buff removed from "+actor.name+".");this.render({force:true});
  }
  async unlockSpace(event,target){
    if(!game.user.isGM)return;
    const d=data(),s=spaceFor(d,target.dataset.userId);s.unlocked=!s.unlocked;
    if(s.unlocked)s.level=Math.max(1,s.level||1);
    await save(d);this.render({force:true});
  }
  async addFacility(){
    if(!game.user.isGM)return;
    const name=await promptValue("Facility name");if(!name)return;
    const d=data();d.safeRoom.facilities.push({id:foundry.utils.randomID(),name,notes:""});
    await save(d);this.render({force:true});
  }
  async requestUpgrade(event,target){
    const d=data(),ownerId=game.user.isGM?(this._selectedSpaceOwnerId??game.user.id):game.user.id,item=d.catalog.find(x=>x.id===target.dataset.id&&x.enabled),s=spaceFor(d,ownerId);
    if(!item||!s.unlocked)return ui.notifications.warn("A GM must unlock your Personal Space first.");
    if(Number(d.campaign.floor)<Number(item.minFloor??1))return ui.notifications.warn("This upgrade is not available on the current Floor.");
    const note=await promptValue("Request details (optional)")??"";
    d.requests.push({id:foundry.utils.randomID(),userId:ownerId,playerName:game.users.get(ownerId)?.name??game.user.name,itemId:item.id,name:item.name,description:item.description,note,status:"pending",source:game.user.isGM?"gm-request":"player-request",createdAt:now()});
    await save(d);ui.notifications.info("Request sent to the GM.");this.render({force:true});
  }
  async approve(event,target){
    if(!game.user.isGM)return;
    const d=data(),r=d.requests.find(x=>x.id===target.dataset.id);
    if(!r||r.status!=="pending")return;
    const item=d.catalog.find(x=>x.id===r.itemId),s=spaceFor(d,r.userId);
    if(!item)return ui.notifications.warn("Catalog item no longer exists.");
    const gold=Math.max(0,Number(item.costGold)||0),tickets=Math.max(0,Number(item.costTickets)||0),coupons=Math.max(0,Number(item.costCoupons)||0),field=item.couponField;
    if(s.resources.gold<gold||s.resources.personalSpaceUpgradeTickets<tickets||(field&&(s.resources[field]||0)<coupons))return ui.notifications.warn("Insufficient recorded resources.");
    s.resources.gold-=gold;s.resources.personalSpaceUpgradeTickets-=tickets;if(field)s.resources[field]-=coupons;
    applyCatalogItem(s,item,"GM-approved request",{floor:d.campaign.floor,description:r.note||item.description});
    r.status="approved";r.reviewedAt=now();r.reviewedBy=game.user.name;
    d.audit.push({action:"approved",requestId:r.id,at:r.reviewedAt,by:game.user.name});
    await save(d);this.render({force:true});
  }
  async reject(event,target){
    if(!game.user.isGM)return;
    const d=data(),r=d.requests.find(x=>x.id===target.dataset.id);if(!r||r.status!=="pending")return;
    r.status="rejected";r.reviewedAt=now();r.reviewedBy=game.user.name;
    await save(d);this.render({force:true});
  }
  async saveResources(event,target){
    if(!game.user.isGM)return;
    const d=data(),fd=new FormData(target.closest("form")),s=spaceFor(d,String(fd.get("userId")));
    for(const key of ["gold","personalSpaceCoupons","roomCoupons","craftingTableUpgradeCoupons","personalSpaceUpgradeTickets"]){
      const n=Number(fd.get(key));if(!Number.isFinite(n)||n<0)return ui.notifications.warn("Resource balances must be zero or greater.");
      s.resources[key]=Math.trunc(n);
    }
    await save(d);ui.notifications.info("Resource ledger updated.");this.render({force:true});
  }
  async addCatalogItem(){
    if(!game.user.isGM)return;
    const name=await promptValue("Upgrade name");if(!name)return;
    const category=await promptValue("Category (e.g. Kitchen, Crafting, Bedroom)","Furnishing");if(category===null)return;
    const gold=Number(await promptValue("Gold cost","0"));const tickets=Number(await promptValue("Personal Space Upgrade Tickets cost","0"));
    if(!Number.isFinite(gold)||gold<0||!Number.isFinite(tickets)||tickets<0)return ui.notifications.warn("Costs must be non-negative numbers.");
    const d=data();d.catalog.push({id:foundry.utils.randomID(),name,kind:"installation",category,description:"GM-defined upgrade.",costGold:Math.trunc(gold),costTickets:Math.trunc(tickets),costCoupons:0,couponField:"",minFloor:d.campaign.floor,enabled:true});
    await save(d);this.render({force:true});
  }
  async bindAttackerToTarget(event,target){
    if(!game.user.isGM)return;
    const d=data(),pending=d.pendingStrikes.find(x=>x.id===target.dataset.id);
    if(!pending||pending.status!=="pending")return;
    const selected=[...game.user.targets];
    if(selected.length!==1)return ui.notifications.warn("Target exactly one token on the canvas as the attacker, then use this fallback.");
    const placeable=selected[0],tokenDoc=placeable.document??placeable;
    const safeRegion=canvas.scene?.regions?.get(d.safeRoom.regionId);
    if(!safeRegion)return ui.notifications.warn("Select the painted Safe Room Region in Safe Room settings first.");
    if(!tokenDoc.testInsideRegion?.(safeRegion))return ui.notifications.warn("The GM-targeted token is not inside the selected Safe Room Region.");
    const actor=placeable.actor??tokenDoc.actor;
    if(!actor)return ui.notifications.warn("The targeted token has no Actor.");
    pending.actorUuid=actor.uuid;
    pending.tokenUuid=tokenDoc.uuid;
    pending.actorName=actor.name??tokenDoc.name;
    pending.needsTargetFallback=false;
    pending.fallbackResolvedAt=now();
    pending.insideSafeRoom=true;
    await save(d);ui.notifications.info("Attacker resolved as "+pending.actorName+". Assign the appropriate strike.");this.render({force:true});
  }
  async assignStrike(event,target){
    if(!game.user.isGM)return;
    const d=data(),pending=d.pendingStrikes.find(x=>x.id===target.dataset.id);
    if(!pending||pending.status!=="pending")return;
    const strike=Math.max(1,Math.min(3,Number(target.dataset.strike)||0));
    const actor=await fromUuid(pending.actorUuid).catch(()=>null);
    if(!actor||actor.documentName!=="Actor")return ui.notifications.warn("Resolve the attacker with the GM-targeting fallback before assigning a strike.");
    pending.status="reviewed";pending.strike=strike;pending.reviewedAt=now();pending.reviewedBy=game.user.name;
    if(strike<3){
      const previous=d.actorLocks[actor.uuid]??{};
      const ownershipBackup=previous.ownershipBackup??deep(actor.ownership??{});
      const lockedOwnership={...(actor.ownership??{}),default:0};
      for(const user of game.users.contents)if(!user.isGM)lockedOwnership[user.id]=0;
      await actor.update({ownership:lockedOwnership,"flags.dcc-saferoom.rollLocked":true,"flags.dcc-saferoom.strikes":Math.max(strike,previous.strikes??0)});
      d.actorLocks[actor.uuid]={actorId:actor.id,actorName:actor.name,strikes:Math.max(strike,previous.strikes??0),lockedAt:previous.lockedAt??now(),ownershipBackup};
      ui.notifications.warn(actor.name+" locked by Safe Room strike "+strike+". GM release required.");
    }else{
      const exitRegion=canvas.scene?.regions?.get(d.safeRoom.exitRegionId);
      if(!exitRegion)return ui.notifications.error("Strike three recorded, but no Exit Region is configured. Select an outside destination Region in Safe Room settings.");
      try{
        const token=await fromUuid(pending.tokenUuid).catch(()=>null);
        const tokenDoc=token?.documentName==="Token"?token:canvas.scene?.tokens?.contents.find(t=>t.actor?.id===actor.id);
        if(!tokenDoc)return ui.notifications.error("Strike three recorded, but the offending token could not be found on this Scene.");
        await exitRegion.teleportToken(tokenDoc,{placement:"random",snap:true,avoidOccupied:true});
        const previousLock=d.actorLocks[actor.uuid];
        if(previousLock)await actor.update({ownership:previousLock.ownershipBackup??actor.ownership});
        await actor.unsetFlag(MODULE_ID,"rollLocked");await actor.unsetFlag(MODULE_ID,"strikes");
        delete d.actorLocks[actor.uuid];
        ui.notifications.info(actor.name+" removed from the Safe Room using the configured Exit Region.");
      }catch(error){pending.status="pending";pending.strike=null;notifyError(error);return;}
    }
    await save(d);this.render({force:true});
  }
  async releaseActorLock(event,target){
    if(!game.user.isGM)return;
    const d=data(),actorUuid=target.dataset.actorUuid,lock=d.actorLocks[actorUuid];
    if(!lock)return;
    const actor=await fromUuid(actorUuid).catch(()=>null);
    if(actor){
      await actor.update({ownership:lock.ownershipBackup??actor.ownership,"flags.dcc-saferoom.rollLocked":false});
      await actor.unsetFlag(MODULE_ID,"strikes");
    }
    delete d.actorLocks[actorUuid];
    await save(d);ui.notifications.info((lock.actorName??"Actor")+" unlocked.");this.render({force:true});
  }
  async updateFloor(event,target){
    if(!game.user.isGM)return;
    const d=data();d.campaign.floor=Math.max(1,Math.trunc(Number(target.dataset.floor)||d.campaign.floor));
    await save(d);this.render({force:true});
  }
  async buyMerchantStock(event,target){
    if(!game.user.isGM)return ui.notifications.warn("Merchant purchases are GM-managed.");
    const api=systemAI();if(!api?.merchants?.recordPurchase)return ui.notifications.warn("DCC System AI merchant API is not available.");
    const row=target.closest("[data-shop-id]"),shopId=row?.dataset.shopId,stockId=target.dataset.stockId;
    const actorId=row?.querySelector("[name=actorId]")?.value,playerId=row?.querySelector("[name=playerId]")?.value;
    const qty=Math.max(1,Math.trunc(Number(row?.querySelector("[name=quantity]")?.value)||1));
    const shop=api.merchants.getAll().find(s=>s.id===shopId),stock=shop?.stock?.find(x=>x.id===stockId);
    if(!shop||!stock||!actorId||!playerId)return ui.notifications.warn("Select a crawler and Personal Space owner.");
    if(qty>Number(stock.quantity))return ui.notifications.warn("Requested quantity exceeds merchant stock.");
    try{
      const tx=await api.merchants.recordPurchase(shopId,{stockId,actorId,quantity:qty,pricePaid:stock.price,note:"Personal Space module purchase: "+stock.name});
      const d=data(),s=spaceFor(d,playerId);
      const catalogItem={id:"merchant-"+stock.id,name:stock.name,kind:"installation",category:stock.category||"Merchant Upgrade",description:stock.description||"Purchased from "+shop.name,costGold:0};
      s.installations.push({...applyCatalogItem(s,catalogItem,"System AI Merchant",{merchant:shop.name,floor:shop.floor}),transactionId:tx.id,paidGold:tx.total,actorId});
      d.audit.push({action:"merchant-purchase",at:now(),by:game.user.name,playerId,actorId,shopId,stockId,transactionId:tx.id});
      await save(d);ui.notifications.info("Purchase recorded in System AI and added to the Personal Space. Apply the gold deduction to the Actor using your DCC system's normal procedure.");this.render({force:true});
    }catch(e){notifyError(e);}
  }
  async redeemTicket(event,target){
    if(!game.user.isGM)return ui.notifications.warn("Upgrade tickets are redeemed by the GM.");
    const api=systemAI();if(!api?.loot?.getRecords||!api?.loot?.award)return ui.notifications.warn("DCC System AI Loot Board API is not available.");
    const row=target.closest("[data-ticket-id]"),ticketId=target.dataset.ticketId,actorId=row?.querySelector("[name=actorId]")?.value,playerId=row?.querySelector("[name=playerId]")?.value;
    if(!actorId||!playerId)return ui.notifications.warn("Select the crawler and Personal Space owner.");
    const d=data();if(d.redeemedTicketIds.includes(ticketId))return ui.notifications.warn("This ticket has already been redeemed.");
    const record=api.loot.getRecords().find(x=>x.id===ticketId);
    if(!record||record.status!=="available"||!isTicket(record))return ui.notifications.warn("Ticket is no longer available on the System AI Loot Board.");
    try{
      const actor=game.actors.get(actorId),before=new Set(actor.items.map(i=>i.id));
      await api.loot.award(ticketId,actorId);
      const created=actor.items.filter(i=>!before.has(i.id)&&i.name.toLowerCase().includes("ticket"));
      if(created.length)await actor.deleteEmbeddedDocuments("Item",created.map(i=>i.id));
      const s=spaceFor(d,playerId),count=Math.max(1,Math.trunc(Number(record.quantity)||1));
      s.resources.personalSpaceUpgradeTickets+=count;
      s.tickets.push({id:foundry.utils.randomID(),sourceLootId:ticketId,name:record.name,quantity:count,receivedAt:now(),floor:d.campaign.floor});
      d.redeemedTicketIds.push(ticketId);d.audit.push({action:"ticket-redeemed",ticketId,at:now(),by:game.user.name,playerId,actorId,quantity:count});
      await save(d);ui.notifications.info(count+" Personal Space Upgrade Ticket(s) added to the selected Personal Space.");this.render({force:true});
    }catch(e){notifyError(e);}
  }
}

let app;
const COMBAT_SOCKET = "module.dcc-saferoom";
async function recordCombatEvent(entry) {
  if (!game.user.isGM) return;
  const d = data();
  d.combatEvents ??= [];
  if (entry.messageId && d.combatEvents.some(e => e.messageId === entry.messageId)) return;
  d.combatEvents.push({ id: foundry.utils.randomID(), at: now(), ...entry });
  d.combatEvents = d.combatEvents.slice(-100);
  await save(d);
  if (app?.rendered) app.render({ force: true });
}
async function recordAttackMessage(message) {
  if (!game.user.isGM || !message || message.flags?.["dcc-saferoom"]?.tracked) return;
  const attackerUuid=message.getFlag("carl-rpg","attackerUuid");
  const targetUuids=message.getFlag("carl-rpg","targetUuids")??[];
  let attacker=null;
  try{attacker=attackerUuid?await fromUuid(attackerUuid):null;}catch(_){}
  const speaker=message.speaker??{};
  const actor=attacker?.actor??(attacker?.documentName==="Actor"?attacker:null)??(speaker.actorId?game.actors.get(speaker.actorId):null);
  let tokenDoc=attacker?.documentName==="Token"?attacker:null;
  if(!tokenDoc&&speaker.token&&canvas.scene?.tokens)tokenDoc=canvas.scene.tokens.get(speaker.token)??null;
  if(!tokenDoc&&actor)tokenDoc=canvas.scene?.tokens?.contents.find(t=>t.actor?.id===actor.id)??null;
  const safeRegion=canvas.scene?.regions?.get(data().safeRoom.regionId);
  const insideSafeRoom=!!(safeRegion&&tokenDoc?.testInsideRegion?.(safeRegion));
  const targets=[];
  for(const uuid of targetUuids){try{const token=await fromUuid(uuid);if(token)targets.push(token.name??token.actor?.name??uuid);}catch(_){targets.push(uuid);}}
  const d=data();
  const entry={id:foundry.utils.randomID(),kind:"attack",label:"Attack roll detected",messageId:message.id,
    userName:game.users.get(message.author?.id)?.name??message.author?.name??"Unknown",
    actorName:actor?.name??attacker?.name??speaker.alias??"Attacker not resolved",
    actorUuid:actor?.uuid??null,tokenUuid:tokenDoc?.uuid??null,
    targets,targetCount:targets.length,itemName:message.flavor??message.getFlag("carl-rpg","skillName")??"Attack roll",
    sceneName:canvas.scene?.name??"",at:now(),status:insideSafeRoom?"pending":(tokenDoc?"outside-safe-room":"needs-target-fallback"),
    needsTargetFallback:!tokenDoc,insideSafeRoom};
  d.combatEvents??=[];d.combatEvents.push({...entry});d.combatEvents=d.combatEvents.slice(-100);
  if(insideSafeRoom||!tokenDoc){
    d.pendingStrikes??=[];
    if(!d.pendingStrikes.some(p=>p.messageId===message.id))d.pendingStrikes.push(entry);
    d.pendingStrikes=d.pendingStrikes.slice(-100);
  }
  await save(d);
  if(insideSafeRoom||!tokenDoc)ui.notifications.warn("Safe Room: attack detected. "+(tokenDoc?"Review and assign a strike to "+entry.actorName+".":"Target the attacking token on the canvas and use the GM-targeting fallback in the pending notification."));
  if(app?.rendered)app.render({force:true});
}

Hooks.once("init",()=>{
  game.settings.register(MODULE_ID,SETTING,{name:"DCC Safe Room data",scope:"world",config:false,type:Object,default:defaults()});
  game.settings.registerMenu(MODULE_ID,"manager",{name:"Safe Room Manager",label:"Open Manager",hint:"Manage Safe Rooms and Personal Spaces.",icon:"fa-solid fa-door-open",type:SafeRoomApp,restricted:false});
  game.keybindings.register(MODULE_ID,"open",{name:"Open Safe Room Manager",editable:[{key:"KeyR",modifiers:["CTRL","SHIFT"]}],onDown:()=>{if(!game.dccSafeRoom?.open)return false;game.dccSafeRoom.open();return true;},restricted:false});
});
function lootBoxOpeningAllowed(box,sheet,button){
  if(!game.user.isGM||box?.type!=="box")return false;
  const actor=box.parent;
  if(actor?.type!=="character")return false;
  const sheetItem=sheet?.item??sheet?.document;
  if(!sheetItem||sheetItem.id!==box.id||sheetItem.parent?.id!==actor.id)return false;
  if(!actor.items?.get(box.id)||actor.items.get(box.id).id!==box.id)return false;
  const sheetElement=sheet.element?.[0]??sheet.element;
  if(!sheetElement?.contains?.(button))return false;

  // The box stays locked until its owner's token is physically inside a
  // configured Safe Room Region or that owner's assigned Personal Space Region.
  const d=data();
  const personalSpace=Object.values(d.players).find(space=>space.actorId===actor.id);
  const regionIds=[d.safeRoom?.regionId,personalSpace?.regionId].filter(Boolean);
  if(!canvas.scene||!regionIds.length)return false;
  const regions=regionIds.map(id=>canvas.scene.regions?.get(id)).filter(Boolean);
  if(!regions.length)return false;
  const tokens=canvas.tokens?.placeables?.filter(token=>
    token.actor?.id===actor.id||token.document?.actorId===actor.id
  )??[];
  return tokens.some(token=>regions.some(region=>token.document?.testInsideRegion?.(region)));
}
function installLootBoxItemSheetGate(){
  if(!game.user.isGM||document.body.dataset.dccSafeRoomLootGate==="true")return;
  document.body.dataset.dccSafeRoomLootGate="true";
  document.addEventListener("click",event=>{
    const button=event.target?.closest?.('[data-action="openBox"]');
    if(!button)return;
    const appElement=button.closest("[data-appid]");
    const sheet=Object.values(ui.windows??{}).find(app=>app.element?.contains?.(button))??(appElement?ui.windows?.[appElement.dataset.appid]:null);
    const box=sheet?.item??sheet?.document;
    if(lootBoxOpeningAllowed(box,sheet,button))return;
    event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
    ui.notifications.warn("Open this loot box from its own item sheet while it is stored in a character Actor's inventory.");
  },true);
}
function connectToDccHud() {
  if (!game.user.isGM || game.dccSafeRoomHudUnregister) return;
  const hud = game.dccHud;
  if (!hud || Number(hud.version) < 1 || typeof hud.registerInterface !== "function") return;
  game.dccSafeRoomHudUnregister = hud.registerInterface({
    id: MODULE_ID,
    title: "Safe Room & Personal Space",
    icon: "🚪",
    order: 30,
    roles: ["gm"],
    console: true,
    render(body) {
      const description = document.createElement("p");
      description.textContent = "Manage Safe Room rules, Personal Spaces, upgrade requests, resources, combat activity and loot-box access.";
      const launch = document.createElement("button");
      launch.type = "button";
      launch.className = "dccsr-hud-launch";
      launch.textContent = "Open Safe Room Manager";
      launch.addEventListener("click", () => game.dccSafeRoom?.open());
      body.replaceChildren(description, launch);
    }
  });
}

Hooks.once("ready",()=>{
  game.dccSafeRoom={open:()=>{app??=new SafeRoomApp();return app.render({force:true});},getData:data,saveData:save,version:"0.13.0"};
  installLootBoxItemSheetGate();
  connectToDccHud();
  Hooks.once("dccHudReady", connectToDccHud);
  Hooks.on("getActorDirectoryEntryContext",(html,options)=>{
    options.push({name:"Open Safe Room & Personal Space",icon:'<i class="fa-solid fa-door-open"></i>',condition:()=>game.user.isGM,callback:()=>game.dccSafeRoom.open()});
  });
  Hooks.on("getSceneControlButtons",controls=>{
    if(!game.user.isGM)return;
    const tool={name:"dccSafeRoomManager",title:"Open Safe Room & Personal Space",icon:"fa-solid fa-door-open",button:true,onClick:()=>game.dccSafeRoom.open(),visible:true};
    // Keep the quick-access tool in Token controls for existing workflows.
    const tokenControl=Array.isArray(controls)?controls.find(x=>x.name==="token"):controls?.token;
    if(tokenControl){
      const tokenTools=tokenControl.tools;
      if(Array.isArray(tokenTools)){if(!tokenTools.some(x=>x.name===tool.name))tokenTools.push({...tool});}
      else if(tokenTools&&!tokenTools[tool.name])tokenTools[tool.name]={...tool};
    }
    // Add a dedicated GM-only control group to the scene HUD, so the manager
    // is directly available without first opening the Token controls.
    const group={name:"dccSafeRoom",title:"DCC Safe Room Manager",icon:"fa-solid fa-door-open",layer:"tokens",tools:[{...tool,name:"openManager"}]};
    if(Array.isArray(controls)){
      if(!controls.some(x=>x.name===group.name))controls.push(group);
    }else if(controls&&!controls[group.name])controls[group.name]=group;
  });
  Hooks.on("dccSystemAI:lootForgeImported",(entries,payload)=>{
    if(!game.user.isGM||!Array.isArray(entries))return;
    console.info(MODULE_ID+" | Loot Forge import detected; Personal Space tickets are available for redemption from the manager.");
  });
  Hooks.on("dccSystemAI:ready",()=>{app?.render({force:true});});
  Hooks.on("updateActor",(actor)=>{if(actor.getFlag(MODULE_ID,"rollLocked"))actor.sheet?.close();if(app?.rendered&&(!app._selectedCharacterActorId||app._selectedCharacterActorId===actor.id))app.render({force:true});});
  Hooks.on("preCreateChatMessage",(message,chatData,options,userId)=>{
    const actorId=message.speaker?.actorId??chatData?.speaker?.actorId;
    const actor=actorId?game.actors.get(actorId):null;
    if(!actor?.getFlag(MODULE_ID,"rollLocked"))return;
    if(userId===game.user.id)ui.notifications.error(actor.name+" is locked by the GM. Chat roll cards are blocked until the GM releases the lock.");
    return false;
  });
  game.socket.on(COMBAT_SOCKET, payload => {
    if (!game.user.isGM || payload?.kind !== "target") return;
    recordCombatEvent(payload).catch(notifyError);
  });
  Hooks.on("targetToken", (user, token, targeted) => {
    if (!user || user.id !== game.user.id || !token) return;
    const payload = {
      kind: "target",
      label: targeted ? "Token targeted" : "Token untargeted",
      userName: user.name,
      actorName: token.actor?.name ?? token.name ?? "Unknown token",
      tokenName: token.name ?? token.actor?.name ?? "Unknown token",
      sceneName: canvas.scene?.name ?? "",
      targeted: !!targeted,
      targets: [token.name ?? token.actor?.name ?? "Unknown token"]
    };
    if (game.user.isGM) recordCombatEvent(payload).catch(notifyError);
    else game.socket.emit(COMBAT_SOCKET, payload);
  });
  Hooks.on("createChatMessage", message => {
    if (game.user.isGM) recordAttackMessage(message).catch(notifyError);
  });
});
