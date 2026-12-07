'use strict';
const PREFIX='kw-release:'+self.registration.scope+':';
const VERSION='1.0.37.2';
const CACHE=PREFIX+VERSION;
const ASSETS=['./','./index.html','./mobile.js?v=1.0.37.2','./style.css?v=1.0.37.2','./journey.js?v=1.0.37.2','./rewards.js?v=1.0.37.2','./family.js?v=1.0.37.2','./previews.js?v=1.0.37.2','./smart.js?v=1.0.37.2','./app.js?v=1.0.37.2','./games.js?v=1.0.37.2','./adventure.js?v=1.0.37.2','./discovery.js?v=1.0.37.2','./playground.js?v=1.0.37.2','./universe.js?v=1.0.37.2','./dino-life.js?v=1.0.37.2','./learning.js?v=1.0.37.2','./fun.js?v=1.0.37.2','./connected.js?v=1.0.37.2','./manifest.webmanifest','./build.json','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./art/hero.webp','./art/sidebar.webp','./art/balloons.webp','./art/aquarium.webp','./art/rocket.webp','./art/paint.webp','./art/memory.webp','./art/racing.webp','./art/maze.webp','./art/fruit.webp','./art/puzzle.webp','./art/math.webp','./art/puzzle-forest.webp','./art/puzzle-ocean.webp','./art/puzzle-space.webp','./art/math-bridge.webp','./art/math-forest.webp','./art/math-castle.webp','./art/dino.webp','./art/music.webp','./art/puzzle-island.webp','./art/puzzle-winter.webp','./art/puzzle-castle.webp',
  './art/banners/aquarium-Dubina.webp','./art/banners/aquarium-Greben.webp','./art/banners/aquarium-Laguna.webp','./art/banners/aquarium-Noć.webp','./art/banners/balloons-aurora.webp','./art/banners/balloons-candy.webp','./art/banners/balloons-golden.webp','./art/banners/balloons-space.webp','./art/banners/balloons-sunset.webp','./art/banners/fruit-autumn.webp','./art/banners/fruit-spring.webp','./art/banners/fruit-sunset.webp','./art/banners/fruit-tropical.webp','./art/banners/math-island.webp','./art/banners/math-space.webp','./art/banners/maze-candy.webp','./art/banners/maze-ice.webp','./art/banners/maze-lava.webp','./art/banners/maze-temple.webp','./art/banners/memory-fruit.webp','./art/banners/memory-mixed.webp','./art/banners/memory-sea.webp','./art/banners/memory-shapes.webp','./art/banners/memory-space.webp','./art/banners/memory-vehicles.webp','./art/banners/paint-candy.webp','./art/banners/paint-desert.webp','./art/banners/paint-forest.webp','./art/banners/paint-ice.webp','./art/banners/paint-magic.webp','./art/banners/paint-ocean.webp','./art/banners/paint-paper.webp','./art/banners/paint-sunrise.webp','./art/banners/puzzle-castle.webp','./art/banners/puzzle-dino.webp','./art/banners/puzzle-forest.webp','./art/banners/puzzle-fruit.webp','./art/banners/puzzle-island.webp','./art/banners/puzzle-maze.webp','./art/banners/puzzle-ocean.webp','./art/banners/puzzle-space.webp','./art/banners/puzzle-winter.webp','./art/banners/racing-blue-coast.webp','./art/banners/racing-blue-meadow.webp','./art/banners/racing-blue-night.webp','./art/banners/racing-blue-sunset.webp','./art/banners/racing-blue-winter.webp','./art/banners/racing-gold-coast.webp','./art/banners/racing-gold-meadow.webp','./art/banners/racing-gold-night.webp','./art/banners/racing-gold-sunset.webp','./art/banners/racing-gold-winter.webp','./art/banners/racing-green-coast.webp','./art/banners/racing-green-meadow.webp','./art/banners/racing-green-night.webp','./art/banners/racing-green-sunset.webp','./art/banners/racing-green-winter.webp','./art/banners/racing-ice-coast.webp','./art/banners/racing-ice-meadow.webp','./art/banners/racing-ice-night.webp','./art/banners/racing-ice-sunset.webp','./art/banners/racing-ice-winter.webp','./art/banners/racing-orange-coast.webp','./art/banners/racing-orange-meadow.webp','./art/banners/racing-orange-night.webp','./art/banners/racing-orange-sunset.webp','./art/banners/racing-orange-winter.webp','./art/banners/racing-pink-coast.webp','./art/banners/racing-pink-meadow.webp','./art/banners/racing-pink-night.webp','./art/banners/racing-pink-sunset.webp','./art/banners/racing-pink-winter.webp','./art/banners/racing-red-coast.webp','./art/banners/racing-red-night.webp','./art/banners/racing-red-sunset.webp','./art/banners/racing-red-winter.webp','./art/banners/racing-violet-coast.webp','./art/banners/racing-violet-meadow.webp','./art/banners/racing-violet-night.webp','./art/banners/racing-violet-sunset.webp','./art/banners/racing-violet-winter.webp','./art/banners/rocket-classic-ember.webp','./art/banners/rocket-classic-emerald.webp','./art/banners/rocket-classic-ice.webp','./art/banners/rocket-coral-ember.webp','./art/banners/rocket-coral-emerald.webp','./art/banners/rocket-coral-ice.webp','./art/banners/rocket-coral-nebula.webp','./art/banners/rocket-emerald-ember.webp','./art/banners/rocket-emerald-emerald.webp','./art/banners/rocket-emerald-ice.webp','./art/banners/rocket-emerald-nebula.webp','./art/banners/rocket-gold-ember.webp','./art/banners/rocket-gold-emerald.webp','./art/banners/rocket-gold-ice.webp','./art/banners/rocket-gold-nebula.webp','./art/banners/rocket-ice-ember.webp','./art/banners/rocket-ice-emerald.webp','./art/banners/rocket-ice-ice.webp','./art/banners/rocket-ice-nebula.webp','./art/banners/rocket-mint-ember.webp','./art/banners/rocket-mint-emerald.webp','./art/banners/rocket-mint-ice.webp','./art/banners/rocket-mint-nebula.webp','./art/banners/rocket-sunset-ember.webp','./art/banners/rocket-sunset-emerald.webp','./art/banners/rocket-sunset-ice.webp','./art/banners/rocket-sunset-nebula.webp','./art/banners/rocket-violet-ember.webp','./art/banners/rocket-violet-emerald.webp','./art/banners/rocket-violet-ice.webp','./art/banners/rocket-violet-nebula.webp'];
