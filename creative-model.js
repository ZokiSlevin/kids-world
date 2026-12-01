'use strict';
(()=>{
const C=window.KWCreativeContent,ids=['chef','train','comic'],counts={chef:24,train:30,comic:12};
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),int=(x,a,b,d=a)=>Number.isFinite(+x)?Math.max(a,Math.min(b,Math.floor(+x))):d;
const level=(id,n)=>int(n,1,id==='comic'?15:counts[id]),item=(id,n)=>C[id][level(id,n)-1]||(id==='comic'?{title:'Slobodni album '+(level(id,n)-12),icon:'🎨',prompt:'Osmisli svoju priču bez zadanog predloška.'}:null);
const fields=id=>[['creativeLevel',id==='chef'?'Recept':id==='train'?'Ruta':'Priča ili slobodni album',Array.from({length:id==='comic'?15:counts[id]},(_,i)=>[String(i+1),`${i+1} · ${item(id,i+1).title}`])]];
const catalog=[
{id:'chef',name:'Little Chef',emoji:'👨‍🍳',category:'Kuhinja',description:'Biraj namirnice, slijedi redoslijed i posluži virtualno jelo.',subtitle:'24 recepta · 72 kuhinjska izazova',color:'#f4a66e',help:'Pogledaj narudžbu, odaberi točne sastojke, složi korake i posluži jelo u odgovarajućoj posudi. Sve je virtualna igra, ne uputa za kuhanje.',fields:fields('chef'),defaults:{creativeLevel:'1'}},
{id:'train',name:'Train World',emoji:'🚂',category:'Željeznica',description:'Izgradi prugu, obiđi postaje redom i pokreni vlak.',subtitle:'30 ruta · 1–3 postaje · 3 težine',color:'#6ec9a6',help:'Dodirni susjedno slobodno polje kako bi izgradio prugu. Obiđi numerirane postaje redom i završi na cilju unutar broja tračnica. Zatim pusti vlak.',fields:fields('train'),defaults:{creativeLevel:'1'}},
{id:'comic',name:'Comic Studio',emoji:'💬',category:'Priče',description:'Napravi svoj strip, uredi kadrove i spremi sliku.',subtitle:'12 tema · 3 slobodna albuma · PNG izvoz',color:'#ba95ec',help:'Izaberi pozadinu, likove, pozu, rekvizit i oblačić teksta u svakom kadru. Napiši priču i spremi je u galeriju ili izvezi PNG.',fields:fields('comic'),defaults:{creativeLevel:'1'}}];
function record(p,id){if(!plain(p.creative))p.creative={};if(!plain(p.creative[id]))p.creative[id]={};let r=p.creative[id];for(let k of ['solved','sessions'])if(!plain(r[k]))r[k]={};return r;}
function progress(p,id){return Object.keys(p.creative?.[id]?.solved||{}).filter(k=>Number.isInteger(+k)&&+k>=1&&+k<=counts[id]&&p.creative[id].solved[k]).length;}
function store(p,id,n,s){let r=record(p,id);if(s==null)delete r.sessions[n];else r.sessions[n]=JSON.parse(JSON.stringify(s));}
function complete(p,id,n,info,keep=false){let r=record(p,id);if(n<=counts[id]||id==='comic'&&n<=15)r.solved[n]={...info};if(!keep)delete r.sessions[n];}
function chefTask(n,step){let x=item('chef',n);return step===0?{options:x.options,answer:x.ingredients.map(v=>x.options.indexOf(v)),type:'set'}:step===1?{options:x.order,answer:x.steps.map(v=>x.order.indexOf(v)),type:'order'}:{options:x.plates,answer:[x.plates.indexOf(x.plate)],type:'single'};}
function chefCorrect(t,p){return p.length===t.answer.length&&(t.type==='set'?t.answer.every(i=>p.includes(i)):t.answer.every((i,j)=>p[j]===i));}
function chefPrep(n){return item('chef',n).steps.map(label=>{let kind=/nareži|komade/i.test(label)?'cut':/miješ|pomiješ|smjes|blender/i.test(label)?'mix':/iscijedi|ulij|prelij|napitak/i.test(label)?'pour':/ispeci|kuhaj|kuhanje|zagrij|pirjaj/i.test(label)?'heat':/razvuci|namaži|zamotaj|preklopi|poklopi/i.test(label)?'spread':'place';return{label,kind,moves:['cut','mix','spread'].includes(kind)?3:kind==='pour'||kind==='heat'?2:1}})}
function chefPrepTotal(n){return chefPrep(n).reduce((a,v)=>a+v.moves,0)}
function readChef(p,n){let raw=p.creative?.chef?.sessions?.[n],step=int(raw?.step,0,2),t=chefTask(n,step);let picked=Array.isArray(raw?.picked)?raw.picked.filter((v,i,a)=>Number.isInteger(v)&&v>=0&&v<t.options.length&&a.indexOf(v)===i):[];if(t.type==='single')picked=picked.slice(0,1);const solved=raw?.solved===true&&chefCorrect(t,picked);return {step,picked,solved,prep:step===1&&solved?int(raw?.prep,0,chefPrepTotal(n)):0,wrong:int(raw?.wrong,0,9999),hints:int(raw?.hints,0,9999)};}
function adjacent(q,a,b){return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<q.w*q.w&&b<q.w*q.w&&Math.abs(a%q.w-b%q.w)+Math.abs(Math.floor(a/q.w)-Math.floor(b/q.w))===1;}
function trainAdd(q,path,b){if(path.length>q.budget||path.at(-1)===q.end||!adjacent(q,path.at(-1),b)||q.blocks.includes(b)||path.includes(b))return false;let done=q.stops.filter(x=>path.includes(x)).length;if(q.stops.includes(b)&&b!==q.stops[done])return false;if(b===q.end&&done!==q.stops.length)return false;return true;}
function trainValid(q,path){return Array.isArray(path)&&path[0]===q.start&&path.every((b,i)=>i===0||trainAdd(q,path.slice(0,i),b));}
function trainWin(q,path){return trainValid(q,path)&&path.at(-1)===q.end&&q.stops.every(x=>path.includes(x));}
function readTrain(p,n){let raw=p.creative?.train?.sessions?.[n],q=item('train',n);return {path:trainValid(q,raw?.path)?raw.path.slice():[q.start],hints:int(raw?.hints,0,9999),tries:int(raw?.tries,0,9999)};}
const scenes=[['Livada','🌳','#9edff2','#80c988'],['Svemir','🌙','#292d65','#696bb2'],['Šuma','🌲','#b6ddc9','#497e69'],['More','🌊','#86d9f5','#3498bf'],['Grad','🏙️','#e9cfc5','#aeb6d1'],['Dvorac','🏰','#d9c8fb','#a28ed2'],['Snijeg','❄️','#c9e6fa','#f1f8ff'],['Soba','🪟','#f5d6a8','#d4a87c']];
const chars=[['Djevojčica','👧'],['Dječak','👦'],['Robot','🤖'],['Dino','🦕'],['Mačka','🐱'],['Pas','🐶'],['Astronaut','🧑‍🚀'],['Vila','🧚'],['Medo','🐻'],['Bez lika','']];
const poses=[['Stoji','✨'],['Trči','💨'],['Veseli se','🎉'],['Razmišlja','💭'],['Spava','💤']];
const props=[['Bez rekvizita',''],['Zvijezda','⭐'],['Knjiga','📕'],['Karta','🗺️'],['Cvijet','🌻'],['Poklon','🎁'],['Lopta','⚽'],['Raketa','🚀'],['Vlak','🚂'],['Srce','❤️'],['Kristal','💎']];
const text=(v,max)=>typeof v==='string'?Array.from(v.replace(/[\u0000-\u001f]/g,' ')).slice(0,max).join(''):'';
const newPanel=(i=0)=>({scene:i%scenes.length,hero:0,friend:9,pose:0,prop:0,bubble:0,line:''});
const layoutKeys=['hero','friend','prop','bubble'];
function cleanLayout(raw){const out={};for(const k of layoutKeys){const p=raw?.[k];if(p&&typeof p.x==='number'&&Number.isFinite(p.x)&&typeof p.y==='number'&&Number.isFinite(p.y)){out[k]={x:Math.max(k==='bubble'?0:22,Math.min(k==='bubble'?100:298,p.x)),y:Math.max(k==='bubble'?0:24,Math.min(k==='bubble'?210:196,p.y))};}}return out;}
function panel(raw,i){return {layout:cleanLayout(raw?.layout),scene:int(raw?.scene,0,scenes.length-1,i%scenes.length),hero:int(raw?.hero,0,chars.length-1),friend:int(raw?.friend,0,chars.length-1,9),pose:int(raw?.pose,0,poses.length-1),prop:int(raw?.prop,0,props.length-1),bubble:int(raw?.bubble,0,2),line:text(raw?.line,100)};}
function comicClean(raw,n){const q=item('comic',n),min=n<=12?3:2;let panels=Array.isArray(raw?.panels)?raw.panels.slice(0,6).map(panel):[];while(panels.length<min)panels.push(newPanel(panels.length));return {title:text(raw?.title,50)||q.title,panels,active:int(raw?.active,0,panels.length-1)};}
function readComic(p,n){return comicClean(p.creative?.comic?.sessions?.[n],n);}
function comicReady(s,n){return s.panels.length>=(n<=12?3:2)&&s.panels.every(v=>v.line.trim().length>0)&&s.panels.some(v=>v.hero!==9)&& (n>12||new Set(s.panels.map(v=>v.scene)).size>=2);}
function gallery(p){return Array.from({length:15},(_,i)=>i+1).filter(n=>plain(p.creative?.comic?.sessions?.[n])).map(n=>({n,project:readComic(p,n),done:!!p.creative?.comic?.solved?.[n]&&comicReady(readComic(p,n),n)}));}
function journey(id,n){let k=(int(n,1,100000)-1)%counts[id]+1,q=item(id,k);return {opts:{creativeLevel:String(k)},title:q.title,label:id==='chef'?'Dovrši recept u tri koraka':id==='train'?'Izgradi prugu i posjeti sve postaje':'Napravi priču u najmanje tri kadra'};}
window.KWCreative={content:C,ids,counts,catalog,level,item,record,progress,store,complete,chefTask,chefCorrect,chefPrep,chefPrepTotal,readChef,adjacent,trainAdd,trainValid,trainWin,readTrain,scenes,chars,poses,props,newPanel,comicClean,readComic,comicReady,gallery,journey,text};
})();
