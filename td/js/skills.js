// Навички башти. Ударна хвиля: кільце розходиться від башти до радіуса, б'є кожного монстра один раз на 100% сили.
const rnd=(a,b)=>a+Math.random()*(b-a);
export const WAVE={dur:.55,mult:1};

// Запуск хвилі. Повертає об'єкт, який оновлюється waveStep і малюється drawWave*
export function castWave(x,y,R,dmg){
  const w={x,y,R,dmg,t:0,r:0,hit:new Set(),dust:[],shake:.25};
  for(let i=0;i<26;i++){const a=rnd(0,7),v=rnd(40,140);w.dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,t:rnd(.3,.6),m:rnd(.3,.6),s:rnd(1.5,3.5),c:1})}
  return w;
}

// Оновлення: росте радіус, монстри на фронті хвилі отримують урон (onHit(e,dmg))
export function waveStep(w,dt,enemies,onHit){
  w.t+=dt;const k=Math.min(1,w.t/WAVE.dur);w.r=w.R*(1-Math.pow(1-k,2.2));w.shake=Math.max(0,w.shake-dt);
  for(const e of enemies){if(w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.y-w.y)-e.r<=w.r){w.hit.add(e);onHit(e,Math.floor(w.dmg*WAVE.mult))}}
  if(k<1)for(let i=0;i<4;i++){const a=rnd(0,7),v=rnd(20,70);w.dust.push({x:w.x+Math.cos(a)*w.r,y:w.y+Math.sin(a)*w.r,vx:Math.cos(a)*v,vy:Math.sin(a)*v-rnd(10,30),t:rnd(.3,.55),m:.55,s:rnd(1,2.6),c:0})}
  for(const d of w.dust){d.t-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.94;d.vy*=.94}
  w.dust=w.dust.filter(d=>d.t>0);
  return k<1||w.dust.length>0||w.t<WAVE.dur+.35;
}

// Тремтіння екрана на початку хвилі
export const waveShake=w=>w.shake>0?w.shake*14:0;

// Шар на землі (під монстрами та замком): тріщина-кільце, темна ударна смуга, світіння
export function drawWaveGround(ctx,w){
  const k=Math.min(1,w.t/WAVE.dur),fade=k<1?1:Math.max(0,1-(w.t-WAVE.dur)/.35),r=w.r;
  if(fade<=0)return;
  ctx.save();
  // темний «вибитий» слід усередині
  let g=ctx.createRadialGradient(w.x,w.y,0,w.x,w.y,r+1);
  g.addColorStop(0,`rgba(0,0,0,0)`);g.addColorStop(Math.max(0,1-24/Math.max(r,1)),`rgba(20,4,6,${.28*fade})`);g.addColorStop(1,`rgba(0,0,0,0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(w.x,w.y,r+1,0,7);ctx.fill();
  // вогняний фронт
  ctx.globalCompositeOperation='lighter';
  for(const[lw,a,c]of[[22,.18,'200,40,30'],[10,.35,'255,90,40'],[3.5,.9,'255,215,160']]){
    ctx.lineWidth=lw*(1-k*.4);ctx.strokeStyle=`rgba(${c},${a*fade*(1-k*.55)})`;ctx.beginPath();ctx.arc(w.x,w.y,r,0,7);ctx.stroke()}
  // спалах у центрі на старті
  if(w.t<.3){const a=1-w.t/.3;g=ctx.createRadialGradient(w.x,w.y,0,w.x,w.y,70);g.addColorStop(0,`rgba(255,200,140,${.7*a})`);g.addColorStop(.4,`rgba(220,60,30,${.35*a})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(w.x,w.y,70,0,7);ctx.fill()}
  ctx.restore();
}

// Верхній шар: іскри й каміння, що летять з фронту
export function drawWaveTop(ctx,w){
  ctx.save();
  for(const d of w.dust){const a=Math.min(1,d.t/d.m);
    if(d.c){ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,${140+d.s*20|0},70,${a})`}else{ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(40,30,30,${a*.85})`}
    ctx.beginPath();ctx.arc(d.x,d.y,d.s,0,7);ctx.fill()}
  ctx.restore();
}

// Залп: турель випускає по такому ж вогняному снаряду в КОЖНОГО монстра в радіусі (100% сили кожен)
export const VOLLEY={mult:1};
export const castVolley=(x,y,targets,dmg)=>targets.map((tg,i)=>({x,y,tg,v:480+i%5*25,tr:[],dmg:Math.floor(dmg*VOLLEY.mult),del:i*.015}));
