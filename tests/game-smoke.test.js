const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(!/\bsrc\s*=/.test(m[1])&&m[2].trim()&&!/type=["']application\/json/.test(m[1]))new vm.Script(m[2]);}
for(const f of fs.readdirSync('js').filter(f=>f.endsWith('.js')))new vm.Script(fs.readFileSync('js/'+f,'utf8'),{filename:f});
function extract(name){const start=html.indexOf('function '+name+'(');assert(start>=0,name);const end=html.indexOf('\n}',start);assert(end>=0);return html.slice(start,end+2);}
const context=vm.createContext({console,Math,arcade:null});
for(const name of ['arcEnemyDifficulty','forgeProjectileDamage','forgeShotInterval'])vm.runInContext(extract(name),context);
const diff=context.arcEnemyDifficulty;
assert.equal(diff({wavesCleared:0,fromLevel:1}).hp,1);
assert(diff({wavesCleared:2,fromLevel:3}).hp>diff({wavesCleared:1,fromLevel:2}).hp);
assert.equal(diff({wavesCleared:200,fromLevel:3}).hp,2.5);
for(const d of [.4,1,1.125,1.8,3.4,8])assert(Math.abs(context.forgeProjectileDamage({forgeTraits:{charge:true}},d)-d*1.25)<1e-9);
const a={armoury:{offensive:'afterburn',special:'turbo'},duration:60000,timeRemaining:60000};
assert.equal(context.forgeShotInterval(a,180),72);
a.timeRemaining=50000;assert.equal(context.forgeShotInterval(a,180),144);
console.log('PASS: inline scripts, external JS, progression and stacking smoke checks');