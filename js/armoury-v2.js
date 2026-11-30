/* Armoury V2 foundation. Pure state operations; no production save writes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ArmouryV2=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const slots=Object.freeze(['offensive','defensive','special']);
const catalog=Object.freeze([["afterburn","offensive","Afterburn Cannons",300,3,"Fire 25% faster.",["rapid_fire","perk_sentence"]],["triple","offensive","Triple Threat",500,6,"Extra native fan shots with 40% more total volley damage.",["wide_spread"]],["skewer","offensive","Alien Skewer",800,9,"Every fourth volley deals triple damage and pierces up to four enemies.",["piercing_round","perk_power"]],["seeker","offensive","Seeker Missiles",1200,12,"Powerful guided missile every three seconds, scaled to your cockpit.",[]],["chain","offensive","Chain Lightning",1800,18,"Lightning every 2.5 seconds, striking up to five nearby aliens.",[]],["doom","offensive","Doom Cannon",3000,30,"Every fourth volley deals five times damage with explosive native ammunition, plus extra boss damage.",["mother_buster","boss_chisel"]],["bubble","defensive","Bubble Shield",200,1,"Absorb one hit.",["perk_fixit"]],["titanium","defensive","Titanium Armour",350,6,"One extra starting life.",["sturdy_hull"]],["repair","defensive","Repair Bot",700,9,"Restore one lost life once at least 12 seconds have elapsed.",[]],["emp","defensive","EMP Generator",1000,12,"Clear nearby incoming projectiles, recharging in 6.5 seconds.",["perk_dialogue"]],["freeze","defensive","Time Freeze",1500,18,"Freeze enemies and projectiles for 3.5 seconds when danger approaches; 14-second recharge.",["slow_mo"]],["core","defensive","Invincibility Core",2500,30,"Eight seconds of protection on final life, once per battle.",[]],["magnet","special","Coin Magnet",300,3,"20% extra battle reward coins.",["score_magnet","campaign_ace"]],["turbo","special","Turbo Blast",500,6,"Double fire rate for five seconds every 20 seconds.",["perk_hook","focus_burst"]],["wingman","special","Wingman Drone",900,9,"Visible allied drone fires every 0.8 seconds; damage scales with cockpit.",["perk_sense"]],["recipe","special","Granny's Secret Recipe",1400,12,"Oversized explosive cupcake every 10 seconds (first at 8 seconds).",["granny_recipe"]],["reactor","special","Paragon Reactor",2000,18,"Perfect writing boosts the next battle.",["paragon_overdrive"]],["blackhole","special","Black Hole Bomb",4000,40,"Gravity well draws aliens in before detonation; recharges every 24 seconds.",[]]].map(([id,slot,name,cost,missions,description,legacy])=>Object.freeze({id,slot,name,cost,missions,description,legacy:Object.freeze(legacy)})));
const byId=id=>catalog.find(x=>x.id===id);
const fromLegacy=id=>catalog.find(x=>x.legacy.includes(id));
function normalize(input){
 const raw=input&&typeof input==='object'?input:{};
 const owned=[...new Set((Array.isArray(raw.owned)?raw.owned:[]).filter(id=>typeof id==='string'))];
 // Retain legacy IDs as an entitlement ledger; never charge again.
 for(const id of [...owned]){const item=fromLegacy(id);if(item&&!owned.includes(item.id))owned.push(item.id);}
 const equipped={offensive:null,defensive:null,special:null};
 if(raw.equipped&&typeof raw.equipped==='object'){
  for(const slot of slots){const id=raw.equipped[slot];if(byId(id)?.slot===slot&&owned.includes(id))equipped[slot]=id;}
 }else if(typeof raw.equipped==='string'){
  const item=byId(raw.equipped)||fromLegacy(raw.equipped);
  if(item&&owned.includes(item.id))equipped[item.slot]=item.id;
 }
 return {owned,equipped};
}
function transact(input,balance,id,missions){
 const state=normalize(input), item=byId(id);
 if(!Number.isSafeInteger(balance)||balance<0)return {ok:false,reason:'invalid_balance',state,balance};
 if(!item)return {ok:false,reason:'unknown_item',state,balance};
 if(state.owned.includes(id))return {ok:false,reason:'already_owned',state,balance};
 if(!Number.isSafeInteger(missions)||missions<item.missions)return {ok:false,reason:'locked',state,balance};
 if(balance<item.cost)return {ok:false,reason:'insufficient_coins',state,balance};
 state.owned.push(id);state.equipped[item.slot]=id;
 return {ok:true,state,balance:balance-item.cost};
}
function equip(input,id){const state=normalize(input),item=byId(id);if(!item||!state.owned.includes(id))return {ok:false,state};state.equipped[item.slot]=id;return {ok:true,state};}
function unequip(input,slot){const state=normalize(input);if(!slots.includes(slot))return {ok:false,state};state.equipped[slot]=null;return {ok:true,state};}
return Object.freeze({slots,catalog,byId,normalize,transact,equip,unequip});
});
