// Головний екран: малюємо пейзаж (небо, гори, село, луг, ялини) і вішаємо заглушки «Скоро»
const cv=document.getElementById('bg'),g=cv.getContext('2d'),W=540,H=960;
let seed=11;const r=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const lg=(y0,y1,st)=>{const q=g.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
g.fillStyle=lg(0,520,[[0,'#2c4a86'],[.5,'#6f93cf'],[1,'#c7d4e8']]);g.fillRect(0,0,W,H);
for(const[base,amp,col,ph]of[[470,110,'#6d7fa8',1],[520,80,'#566b94',3]]){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+10;x+=10)g.lineTo(x,base-amp*(.5+.5*Math.sin(x/90+ph))-amp*.3*Math.abs(Math.sin(x/37+ph)));g.lineTo(W,H);g.fill()}
g.fillStyle='rgba(200,215,235,.35)';g.fillRect(0,440,W,90);
g.fillStyle=lg(500,H,[[0,'#a7b255'],[.35,'#6f8f3a'],[1,'#233316']]);g.beginPath();g.moveTo(0,560);g.quadraticCurveTo(200,500,W,540);g.lineTo(W,H);g.lineTo(0,H);g.fill();
// стежка
g.fillStyle='#b99a70';g.beginPath();g.moveTo(220,555);g.quadraticCurveTo(330,580,300,640);g.quadraticCurveTo(250,720,330,800);g.lineTo(240,800);g.quadraticCurveTo(170,720,210,650);g.quadraticCurveTo(230,600,200,560);g.fill();
// хатинки
function house(x,y,w,h,roof){g.fillStyle='#e8d3a0';g.fillRect(x,y,w,h);g.fillStyle='rgba(60,40,20,.25)';g.fillRect(x+w*.6,y,w*.4,h);g.fillStyle=roof;g.beginPath();g.moveTo(x-8,y);g.lineTo(x+w/2,y-h*.7);g.lineTo(x+w+8,y);g.fill();g.fillStyle='#6a4a30';g.fillRect(x+w*.2,y+h*.4,w*.18,h*.6)}
house(40,590,110,80,'#a4412f');house(130,610,80,60,'#8e3a2c');house(380,560,40,50,'#b04a36');
// ялини
function pine(x,y,s,c){g.fillStyle='#2a1c10';g.fillRect(x-4*s,y,8*s,22*s);for(let i=0;i<4;i++){g.fillStyle=i%2?c:'#1d4630';g.beginPath();g.moveTo(x,y-70*s+i*20*s);g.lineTo(x+(22+i*7)*s,y-10*s+i*8*s);g.lineTo(x-(22+i*7)*s,y-10*s+i*8*s);g.fill()}}
for(let i=0;i<14;i++)pine(r()<.5?r()*130:420+r()*130,640+r()*260,.7+r()*.9,'#2b5e3a');
// трава та переднє затемнення
for(let i=0;i<160;i++){const x=r()*W,y=620+r()*340;g.strokeStyle='rgba(30,50,15,.5)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y-12);g.stroke()}
g.fillStyle=lg(700,H,[[0,'rgba(10,8,12,0)'],[1,'rgba(10,8,12,.8)']]);g.fillRect(0,700,W,H-700);
g.fillStyle=lg(0,160,[[0,'rgba(10,10,30,.55)'],[1,'rgba(10,10,30,0)']]);g.fillRect(0,0,W,160);
import {STATS,TARGETS,GOLDUP,SOULUP,SOULCH,totalDone,load,val,cost,buy,maxed,level,maxLevel} from './save.js';
const D=load(),$=id=>document.getElementById(id);
$('best').textContent=totalDone(D);
const toast=$('toast');let tm;
const say=t=>{toast.textContent=t;toast.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>toast.classList.remove('show'),1000)};
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>say('Скоро!'));
$('boss').onclick=()=>say('Боси — скоро!');
import {drawCastle} from './castle.js';
function castleLoop(){const c=$('tc');if(c&&$('p-tower').classList.contains('on')){const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);drawCastle(x,c.width/2,c.height-16,c.height/400,performance.now()/1000)}requestAnimationFrame(castleLoop)}
requestAnimationFrame(castleLoop);
function bar(){$('souls').textContent=D.souls;$('gold').textContent=D.gold;$('gems').textContent=D.gems}
function upBtn(st){const c=cost(D,st.id),mx=maxed(D,st.id),can=!mx&&D[st.cur]>=c,cur=st.cur==='souls'?'👻':'🪙',v=val(D,st.id);
  return `<button class="upb" data-up="${st.id}" ${can?'':'disabled'}><span>${st.icon} ${st.name} <i>${level(D,st.id)}/${maxLevel(st.id)}</i><small>${mx?st.fmt(v)+' (максимум)':st.fmt(v)+' → '+st.fmt(Math.round((v+st.step)*1000)/1000)}</small></span><em>${mx?'MAX':cur+' '+c}</em></button>`}
function pages(){bar();
  const st=[...STATS.map(s=>[s.name,s.fmt(val(D,s.id))]),[TARGETS.name,val(D,'targets')]];
  $('p-tower').innerHTML=`<div class="panel"><div class="tcard"><canvas id="tc" width="200" height="260"></canvas><div class="stats">${st.map(a=>`<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join('')}</div></div></div><div class="panel"><h2>Покращення</h2>${[...STATS,TARGETS].map(upBtn).join('')}</div>`;
  $('p-up').innerHTML=`<div class="panel"><h2>Покращення</h2>${[GOLDUP,SOULUP,SOULCH].map(upBtn).join('')}</div>`;
  $('p-skills').innerHTML=`<div class="panel"><h2>Навички</h2><div class="srow">${'<div class="sslot">＋</div>'.repeat(5)}</div></div><div class="panel"><h2>Доступні навички</h2><div class="empty">Поки немає навичок</div></div>`;
  $('p-shop').innerHTML=`<div class="panel"><div class="empty">Магазин — скоро</div></div>`;
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{if(buy(D,b.dataset.up))pages()})}
const show=n=>{document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+n));document.querySelectorAll('.nav [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===n))};
document.querySelectorAll('.nav [data-p]').forEach(b=>b.onclick=()=>show(b.dataset.p));
pages();
