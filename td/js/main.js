// Оборона башти: дуже простий прототип (башта в центрі, вороги йдуть з усіх боків)
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,CX=W/2,CY=H/2;
import {load,save,val as pv,fixSel,nextOf} from './save.js';
import {mon,isBoss,num,PER} from './monsters.js';
import {drawCastle} from './castle.js';
const D=load();let dirty=false;setInterval(()=>{if(dirty){save(D);dirty=false}},1000);addEventListener('pagehide',()=>save(D));
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const val=id=>pv(D,id);
const q=new URLSearchParams(location.search),SEL=q.has('d')?fixSel(D,q.get('d'),q.get('c'),q.get('l')):fixSel(D,D.sel.d,D.sel.c,D.sel.l);
const DF=SEL.d,CHP=SEL.c,LVL=SEL.l,N=num(CHP,LVL);D.sel=SEL;dirty=true;
const S={state:'play',paused:false,gold:0,souls:0,hp:100,wave:N,left:0,spawnT:1,en:[],sh:[],fx:[],coins:[],cd:0,speed:1,over:0,t:0};
function startWave(){S.left=mon(N,false,DF).count;S.spawnT=1}
function spawn(){const a=Math.random()*Math.PI*2,boss=S.left===1&&isBoss(LVL),m=mon(N,boss,DF),hp=m.hp;
  S.en.push({x:CX+Math.cos(a)*(W*.75),y:CY+Math.sin(a)*(H*.75),hp,max:hp,sp:boss?m.speed:rnd(.8,1.2)*m.speed,r:boss?22:11,boss,ph:Math.random()*6,fl:0,g:m.gold,dps:m.dps})}
function nearest(n){const R=val('range');return S.en.map(e=>[Math.hypot(e.x-CX,e.y-CY),e]).filter(([d,e])=>d<=R+e.r).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}
function step(dt){
  if(S.state!=='play'||S.paused)return;S.t+=dt;
  if(S.left>0){S.spawnT-=dt;if(S.spawnT<=0){spawn();S.left--;S.spawnT=Math.max(.25,1.1-N*.01)}}
  else if(!S.en.length&&!S.coins.length)finish(true);
  S.cd-=dt;const tgs=nearest(pv(D,'targets'));
  if(tgs.length&&S.cd<=0){S.cd=1/val('rate');for(const tg of tgs)S.sh.push({x:CX,y:CY-60,tg,v:520});S.fx.push({k:'muz',t:.12})}
  for(const b of S.sh){if(!b.tg||b.tg.hp<=0){b.dead=1;continue}const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=Math.hypot(dx,dy),m=b.v*dt;
    if(d<=m+b.tg.r){b.dead=1;b.tg.hp-=val('dmg');b.tg.fl=.1;S.fx.push({k:'num',x:b.tg.x,y:b.tg.y-10,t:.6,v:Math.round(val('dmg'))})}else{b.x+=dx/d*m;b.y+=dy/d*m}}
  S.sh=S.sh.filter(b=>!b.dead);
  for(const e of S.en){if(e.hp<=0)continue;e.fl-=dt;const dx=CX-e.x,dy=CY-e.y,d=Math.hypot(dx,dy);
    if(d>34+e.r){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;e.ph+=dt*8}
    else{S.hp-=e.dps*dt/(1+pv(D,'def')*.1);e.ph+=dt*14}}
  for(const e of S.en)if(e.hp<=0){if(Math.random()<val('soulch')/100){const m=val('souls')/100,n=Math.floor(m)+(Math.random()<m%1?1:0);S.souls+=n;S.fx.push({k:'num',x:e.x,y:e.y-20,t:1.2,v:'👻+'+n})}
   for(let i=0;i<(e.boss?8:2);i++)S.coins.push({x:e.x+rnd(-8,8),y:e.y+rnd(-8,8),v:Math.max(1,Math.round(e.g/(e.boss?8:2))),t:0})}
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
  if(win){D.gold+=S.gold;D.souls+=S.souls;D.prog[DF][CHP]=Math.max(D.prog[DF][CHP],LVL);D.sel=NEXT||SEL;save(D);dirty=false}
  $('res').className='modal '+(win?'win':'lose');$('res').style.display='flex';
  $('rtitle').textContent=win?'Перемога!':'Поразка';
  $('rbody').innerHTML=win?`<div class="rw"><span>🪙 Золото</span><b>+${S.gold}</b></div><div class="rw"><span>👻 Душі</span><b>+${S.souls}</b></div>`:'<p class="lose-t">Покращ башту та навички</p>';
  $('rnext').style.display=win&&NEXT?'':'none'}
