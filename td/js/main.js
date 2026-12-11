// Оборона башти: дуже простий прототип (башта в центрі, вороги йдуть з усіх боків)
// полотно підганяємо під реальний розмір (без розтягування: коло лишається колом), чітко на HiDPI
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),RB=cv.getBoundingClientRect(),W=540,H=Math.max(480,Math.round(W*(RB.height||620)/(RB.width||540))),CX=W/2,CY=H/2,DPR=Math.min(2,devicePixelRatio||1);
cv.width=W*DPR;cv.height=H*DPR;ctx.scale(DPR,DPR);
import {ic,applyIcons} from './icons.js';applyIcons();
import {load,save,val as pv,fixSel,nextOf} from './save.js';
import {mon,isBoss,num,PER} from './monsters.js';
import {drawCastle,turretAt} from './castle.js';
import {buildField,drawFog,drawMon,drawBolt} from './field.js';
import {makeSkills} from './battle-skills.js';
import {sic} from './skill-icons.js';
const D=load();let dirty=false;setInterval(()=>{if(dirty){save(D);dirty=false}},1000);addEventListener('pagehide',()=>save(D));
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const val=id=>pv(D,id);
const q=new URLSearchParams(location.search),SEL=q.has('d')?fixSel(D,q.get('d'),q.get('c'),q.get('l')):fixSel(D,D.sel.d,D.sel.c,D.sel.l);
const DF=SEL.d,CHP=SEL.c,LVL=SEL.l,N=num(CHP,LVL);D.sel=SEL;dirty=true;
const S={state:'play',paused:false,gold:0,souls:0,gems:0,hp:100,wave:N,left:0,spawnT:1,en:[],sh:[],fx:[],coins:[],cd:0,speed:1,over:0,t:0};
function startWave(){S.left=mon(N,false,DF).count;S.spawnT=1}
function spawn(){const a=Math.random()*Math.PI*2,boss=S.left===1&&isBoss(LVL),m=mon(N,boss,DF),hp=m.hp;
  S.en.push({x:CX+Math.cos(a)*(W*.75),y:CY+Math.sin(a)*(H*.75),hp,max:hp,sp:boss?m.speed:rnd(.8,1.2)*m.speed,r:boss?16:8,boss,ph:Math.random()*6,fl:0,g:m.gold,dps:m.dps})}
