const MODULE_ID="dcc-saferoom";
const norm=v=>String(v??"").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const getPath=(o,p)=>p.split(".").reduce((v,k)=>v?.[k],o);
const DEFAULT_PATHS={class:"system.class",race:"system.race",classType:"system.classType",specialization:"system.specialization"};
const BUILD_RULES={racePoints:25,classPoints:30,maxDetrimentPoints:5,tiers:{minor:1,moderate:2,major:3,extreme:4,epic:6},passiveSkillClassCap:5};
const BENEFIT_REFERENCE=[
{id:"minor-stat",tier:"minor",points:1,label:"+1 to a Stat"},
{id:"minor-skill-cap",tier:"minor",points:1,label:"Raise a specific Skill cap to Rank 20"},
{id:"minor-crafting-table",tier:"minor",points:1,label:"Tier-1 crafting table on Personal Space acquisition"},
{id:"moderate-skill",tier:"moderate",points:2,label:"+1 to a Skill or Spell"},
{id:"moderate-passive",tier:"moderate",points:2,label:"+1 Passive Skill (counts toward Class cap of 5)"},
{id:"major-pet",tier:"major",points:3,label:"Gain a friendly pet or mount"},
{id:"major-fly-limited",tier:"major",points:3,label:"Limited flight"},
{id:"major-party-buff",tier:"major",points:3,label:"Once-per-day party-wide buff"},
{id:"extreme-skill-group",tier:"extreme",points:4,label:"+1 to a thematically linked group of 3–5 Skills"},
{id:"extreme-resistance",tier:"extreme",points:4,label:"Resistance to a common damage type"},
{id:"extreme-immunity-poison",tier:"extreme",points:4,label:"Immunity to poison"},
{id:"epic-skill-group",tier:"epic",points:6,label:"+1 to a thematically linked group of 6+ Skills"},
{id:"epic-flight",tier:"epic",points:6,label:"Unrestricted flight"},
{id:"epic-immunity",tier:"epic",points:6,label:"Immunity to poison and all diseases"}
];
const DETRIMENT_REFERENCE=[
{id:"minor-damage-weakness",tier:"minor",points:1,label:"Vulnerability to an uncommon damage type"},
{id:"minor-limited-choice",tier:"minor",points:1,label:"Limited weapon or equipment choice"},
{id:"moderate-social",tier:"moderate",points:2,label:"Disadvantage in a broad social situation"},
{id:"moderate-skill-delay",tier:"moderate",points:2,label:"Skill only advances when descending to the next Floor"},
{id:"major-stat-cap",tier:"major",points:3,label:"A Stat is capped at 10"},
{id:"major-common-vulnerability",tier:"major",points:3,label:"Vulnerability to a common damage type"}
];
const PREMADE={races:[
{name:"Amazonian",aliases:["Amazon"],origin:"earth",tags:["athletic","martial","weapon-training"]},
{name:"Arachnid",aliases:["Spider","Spiderkin"],origin:"alien",tags:["climbing","silk","arachnid"]},
{name:"Cat",aliases:["Feline"],origin:"alien",tags:["agility","climbing","feline"]},
{name:"Cat Girl/Cat Boy",aliases:["Catgirl","Catboy"],origin:"alien",tags:["agility","feline"]},
{name:"Changeling",aliases:["Doppelganger"],origin:"alien",tags:["shapeshifting","identity"]},
{name:"Crocodilian",aliases:["Crocodile"],origin:"alien",tags:["aquatic","reptile"]},
{name:"Dwarf",aliases:[],origin:"earth",tags:["crafting","sturdy"]},
{name:"Elf",aliases:[],origin:"earth",tags:["keen-senses","agility"]},
{name:"Fathom Dwarf",aliases:[],origin:"alien",tags:["aquatic","dwarf"]},
{name:"Frost Maiden",aliases:[],origin:"alien",tags:["cold","ice"]},
{name:"Human",aliases:[],origin:"earth",tags:["adaptable","earth"]},
{name:"Igneous",aliases:["Rock Person"],origin:"alien",tags:["heat","stone","fire-resistant"]},
{name:"Hobgoblin",aliases:[],origin:"earth",tags:["sapper","engineering","workshop"]},
{name:"Pocket Kuma",aliases:["Kuma"],origin:"alien",tags:["small","nimble","agility"]},
{name:"Pterolykos",aliases:[],origin:"alien",tags:["flight","aerial"]},
{name:"Skyfowl",aliases:[],origin:"alien",tags:["flight","aerial"]},
{name:"Sasquatch",aliases:["Bigfoot"],origin:"earth",tags:["large","strength"]}
],classes:[
{name:"Arcanist",aliases:[],types:["Mage"],tags:["arcane","magic","crafting"]},
{name:"Alchemist",aliases:[],types:["Arcanist"],tags:["alchemy","potions","chemistry"]},
{name:"Barbarian",aliases:[],types:["Fighter"],tags:["melee","rage","strength"]},
{name:"Bard",aliases:[],types:["Performance"],tags:["performance","social","music"]},
{name:"Cleric",aliases:[],types:["Divine"],tags:["healing","deity","divine"]},
{name:"Druid",aliases:[],types:["Nature"],tags:["nature","plants","beasts"]},
{name:"Fighter",aliases:[],types:["Combat"],tags:["weapons","armor","combat"]},
{name:"Mage",aliases:["Wizard"],types:["Magic"],tags:["spells","arcane","research"]},
{name:"Monk",aliases:[],types:["Martial"],tags:["unarmed","movement","discipline"]},
{name:"Paladin",aliases:[],types:["Divine","Fighter"],tags:["divine","defense","melee"]},
{name:"Rogue",aliases:[],types:["Stealth"],tags:["stealth","locks","traps"]},
{name:"Necromancer",aliases:[],types:["Mage"],tags:["necromancy","death","spirits"]},
{name:"Merchant",aliases:[],types:["Commerce"],tags:["commerce","negotiation","value"]}
]};
function candidates(actor,paths){
 const out={};
 for(const [key,path] of Object.entries(paths)){const value=path?getPath(actor,path):null;if(typeof value==="string"||typeof value==="number")out[key]=String(value);else if(value&&typeof value==="object")out[key]=String(value.name??value.label??value.value??"");}
 return out;
}
function match(value,list){
 const q=norm(value);if(!q)return null;
 const scored=list.map(entry=>{const names=[entry.name,...(entry.aliases??[])].map(norm);const exact=names.find(n=>n===q);const partial=names.find(n=>n.length>3&&(q.includes(n)||n.includes(q)));return {entry,score:exact?100:partial?60:0};}).sort((a,b)=>b.score-a.score);
 return scored[0]?.score?{...scored[0].entry,confidence:scored[0].score===100?"exact":"possible"}:null;
}
function configuredPaths(){const stored=game.settings.get(MODULE_ID,"actorFieldPaths")??DEFAULT_PATHS;const paths={...stored};for(const key of Object.keys(DEFAULT_PATHS)){const setting=game.settings.get(MODULE_ID,"actorPath"+key[0].toUpperCase()+key.slice(1));if(setting)paths[key]=setting;}return paths;}
function analyze(actor,paths=configuredPaths()){
 const detected=candidates(actor,paths);
 const race=match(detected.race,PREMADE.races),characterClass=match(detected.class,PREMADE.classes);
 const tags=[...(race?.tags??[]),...(characterClass?.tags??[])];
 const proposals=[];
 const add=(name,reason,kind="room")=>proposals.push({name,reason,kind,status:"proposal",requiresGMApproval:true});
 if(tags.some(t=>["alchemy","potions","chemistry"].includes(t)))add("Alchemy Laboratory","Class reference indicates alchemy or potion work.");
 if(tags.some(t=>["arcane","magic","spells","research"].includes(t)))add("Arcane Library","Class reference indicates arcane research or spell practice.");
 if(tags.some(t=>["crafting","engineering","sapper"].includes(t)))add("Specialized Workshop","Race or class reference indicates technical crafting.");
 if(tags.some(t=>["silk","arachnid"].includes(t)))add("Silkweaver's Loft","Race reference indicates silk use or arachnid movement.");
 if(tags.some(t=>["aquatic"].includes(t)))add("Aquatic Habitat","Race reference indicates aquatic adaptation.");
 if(tags.some(t=>["flight","aerial"].includes(t)))add("Flight Loft & Aerie","Race reference indicates aerial movement.");
 if(tags.some(t=>["nature","plants","beasts"].includes(t)))add("Greenhouse & Apothecary Garden","Class reference indicates nature or botanical practice.");
 if(tags.some(t=>["stealth","locks","traps"].includes(t)))add("Infiltration & Lockwork Den","Class reference indicates stealth, locks, or traps.");
 if(tags.some(t=>["commerce","negotiation","value"].includes(t)))add("Merchant Counting Room","Class reference indicates commerce or valuation.");
 return {actorId:actor.id,actorName:actor.name,detected,race,characterClass,proposals,needsReview:!!((detected.race&&!race)||(detected.class&&!characterClass))};
}
Hooks.once("ready",()=>{
 const existing=game.dccSafeRoom??{};
 game.dccSafeRoom={...existing,characterBuilder:{
  rules:BUILD_RULES,benefits:BENEFIT_REFERENCE,detriments:DETRIMENT_REFERENCE,database:PREMADE,
  analyze:(actor,paths=configuredPaths())=>analyze(actor,paths),
  getActor(actorId){
   if(actorId&&game.actors.get(actorId))return game.actors.get(actorId);
   if(game.user.character)return game.user.character;
   const controlled=canvas.tokens?.controlled?.[0]?.actor;
   if(controlled)return controlled;
   return game.actors.contents.find(a=>a.type==="pc"&&a.testUserPermission(game.user,"OWNER"))??null;
  },
  analyzeCurrent(actorId){const actor=this.getActor(actorId);return actor?analyze(actor,configuredPaths()):null;},
  suggestFromBuild(build,type){
   const result=this.validateBuild(build,type);
   return {...result,reviewRequired:true,proposals:(build.benefits??[]).map(b=>({label:b.label??b.name??"Custom benefit",points:Number(b.points)||0,source:type,requiresGMApproval:true}))};
  },
  validateBuild(build,type){
   const budget=type==="race"?BUILD_RULES.racePoints:BUILD_RULES.classPoints;
   const benefits=build.benefits??[],detriments=build.detriments??[];
   const spent=benefits.reduce((n,b)=>n+Math.max(0,Number(b.points)||0),0);
   const earned=detriments.reduce((n,d)=>n+Math.max(0,Number(d.points)||0),0);
   const passive=type==="class"?benefits.filter(b=>b.passive).reduce((n,b)=>n+Math.max(0,Number(b.ranks??1)),0):0;
   return {budget,spent,earned,remaining:budget+Math.min(5,earned)-spent,valid:spent<=budget+Math.min(5,earned)&&earned<=5&&passive<=5,errors:[...(earned>5?["Detriments may grant no more than 5 extra Build Points."]:[]),...(passive>5?["A Class build cannot exceed 5 Passive Skill points."]:[]),...(spent>budget+Math.min(5,earned)?["Build Point budget exceeded."]:[])]};
  }
 }};
});
Hooks.once("init",()=>{
 game.settings.register(MODULE_ID,"actorFieldPaths",{name:"Actor class/race data paths",hint:"Dot paths in the DCC Actor system data. Configure these to match your installed DCC system.",scope:"world",config:false,type:Object,default:DEFAULT_PATHS});
 for(const [key,path] of Object.entries(DEFAULT_PATHS))game.settings.register(MODULE_ID,"actorPath"+key[0].toUpperCase()+key.slice(1),{name:"Actor "+key+" field path",hint:"Dot path used to read "+key+" from DCC Actor data.",scope:"world",config:true,type:String,default:path});
});
