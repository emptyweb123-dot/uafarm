// Навичка «Атака кажанів»: зграя вилітає з башти, 1,5 с кусає монстрів у радіусі (50% сили за укус),
// башта лікується на 50% завданої шкоди (кров летить кульками до башти). Потім кажани повертаються.
const rnd=(a,b)=>a+Math.random()*(b-a);
export const BATS={n:6,dur:1.5,bite:.8,mult:.5,heal:.5,speed:230};

export function castBats(x,y){
  const sw={t:0,x,y,bats:[],orbs:[]};
  for(let i=0;i<BATS.n;i++){const a=-Math.PI/2+rnd(-1.2,1.2);
    sw.bats.push({x,y,vx:Math.cos(a)*rnd(60,140),vy:Math.sin(a)*rnd(60,140),tg:null,cd:rnd(.1,.4),ph:rnd(0,7),del:i*.06,on:false,o:rnd(0,7)})}
  return sw;
}

// inRange(e) — чи монстр у радіусі атаки башти; onHit(e,dmg) — урон; onHeal(hp) — лікування башти
export function batsStep(sw,dt,enemies,inRange,dmg,onHit,onHeal){
  sw.t+=dt;const back=sw.t>=BATS.dur;
  for(const b of sw.bats){
    if(b.gone)continue;b.ph+=dt*22;
    if(sw.t<b.del)continue;b.on=true;
    let tx,ty,arrive=false;
    if(back){tx=sw.x;ty=sw.y;if(Math.hypot(tx-b.x,ty-b.y)<10){b.gone=true;continue}}
    else{
      if(!b.tg||b.tg.hp<=0||!inRange(b.tg)){const c=enemies.filter(inRange);b.tg=c.length?c[Math.random()*c.length|0]:null}
      if(b.tg){b.o+=dt*5;const R=b.tg.r+6;tx=b.tg.x+Math.cos(b.o)*R;ty=b.tg.y-6+Math.sin(b.o)*R*.6;arrive=Math.hypot(b.tg.x-b.x,b.tg.y-b.y)<b.tg.r+14}
      else{b.o+=dt*2.5;tx=sw.x+Math.cos(b.o)*44;ty=sw.y-40+Math.sin(b.o)*20}
    }
    // кермування з ривками
    const dx=tx-b.x,dy=ty-b.y,d=Math.hypot(dx,dy)||1,sp=BATS.speed*(back?1.2:1);
    b.vx+=(dx/d*sp-b.vx)*Math.min(1,dt*6)+rnd(-60,60)*dt*10;b.vy+=(dy/d*sp-b.vy)*Math.min(1,dt*6)+rnd(-60,60)*dt*10;
    const v=Math.hypot(b.vx,b.vy),mx=sp*1.3;if(v>mx){b.vx*=mx/v;b.vy*=mx/v}
    b.x+=b.vx*dt;b.y+=b.vy*dt;
    b.cd-=dt;
    if(arrive&&b.cd<=0){b.cd=BATS.bite;const hit=Math.max(1,Math.floor(dmg*BATS.mult));onHit(b.tg,hit,b);
      sw.orbs.push({x:b.tg.x,y:b.tg.y-6,sx:b.tg.x,sy:b.tg.y-6,k:0,hp:Math.floor(hit*BATS.heal),cx:rnd(-60,60)})}
  }
  // кров летить до башти й лікує, коли долетить
  for(const o of sw.orbs){o.k+=dt*1.6;const k=Math.min(1,o.k),mx=(o.sx+sw.x)/2+o.cx,my=Math.min(o.sy,sw.y)-60;
    o.px=o.x;o.py=o.y;o.x=(1-k)*(1-k)*o.sx+2*(1-k)*k*mx+k*k*sw.x;o.y=(1-k)*(1-k)*o.sy+2*(1-k)*k*my+k*k*(sw.y+10);
    if(k>=1&&!o.done){o.done=true;if(o.hp>0)onHeal(o.hp)}}
  sw.orbs=sw.orbs.filter(o=>!o.done);
  return sw.bats.some(b=>!b.gone)||sw.orbs.length>0;
}

function bat(ctx,b){
  const f=Math.sin(b.ph),dir=b.vx<0?-1:1;
  ctx.save();ctx.translate(b.x,b.y);ctx.scale(dir*1.8,1.8);ctx.rotate(Math.max(-.5,Math.min(.5,b.vy/400)));
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,10,4,1.2,0,0,7);ctx.fill();
  ctx.fillStyle='#160c18';ctx.strokeStyle='#a03a5a';ctx.lineWidth=.5;ctx.shadowColor='rgba(220,40,80,.8)';ctx.shadowBlur=6;
  for(const s of[-1,1]){const wy=-f*6;ctx.beginPath();ctx.moveTo(0,-1);
    ctx.quadraticCurveTo(s*4,wy-3,s*9,wy-1);ctx.lineTo(s*7.5,wy+1.5);ctx.lineTo(s*6,wy+.5);ctx.lineTo(s*4.5,wy+2.5);ctx.lineTo(s*3,wy+1);ctx.quadraticCurveTo(s*1.5,1.5,0,1.5);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.beginPath();ctx.ellipse(.5,0,2.6,2,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(1.6,-1.6);ctx.lineTo(2.2,-3.4);ctx.lineTo(2.8,-1.4);ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle='#ff4a3a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=4;ctx.fillRect(2,-.7,1.1,1.1);
  ctx.restore();
}

export function drawBats(ctx,sw){
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const o of sw.orbs){const g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,7);g.addColorStop(0,'rgba(255,120,110,.95)');g.addColorStop(.4,'rgba(200,20,30,.6)');g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.x,o.y,7,0,7);ctx.fill();
    if(o.px!=null){ctx.strokeStyle='rgba(200,30,40,.5)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(o.px,o.py);ctx.lineTo(o.x,o.y);ctx.stroke()}}
  ctx.restore();
  for(const b of sw.bats)if(b.on&&!b.gone)bat(ctx,b);
}
