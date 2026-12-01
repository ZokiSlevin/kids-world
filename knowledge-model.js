'use strict';
(()=>{
const content=window.KWKnowledgeContent,ids=['english','science','nature'],counts={english:12,science:12,nature:12};
const int=(x,a,b,d=a)=>Number.isFinite(+x)?Math.max(a,Math.min(b,Math.floor(+x))):d;
const level=(id,n)=>int(n,1,counts[id]);
const lesson=(id,n)=>(id==='english'&&window.KWLanguage?.lang==='en'&&window.KWEnglishLearning?window.KWEnglishLearning.lessons:content[id])[level(id,n)-1];
const tier=n=>n<=4?'Početni':n<=8?'Srednji':'Napredni';
const fields=id=>[['knowledgeLevel','Tematska lekcija',content[id].map((l,i)=>[String(i+1),`${i+1} · ${l.title}`])]];
const modes=['classic','write','listen'];const englishMode=v=>modes.includes(v)?v:'classic';const sessionKey=(id,n,mode)=>id==='english'&&englishMode(mode)!=='classic'?`${n}|${englishMode(mode)}`:String(n);
function normalizeEnglish(value){return String(value??'').normalize('NFKC').trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ').trim();}
function englishCorrect(t,value){const actual=normalizeEnglish(value);return !!actual&&actual===normalizeEnglish(t.term);}
const catalog=[
{id:'english',name:'English Quest',emoji:'🇬🇧',category:'Jezik',description:'Otkrij engleske riječi, slušaj izgovor i složi rečenice.',subtitle:'12 lekcija · odabir, pisanje i slušni diktat',color:'#5d8ddd',help:'Pogledaj sliku i riječ, odaberi prijevod ili složi slova odnosno rečenicu. Dodirni zvučnik za lokalni sintetski engleski izgovor. Prije vježbe možeš proučiti pojmove.',fields:[...fields('english'),['englishMode','Kako želiš vježbati?',[['classic','Odabir i slaganje riječi'],['write','Samostalno pisanje prijevoda'],['listen','Slušaj i napiši (diktat)']]]],defaults:{knowledgeLevel:'1',englishMode:'classic'}},
{id:'science',name:'Science Lab',emoji:'🧪',category:'Znanost',description:'Predvidi, pokreni virtualni pokus i otkrij zašto.',subtitle:'12 laboratorija · 60 virtualnih demonstracija',color:'#35b8b2',help:'Pročitaj uvjete pokusa, odaberi predviđanje i pokreni demonstraciju. Pogledaj rezultat i objašnjenje. Sve je sigurna računalna simulacija, ne uputa za pravi pokus.',fields:fields('science'),defaults:{knowledgeLevel:'1'}},
{id:'nature',name:'Nature Explorer',emoji:'🌿',category:'Priroda',description:'Istraži staništa, životinje i biljke te popuni dnevnik otkrića.',subtitle:'12 ekspedicija · 60 kartica otkrića',color:'#66b982',help:'Istraži prirodu, odaberi odgovor ili posloži životni ciklus odnosno hranidbeni lanac. Svako otkriće ulazi u tvoj osobni dnevnik.',fields:fields('nature'),defaults:{knowledgeLevel:'1'}}];
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function record(p,id){if(!plain(p.knowledge))p.knowledge={};if(!plain(p.knowledge[id]))p.knowledge[id]={};let r=p.knowledge[id];for(let key of ['solved','sessions','discoveries'])if(!plain(r[key]))r[key]={};return r;}
function progress(p,id){return Object.keys(p.knowledge?.[id]?.solved||{}).filter(k=>Number.isInteger(+k)&&+k>=1&&+k<=counts[id]).length;}
function read(p,id,n,mode='classic'){const raw=p.knowledge?.[id]?.sessions?.[sessionKey(id,n,mode)],step=int(raw?.step,0,4),t=lesson(id,n).tasks[step];const picked=Array.isArray(raw?.picked)?raw.picked.filter((v,i,a)=>Number.isInteger(v)&&v>=0&&v<t.options.length&&a.indexOf(v)===i):[];let selected=t.type==='order'?picked:picked.slice(0,1);const solved=raw?.solved===true&&correct(t,selected);return {step,clean:int(raw?.clean,0,step+(solved?1:0)),wrong:int(raw?.wrong,0,100000),hints:int(raw?.hints,0,100000),failed:raw?.failed===true,assisted:raw?.assisted===true,solved,picked:selected,...(id==='english'&&englishMode(mode)!=='classic'?{draft:typeof raw?.draft==='string'?raw.draft.slice(0,160):''}:{})};}
function store(p,id,n,s,mode='classic'){let r=record(p,id),k=sessionKey(id,n,mode);if(!s)delete r.sessions[k];else r.sessions[k]={...s,picked:[...s.picked]};}
function correct(t,picked){if(t.type!=='order')return picked.length===1&&picked[0]===t.answer;return picked.length===t.answer.length&&picked.every((v,i)=>t.options[v]===t.options[t.answer[i]]);}
function complete(p,id,n,s,mode='classic'){let r=record(p,id),old=r.solved[n];if(!plain(old)||s.clean>Number(old.clean)||s.clean===Number(old.clean)&&s.wrong+s.hints<Number(old.wrong)+Number(old.hints))r.solved[n]={clean:s.clean,wrong:s.wrong,hints:s.hints};delete r.sessions[sessionKey(id,n,mode)];}
function discover(p,n,step){record(p,'nature').discoveries[`${n}-${step}`]=true;}
function discoveries(p){return content.nature.flatMap((l,i)=>l.tasks.map((t,j)=>({t,key:`${i+1}-${j}`,title:l.title}))).filter(x=>p.knowledge?.nature?.discoveries?.[x.key]===true);}
function journey(id,n){const lev=(n-1)%counts[id]+1,l=lesson(id,lev);return{opts:{knowledgeLevel:String(lev)},title:`${l.icon} ${l.title}`,label:`Dovrši pet izazova · ${tier(lev)}`};}
window.KWKnowledge={catalog,content,ids,counts,englishMode,englishCorrect,normalizeEnglish,sessionKey,level,lesson,tier,progress,read,store,correct,complete,discover,discoveries,journey};
})();