function nearest(n){const R=val('range');return S.en.map(e=>[Math.hypot(e.x-CX,e.y-CY),e]).filter(([d,e])=>d<=R+e.r).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}
function step(dt){
  if(S.state!=='play'||S.paused)return;S.t+=dt;
  if(S.left>0){S.spawnT-=dt;if(S.spawnT<=0){spawn();S.left--;S.spawnT=Math.max(.25,1.1-N*.01)}}
  else if(!S.en.length&&!S.coins.length)finish(true);
  S.cd-=dt;const tgs=nearest(pv(D,'targets'));
  if(tgs.length&&S.cd<=0){S.cd=1/val('rate');const[tx,ty]=turretAt(CX,CY+30,CS);S.aim=Math.atan2(tgs[0].y-ty,tgs[0].x-tx);S.fire=1;for(const tg of tgs)S.sh.push({x:tx,y:ty,tg,v:480,tr:[]});S.fx.push({k:'muz',t:.12})}
  S.fire=Math.max(0,(S.fire||0)-dt*4);
  K.step(dt,D.auto);
  for(const b of S.sh){if(b.del>0){b.del-=dt;continue}if(!b.tg||b.tg.hp<=0){b.dead=1;continue}b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift();const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=Math.hypot(dx,dy),m=b.v*dt;
    if(d<=m+b.tg.r){b.dead=1;if(b.dmg!=null)hurt(b.tg,b.dmg,'#ffb070');else if(Math.random()<val('crit')/100)hurt(b.tg,val('dmg')*val('critd')/100,'#ffe040',1);else hurt(b.tg,val('dmg'))}else{b.x+=dx/d*m;b.y+=dy/d*m}}
  S.sh=S.sh.filter(b=>!b.dead);
  for(const e of S.en){if(e.hp<=0)continue;e.fl-=dt;if(K.frozen(e,dt))continue;const sp=e.sp*K.speedMul(e),dx=CX-e.x,dy=CY-e.y,d=Math.hypot(dx,dy);
    if(d>50+e.r){e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;e.ph+=dt*8}
    else{S.hp-=e.dps*dt/(1+pv(D,'def')*.1);e.ph+=dt*14}}
  for(const e of S.en)if(e.hp<=0){if(Math.random()<val('soulch')/100){const m=val('souls')/100,n=Math.floor(m)+(Math.random()<m%1?1:0);S.souls+=n;S.fx.push({k:'num',x:e.x,y:e.y-20,t:1.2,v:'👻+'+n})}
   if(Math.random()<val('gemch')/100){S.gems++;S.fx.push({k:'num',x:e.x,y:e.y-34,t:1.2,v:'+1 кристал',c:'#ff6a8a',big:1})}
   const x2=Math.random()<val('gold2')/100?2:1;if(x2>1)S.fx.push({k:'num',x:e.x,y:e.y-24,t:1,v:'x2',c:'#ffd040',big:1});
   for(let i=0;i<(e.boss?8:2);i++)S.coins.push({x:e.x+rnd(-8,8),y:e.y+rnd(-8,8),v:Math.max(1,Math.round(e.g/(e.boss?8:2)))*x2,t:0})}
  S.en=S.en.filter(e=>e.hp>0);
  for(const c of S.coins){c.t+=dt;if(c.t>.35){const dx=CX-c.x,dy=CY-c.y,d=Math.hypot(dx,dy),m=420*dt;if(d<=m+10){c.dead=1;const gv=Math.max(1,Math.round(c.v*val('goldmul')/100));S.gold+=gv}else{c.x+=dx/d*m;c.y+=dy/d*m}}}
  S.coins=S.coins.filter(c=>!c.dead);
  for(const f of S.fx)f.t-=dt;S.fx=S.fx.filter(f=>f.t>0);
  if(S.hp<=0)finish(false);
}
// завершення рівня: нагорода видається тільки за перемогу
let NEXT=null;
function finish(win){S.state=win?'win':'lose';
  if(win){D.prog[DF][CHP]=Math.max(D.prog[DF][CHP],LVL);NEXT=nextOf(D,DF,CHP,LVL)}
  if(win){D.gold+=S.gold;D.souls+=S.souls;D.gems+=S.gems;D.prog[DF][CHP]=Math.max(D.prog[DF][CHP],LVL);D.sel=NEXT||SEL;save(D);dirty=false}
  $('res').className='modal '+(win?'win':'lose');$('res').style.display='flex';
  $('rtitle').textContent=win?'Перемога!':'Поразка';
  $('rbody').innerHTML=win?`<div class="rw"><span>${ic('coin')} Золото</span><b>+${S.gold}</b></div><div class="rw"><span>${ic('soul')} Душі</span><b>+${S.souls}</b></div>${S.gems?`<div class="rw"><span>${ic('gem')} Кристали</span><b>+${S.gems}</b></div>`:''}`:'<p class="lose-t">Покращ башту та навички</p>';
  $('rnext').style.display=win&&NEXT?'':'none'}
