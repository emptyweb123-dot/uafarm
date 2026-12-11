// Оборона башти: дуже простий прототип (башта в центрі, вороги йдуть з усіх боків)
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,CX=W/2,CY=H/2;
import {load,save,val as pv} from './save.js';
const D=load();let dirty=false;setInterval(()=>{if(dirty){save(D);dirty=false}},1000);addEventListener('pagehide',()=>save(D));
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const UP=[
  {id:'dmg',name:'Шкода',base:pv(D,'dmg'),step:3,cost:20,grow:1.35,lvl:0},
  {id:'rate',name:'Швидкість',base:pv(D,'rate'),step:.15,cost:25,grow:1.4,lvl:0},
  {id:'range',name:'Дальність',base:pv(D,'range'),step:12,cost:30,grow:1.4,lvl:0},
  {id:'hp',name:'Здоров\'я',base:pv(D,'hp'),step:10,cost:20,grow:1.35,lvl:0}
];
const val=id=>{const u=UP.find(x=>x.id===id);return u.base+u.step*u.lvl};
const cost=u=>Math.floor(u.cost*Math.pow(u.grow,u.lvl));
const S={gold:0,hp:100,wave:1,left:0,spawnT:1,en:[],sh:[],fx:[],coins:[],cd:0,speed:1,over:0,t:0};
function startWave(){S.left=4+S.wave*2;S.spawnT=1}
function spawn(){const a=Math.random()*Math.PI*2,boss=S.left===1&&S.wave%5===0,hp=(12+S.wave*6)*(boss?8:1);
  S.en.push({x:CX+Math.cos(a)*(W*.75),y:CY+Math.sin(a)*(H*.75),hp,max:hp,sp:(boss?30:rnd(28,42)+S.wave*1),r:boss?22:11,boss,ph:Math.random()*6,fl:0,g:boss?40:4+(S.wave>>1)})}
