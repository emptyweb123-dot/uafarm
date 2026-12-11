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
import {STATS,TARGETS,GOLDUP,SOULUP,load,val,cost,buy} from './save.js';
const D=load(),$=id=>document.getElementById(id);
let best=1;try{best=+localStorage.getItem('td_best')||1}catch(e){}
$('best').textContent=best;
const toast=$('toast');let tm;
const say=t=>{toast.textContent=t;toast.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>toast.classList.remove('show'),1000)};
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>say('Скоро!'));
$('boss').onclick=()=>say('Боси — скоро!');
// мальована башта для картки
function towerImg(c){const x=c.getContext('2d'),w=c.width,h=c.height;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(w/2+6,h*.86,w*.3,h*.07,0,0,7);x.fill();
  x.strokeStyle='#201a2c';x.lineWidth=5;const gr=x.createLinearGradient(w*.25,0,w*.75,0);gr.addColorStop(0,'#8c8ca6');gr.addColorStop(1,'#4b4b5e');x.fillStyle=gr;
  x.beginPath();x.roundRect(w*.25,h*.32,w*.5,h*.54,8);x.fill();x.stroke();
  x.fillStyle='#6d6d86';for(let i=0;i<3;i++){x.beginPath();x.roundRect(w*.22+i*w*.2,h*.2,w*.16,h*.16,4);x.fill();x.stroke()}
  x.fillStyle='#201a2c';x.beginPath();x.roundRect(w*.44,h*.5,w*.12,h*.18,w*.06);x.fill();
  x.fillStyle='#ffc233';x.beginPath();x.arc(w/2,h*.16,w*.07,0,7);x.fill();x.stroke();
  x.fillStyle='#c94a3a';x.beginPath();x.moveTo(w/2,h*.02);x.lineTo(w*.64,h*.11);x.lineTo(w/2,h*.15);x.fill();x.stroke()}
function bar(){$('souls').textContent=D.souls;$('gold').textContent=D.gold;$('gems').textContent=D.gems}
function upBtn(st,k){const c=cost(D,st.id),can=D.gold>=c;return `<button class="upb" data-up="${st.id}" ${can?'':'disabled'}><span>${st.icon} ${st.name}<small>${st.fmt(val(D,st.id))} → ${st.fmt(val(D,st.id)+st.step)}</small></span><em>🪙 ${c}</em></button>`}
function pages(){bar();
  const st=[...STATS.map(s=>[s.name,s.fmt(val(D,s.id))]),[TARGETS.name,val(D,'targets')]];
  $('p-tower').innerHTML=`<div class="panel"><div class="tcard"><canvas id="tc" width="170" height="220"></canvas><div class="stats">${st.map(a=>`<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join('')}</div></div></div><div class="panel"><h2>Покращення</h2>${STATS.map(upBtn).join('')}</div>`;
  towerImg($('tc'));
  $('p-up').innerHTML=`<div class="panel"><h2>Покращення</h2>${[TARGETS,GOLDUP,SOULUP].map(upBtn).join('')}</div>`;
  $('p-skills').innerHTML=`<div class="panel"><h2>Навички</h2><div class="srow">${'<div class="sslot">＋</div>'.repeat(5)}</div></div><div class="panel"><h2>Доступні навички</h2><div class="empty">Поки немає навичок</div></div>`;
  $('p-shop').innerHTML=`<div class="panel"><div class="empty">Магазин — скоро</div></div>`;
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{if(buy(D,b.dataset.up))pages()})}
const show=n=>{document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+n));document.querySelectorAll('.nav [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===n))};
document.querySelectorAll('.nav [data-p]').forEach(b=>b.onclick=()=>show(b.dataset.p));
pages();
