'use strict';
/* Local presentation catalogue. Source values/IDs and saved data stay Croatian.
   Untranslated phrases intentionally fall back to the original (preview release). */
(()=>{
const KEY='kids-world-interface-language',raw=window.KWEnglishCatalog||{},exact=new Map(),patterns=[];
const norm=s=>String(s).replace(/\s+/gu,' ').trim();
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
for(const [k,v] of Object.entries(raw)){
 const key=norm(k);if(key.includes('#')){
  const a=key.split('#');if(v.split('#').length!==a.length)continue;
  patterns.push([new RegExp('^'+a.map(regexEscape).join('(\\d+)')+'$','u'),v]);
 }else exact.set(key,v);
}
patterns.sort((a,b)=>b[0].source.length-a[0].source.length);
let lang='hr';try{if(localStorage.getItem(KEY)==='en')lang='en'}catch(_){}
const unknown=new Set();
function translated(s,depth=0){
 if(!s||depth>5)return s;
 if(/^Početna\s*·\s*\d/u.test(s))return s.replace(/^Početna/u,'Beginner');
 const direct=exact.get(s);if(direct!==undefined)return direct;
 if(!/[\p{L}]/u.test(s))return s;
 for(const [re,template] of patterns){const m=s.match(re);if(m){let i=0;return template.replace(/#/g,()=>m[++i]);}}
 // These are grammatical templates rather than translated internal option values.
 const suffix=' Nakon završetka nastavljaš na novu razinu.';
 if(s.endsWith(suffix)){const first=s.slice(0,-suffix.length),a=translated(first,depth+1);return a+' When you finish, continue to the next level.';}
 const prefix=[['Preporuka: ','Recommendation: '],['Postavljeno na: ','Placed in: '],['Za područje: ','For topic: '],['Povezana igra: ','Related game: '],['Napredak ','Progress '],['Resetirati ','Reset '],['Poslušaj ','Listen to '],['Prvo slovo: ','First letter: '],['Prvi pojam: ','First item: '],['Rezultat: ','Result: '],['Razina ','Level '],['Lekcija ','Lesson '],['Izazov ','Challenge '],['Dovršeno ','Completed '],['Kampanja ','Campaign '],['Broj riječi: ','Number of words: ']];
 for(const [a,b] of prefix){if(s.startsWith(a)&&s.length>a.length){const tail=s.slice(a.length);return b+translated(tail,depth+1)}}
 // The language exercises retain the Croatian vocabulary. Translate their instructions only.
 for(const [a,b] of [['Kako se na engleskom kaže: ','What is the English word for (Croatian): '],['Što znači ','What does '],['Složi slova: ','Arrange the letters (Croatian clue): '],['Složi rečenicu: ','Arrange the sentence (Croatian clue): '],['Napiši na engleskom: ','Write in English (Croatian clue): ']]){
  if(s.startsWith(a)){const tail=s.slice(a.length);if(a==='Što znači ')return 'What does '+tail.replace(/\?$/u,'')+' mean in Croatian?';return b+tail;}
 }
 // Leading icons / ordinal labels and trailing action icons remain intact.
 let m=s.match(/^([^\p{L}\p{N}]+\s*)([\p{L}\p{N}].*)$/u);
 if(m&&m[1]){const v=translated(m[2],depth+1);if(v!==m[2])return m[1]+v;}
 m=s.match(/^(\d+\s*·\s*)(.+)$/u);if(m){const v=translated(m[2],depth+1);if(v!==m[2])return m[1]+v;}
 m=s.match(/^(.+?)(\s*[→✓↻!?.]+)$/u);if(m){const v=translated(m[1],depth+1);if(v!==m[1])return v+m[2];}
 if(s.includes(' · ')){const parts=s.split(' · ');return parts.map(x=>translated(x,depth+1)).join(' · ')}
 // Uppercase section names use the same local catalogue.
 if(s===s.toUpperCase()&&s.length>2){const key=s[0]+s.slice(1).toLowerCase(),v=exact.get(key);if(v)return v.toUpperCase();}
 return s;
}
function t(value,locale=lang){const s=String(value??'');if(locale!=='en')return s;const key=norm(s);if(!key)return s;const v=translated(key);if(v===key){if(/[čćžšđ]/iu.test(key)&&unknown.size<10000)unknown.add(key);return s;}return s.match(/^\s*/u)[0]+v+s.match(/\s*$/u)[0];}
const textRecords=new WeakMap(),attrRecords=new WeakMap(),attrs=['title','aria-label','placeholder','alt'];
function skip(el){return !el||(el.tagName==='OPTION'&&!el.hasAttribute('value'))||!!el.closest('script,style,code,pre,textarea,[contenteditable=true],[data-kw-notranslate],[data-kw-language-content],.game-words .dp-choice-grid,.game-words [data-pick],.game-words [data-slot],.game-words [data-answer],.ku-english .ku-word small,.ku-english .ku-word b');}
function textNode(node){const old=textRecords.get(node),value=node.nodeValue||'',source=old&&old.shown===value?old.source:value;const target=skip(node.parentElement)?source:t(source);if(target!==value)node.nodeValue=target;textRecords.set(node,{source,shown:target});}
function attribute(el,k){if(!el.hasAttribute(k)||skip(el))return;let records=attrRecords.get(el);if(!records){records=new Map();attrRecords.set(el,records)}const old=records.get(k),value=el.getAttribute(k),source=old&&old.shown===value?old.source:value,target=t(source);if(target!==value)el.setAttribute(k,target);records.set(k,{source,shown:target});}
function subtree(root){if(!root)return;if(root.nodeType===3){textNode(root);return}if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;if(root.nodeType===1&&skip(root))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())textNode(n);if(root.nodeType===1)attrs.forEach(k=>attribute(root,k));root.querySelectorAll?.('[title],[aria-label],[placeholder],[alt]').forEach(el=>attrs.forEach(k=>attribute(el,k)));}
function updateControls(){document.documentElement.lang=lang;document.title=lang==='en'?'Kids World v1.0.31 | Learn, play and explore':'Kids World v1.0.31 | Uči, igraj se i istražuj';const toggle=document.getElementById('kwLangToggle');if(toggle){const label=toggle.querySelector('span');if(label)label.textContent=lang.toUpperCase();const desc=lang==='en'?'Language: English. Switch to Croatian.':'Jezik: hrvatski. Prebaci na engleski.';toggle.setAttribute('aria-label',desc);toggle.title=desc;}
 document.querySelectorAll('[data-kw-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kwLanguage===lang)));}
function setLanguage(next){if(!['hr','en'].includes(next)||lang===next)return false;if(document.body?.classList.contains('game-mode'))return false;lang=next;let saved=true;try{localStorage.setItem(KEY,next)}catch(_){saved=false}subtree(document.body);updateControls();if(!saved){const e=document.getElementById('toast');if(e){e.textContent=t('Jezik nije moguće trajno spremiti. Odabir vrijedi do zatvaranja aplikacije.');e.classList.add('show');setTimeout(()=>e.classList.remove('show'),3500)}}return true;}
function settingsHTML(){return `<div class="panel kw-language-panel"><h2>Jezik sučelja</h2><p>Odabir se sprema na ovom uređaju. Napredak i profili ostaju isti.</p><div class="kw-language-choices" role="group" aria-label="Jezik sučelja"><button type="button" class="secondary kw-language-choice" data-kw-language="hr" aria-pressed="${lang==='hr'}"><span data-kw-notranslate>🇭🇷 Hrvatski</span></button><button type="button" class="secondary kw-language-choice" data-kw-language="en" aria-pressed="${lang==='en'}"><span data-kw-notranslate>🇬🇧 English</span></button></div><p class="kw-language-note">Engleski prijevod je u izradi. Dio sadržaja zasad ostaje na hrvatskom.</p></div>`;}
function reportHTML(html){if(lang==='hr')return html;const doc=new DOMParser().parseFromString(html,'text/html');doc.documentElement.lang='en';const w=doc.createTreeWalker(doc,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!skip(n.parentElement))n.nodeValue=t(n.nodeValue)}return '<!doctype html>'+doc.documentElement.outerHTML;}
const observer=new MutationObserver(records=>{const added=new Set(),changed=new Set();for(const m of records){if(m.type==='characterData'){changed.add(m.target)}else if(m.type==='attributes'){if(!m.target.isConnected)continue;attribute(m.target,m.attributeName)}else{for(const n of m.addedNodes)if(n.isConnected)added.add(n);}}for(const n of added)subtree(n);for(const n of changed)if(n.isConnected)textNode(n);if(added.size){const choices=document.querySelectorAll('[data-kw-language]');choices.forEach(b=>{const v=String(b.dataset.kwLanguage===lang);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);});}});
window.KWLanguage={t,setLanguage,settingsHTML,reportHTML,get lang(){return lang},get catalogSize(){return exact.size+patterns.length},missing:()=>[...unknown]};
function init(){subtree(document.body);updateControls();observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});document.addEventListener('click',e=>{const b=e.target.closest('#kwLangToggle,[data-kw-language]');if(!b)return;e.preventDefault();setLanguage(b.dataset.kwLanguage||(lang==='en'?'hr':'en'));});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