function nearest(n){const R=val('range');return S.en.map(e=>[Math.hypot(e.x-CX,e.y-CY),e]).filter(([d,e])=>d<=R+e.r).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}
function step(dt){
  S.t+=dt;if(S.over>0){S.over-=dt;if(S.over<=0)reset();return}
  if(S.left>0){S.spawnT-=dt;if(S.spawnT<=0){spawn();S.left--;S.spawnT=Math.max(.3,1.1-S.wave*.03)}}
  else if(!S.en.length){S.wave++;try{localStorage.setItem('td_best',Math.max(+localStorage.getItem('td_best')||1,S.wave-1))}catch(e){}S.hp=Math.min(val('hp'),S.hp+val('hp')*.25);startWave()}
  S.cd-=dt;const tgs=nearest(pv(D,'targets'));
  if(tgs.length&&S.cd<=0){S.cd=1/val('rate');for(const tg of tgs)S.sh.push({x:CX,y:CY-18,tg,v:520});S.fx.push({k:'muz',t:.12})}
  for(const b of S.sh){if(!b.tg||b.tg.hp<=0){b.dead=1;continue}const dx=b.tg.x-b.x,dy=b.tg.y-b.y,d=Math.hypot(dx,dy),m=b.v*dt;
    if(d<=m+b.tg.r){b.dead=1;b.tg.hp-=val('dmg');b.tg.fl=.1;S.fx.push({k:'num',x:b.tg.x,y:b.tg.y-10,t:.6,v:Math.round(val('dmg'))})}else{b.x+=dx/d*m;b.y+=dy/d*m}}
  S.sh=S.sh.filter(b=>!b.dead);
  for(const e of S.en){if(e.hp<=0)continue;e.fl-=dt;const dx=CX-e.x,dy=CY-e.y,d=Math.hypot(dx,dy);
    if(d>34+e.r){e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt;e.ph+=dt*8}
    else{S.hp-=(e.boss?4:1)*dt/(1+pv(D,'def')*.1);e.ph+=dt*14}}
  for(const e of S.en)if(e.hp<=0)for(let i=0;i<(e.boss?8:2);i++)S.coins.push({x:e.x+rnd(-8,8),y:e.y+rnd(-8,8),v:Math.max(1,Math.round(e.g/(e.boss?8:2))),t:0});
  S.en=S.en.filter(e=>e.hp>0);
  for(const c of S.coins){c.t+=dt;if(c.t>.35){const dx=CX-c.x,dy=CY-c.y,d=Math.hypot(dx,dy),m=420*dt;if(d<=m+10){c.dead=1;S.gold+=c.v;D.gold+=c.v;dirty=true}else{c.x+=dx/d*m;c.y+=dy/d*m}}}
  S.coins=S.coins.filter(c=>!c.dead);
  for(const f of S.fx)f.t-=dt;S.fx=S.fx.filter(f=>f.t>0);
  if(S.hp<=0){S.over=2}
}
function reset(){S.hp=val('hp');S.en=[];S.sh=[];S.coins=[];S.wave=Math.max(1,S.wave-1);startWave()}
function draw(){
  ctx.clearRect(0,0,W,H);
  const g=ctx.createRadialGradient(CX,CY,40,CX,CY,W*.8);g.addColorStop(0,'#5f9a4a');g.addColorStop(1,'#254a28');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){const a=i*2.399,r=60+(i*37%330);ctx.fillStyle='rgba(20,60,20,.5)';ctx.beginPath();ctx.arc(CX+Math.cos(a)*r*1.2,CY+Math.sin(a)*r*1.35,3+i%4,0,7);ctx.fill()}
  // радіус дальності
  ctx.setLineDash([10,8]);ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(CX,CY,val('range'),0,7);ctx.stroke();ctx.setLineDash([]);
  // башта
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(CX+6,CY+26,40,16,0,0,7);ctx.fill();
  ctx.fillStyle='#4b4b5e';ctx.strokeStyle='#201a2c';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(CX-28,CY-26,56,52,8);ctx.fill();ctx.stroke();
  ctx.fillStyle='#6d6d86';for(let i=-1;i<=1;i++){ctx.beginPath();ctx.roundRect(CX-28+i*21+10,CY-36,14,14,3);ctx.fill();ctx.stroke()}
  ctx.fillStyle='#ffc233';ctx.beginPath();ctx.arc(CX,CY,10,0,7);ctx.fill();ctx.stroke();
  // вороги (за y для глибини)
  for(const e of [...S.en].sort((a,b)=>a.y-b.y)){const b=Math.sin(e.ph)*2;
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(e.x,e.y+e.r*.8,e.r,e.r*.4,0,0,7);ctx.fill();
    ctx.fillStyle=e.fl>0?'#fff':(e.boss?'#8e3fbf':'#c94a3a');ctx.strokeStyle='#201a2c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y+b,e.r,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(e.x-e.r*.3,e.y+b-e.r*.2,e.r*.22,0,7);ctx.arc(e.x+e.r*.3,e.y+b-e.r*.2,e.r*.22,0,7);ctx.fill();
    if(e.hp<e.max){ctx.fillStyle='#201a2c';ctx.fillRect(e.x-e.r,e.y-e.r-9,e.r*2,5);ctx.fillStyle='#e84c4c';ctx.fillRect(e.x-e.r,e.y-e.r-9,e.r*2*e.hp/e.max,5)}}
  for(const b of S.sh){ctx.fillStyle='#ffe066';ctx.strokeStyle='#201a2c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,5,0,7);ctx.fill();ctx.stroke()}
  for(const c of S.coins){ctx.fillStyle='#ffc233';ctx.strokeStyle='#201a2c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,6,0,7);ctx.fill();ctx.stroke()}
  ctx.font='bold 18px sans-serif';ctx.textAlign='center';
  for(const f of S.fx)if(f.k==='num'){ctx.globalAlpha=Math.min(1,f.t*3);ctx.lineWidth=4;ctx.strokeStyle='#201a2c';ctx.fillStyle='#fff';ctx.strokeText(f.v,f.x,f.y-(.6-f.t)*40);ctx.fillText(f.v,f.x,f.y-(.6-f.t)*40);ctx.globalAlpha=1}
  if(S.over>0){ctx.fillStyle='rgba(20,10,30,.6)';ctx.fillRect(0,H/2-50,W,100);ctx.font='bold 44px sans-serif';ctx.lineWidth=7;ctx.strokeStyle='#201a2c';ctx.fillStyle='#ff6a6a';ctx.strokeText('ПОРАЗКА',CX,H/2);ctx.fillText('ПОРАЗКА',CX,H/2)}
}
function ui(){
  $('wave').textContent='Хвиля '+S.wave;$('gold').textContent='🪙 '+Math.floor(S.gold);
  const mx=val('hp');$('hpfill').style.width=Math.max(0,S.hp/mx*100)+'%';$('hptext').textContent=Math.max(0,Math.ceil(S.hp))+' / '+mx;
  for(const u of UP){const b=$('up_'+u.id);b.disabled=S.gold<cost(u);b.innerHTML=`${u.name} (${u.lvl+1})<small>${u.id==='rate'?val(u.id).toFixed(2):val(u.id)} · 🪙 ${cost(u)}</small>`}
}
$('ups').innerHTML=UP.map(u=>`<button class="up" id="up_${u.id}"></button>`).join('');
for(const u of UP)$('up_'+u.id).onclick=()=>{const c=cost(u);if(S.gold<c)return;S.gold-=c;u.lvl++;if(u.id==='hp')S.hp+=u.step;ui()};
$('speed').onclick=()=>{S.speed=S.speed===1?2:1;$('speed').textContent='x'+S.speed};
S.hp=val('hp');startWave();
let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;for(let i=0;i<S.speed;i++)step(dt);draw();ui();requestAnimationFrame(loop)})(last);