function drawMon(e){const b=Math.sin(e.ph)*2,r=e.r,x=e.x,y=e.y+b,hit=e.fl>0,body=e.boss?['#c27af0','#7a2fb0','#3d1660']:['#ff8f6a','#d24a36','#7a1f22'];
  ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(x,e.y+r*.85,r*1.05,r*.4,0,0,7);ctx.fill();
  ctx.strokeStyle='#1d1626';ctx.lineWidth=3;ctx.lineJoin='round';
  ctx.fillStyle=body[2];for(const d of[-1,1]){ctx.beginPath();ctx.ellipse(x+d*r*.45,e.y+r*.75+Math.sin(e.ph*2+d)*1.5,r*.28,r*.2,0,0,7);ctx.fill();ctx.stroke()}
  ctx.fillStyle=e.boss?'#efe6c8':body[1];for(const d of[-1,1]){ctx.beginPath();if(e.boss){ctx.moveTo(x+d*r*.45,y-r*.7);ctx.quadraticCurveTo(x+d*r*1.1,y-r*1.3,x+d*r*.95,y-r*1.7);ctx.quadraticCurveTo(x+d*r*.7,y-r*1.1,x+d*r*.1,y-r*.8)}else{ctx.moveTo(x+d*r*.7,y-r*.4);ctx.lineTo(x+d*r*1.4,y-r*.9);ctx.lineTo(x+d*r*.8,y+r*.1)}ctx.closePath();ctx.fill();ctx.stroke()}
  const g=ctx.createRadialGradient(x-r*.35,y-r*.45,r*.1,x,y,r*1.1);g.addColorStop(0,hit?'#fff':body[0]);g.addColorStop(.55,hit?'#fff':body[1]);g.addColorStop(1,hit?'#fff':body[2]);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();
  for(const d of[-1,1]){ctx.fillStyle='#fff7d0';ctx.beginPath();ctx.ellipse(x+d*r*.38,y-r*.15,r*.26,r*.32,0,0,7);ctx.fill();ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#2a0d10';ctx.beginPath();ctx.arc(x+d*r*.34,y-r*.08,r*.12,0,7);ctx.fill()}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x-r*.35,y+r*.3);ctx.lineTo(x-r*.2,y+r*.55);ctx.lineTo(x-r*.05,y+r*.3);ctx.moveTo(x+r*.05,y+r*.3);ctx.lineTo(x+r*.2,y+r*.55);ctx.lineTo(x+r*.35,y+r*.3);ctx.fill();
  if(e.hp<e.max){const w=r*2.2,yy=y-r-(e.boss?30:14);ctx.fillStyle='#1d1626';ctx.fillRect(x-w/2-2,yy-2,w+4,8);ctx.fillStyle='#e84c4c';ctx.fillRect(x-w/2,yy,w*e.hp/e.max,4)}}
function draw(){
  ctx.clearRect(0,0,W,H);
  const g=ctx.createRadialGradient(CX,CY,40,CX,CY,W*.8);g.addColorStop(0,'#5f9a4a');g.addColorStop(1,'#254a28');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){const a=i*2.399,r=60+(i*37%330);ctx.fillStyle='rgba(20,60,20,.5)';ctx.beginPath();ctx.arc(CX+Math.cos(a)*r*1.2,CY+Math.sin(a)*r*1.35,3+i%4,0,7);ctx.fill()}
  // дерева по краях поля та стежка до воріт
  for(const[tx,ty,ts]of[[30,40,1.1],[500,60,1],[20,200,.9],[520,250,1.1],[40,420,1],[505,470,.9],[25,560,1.1],[510,590,1],[250,18,.9],[120,12,.8],[400,14,.9],[270,610,1],[140,604,.8],[390,606,.9]]){
    ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(tx+6,ty+24*ts,26*ts,9*ts,0,0,7);ctx.fill();ctx.fillStyle='#4a2f1a';ctx.fillRect(tx-4*ts,ty+6*ts,8*ts,18*ts);
    for(const[dx,dy,rr]of[[-10,6,17],[10,6,17],[0,-8,20]]){const g=ctx.createRadialGradient(tx+dx*ts-4,ty+dy*ts-6,2,tx+dx*ts,ty+dy*ts,rr*ts);g.addColorStop(0,'#8fd45a');g.addColorStop(.6,'#3f8a3a');g.addColorStop(1,'#1f5a2e');ctx.fillStyle=g;ctx.strokeStyle='#14301c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(tx+dx*ts,ty+dy*ts,rr*ts,0,7);ctx.fill();ctx.stroke()}}
  // радіус дальності
  ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,val('range'),0,7);ctx.stroke();ctx.setLineDash([]);
  // вороги й замок сортуємо за y (глибина)
  const GY=CY+44;
  const list=[...S.en.map(e=>[e.y+e.r,e]),[GY,null]].sort((p,q)=>p[0]-q[0]);
  for(const[,e]of list)e?drawMon(e):drawCastle(ctx,CX,GY,.56,S.t);
  for(const b of S.sh){ctx.fillStyle='#ffe066';ctx.strokeStyle='#201a2c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,5,0,7);ctx.fill();ctx.stroke()}
  for(const c of S.coins){ctx.fillStyle='#ffc233';ctx.strokeStyle='#201a2c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,6,0,7);ctx.fill();ctx.stroke()}
  ctx.font='bold 18px sans-serif';ctx.textAlign='center';
  for(const f of S.fx)if(f.k==='num'){ctx.globalAlpha=Math.min(1,f.t*3);ctx.lineWidth=4;ctx.strokeStyle='#201a2c';ctx.fillStyle='#fff';ctx.strokeText(f.v,f.x,f.y-(.6-f.t)*40);ctx.fillText(f.v,f.x,f.y-(.6-f.t)*40);ctx.globalAlpha=1}
  if(false){ctx.fillStyle='rgba(20,10,30,.6)';ctx.fillRect(0,H/2-50,W,100);ctx.font='bold 44px sans-serif';ctx.lineWidth=7;ctx.strokeStyle='#201a2c';ctx.fillStyle='#ff6a6a';ctx.strokeText('ПОРАЗКА',CX,H/2);ctx.fillText('ПОРАЗКА',CX,H/2)}
}
function ui(){
  $('wave').textContent='Гл.'+(CHP+1)+' · Рівень '+LVL;$('gold').textContent='🪙 '+Math.floor(S.gold)+'  👻 '+S.souls;
  const mx=val('hp');$('hpfill').style.width=Math.max(0,S.hp/mx*100)+'%';$('hptext').textContent=Math.max(0,Math.ceil(S.hp))+' / '+mx;
}
const au=$('auto');const showAuto=()=>{au.textContent='АВТО: '+(D.auto?'ВКЛ':'ВИКЛ');au.classList.toggle('on',D.auto)};
au.onclick=()=>{D.auto=!D.auto;dirty=true;showAuto()};showAuto();
$('speed').onclick=()=>{S.speed=S.speed===1?2:1;$('speed').textContent='x'+S.speed};
S.hp=val('hp');startWave();
// меню (шестерня): пауза та завершення рівня
const open=id=>$(id).style.display='flex',close=id=>$(id).style.display='none';
$('gear').onclick=()=>open('menu');$('mclose').onclick=()=>close('menu');
$('mpause').onclick=()=>{S.paused=!S.paused;$('mpause').textContent=S.paused?'▶ Продовжити':'⏸ Пауза';$('pz').style.display=S.paused?'block':'none';close('menu')};
$('mquit').onclick=()=>{close('menu');open('warn')};
$('wstay').onclick=()=>close('warn');
$('wleave').onclick=()=>{S.state='quit';location.href='level.html'};
$('rnext').onclick=()=>{location.href=`game.html?d=${NEXT.d}&c=${NEXT.c}&l=${NEXT.l}`};
$('rback').onclick=()=>{location.href='level.html'};
let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;for(let i=0;i<S.speed;i++)step(dt);draw();ui();requestAnimationFrame(loop)})(last);
