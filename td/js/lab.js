// Полігон башти: тут доробляємо анімації удару й навички. Монстри не шкодять замку.
import {drawCastle,turretAt} from './castle.js';
import {buildField,drawFog,drawMon,drawBolt} from './field.js';
import {applyIcons} from './icons.js';
import {castVolley,castWave,waveStep,drawWaveGround} from './skills.js';
import {castBats,batsStep,drawBats,BATS} from './skill-bats.js';
import {castBeam,beamStep,beamEnd,drawBeamGround,drawBeam,BEAM} from './skill-beam.js';
import {castStone,stoneTick,stoneFx,drawStoneMon,drawStonePulse,drawChips} from './skill-stone.js';
import {castMeteors,meteorStep,drawMeteorGround,drawMeteors} from './skill-meteor.js';
import {castChain,chainStep,drawChain} from './skill-chain.js';
import {castCurse,curseStep,drawCurseWisps,drawSigil,drawCurseAura,CURSE} from './skill-curse.js';
import {sic} from './skill-icons.js';
applyIcons();
['wave','volley','bats','eye','curse','stone','meteor','chain'].forEach((id,i)=>{document.getElementById('sk'+(i+1)).innerHTML=sic(id)});
const $=id=>document.getElementById(id),cv=$('c'),ctx=cv.getContext('2d'),RB=cv.getBoundingClientRect(),W=540,H=Math.max(420,Math.round(W*(RB.height||600)/(RB.width||540))),CX=W/2,CY=H/2,GY=CY+30,CS=.4,DPR=Math.min(2,devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;ctx.scale(DPR,DPR);
const FIELD=buildField(W,H,DPR),rnd=(a,b)=>a+Math.random()*(b-a);
const P={rate:1,tg:1,dmg:10,auto:false,fire:true,slow:false,range:180};
const S={t:0,en:[],sh:[],fx:[],waves:[],swarms:[],beams:[],curses:[],stones:[],meteors:[],chains:[],hp:300,hpMax:300,cd:0,aim:-1.57,fire:0,kills:0,autoT:0};
function spawn(boss=false){const a=Math.random()*Math.PI*2,hp=boss?400:60;S.en.push({x:CX+Math.cos(a)*W*.7,y:CY+Math.sin(a)*H*.6,hp,max:hp,sp:boss?28:rnd(30,45),r:boss?16:8,boss,ph:Math.random()*6,fl:0})}
function hurt(e,d,c,big){if(e.curse>0)d=Math.floor(d*CURSE.amp);e.hp-=d;e.fl=.12;S.fx.push({x:e.x,y:e.y-(big?12:10),t:big?.7:.6,v:d,c:e.curse>0?'#d9a0ff':c});return d}
function step(dt){S.t+=dt;
  if(P.auto){S.autoT-=dt;if(S.autoT<=0){spawn(Math.random()<.08);S.autoT=.6}}
  S.cd-=dt;const tgs=S.en.map(e=>[Math.hypot(e.x-CX,e.y-CY),e]).filter(([d,e])=>d<=P.range+e.r).sort((a,b)=>a[0]-b[0]).slice(0,P.tg).map(a=>a[1]);
  if(P.fire&&tgs.length&&S.cd<=0){S.cd=1/P.rate;const[tx,ty]=turretAt(CX,GY,CS);S.aim=Math.atan2(tgs[0].y-ty,tgs[0].x-tx);S.fire=1;for(const tg of tgs)S.sh.push({x:tx,y:ty,tg,v:480,tr:[]})}
  S.fire=Math.max(0,S.fire-dt*4);
  for(const b of S.sh){if(b.del>0){b.del-=dt;continue}if(b.tg.hp<=0){b.dead=1;continue}b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift();const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=Math.hypot(dx,dy),m=b.v*dt;
    if(d<=m+b.tg.r){b.dead=1;hurt(b.tg,b.dmg??P.dmg,b.dmg!=null?'#ffb070':null)}else{b.x+=dx/d*m;b.y+=dy/d*m}}
  S.sh=S.sh.filter(b=>!b.dead);
  const inR=e=>Math.hypot(e.x-CX,e.y-CY)<=P.range+e.r;
  S.swarms=S.swarms.filter(sw=>batsStep(sw,dt,S.en,inR,P.dmg,(e,d)=>hurt(e,d,'#d070ff',1),h=>{const real=Math.min(h,S.hpMax-S.hp);S.hp+=real;S.fx.push({x:CX+rnd(-14,14),y:GY-70,t:.8,v:'+'+h,c:'#6fe07a'})}));
  S.waves=S.waves.filter(w=>waveStep(w,dt,S.en,(e,d)=>hurt(e,d,'#ff9a50',1)));
  S.beams=S.beams.filter(bm=>beamStep(bm,dt,S.en,CX,CY,P.range,P.dmg,(e,d)=>hurt(e,d,'#ff5a5a',1)));
  if(S.beams.length){const bm=S.beams[S.beams.length-1],[tx,ty]=turretAt(CX,GY,CS),[ex,ey]=beamEnd(bm,CX,CY,P.range);if(bm.t<BEAM.dur){S.aim=Math.atan2(ey-ty,ex-tx);S.fire=Math.max(S.fire,.7)}}
  S.curses=S.curses.filter(c=>curseStep(c,dt));
  S.stones=S.stones.filter(f=>stoneFx(f,dt));
  S.meteors=S.meteors.filter(m=>meteorStep(m,dt,S.en,()=>{const c=S.en.filter(inR);if(c.length){const e=c[Math.random()*c.length|0];return[e.x,e.y]}const a=rnd(0,7),r=rnd(0,P.range);return[CX+Math.cos(a)*r,CY+Math.sin(a)*r]},P.dmg,(e,d)=>hurt(e,d,'#ffb040',1)));
  S.chains=S.chains.filter(c=>chainStep(c,dt,P.dmg,(e,d)=>hurt(e,d,'#ff70b0',1)));
  for(const e of S.en){e.fl-=dt;if(stoneTick(e,dt,S.stones[S.stones.length-1]))continue;if(e.curse>0){e.curse-=dt;e.cin=(e.cin||0)+dt}const sp=e.sp*(e.curse>0?CURSE.slow:1),dx=CX-e.x,dy=CY-e.y,d=Math.hypot(dx,dy);if(d>50+e.r){e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;e.ph+=dt*8}else e.ph+=dt*14}
  S.kills+=S.en.filter(e=>e.hp<=0).length;S.en=S.en.filter(e=>e.hp>0);
  for(const f of S.fx)f.t-=dt;S.fx=S.fx.filter(f=>f.t>0)}
function draw(){ctx.save();ctx.clearRect(0,0,W,H);ctx.drawImage(FIELD,0,0,W,H);
  ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(200,60,60,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,P.range,0,7);ctx.stroke();ctx.setLineDash([]);
  for(const w of S.waves)drawWaveGround(ctx,w);for(const bm of S.beams)drawBeamGround(ctx,bm,CX,CY,P.range);for(const e of S.en)drawSigil(ctx,e,S.t);for(const f of S.stones)drawStonePulse(ctx,f);for(const m of S.meteors)drawMeteorGround(ctx,m);
  const list=[...S.en.map(e=>[e.y+e.r,e]),[GY,null]].sort((p,q)=>p[0]-q[0]);
  for(const[,e]of list)e?(e.stone>0?drawStoneMon(ctx,e,S.t,drawMon):drawMon(ctx,e,S.t),drawCurseAura(ctx,e,S.t)):drawCastle(ctx,CX,GY,CS,S.t,S.aim,S.fire);
  drawFog(ctx,S.t,W,H);for(const b of S.sh)if(!(b.del>0))drawBolt(ctx,b);for(const sw of S.swarms)drawBats(ctx,sw);{const[tx,ty]=turretAt(CX,GY,CS);for(const bm of S.beams)drawBeam(ctx,bm,tx,ty,CX,CY,P.range,S.t)}for(const c of S.curses)drawCurseWisps(ctx,c);for(const f of S.stones)drawChips(ctx,f);for(const m of S.meteors)drawMeteors(ctx,m);for(const c of S.chains)drawChain(ctx,c);
  ctx.font='bold 15px Georgia,serif';ctx.textAlign='center';for(const f of S.fx){ctx.globalAlpha=Math.min(1,f.t*3);ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle=f.c||'#f0d8a8';const y=f.y-(.6-f.t)*40;ctx.strokeText(f.v,f.x,y);ctx.fillText(f.v,f.x,y);ctx.globalAlpha=1}ctx.restore()}
// навичка 1 — ударна хвиля (100% сили башти)
$('sk1').onclick=()=>{S.waves.push(castWave(CX,CY,P.range,P.dmg));const b=$('sk1');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')};
// навичка 2 — залп у всіх монстрів у радіусі (100% сили кожному)
const press=id=>{const b=$(id);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')};
$('sk2').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS),tg=S.en.filter(e=>Math.hypot(e.x-CX,e.y-CY)<=P.range+e.r);press('sk2');if(!tg.length)return;
  S.aim=Math.atan2(tg[0].y-ty,tg[0].x-tx);S.fire=1;S.sh.push(...castVolley(tx,ty,tg,P.dmg))};
// навичка 3 — кажани (1,5 с, 50% сили за укус, лікування 50% шкоди)
$('sk3').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS);S.swarms.push(castBats(tx,ty));press('sk3')};
// навичка 4 — око демона (промінь по колу, 100% сили)
const inRange=e=>Math.hypot(e.x-CX,e.y-CY)<=P.range+e.r;
$('sk4').onclick=()=>{const n=S.en.filter(inRange).sort((a,b)=>Math.hypot(a.x-CX,a.y-CY)-Math.hypot(b.x-CX,b.y-CY))[0];S.beams.push(castBeam(n?Math.atan2(n.y-CY,n.x-CX):-Math.PI/2));press('sk4')};
// навичка 5 — прокляття (6 с: повільніше вдвічі, +50% шкоди)
$('sk5').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS);S.curses.push(castCurse(tx,ty,S.en.filter(inRange)));press('sk5')};
// навичка 6 — кам'яний погляд (1 с монстри в радіусі — камінь)
$('sk6').onclick=()=>{S.stones.push(castStone(CX,CY,P.range,S.en.filter(inRange)));press('sk6')};
// навичка 7 — пекельний дощ (8 метеорів, вибух 100%)
$('sk7').onclick=()=>{S.meteors.push(castMeteors());press('sk7')};
// навичка 8 — пекельна блискавка (ланцюг до 8 монстрів, 100%)
$('sk8').onclick=()=>{const[tx,ty]=turretAt(CX,GY,CS),c=castChain(tx,ty,S.en,inRange);press('sk8');if(!c.nodes.length)return;S.aim=Math.atan2(c.nodes[0].y-ty,c.nodes[0].x-tx);S.fire=1;S.chains.push(c)};
$('bhurt').onclick=()=>{S.hp=Math.floor(S.hpMax*.2)};
// керування
$('b1').onclick=()=>spawn();$('b10').onclick=()=>{for(let i=0;i<10;i++)spawn()};$('bb').onclick=()=>spawn(true);$('bc').onclick=()=>{S.en=[];S.sh=[]};
const tog=(id,k)=>{$(id).onclick=()=>{P[k]=!P[k];$(id).classList.toggle('on',P[k])}};tog('bauto','auto');tog('bfire','fire');tog('bslow','slow');
for(const[id,k,v]of[['srate','rate','vrate'],['stg','tg','vtg'],['sdmg','dmg','vdmg']])$(id).oninput=e=>{P[k]=+e.target.value;$(v).textContent=P[k]};
let last=performance.now(),fps=60;
(function loop(n){const dt=Math.min(.05,(n-last)/1000)*(P.slow?.25:1);fps=fps*.95+.05*(1000/Math.max(1,n-last));last=n;step(dt);draw();
  $('hpf').style.width=(S.hp/S.hpMax*100)+'%';$('vhp').textContent=S.hp+' / '+S.hpMax;$('sk3').classList.toggle('act',S.swarms.some(sw=>sw.t<BATS.dur));$('sk4').classList.toggle('act',S.beams.some(b=>b.t<BEAM.dur));$('sk5').classList.toggle('act',S.en.some(e=>e.curse>0));$('info').textContent=`Монстрів: ${S.en.length} · Вбито: ${S.kills} · FPS: ${fps|0}`;requestAnimationFrame(loop)})(last);