ASSETS.push('./logic-model.js?v=1.0.37.2','./logic.js?v=1.0.37.2',...['trace','blocks','robot','water','nonogram','lights'].map(id=>'./art/'+id+'.webp'),'./tutorials.js?v=1.0.37.2','./discovery-plus-model.js?v=1.0.37.2','./discovery-map.js?v=1.0.37.2','./discovery-plus.js?v=1.0.37.2',...['words','world','code','discovery-flags','discovery-words'].map(id=>'./art/'+id+'.webp'),'./offline-manifest.json');
ASSETS.push('./adventure-plus-model.js?v=1.0.37.2','./adventure-plus.js?v=1.0.37.2',...['jump','golf','builder'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./brain-puzzles.js?v=1.0.37.2','./brain-model.js?v=1.0.37.2','./brain.js?v=1.0.37.2',...['crystal','sudoku','traffic'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./knowledge-content.js?v=1.0.37.2','./knowledge-model.js?v=1.0.37.2','./knowledge.js?v=1.0.37.2',...['english','science','nature'].map(id=>'./art/'+id+'.webp'),...Array.from({length:12},(_,i)=>Array.from({length:5},(_,j)=>'./audio/english-'+String(i+1).padStart(2,'0')+'-'+(j+1)+'.mp3')).flat());
ASSETS.push('./creative-content.js?v=1.0.37.2','./creative-model.js?v=1.0.37.2','./creative.js?v=1.0.37.2',...['chef','train','comic'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./master-content.js?v=1.0.37.2','./master-model.js?v=1.0.37.2','./master.js?v=1.0.37.2',...['tangram','marble','detective'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./expeditions.js?v=1.0.37.2','./arcade-resume.js?v=1.0.37.2');
ASSETS.push('./personal.js?v=1.0.37.2');
ASSETS.push('./family-edition.js?v=1.0.37.2','./freedom.js?v=1.0.37.2');
ASSETS.push('./arcade-model.js?v=1.0.37.2','./arcade.js?v=1.0.37.2',...['brick','bubble','snake'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./classic-model.js?v=1.0.37.2','./classic.js?v=1.0.37.2',...['blast','crossing','gem'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./challenge-model.js?v=1.0.37.2','./challenge.js?v=1.0.37.2',...['pinball','boxpuzzle','pong'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./ultimate-model.js?v=1.0.37.2','./ultimate.js?v=1.0.37.2',...['defender','tower','hockey'].map(id=>'./art/'+id+'.webp'));
ASSETS.push('./i18n-en.js?v=1.0.37.2','./i18n.js?v=1.0.37.2','./i18n-learning.js?v=1.0.37.2');
const URLS=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
const shell=new URL('./index.html',self.registration.scope).href;
const root=new URL('./',self.registration.scope).href;
// Validate the full release before allowing a new worker to replace the old one.
const MANIFEST_PATH='./offline-manifest.json';
async function verifyAssets(cache,missing=[]){
 const manifestResponse=await cache.match(new URL(MANIFEST_PATH,self.registration.scope));
 if(!manifestResponse?.ok)throw Error('offline manifest unavailable');
 const manifest=await manifestResponse.json(),expected=new Set(ASSETS.filter(a=>a!==MANIFEST_PATH));
 if(manifest.version!==VERSION||!Array.isArray(manifest.assets)||manifest.assets.length!==expected.size)throw Error('offline manifest version');
 const seen=new Set();for(const e of manifest.assets){if(!expected.has(e.path)||seen.has(e.path)||!Number.isSafeInteger(e.bytes)||e.bytes<0||!/^[a-f0-9]{64}$/.test(e.sha256))throw Error('offline manifest entry');seen.add(e.path)}
 const absent=new Set(missing),damaged=[];
 for(let i=0;i<manifest.assets.length;i+=8){
  const checked=await Promise.all(manifest.assets.slice(i,i+8).map(async entry=>{
   if(absent.has(entry.path))return null;
   const response=await cache.match(new URL(entry.path,self.registration.scope));if(!response?.ok)return entry.path;
   const bytes=await response.arrayBuffer();if(bytes.byteLength!==entry.bytes)return entry.path;
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');return hash===entry.sha256?null:entry.path;
  }));damaged.push(...checked.filter(Boolean));
 }
 return damaged;
}
// A same-version cache can be repaired even when there is no new service worker.
// Fetch into a staging cache first; never replace the active copy with unverified bytes.
let repairJob=null;
async function repairRelease(){
 if(repairJob)return repairJob;
 const stagingName=CACHE+':repair';
 repairJob=(async()=>{
  await caches.delete(stagingName);
  try{
   const staging=await caches.open(stagingName);
   for(let i=0;i<ASSETS.length;i+=12)await staging.addAll(ASSETS.slice(i,i+12).map(asset=>new Request(new URL(asset,self.registration.scope),{cache:'reload'})));
   const damaged=await verifyAssets(staging);if(damaged.length)throw Error('offline repair integrity');
   const live=await caches.open(CACHE);
   // Every response is from the already-verified same-version release. Old valid
   // responses are preserved if a fetch fails before this point.
   for(const asset of ASSETS){const url=new URL(asset,self.registration.scope);const response=await staging.match(url);if(!response)throw Error('offline repair incomplete');await live.put(url,response);}
   const keys=new Set((await live.keys()).map(x=>x.url));const missing=ASSETS.filter(a=>!keys.has(new URL(a,self.registration.scope).href));
   if(missing.length||(await verifyAssets(live,missing)).length)throw Error('offline repair final check');
   return {version:VERSION,complete:true,total:ASSETS.length};
  }finally{await caches.delete(stagingName)}
 })();
 try{return await repairJob}finally{repairJob=null}
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{for(let i=0;i<ASSETS.length;i+=12){await cache.addAll(ASSETS.slice(i,i+12).map(asset=>new Request(new URL(asset,self.registration.scope),{cache:'reload'})))}if((await verifyAssets(cache)).length)throw Error('offline release integrity')}catch(e){await caches.delete(CACHE);throw e}})());
});
self.addEventListener('message',event=>{
 if(event.data?.type==='SKIP_WAITING'){event.waitUntil(self.skipWaiting());return}
 if(event.data?.type==='KW_REPAIR_CACHE'&&event.ports?.[0]){event.waitUntil((async()=>{const port=event.ports[0];try{if(event.data.version!==VERSION)throw Error('wrong version');port.postMessage(await repairRelease())}catch(_){port.postMessage({version:VERSION,complete:false,error:true})}})());return}
 if(event.data?.type==='KW_CACHE_STATUS'&&event.ports?.[0]){
  event.waitUntil((async()=>{const port=event.ports[0];try{const cache=await caches.open(CACHE);const keys=new Set((await cache.keys()).map(r=>r.url));const missing=ASSETS.filter(a=>!keys.has(new URL(a,self.registration.scope).href));const damaged=event.data.deep?await verifyAssets(cache,missing):[];port.postMessage({version:VERSION,total:ASSETS.length,cached:ASSETS.length-missing.length-damaged.length,complete:missing.length===0&&damaged.length===0,deep:!!event.data.deep,missing:missing.slice(0,5),damaged:damaged.slice(0,5)})}catch(_){port.postMessage({version:VERSION,error:true})}})());
 }
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})());
});
// Short English clips can be requested in byte ranges by mobile media players.
async function audioResponse(req,hit){
 const range=req.headers?.get('range');if(!range)return hit;
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);const bytes=await hit.arrayBuffer(),size=bytes.byteLength;
 const headers={'Accept-Ranges':'bytes','Content-Type':hit.headers.get('Content-Type')||'audio/mpeg'};
 const invalid=()=>new Response(null,{status:416,headers:{...headers,'Content-Range':`bytes */${size}`}});
 if(!match||(!match[1]&&!match[2])||!size)return invalid();
 let start,end;if(!match[1]){const n=Number(match[2]);if(!Number.isSafeInteger(n)||n<=0)return invalid();start=Math.max(0,size-n);end=size-1}else{start=Number(match[1]);end=match[2]?Number(match[2]):size-1;if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return invalid();end=Math.min(end,size-1)}
 return new Response(bytes.slice(start,end+1),{status:206,headers:{...headers,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':String(end-start+1)}});
}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const nav=req.mode==='navigate'&&(url.origin+url.pathname===shell||url.origin+url.pathname===root);
 if(!nav&&!URLS.has(url.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),key=nav?shell:url.href;const hit=await cache.match(key);if(hit)return !nav&&url.pathname.endsWith('.mp3')?audioResponse(req,hit):hit;
 // Do not populate this release with resources from a different version.
 try{return await fetch(req,{cache:'no-cache'})}catch(_){return Response.error()}
 })());
});
