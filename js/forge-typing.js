/* Shared exact-copy checker. Keyboard-friendly reference punctuation, strict spacing. */
(function(global){
'use strict';
const canonical=t=>String(t??'').normalize('NFC').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/\u00a0/g,' ');
function inspect(typed,target){
 const a=canonical(typed),b=canonical(target);let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;
 return {prefix:i,error:i<a.length,complete:a===b,expected:b[i],actual:a[i],target:b,typed:a};
}
const show=c=>c===undefined?'end':c===' '?'␣':c==='\n'?'↵':c==='\t'?'⇥':c;
function constrain(previous,proposed,target){
 const before=canonical(previous),next=canonical(proposed),r=inspect(next,target);
 // Keep at most the first erroneous character. No character beyond it earns progress.
 if(r.error)return next.slice(0,r.prefix+1);
 return next;
}
function mount(root,opts){
 const doc=root.ownerDocument||global.document,target=canonical(opts.target);let value=constrain('',opts.value||'',target),dead=false;
 const make=(tag,cls,text)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const panel=make('div','gt-panel'),reference=make('div','gt-reference'),input=make('textarea','gt-input'),feedback=make('div','gt-feedback');
 reference.setAttribute('aria-label','Reference text');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 for(const [k,v] of Object.entries({rows:'2',spellcheck:'false',autocomplete:'off',autocorrect:'off',autocapitalize:'off','aria-label':'Type the reference exactly',placeholder:'Type here…'}))input.setAttribute(k,v);
 input.value=value;
 const block=e=>{e?.preventDefault?.();};
 for(const name of ['copy','cut','contextmenu','dragstart','selectstart'])reference.addEventListener(name,block);
 for(const name of ['paste','drop','dragover'])input.addEventListener(name,block);
 input.addEventListener('beforeinput',e=>{
  if(e.isComposing)return;
  if(/paste|drop|replacement|yank/i.test(e.inputType||'')){block(e);return;}
  const r=inspect(value,target);
  if(r.error&&/^insert/i.test(e.inputType||'')){
   // Permit replacing the erroneous character by selecting it; otherwise backspace first.
   if(!(input.selectionStart<=r.prefix&&input.selectionEnd>r.prefix))block(e);
  }
 });
 function paint(){
  const r=inspect(value,target),nodes=[];
  if(r.prefix)nodes.push(make('span','gt-correct',target.slice(0,r.prefix)));
  if(r.error||(!r.complete&&r.expected!==undefined))nodes.push(make('span',r.error?'gt-error':'gt-next',r.error?show(r.expected):r.expected===' '?'␣':r.expected));
  if(r.prefix<target.length-1)nodes.push(make('span','gt-rest',target.slice(r.prefix+1)));
  reference.replaceChildren(...nodes);
  input.setAttribute('aria-invalid',String(r.error));
  feedback.textContent=r.error?'Expected '+show(r.expected)+' · typed '+show(r.actual):'';
  feedback.className='gt-feedback'+(r.error?' gt-bad':'');
  return r;
 }
 function update(e){
  if(dead||e?.isComposing)return;
  const incoming=canonical(input.value);
  if(/paste|drop|replacement|yank/i.test(e?.inputType||'')||incoming.length-value.length>1){input.value=value;return;}
  value=constrain(value,incoming,target);input.value=value;
  const r=paint();opts.onInput?.(value,r);
  if(r.complete&&!dead){dead=true;input.readOnly=true;opts.onComplete?.(value);}
 }
 input.addEventListener('input',update);
 input.addEventListener('compositionend',update);
 panel.appendChild(reference);panel.appendChild(input);panel.appendChild(feedback);root.replaceChildren(panel);if(paint().complete){dead=true;input.readOnly=true;}
 return {input,focus:()=>input.focus?.(),dispose:()=>{dead=true;}};
}
global.ForgeTyping={canonical,inspect,constrain,mount};
})(window);