const CS=.4,FIELD=buildField(W,H,DPR);
// шкода від башти й навичок (прокляття +50%) і лікування
function hurt(e,d,c,crit){d=Math.max(1,Math.floor(d*K.dmgMul(e)));e.hp-=d;e.fl=.12;S.fx.push({k:'num',x:e.x,y:e.y-12,t:crit?.9:.7,v:crit?d+'!':d,c:crit?c:e.curse>0?'#d9a0ff':c,big:crit})}
function heal(h){const mx=val('hp'),r=Math.min(h,mx-S.hp);if(r>0)S.hp+=r;S.fx.push({k:'num',x:CX+rnd(-14,14),y:CY-40,t:.8,v:'+'+h,c:'#6fe07a'})}
const K=makeSkills(D.skills,{CX,CY,GY:CY+30,CS,en:()=>S.en,range:()=>val('range'),dmg:()=>val('dmg'),hurt,heal,aim:(a,f)=>{S.aim=a;S.fire=Math.max(S.fire||0,f)},shots:b=>S.sh.push(...b)},D);
function draw(){
  ctx.clearRect(0,0,W,H);
  ctx.drawImage(FIELD,0,0,W,H);
  // радіус дальності
  ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(200,60,60,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,val('range'),0,7);ctx.stroke();ctx.setLineDash([]);
  K.drawGround(ctx);
  // вороги й замок сортуємо за y (глибина)
  const GY=CY+30;
  const list=[...S.en.map(e=>[e.y+e.r,e]),[GY,null]].sort((p,q)=>p[0]-q[0]);
  for(const[,e]of list)e?K.drawMonster(ctx,e,S.t,drawMon):drawCastle(ctx,CX,GY,CS,S.t,S.aim??-1.57,S.fire||0);
  drawFog(ctx,S.t,W,H);
  for(const b of S.sh)if(!(b.del>0))drawBolt(ctx,b);
  K.drawTop(ctx);
  for(const c of S.coins){ctx.fillStyle='#ffc233';ctx.strokeStyle='#201a2c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,6,0,7);ctx.fill();ctx.stroke()}
  ctx.font='bold 15px Georgia,serif';ctx.textAlign='center';
  for(const f of S.fx)if(f.k==='num'){ctx.font=f.big?'bold 21px Georgia,serif':'bold 15px Georgia,serif';ctx.globalAlpha=Math.min(1,f.t*3);ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle=f.c||'#f0d8a8';ctx.strokeText(f.v,f.x,f.y-(.6-f.t)*40);ctx.fillText(f.v,f.x,f.y-(.6-f.t)*40);ctx.globalAlpha=1}
  if(false){ctx.fillStyle='rgba(20,10,30,.6)';ctx.fillRect(0,H/2-50,W,100);ctx.font='bold 44px sans-serif';ctx.lineWidth=7;ctx.strokeStyle='#201a2c';ctx.fillStyle='#ff6a6a';ctx.strokeText('ПОРАЗКА',CX,H/2);ctx.fillText('ПОРАЗКА',CX,H/2)}
}
function ui(){
  $('wave').textContent='Гл.'+(CHP+1)+' · Рівень '+LVL;$('gold').textContent=Math.floor(S.gold);$('soulsv').textContent=S.souls;
  K.cd.forEach((c,i)=>{const o=SK[i];if(!o)return;o.style.setProperty('--p',(c/K.cdMax[i]*100)+'%');o.textContent=c>0?Math.ceil(c):'';o.style.display=c>0?'':'none'});
  const mx=val('hp');$('hpfill').style.width=Math.max(0,S.hp/mx*100)+'%';$('hptext').textContent=Math.max(0,Math.ceil(S.hp))+' / '+mx;
}
// слоти навичок
const SK=[...document.querySelectorAll('.skills .sk')].map((el,i)=>{const s=K.SKILL[D.skills[i]];el.innerHTML=s?sic(s.id)+'<i class="cdo"></i>':ic('flame');el.classList.toggle('has',!!s);
  el.onclick=()=>{if(S.state==='play'&&!S.paused&&K.use(i)){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}};return el.querySelector('.cdo')});
const au=$('auto');const showAuto=()=>{au.textContent='АВТО: '+(D.auto?'ВКЛ':'ВИКЛ');au.classList.toggle('on',D.auto)};
au.onclick=()=>{D.auto=!D.auto;dirty=true;showAuto()};showAuto();
$('speed').onclick=()=>{S.speed=S.speed===1?2:1;$('speed').textContent='x'+S.speed};
S.hp=val('hp');startWave();
// меню (шестерня): пауза та завершення рівня
const open=id=>$(id).style.display='flex',close=id=>$(id).style.display='none';
$('gear').onclick=()=>open('menu');$('mclose').onclick=()=>close('menu');
$('mpause').onclick=()=>{S.paused=!S.paused;$('mpause').textContent=S.paused?'Продовжити':'Пауза';$('pz').style.display=S.paused?'block':'none';close('menu')};
$('mquit').onclick=()=>{close('menu');open('warn')};
$('wstay').onclick=()=>close('warn');
$('wleave').onclick=()=>{S.state='quit';location.href='level.html'};
$('rnext').onclick=()=>{location.href=`game.html?d=${NEXT.d}&c=${NEXT.c}&l=${NEXT.l}`};
$('rback').onclick=()=>{location.href='level.html'};
let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;for(let i=0;i<S.speed;i++)step(dt);draw();ui();requestAnimationFrame(loop)})(last);
