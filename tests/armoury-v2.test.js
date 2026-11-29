const A=typeof require==='function'?require('../js/armoury-v2.js'):globalThis.ArmouryV2;
let checks=0;
function ok(v,msg){checks++;if(!v)throw Error(msg);}
function eq(a,b,msg){ok(JSON.stringify(a)===JSON.stringify(b),msg);}
ok(A.catalog.length===18,'18 upgrades');
ok(new Set(A.catalog.map(x=>x.id)).size===18,'unique IDs');
for(const slot of A.slots)ok(A.catalog.filter(x=>x.slot===slot).length===6,'six per slot');
const empty=A.normalize(null);
eq(empty.equipped,{offensive:null,defensive:null,special:null},'empty slots');
for(const item of A.catalog){
 const before=JSON.stringify(empty);
 let r=A.transact(empty,item.cost,item.id,item.missions);
 ok(r.ok&&r.balance===0,'exact funds '+item.id);
 ok(r.state.equipped[item.slot]===item.id,'auto equip '+item.id);
 ok(JSON.stringify(empty)===before,'no mutation');
 ok(!A.transact(r.state,99999,item.id,999).ok,'duplicate');
 ok(!A.transact(empty,item.cost-1,item.id,item.missions).ok,'insufficient');
 ok(!A.transact(empty,item.cost,item.id,item.missions-1).ok,'locked');
 ok(!A.equip(empty,item.id).ok,'not owned');
 ok(A.unequip(r.state,item.slot).state.equipped[item.slot]===null,'unequip');
 for(const legacy of item.legacy){
  const m=A.normalize({owned:[legacy],equipped:legacy});
  ok(m.owned.includes(legacy)&&m.owned.includes(item.id),'legacy ownership '+legacy);
  ok(m.equipped[item.slot]===item.id,'legacy equipped '+legacy);
  eq(A.normalize(m),m,'migration idempotent');
 }
}
let combinations=0;
const groups=A.slots.map(slot=>A.catalog.filter(x=>x.slot===slot));
for(const o of groups[0])for(const d of groups[1])for(const sp of groups[2]){
 let st=empty,coins=100000;
 for(const item of [o,d,sp]){const r=A.transact(st,coins,item.id,999);ok(r.ok,'combo purchase');st=r.state;coins=r.balance;}
 eq(st.equipped,{offensive:o.id,defensive:d.id,special:sp.id},'independent slots');
 ok(coins===100000-o.cost-d.cost-sp.cost,'balance');
 eq(A.normalize(st),st,'stable save');
 combinations++;
}
ok(combinations===216,'all combinations');
ok(!A.transact(empty,-1,'bubble',99).ok,'negative balance');
ok(!A.transact(empty,1000,'unknown',99).ok,'unknown item');
ok(!A.transact(empty,1000,'bubble',NaN).ok,'invalid missions');
console.log('PASS: '+checks+' assertions; '+combinations+' three-slot combinations');
