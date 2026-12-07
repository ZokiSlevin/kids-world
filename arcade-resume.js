'use strict';
/* Local checkpoints: explicit, bounded, per-profile, no reward on saving. */
(()=>{
const A=window.KWArcade, modes=['adventure','classic','endless','relax'],diffs=['easy','normal','hard'];
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype;
const num=(v,a=0,b=1e9)=>typeof v==='number'&&Number.isFinite(v)&&v>=a&&v<=b;
const int=(v,a=0,b=1e9)=>Number.isInteger(v)&&num(v,a,b);
const arr=(v,max,test)=>Array.isArray(v)&&v.length<=max&&v.every(test);
const bool=v=>typeof v==='boolean';
const coord=(v,w)=>Array.isArray(v)&&v.length===2&&v.every(z=>int(z,0,w-1));
const dir=v=>Array.isArray(v)&&v.length===2&&v.every(z=>int(z,-1,1))&&Math.abs(v[0])+Math.abs(v[1])===1;
const unique=v=>new Set(v).size===v.length;
const keys=(v,k)=>obj(v)&&Object.keys(v).every(x=>k.includes(x));
const tree=(v,d=0)=>d<12&&(v===null||bool(v)||num(v,-1e10,1e10)||typeof v==='string'&&v.length<=100||Array.isArray(v)&&v.length<=300&&v.every(x=>tree(x,d+1))||obj(v)&&Object.keys(v).length<=300&&Object.keys(v).every(k=>!['__proto__','constructor','prototype'].includes(k)&&tree(v[k],d+1)));
const ball=(v,r=null)=>obj(v)&&num(v.x,-40,400)&&num(v.y,-50,470)&&num(v.vx,-1000,1000)&&num(v.vy,-1000,1000)&&(r===null||v.r===r);
const count=(v,max)=>int(v,0,max),rng=v=>int(v,0,4294967295);
const ids=()=>A.ids;
function config(id,o){return ids().includes(id)&&o&&modes.includes(o.arcadeMode)&&diffs.includes(o.difficulty)&&int(Number(o.arcadeLevel),1,A.counts[id]);}
function valid(id,q,o){if(!config(id,o)||!obj(q)||!tree(q)||!int(q.n,1,A.counts[id])||(o.arcadeMode!=='endless'&&q.n!==Number(o.arcadeLevel))||!num(q.score,0,1e9))return false;
 const n=q.n,d=o.difficulty,C=window.KWClassic,M=window.KWChallenge,U=window.KWUltimate;
 switch(id){
 case 'brick':{const original=A.bricks(n);return count(q.total,56)&&q.total===original.filter(b=>b.type!=='metal').length&&count(q.done,q.total-1)&&int(q.lives,1,9)&&num(q.paddle,0,360)&&[88,126].includes(q.pw)&&arr(q.bricks,56,b=>obj(b)&&int(b.x,0,7)&&int(b.y,0,8)&&['normal','strong','blast','bonus','metal','moving','regrow'].includes(b.type)&&int(b.hp,-1,3)&&int(b.color,0,5))&&q.bricks.length===original.length&&q.bricks.every((b,i)=>b.x===original[i].x&&b.y===original[i].y&&b.type===original[i].type)&&q.bricks.filter(b=>b.dead&&b.type!=='metal').length===q.done&&arr(q.balls,100,b=>ball(b))&&arr(q.drops,100,b=>obj(b)&&num(b.x,0,360)&&num(b.y,0,450)&&['wide','multi','fire','slow','life','shield','double','magnet','laser','blast','freeze','rainbow'].includes(b.k))&&keys(q.effects,['wide','fire','slow','shield','double','magnet','freeze','rainbow'])&&Object.values(q.effects).every(v=>num(v,0,1e9))&&num(q.t)&&bool(q.started)&&count(q.wave,1e8)&&count(q.misses,1e8);}
 case 'bubble':return obj(q.grid)&&Object.keys(q.grid).length<=108&&Object.entries(q.grid).every(([k,b])=>String(+k)===k&&int(+k,0,107)&&(+k%9)<9-Math.floor(+k/9)%2&&obj(b)&&int(b.color,0,5)&&['normal','rainbow','stone'].includes(b.type))&&Object.values(q.grid).some(b=>b.type!=='stone')&&q.total===Object.keys(A.bubbles(n)).length&&count(q.done,q.total)&&count(q.shots,1e8)&&num(q.angle,-Math.PI,0)&&(q.projectile===null||ball(q.projectile)&&int(q.projectile.color,0,5))&&count(q.miss,1e8)&&count(q.serial,1e8)&&int(q.color,0,5)&&int(q.next,0,5);
 case 'snake':{const b=A.snakeBoard(n);return arr(q.body,225,c=>coord(c,15)&&!b.walls.has(c[1]*15+c[0]))&&q.body.length>=3&&unique(q.body.map(c=>c.join(',')))&&dir(q.dir)&&(q.pending===null||dir(q.pending))&&bool(q.started)&&(q.food===null||coord(q.food,15)&&!b.walls.has(q.food[1]*15+q.food[0])&&!q.body.some(c=>c.join(',')===q.food.join(',')))&&count(q.eaten,b.target-1)&&count(q.miss,1e8)&&num(q.t,0,1)&&rng(q.rng);}
 case 'blast':{const b=C.maze(n);return int(q.pos,0,120)&&!b.walls.has(q.pos)&&arr(q.soft,121,k=>b.soft.has(k))&&unique(q.soft)&&!q.soft.includes(q.pos)&&arr(q.gems,121,k=>b.gems.has(k))&&unique(q.gems)&&q.total===b.gems.size&&q.got===q.total-q.gems.length&&count(q.moves,1e8);}
 case 'crossing':return int(q.pos,9,98)&&count(q.tick,1e8)&&int(q.lives,1,3)&&count(q.best,9)&&bool(q.started)&&num(q.elapsed,0,3);
 case 'gem':{const b=C.gem(n);return arr(q.grid,64,k=>int(k,0,b.palette-1))&&q.grid.length===64&&q.target===b.target&&int(q.moves,-1e8,1000)&&count(q.removed,1e8)&&bool(q.busy)&&num(q.delay,-1,1)&&count(q.chain,40)&&arr(q.clearing,64,k=>int(k,0,63))&&unique(q.clearing)&&rng(q.rng)&&(!q.busy||q.clearing.length>0);}
 case 'pinball':{const c=M.table(n,d);return count(q.hits,c.target-1)&&int(q.lives,1,c.lives)&&(q.ball===null||ball(q.ball,7))&&num(q.clock)&&count(q.launchCount,1e8);}
 case 'boxpuzzle':{const b=M.box(n),position=z=>obj(z)&&int(z.pos,0,63)&&!b.walls.has(z.pos)&&arr(z.boxes,b.goals.size,k=>int(k,0,63)&&!b.walls.has(k))&&z.boxes.length===b.goals.size&&unique(z.boxes)&&!z.boxes.includes(z.pos)&&count(z.moves,1e8)&&count(z.pushes,z.moves);return position(q)&&!q.boxes.every(k=>b.goals.has(k))&&arr(q.history,100,position);}
 case 'pong':{const c=M.pongConfig(n,d);return arr(q.pads,2,x=>num(x,c.width/2,360-c.width/2))&&q.pads.length===2&&arr(q.points,2,x=>count(x,1e8))&&q.points.length===2&&(q.ball===null||ball(q.ball,6))&&num(q.clock)&&count(q.rounds,1e8);}
 case 'defender':{const c=U.space(n,d),s=q.s;return obj(s)&&num(s.x,22,338)&&num(s.time)&&num(s.cool,0,1)&&count(s.next,c.target)&&count(s.hits,c.target)&&count(s.missed,c.target)&&arr(s.targets,c.target,t=>obj(t)&&num(t.x,21,339)&&num(t.base,20,340)&&num(t.y,-20,372)&&num(t.age)&&num(t.phase,0,7)&&num(t.amplitude,0,50)&&int(t.kind,1,2)&&int(t.hp,1,2))&&s.hits+s.missed+s.targets.length===s.next&&arr(s.shots,100,v=>obj(v)&&num(v.x,0,360)&&num(v.y,-10,360))&&bool(q.started)&&bool(q.auto);}
 case 'tower':{const c=U.tower(n,d);return arr(q.stack,c.goal,b=>obj(b)&&num(b.x,0,360)&&num(b.w,12,360)&&b.x+b.w<=360.00001)&&q.stack.length>=1&&q.stack.every((b,i)=>!i||b.x>=q.stack[i-1].x-.00001&&b.x+b.w<=q.stack[i-1].x+q.stack[i-1].w+.00001)&&num(q.x,0,360)&&[-1,1].includes(q.dir)&&int(q.tries,1,c.tries)&&bool(q.started)&&count(q.perfects,q.stack.length-1);}
 case 'hockey':return arr(q.pads,2,p=>obj(p)&&num(p.x,20,340)&&num(p.y,20,400)&&num(p.vx,-500,500)&&num(p.vy,-500,500))&&q.pads.length===2&&q.pads[0].y>=230&&q.pads[1].y<=190&&arr(q.points,2,x=>count(x,1e8))&&q.points.length===2&&(q.ball===null||ball(q.ball,9))&&count(q.rounds,1e8)&&num(q.clock)&&num(q.slow,0,4);
 default:return false;
 }
}
function context(p,id,o){if(!config(id,o))return null;const c={arcadeMode:o.arcadeMode,arcadeLevel:String(o.arcadeLevel),difficulty:o.difficulty,journey:false};
 if(o._smart){const plan=window.KWSmart.plan(p,id,c,o._smart.skill);if(!plan||plan.key!==o._smart.skill||plan.level!==o._smart.level||plan.opts.arcadeLevel!==c.arcadeLevel||plan.opts.difficulty!==c.difficulty||c.arcadeMode!=='adventure')return null;c._smart={...plan.opts._smart,focus:o._smart.focus==='auto'?'auto':plan.key};}
 if(o._expedition){const t=window.KWExpeditions.next(p,o._expedition.trip);if(!c._smart||!t||t.step!==o._expedition.step||t.game!==id)return null;c._expedition=t;}
 if(o.journey){if(c._smart||!int(o.journeyLevel,1,1000000)||window.KW.journey.level(p,id)!==o.journeyLevel)return null;const plan=window.KW.journey.plan(id,o.journeyLevel).opts;if(plan.arcadeLevel!==c.arcadeLevel||plan.difficulty!==c.difficulty||plan.arcadeMode!==c.arcadeMode)return null;c.journey=true;c.journeyLevel=o.journeyLevel;}
 return c;
}
function read(p,id){const r=p?.arcade?.[id]?.checkpoint;if(!obj(r)||r.version!==1||!num(r.seconds,0,1e7)||!num(r.updated,0,1e15)||!obj(r.opts)||!valid(id,r.state,r.opts))return null;const opts=context(p,id,r.opts);return opts?{...r,opts}:null;}
function create(p,id,o,q,seconds){const opts=context(p,id,o);if(!opts||!valid(id,q,opts)||!num(seconds,0,1e7))return null;return {version:1,opts,state:JSON.parse(JSON.stringify(q)),seconds,updated:Date.now()};}
function set(p,id,r){p.arcade??={};p.arcade[id]??={};if(r)p.arcade[id].checkpoint=r;else delete p.arcade[id].checkpoint;}
function clear(p,id){if(p.arcade?.[id])delete p.arcade[id].checkpoint;}
window.KWArcadeResume={valid,context,read,create,set,clear,config};
})();
