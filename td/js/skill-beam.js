// Навичка «Око демона»: з ока турелі б'є червоний промінь і робить повне коло по радіусу атаки.
// Кожен монстр, якого торкнувся промінь, отримує 150% сили башти (один раз за навичку).
const TAU=Math.PI*2;
export const BEAM={dur:2.4,mult:1.5};

export function castBeam(a0){return {t:0,a0,a:a0,hit:new Set()}}

export function beamStep(bm,dt,enemies,cx,cy,R,dmg,onHit){
  bm.t+=dt;const k=Math.min(1,bm.t/BEAM.dur);bm.a=bm.a0+TAU*k;const swept=TAU*k;
  if(k<=1)for(const e of enemies){if(bm.hit.has(e)||Math.hypot(e.x-cx,e.y-cy)>R+e.r)continue;
    const rel=((Math.atan2(e.y-cy,e.x-cx)-bm.a0)%TAU+TAU)%TAU;if(rel<=swept){bm.hit.add(e);onHit(e,Math.floor(dmg*BEAM.mult))}}
  return bm.t<BEAM.dur+.35;
}
const alpha=bm=>bm.t<.15?bm.t/.15:bm.t>BEAM.dur?Math.max(0,1-(bm.t-BEAM.dur)/.35):1;
export const beamEnd=(bm,cx,cy,R)=>[cx+Math.cos(bm.a)*R,cy+Math.sin(bm.a)*R];

// Випалений слід на землі за променем (під монстрами)
export function drawBeamGround(ctx,bm,cx,cy,R){
  const A=alpha(bm);if(A<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';
  const n=14,span=1.1;
  for(let i=0;i<n;i++){const a1=bm.a-span*i/n,a2=bm.a-span*(i+1)/n,f=(1-i/n);
    const g=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R);g.addColorStop(0,'rgba(120,0,10,0)');g.addColorStop(.85,`rgba(200,0,20,${.32*f*f*A})`);g.addColorStop(1,`rgba(255,40,40,${.55*f*f*A})`);
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a2,a1);ctx.closePath();ctx.fill()}
  ctx.restore();
}

// Сам промінь від ока турелі до краю радіуса
export function drawBeam(ctx,bm,tx,ty,cx,cy,R,t){
  const A=alpha(bm);if(A<=0)return;const[ex,ey]=beamEnd(bm,cx,cy,R),fl=1+Math.sin(t*60)*.15;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const[w,c]of[[18,'255,0,20,.22'],[9,'255,30,40,.55'],[4,'255,120,110,.9'],[1.6,'255,235,225,1']]){
    ctx.lineWidth=w*fl;ctx.strokeStyle=`rgba(${c.split(',').slice(0,3)},${c.split(',')[3]*A})`;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(ex,ey);ctx.stroke()}
  for(const[x,y,r]of[[ex,ey,26*fl],[tx,ty,16*fl]]){const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,`rgba(255,230,220,${A})`);g.addColorStop(.3,`rgba(255,40,40,${.8*A})`);g.addColorStop(1,'rgba(150,0,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
  ctx.restore();
}
