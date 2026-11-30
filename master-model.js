'use strict';
(()=>{
const C=window.KWMasterContent,ids=['tangram','marble','detective'],counts=Object.fromEntries(ids.map(id=>[id,C[id].length]));
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),int=(x,a,b,d=a)=>Number.isFinite(+x)?Math.max(a,Math.min(b,Math.floor(+x))):d;
const level=(id,n)=>int(n,1,counts[id]),item=(id,n)=>C[id][level(id,n)-1];
const names={tangram:'Tangram World',marble:'Marble Machine',detective:'Little Detective'},icons={tangram:'🔷',marble:'🔮',detective:'🔎'},labels={tangram:'Slagalica',marble:'Stroj',detective:'Slučaj'};
const fields=id=>[['masterLevel',labels[id],C[id].map((q,i)=>[String(i+1),`${i+1} · ${q.title}`])]];
const catalog=[
{id:'tangram',name:names.tangram,emoji:icons.tangram,category:'Geometrija',description:'Rotiraj geometrijske dijelove i ispuni zadanu siluetu.',subtitle:'36 figura · 3–7 dijelova · 3 težine',color:'#b2a1ff',help:'Odaberi dio iz zbirke, zakreni ga ili zrcali paralelogram i dodirni mjesto u silueti. Na težim razinama unutarnje crte su skrivene. Pokušaj složiti sve dijelove bez pomoći.',fields:fields('tangram'),defaults:{masterLevel:'1'}},
{id:'marble',name:names.marble,emoji:icons.marble,category:'Mehanika',description:'Okreći rampe, skupi kristale i dovedi kuglice u cilj.',subtitle:'36 strojeva · 1–2 kuglice · 3 težine',color:'#6bd9ce',help:'Dodirni svijetlu rampu da promijeniš smjer. Kuglica se spušta red po red, skrećući prema rampama. Skupi sve kristale i dovedi svaku kuglicu do njezina obojenog izlaza.',fields:fields('marble'),defaults:{masterLevel:'1'}},
{id:'detective',name:names.detective,emoji:icons.detective,category:'Dedukcija',description:'Otvori tragove, usporedi izjave i riješi male misterije.',subtitle:'36 slučajeva · 3–5 osoba · 3–4 traga',color:'#f5ca82',help:'Otvori sve kartice dokaza. Usporedi njihove podatke s karticama osoba, prekriži one koje ne odgovaraju i pronađi jedinu osobu koja odgovara svim tragovima.',fields:fields('detective'),defaults:{masterLevel:'1'}}];
function record(p,id){if(!plain(p.master))p.master={};if(!plain(p.master[id]))p.master[id]={};let r=p.master[id];for(let k of ['solved','sessions'])if(!plain(r[k]))r[k]={};return r;}
function progress(p,id){return Object.keys(p.master?.[id]?.solved||{}).filter(k=>Number.isInteger(+k)&&+k>=1&&+k<=counts[id]&&p.master[id].solved[k]).length;}
function store(p,id,n,s){let r=record(p,id);if(s==null)delete r.sessions[n];else r.sessions[n]=JSON.parse(JSON.stringify(s));}
function complete(p,id,n,info){let r=record(p,id);r.solved[level(id,n)]={...info};delete r.sessions[n];}
const pieceNames={large:'Veliki trokut',medium:'Srednji trokut',small:'Mali trokut',square:'Kvadrat',para:'Paralelogram'},pieceColors=['#f6b85f','#ef8299','#76d2c2','#a49df4','#69b5f5','#8ed68e','#ed9c71'];
function normalized(points){let x=Math.min(...points.map(p=>p[0])),y=Math.min(...points.map(p=>p[1]));return points.map(p=>[p[0]-x,p[1]-y]);}
function orient(kind,rot=0,flip=0){return normalized(C.shapes[kind].map(([x,y])=>{if(flip)x=-x;for(let i=0;i<rot%4;i++)[x,y]=[-y,x];return[x,y]}));}
const shapeKey=p=>normalized(p).map(v=>v.join(',')).sort().join(';');
function fits(q,piece,rot,flip,slot){return !!q.slots[piece]&&!!q.slots[slot]&&q.slots[piece].kind===q.slots[slot].kind&&shapeKey(orient(q.slots[piece].kind,rot,flip))===shapeKey(q.slots[slot].points);}
function tangramInitial(q,n){return {pieces:q.slots.map((v,i)=>({rot:(i*3+n)%4,flip:v.kind==='para'?(i+n)%2:0,slot:-1})),wrong:0,hints:0};}
function tangramClean(q,n,raw){const s=tangramInitial(q,n),taken=new Set();s.wrong=int(raw?.wrong,0,9999);s.hints=int(raw?.hints,0,9999);s.pieces=s.pieces.map((v,i)=>{const a=raw?.pieces?.[i];if(!plain(a))return v;const rot=int(a.rot,0,3,v.rot),flip=q.slots[i].kind==='para'?int(a.flip,0,1,v.flip):0,slot=int(a.slot,-1,q.slots.length-1,-1);if(slot>=0&&!taken.has(slot)&&fits(q,i,rot,flip,slot)){taken.add(slot);return{rot,flip,slot}}return{rot,flip,slot:-1}});return s;}
const readTangram=(p,n)=>tangramClean(item('tangram',n),n,p.master?.tangram?.sessions?.[n]);
function tangramPlace(q,s,piece,slot){if(!s.pieces[piece]||!q.slots[slot]||s.pieces[piece].slot>=0||s.pieces.some(v=>v.slot===slot))return false;let p=s.pieces[piece];if(!fits(q,piece,p.rot,p.flip,slot))return false;p.slot=slot;return true;}
const tangramWin=(q,s)=>s.pieces.length===q.slots.length&&new Set(s.pieces.map(v=>v.slot)).size===q.slots.length&&s.pieces.every((p,i)=>p.slot>=0&&fits(q,i,p.rot,p.flip,p.slot));
function tangramHint(q,s,piece){if(!s.pieces[piece]||s.pieces[piece].slot>=0)piece=s.pieces.findIndex(v=>v.slot<0);if(piece<0)return null;const slot=q.slots.findIndex((v,i)=>v.kind===q.slots[piece].kind&&!s.pieces.some(p=>p.slot===i));if(slot<0)return null;const k=q.slots[piece].kind;for(let flip=0;flip<(k==='para'?2:1);flip++)for(let rot=0;rot<4;rot++)if(fits(q,piece,rot,flip,slot))return{piece,slot,rot,flip};return null;}
const marbleInitial=q=>({tiles:q.initial.slice(),tries:0,hints:0});
function marbleClean(q,raw){const s=marbleInitial(q);for(let i of q.switches)if([-1,0,1].includes(raw?.tiles?.[i]))s.tiles[i]=raw.tiles[i];s.tries=int(raw?.tries,0,9999);s.hints=int(raw?.hints,0,9999);return s;}
const readMarble=(p,n)=>marbleClean(item('marble',n),p.master?.marble?.sessions?.[n]);
function marbleRun(q,tiles){const found=new Set();const paths=q.starts.map((start,ball)=>{let x=start,steps=[],reason='';for(let y=0;y<q.h;y++){if(x<0||x>=q.w){reason='Kuglica je pala izvan stroja.';break;}let i=y*q.w+x;steps.push([x,y]);if(![-1,0,1].includes(tiles[i])){reason='Kuglica je naišla na prepreku.';break;}if(q.gems.includes(i))found.add(i);x+=tiles[i];}if(!reason){steps.push([x,q.h]);if(x!==q.goals[ball])reason='Kuglica nije stigla u svoj izlaz.';}return{steps,reason,ok:!reason}});return{paths,found:[...found],win:paths.every(p=>p.ok)&&found.size===q.gems.length};}
function marbleHint(q,s){const result=marbleRun(q,s.tiles);if(result.win)return -1;for(let path of result.paths)for(let [x,y] of path.steps){let i=y*q.w+x;if(y<q.h&&x>=0&&x<q.w&&q.switches.includes(i)&&s.tiles[i]!==q.solution[i])return i;}return q.switches.find(i=>s.tiles[i]!==q.solution[i])??-1;}
const detectiveInitial=()=>({opened:[],crossed:[],picked:-1,wrong:0,hints:0});
function detectiveClean(q,raw){const s=detectiveInitial(),unique=(a,max)=>Array.isArray(a)?[...new Set(a.filter(v=>Number.isInteger(v)&&v>=0&&v<max))]:[];s.opened=unique(raw?.opened,q.clues.length);s.crossed=unique(raw?.crossed,q.suspects.length);s.picked=int(raw?.picked,-1,q.suspects.length-1,-1);if(s.crossed.includes(s.picked))s.picked=-1;s.wrong=int(raw?.wrong,0,9999);s.hints=int(raw?.hints,0,9999);return s;}
const readDetective=(p,n)=>detectiveClean(item('detective',n),p.master?.detective?.sessions?.[n]);
function candidates(q,opened){return q.suspects.map((v,i)=>i).filter(i=>opened.every(j=>q.suspects[i].values[q.clues[j].field]===q.clues[j].value));}
function detectiveWin(q,s){return s.opened.length===q.clues.length&&candidates(q,s.opened).length===1&&candidates(q,s.opened)[0]===s.picked;}
function journey(id,n){let k=(int(n,1,100000)-1)%counts[id]+1,q=item(id,k);return {opts:{masterLevel:String(k)},title:q.title,label:id==='tangram'?'Ispuni geometrijsku siluetu':id==='marble'?'Usmjeri kuglice i skupi kristale':'Poveži sve tragove i riješi slučaj'};}
window.KWMaster={content:C,ids,counts,names,icons,labels,catalog,level,item,record,progress,store,complete,pieceNames,pieceColors,orient,shapeKey,fits,tangramInitial,tangramClean,readTangram,tangramPlace,tangramWin,tangramHint,marbleInitial,marbleClean,readMarble,marbleRun,marbleHint,detectiveInitial,detectiveClean,readDetective,candidates,detectiveWin,journey};
})();
