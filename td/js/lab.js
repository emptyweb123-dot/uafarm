// Полігон башти: тут доробляємо анімації удару й навички. Монстри не шкодять замку.
import {drawCastle,turretAt} from './castle.js';
import {buildField,drawFog,drawMon,drawBolt} from './field.js';
import {applyIcons} from './icons.js';
import {castVolley,castWave,waveStep,drawWaveGround,drawWaveTop,waveShake} from './skills.js';
import {castBats,batsStep,drawBats,BATS} from './skill-bats.js';
applyIcons();
const $=id=>document.getElementById(id),cv=$('c'),ctx=cv.getContext('2d'),RB=cv.getBoundingClientRect(),W=540,H=Math.max(420,Math.round(W*(RB.height||600)/(RB.width||540))),CX=W/2,CY=H/2,GY=CY+30,CS=.4,DPR=Math.min(2,devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;ctx.scale(DPR,DPR);
const FIELD=buildField(W,H,DPR),rnd=(a,b)=>a+Math.random()*(b-a);
const P={rate:1,tg:1,dmg:10,auto:false,fire:true,slow:false,range:180};
const S={t:0,en:[],sh:[],fx:[],waves:[],swarms:[],hp:300,hpMax:300,cd:0,aim:-1.57,fire:0,kills:0,autoT:0};
function spawn(boss=false){const a=Math.random()*Math.PI*2,hp=boss?400:60;S.en.push({x:CX+Math.cos(a)*W*.7,y:CY+Math.sin(a)*H*.6,hp,max:hp,sp:boss?28:rnd(30,45),r:boss?16:8,boss,ph:Math.random()*6,fl:0})}
function step(dt){S.t+=dt;
  if(P.auto){S.autoT-=dt;if(S.autoT<=0){spawn(Math.random()<.08);S.autoT=.6}}
  S.cd-=dt;const tgs=S.en.map(e=>[Math.hypot(e.x-CX,e.y-CY),e]).filter(([d,e])=>d<=P.range+e.r).sort((a,b)=>a[0]-b[0]).slice(0,P.tg).map(a=>a[1]);
  if(P.fire&&tgs.length&&S.cd<=0){S.cd=1/P.rate;const[tx,ty]=turretAt(CX,GY,CS);S.aim=Math.atan2(tgs[0].y-ty,tgs[0].x-tx);S.fire=1;for(const tg of tgs)S.sh.push({x:tx,y:ty,tg,v:480,tr:[]})}
  S.fire=Math.max(0,S.fire-dt*4);
  for(const b of S.sh){if(b.del>0){b.del-=dt;continue}if(b.tg.hp<=0){b.dead=1;continue}b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift();const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=Math.hypot(dx,dy),m=b.v*dt;
    if(d<=m+b.tg.r){b.dead=1;const dm=b.dmg??P.dmg;b.tg.hp-=dm;b.tg.fl=.1;S.fx.push({x:b.tg.x,y:b.tg.y-10,t:.6,v:dm,c:b.dmg!=null?'#ffb070':null})}else{b.x+=dx/d*m;b.y+=dy/d*m}}
  S.sh=S.sh.filter(b=>!b.dead);
  const inR=e=>Math.hypot(e.x-CX,e.y-CY)<=P.range+e.r;
  S.swarms=S.swarms.filter(sw=>batsStep(sw,dt,S.en,inR,P.dmg,(e,d)=>{e.hp-=d;e.fl=.12;S.fx.push({x:e.x,y:e.y-12,t:.6,v:d,c:'#d070ff'})},h=>{const real=Math.min(h,S.hpMax-S.hp);S.hp+=real;S.fx.push({x:CX+rnd(-14,14),y:GY-70,t:.8,v:'+'+h,c:'#6fe07a'})}));
  S.waves=S.waves.filter(w=>waveStep(w,dt,S.en,(e,d)=>{e.hp-=d;e.fl=.15;S.fx.push({x:e.x,y:e.y-12,t:.7,v:d,c:'#ff9a50'})}));
  for(const e of S.en){e.fl-=dt;const dx=CX-e.x,dy=CY-e.y,d=Math.hypot(dx,dy);if(d>50+e.r){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;e.ph+=dt*8}else e.ph+=dt*14}
  S.kills+=S.en.filter(e=>e.hp<=0).length;S.en=S.en.filter(e=>e.hp>0);
  for(const f of S.fx)f.t-=dt;S.fx=S.fx.filter(f=>f.t>0)}
function draw(){const sh=S.waves.reduce((m,w)=>Math.max(m,waveShake(w)),0);ctx.save();ctx.translate(rnd(-sh,sh),rnd(-sh,sh));ctx.clearRect(-20,-20,W+40,H+40);ctx.drawImage(FIELD,0,0,W,H);
  ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(200,60,60,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,P.range,0,7);ctx.stroke();ctx.setLineDash([]);
  for(const w of S.waves)drawWaveGround(ctx,w);
  const list=[...S.en.map(e=>[e.y+e.r,e]),[GY,null]].sort((p,q)=>p[0]-q[0]);
  for(const[,e]of list)e?drawMon(ctx,e,S.t):drawCastle(ctx,CX,GY,CS,S.t,S.aim,S.fire);
  drawFog(ctx,S.t,W,H);for(const b of S.sh)if(!(b.del>0))drawBolt(ctx,b);for(const sw of S.swarms)drawBats(ctx,sw);for(const w of S.waves)drawWaveTop(ctx,w);
  ctx.font='bold 15px Georgia,serif';ctx.textAlign='center';for(const f of S.fx){ctx.globalAlpha=Math.min(1,f.t*3);ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle=f.c||'#f0d8a8';const y=f.y-(.6-f.t)*40;ctx.strokeText(f.v,f.x,y);ctx.fillText(f.v,f.x,y);ctx.globalAlpha=1}ctx.restore()}
// навичка 1 — ударна хвиля (100% сили башти)
$('sk1').onclick=()=>{S.waves.push(castWave(CX,CY,P.range,P.dmg));const b=$('sk1');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')};
// навичка 2 — залп у всіх монстрів у радіусі (100% сили кожному)
const press=id=>{const b=$(id);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')};
$('sk2').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS),tg=S.en.filter(e=>Math.hypot(e.x-CX,e.y-CY)<=P.range+e.r);press('sk2');if(!tg.length)return;
  S.aim=Math.atan2(tg[0].y-ty,tg[0].x-tx);S.fire=1;S.sh.push(...castVolley(tx,ty,tg,P.dmg))};
// навичка 3 — кажани (5 с, 50% сили за укус, лікування 50% шкоди)
$('sk3').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS);S.swarms.push(castBats(tx,ty));press('sk3')};
$('bhurt').onclick=()=>{S.hp=Math.floor(S.hpMax*.2)};
// керування
$('b1').onclick=()=>spawn();$('b10').onclick=()=>{for(let i=0;i<10;i++)spawn()};$('bb').onclick=()=>spawn(true);$('bc').onclick=()=>{S.en=[];S.sh=[]};
const tog=(id,k)=>{$(id).onclick=()=>{P[k]=!P[k];$(id).classList.toggle('on',P[k])}};tog('bauto','auto');tog('bfire','fire');tog('bslow','slow');
for(const[id,k,v]of[['srate','rate','vrate'],['stg','tg','vtg'],['sdmg','dmg','vdmg']])$(id).oninput=e=>{P[k]=+e.target.value;$(v).textContent=P[k]};
let last=performance.now(),fps=60;
(function loop(n){const dt=Math.min(.05,(n-last)/1000)*(P.slow?.25:1);fps=fps*.95+.05*(1000/Math.max(1,n-last));last=n;step(dt);draw();
  $('hpf').style.width=(S.hp/S.hpMax*100)+'%';$('vhp').textContent=S.hp+' / '+S.hpMax;$('sk3').classList.toggle('act',S.swarms.some(sw=>sw.t<BATS.dur));$('info').textContent=`Монстрів: ${S.en.length} · Вбито: ${S.kills} · FPS: ${fps|0}`;requestAnimationFrame(loop)})(last);
