const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const win={};
new Function('window',read('js/forge-typing.js'))(win);
const T=win.ForgeTyping;
let assertions=0;
function ok(v,m){assert.ok(v,m);assertions++;}
function eq(a,b,m){assert.equal(a,b,m);assertions++;}
const target='Granny, look out!';
for(let i=0;i<target.length;i++){
 const prefix=target.slice(0,i),bad=prefix+(target[i]==='X'?'Y':'X');
 eq(T.inspect(prefix,target).prefix,i,'prefix');
 eq(T.inspect(prefix,target).error,false,'correct prefix');
 eq(T.inspect(bad,target).prefix,i,'first error');
 eq(T.inspect(bad,target).error,true,'error immediate');
 eq(T.constrain(prefix,bad+'abc',target),bad,'no progress past error');
}
eq(T.inspect(target,target).complete,true);
for(const bad of ['granny, look out!','Granny , look out!','Granny,look out!','Granny,  look out!','Granny, look out','Granny, look out! ',' Granny, look out!','Granny, look out?'])eq(T.inspect(bad,target).complete,false,bad);
eq(T.inspect("Granny's here.",'Granny’s here.').complete,true,'keyboard apostrophe');
eq(T.inspect('"Hi!"','“Hi!”').complete,true,'keyboard quotes');
const doc={createElement(tag){return {tag,ownerDocument:doc,children:[],style:{},events:{},attributes:{},value:'',selectionStart:0,selectionEnd:0,appendChild(n){this.children.push(n);return n;},replaceChildren(...n){this.children=n;},setAttribute(k,v){this.attributes[k]=v;},addEventListener(k,fn){this.events[k]=fn;},focus(){this.focused=true;},dispatch(k,props={}){const e={prevented:false,preventDefault(){this.prevented=true;},...props};this.events[k]?.(e);return e;}}}};
const host=doc.createElement('div');let completed=0,updates=0;
const c=T.mount(host,{target:'A b.',onInput(){updates++},onComplete(){completed++}});
const input=c.input,reference=host.children[0].children[0],feedback=host.children[0].children[2];
eq(reference.children[0].className,'gt-next');
eq(feedback.textContent,'');
for(const event of ['paste','drop'])ok(input.dispatch(event).prevented,event+' blocked');
for(const event of ['copy','cut','dragstart','selectstart'])ok(reference.dispatch(event).prevented,event+' blocked');
ok(input.dispatch('beforeinput',{inputType:'insertFromPaste'}).prevented,'beforeinput paste');
input.value='A b.';input.dispatch('input',{inputType:'insertText'});eq(input.value,'','bulk insert blocked');
input.value='a';input.dispatch('input',{inputType:'insertText'});eq(feedback.textContent,'Expected A · typed a');eq(reference.children[0].className,'gt-error');
input.selectionStart=input.selectionEnd=1;ok(input.dispatch('beforeinput',{inputType:'insertText'}).prevented,'error blocks next character');
input.value='';input.dispatch('input',{inputType:'deleteContentBackward'});eq(feedback.textContent,'');
for(const ch of 'A b.'){input.value+=ch;input.dispatch('input',{inputType:'insertText'});}
eq(completed,1);eq(input.readOnly,true);eq(reference.children[0].className,'gt-correct');eq(feedback.textContent,'');
input.dispatch('input',{inputType:'insertText'});eq(completed,1,'no duplicate completion');
ok(updates>0);
// Exercise the actual production Sentence Forge lock, not a reimplementation.
const html=read('index.html');
const lock=html.slice(html.indexOf('function lockTyping()'),html.indexOf('// DEV: stub out the typing flow'));
const forge={index:0,sentenceCorrect:[true,true],typedComplete:[false,false],story:{sentences:['A b.','C, d!']},typed:['A  b.',''],sentencesState:[{},{}]};
let renders=0,finishes=0;
const run=new Function('forge','window','correctSentenceText','renderForge','finishStory',lock+';lockTyping();');
const invoke=()=>run(forge,win,s=>s,()=>renders++,()=>finishes++);
invoke();eq(forge.typedComplete[0],false,'extra space must not unlock');
forge.typed[0]='A b.';invoke();eq(forge.index,1);eq(renders,1);eq(forge.typedComplete[0],true);
forge.typed[1]='C, d';invoke();eq(finishes,0,'missing punctuation must not finish');
forge.typed[1]='C, d!';invoke();eq(finishes,1);eq(forge.typedComplete[1],true);invoke();eq(finishes,1);
ok(html.includes('window.ForgeTyping.mount(card'),'Sentence UI uses shared checker');
ok(html.includes('id:\'sentence-typing-lock\', disabled:!window.ForgeTyping.inspect'),'Lock button gated');
ok(html.indexOf('js/forge-typing.js?v=')<html.indexOf('js/forge-hook.js?v='),'checker loaded before workshops');
console.log({assertions,sharedChecker:true,sentenceLock:true});
