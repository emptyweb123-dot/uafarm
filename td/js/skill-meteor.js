// Навичка «Пекельний дощ»: з неба падають 8 метеорів на монстрів у радіусі (по одному кожні 0,2 с).
// Кожен вибух б'є всіх монстрів поруч (радіус 34) на 120% сили башти.
export const METEOR={n:8,gap:.2,fall:.45,aoe:34,mult:1.2};

export function castMeteors(){return {t:0,next:0,left:METEOR.n,list:[],booms:[]}}

// pick() → [x,y] точка падіння; onHit(e,dmg)
export function meteorStep(m,dt,enemies,pick,dmg,onHit){
  m.t+=dt;m.next-=dt;
  while(m.left>0&&m.next<=0){m.left--;m.next+=METEOR.gap;const[tx,ty]=pick();m.list.push({tx,ty,sx:tx+140,sy:ty-380,k:0,tr:[]})}
  for(const s of m.list){s.k+=dt/METEOR.fall;const k=Math.min(1,s.k);s.x=s.sx+(s.tx-s.sx)*k*k;s.y=s.sy+(s.ty-s.sy)*k*k;
    s.tr.push([s.x,s.y]);if(s.tr.length>9)s.tr.shift();
    if(k>=1){s.done=true;m.booms.push({x:s.tx,y:s.ty,t:0});
      for(const e of enemies)if(e.hp>0&&Math.hypot(e.x-s.tx,e.y-s.ty)<=METEOR.aoe+e.r)onHit(e,Math.floor(dmg*METEOR.mult))}}
  m.list=m.list.filter(s=>!s.done);for(const b of m.booms)b.t+=dt;m.booms=m.booms.filter(b=>b.t<1.2);
  return m.left>0||m.list.length>0||m.booms.length>0;
}

// На землі: тінь-мітка, куди впаде метеор, і випалена пляма після вибуху
export function drawMeteorGround(ctx,m){
  ctx.save();
  for(const s of m.list){const k=Math.min(1,s.k);ctx.fillStyle=`rgba(0,0,0,${.15+.35*k})`;ctx.beginPath();ctx.ellipse(s.tx,s.ty,METEOR.aoe*(.3+.7*k),METEOR.aoe*.4*(.3+.7*k),0,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(255,60,20,${.5*k})`;ctx.lineWidth=1.5;ctx.stroke()}
  for(const b of m.booms){const a=1-b.t/1.2;const g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,METEOR.aoe);
    g.addColorStop(0,`rgba(20,8,4,${.7*a})`);g.addColorStop(.6,`rgba(90,20,6,${.45*a})`);g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(b.x,b.y,METEOR.aoe,METEOR.aoe*.5,0,0,7);ctx.fill()}
  ctx.restore();
}

// Зверху: метеори зі шлейфом і вогняні вибухи
export function drawMeteors(ctx,m){
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const s of m.list){s.tr.forEach(([x,y],i)=>{const f=i/s.tr.length;ctx.fillStyle=`rgba(255,${80+f*100|0},20,${.5*f})`;ctx.beginPath();ctx.arc(x,y,2+f*6,0,7);ctx.fill()});
    const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,14);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.35,'rgba(255,120,30,.9)');g.addColorStop(1,'rgba(200,20,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,14,0,7);ctx.fill()}
  for(const b of m.booms){if(b.t>.5)continue;const k=b.t/.5,r=METEOR.aoe*(.4+k*1.1),a=1-k;
    const g=ctx.createRadialGradient(b.x,b.y-6,0,b.x,b.y-6,r);g.addColorStop(0,`rgba(255,245,210,${a})`);g.addColorStop(.3,`rgba(255,150,40,${.9*a})`);g.addColorStop(.7,`rgba(220,40,10,${.5*a})`);g.addColorStop(1,'rgba(120,0,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y-6,r,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(255,120,40,${a})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(b.x,b.y,r*1.2,r*.5,0,0,7);ctx.stroke()}
  ctx.restore();
}
