// Навички башти. Ударна хвиля: червоне кільце розходиться від башти до радіуса, б'є кожного монстра один раз на 100% сили.
const rnd=(a,b)=>a+Math.random()*(b-a);
export const WAVE={dur:.55,mult:1};

// Запуск хвилі. Повертає об'єкт, який оновлюється waveStep і малюється drawWaveGround
export function castWave(x,y,R,dmg){return {x,y,R,dmg,t:0,r:0,hit:new Set()}}

// Оновлення: росте радіус, монстри на фронті хвилі отримують урон (onHit(e,dmg))
export function waveStep(w,dt,enemies,onHit){
  w.t+=dt;const k=Math.min(1,w.t/WAVE.dur);w.r=w.R*(1-Math.pow(1-k,2.2));
  for(const e of enemies){if(w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.y-w.y)-e.r<=w.r){w.hit.add(e);onHit(e,Math.floor(w.dmg*WAVE.mult))}}
  return w.t<WAVE.dur+.4;
}

// Кільце на землі (під монстрами та замком): яскраве криваво-червоне хвильове кільце зі шлейфом
function ring(ctx,x,y,r,band,a){
  if(r<=1||a<=0)return;const r0=Math.max(0,r-band);
  const g=ctx.createRadialGradient(x,y,r0,x,y,r+6);
  g.addColorStop(0,'rgba(120,0,10,0)');g.addColorStop(.55,`rgba(170,0,20,${.35*a})`);g.addColorStop(.82,`rgba(255,20,30,${.75*a})`);
  g.addColorStop(.92,`rgba(255,110,90,${a})`);g.addColorStop(1,'rgba(255,0,20,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r+6,0,7);ctx.arc(x,y,r0,0,7,true);ctx.fill();
}
export function drawWaveGround(ctx,w){
  const k=Math.min(1,w.t/WAVE.dur),fade=k<1?1:Math.max(0,1-(w.t-WAVE.dur)/.4),r=w.r;
  if(fade<=0)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  ring(ctx,w.x,w.y,r,46+30*k,fade);                       // основна хвиля зі шлейфом
  ring(ctx,w.x,w.y,r*.72,22,fade*.45*(1-k*.5));           // друге, слабше кільце позаду
  ctx.shadowColor='rgba(255,0,30,1)';ctx.shadowBlur=18;   // яскравий край
  ctx.lineWidth=3.5;ctx.strokeStyle=`rgba(255,60,50,${fade})`;ctx.beginPath();ctx.arc(w.x,w.y,r,0,7);ctx.stroke();
  ctx.shadowBlur=0;ctx.lineWidth=1.4;ctx.strokeStyle=`rgba(255,200,180,${fade*.9})`;ctx.beginPath();ctx.arc(w.x,w.y,r,0,7);ctx.stroke();
  ctx.restore();
}

// Залп: турель випускає по такому ж вогняному снаряду в КОЖНОГО монстра в радіусі (100% сили кожен)
export const VOLLEY={mult:1};
export const castVolley=(x,y,targets,dmg)=>targets.map((tg,i)=>({x,y,tg,v:480+i%5*25,tr:[],dmg:Math.floor(dmg*VOLLEY.mult),del:i*.015}));
