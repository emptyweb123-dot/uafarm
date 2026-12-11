// Головний екран: нічна готична сцена (місяць, скеля із замком, мертвий ліс, туман) + сторінки меню
import {STATS,TARGETS,GOLDUP,SOULUP,SOULCH,totalDone,load,save,val,cost,buy,maxed,level,maxLevel} from './save.js';
import {SKILLS,SKILL,SKILL_CD} from './skill-list.js';
import {sic} from './skill-icons.js';
import {drawCastle} from './castle.js';
import {CH_NAMES} from './monsters.js';
import {ic,applyIcons} from './icons.js';
const cv=document.getElementById('bg'),W=540,H=960,K=2;cv.width=W*K;cv.height=H*K;const cx=cv.getContext('2d');cx.scale(K,K);
let seed=11;const r=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function layer(fn){const c=document.createElement('canvas');c.width=W*K;c.height=H*K;const g=c.getContext('2d');g.scale(K,K);fn(g);return c}
const lg=(g,y0,y1,st)=>{const q=g.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
const ridge=(g,base,amp,f,ph,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+8;x+=8)g.lineTo(x,base-amp*(.5+.5*Math.sin(x/f+ph))-amp*.4*Math.abs(Math.sin(x/(f*.37)+ph*2))-r()*4);g.lineTo(W,H);g.fill()};
// задній план: небо, місяць, гори, скеля
const BACK=layer(g=>{g.fillStyle=lg(g,0,620,[[0,'#050409'],[.45,'#160d22'],[.8,'#3a0f1c'],[1,'#5a1a1e']]);g.fillRect(0,0,W,H);
  for(let i=0;i<120;i++){g.fillStyle=`rgba(230,220,255,${r()*.6})`;g.fillRect(r()*W,r()*420,1.2,1.2)}
  let q=g.createRadialGradient(390,200,40,390,200,260);q.addColorStop(0,'rgba(240,220,200,.35)');q.addColorStop(1,'rgba(120,40,60,0)');g.fillStyle=q;g.fillRect(0,0,W,520);
  q=g.createRadialGradient(370,180,6,390,200,72);q.addColorStop(0,'#fbf4e4');q.addColorStop(.8,'#d8cdb8');q.addColorStop(1,'#a89a88');g.fillStyle=q;g.beginPath();g.arc(390,200,70,0,7);g.fill();
  for(const[x,y,s]of[[370,185,12],[410,220,9],[400,175,6],[365,225,7],[425,195,5]]){g.fillStyle='rgba(120,100,90,.25)';g.beginPath();g.arc(x,y,s,0,7);g.fill()}
  for(let i=0;i<6;i++){const y=150+i*38,x=100+i*80+r()*80;g.save();g.translate(x,y);g.scale(1,.08);const c=g.createRadialGradient(0,0,10,0,0,190);c.addColorStop(0,'rgba(12,8,18,.75)');c.addColorStop(1,'rgba(12,8,18,0)');g.fillStyle=c;g.beginPath();g.arc(0,0,190,0,7);g.fill();g.restore()}
  ridge(g,560,150,70,1,'#1a1024');ridge(g,600,110,50,3,'#120a18');
  g.fillStyle=lg(g,500,620,[[0,'rgba(120,40,50,0)'],[1,'rgba(120,40,50,.25)']]);g.fillRect(0,500,W,120);
  // скеля під замком
  g.fillStyle=lg(g,540,800,[[0,'#2a2230'],[1,'#07050a']]);g.beginPath();g.moveTo(120,900);g.lineTo(170,700);g.lineTo(190,640);g.lineTo(215,600);g.lineTo(330,598);g.lineTo(350,640);g.lineTo(380,700);g.lineTo(430,900);g.fill();
  g.save();g.clip();for(let i=0;i<40;i++){const x=150+r()*260,y=600+r()*300;g.strokeStyle=r()<.5?'rgba(0,0,0,.6)':'rgba(150,150,200,.08)';g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*20-10,y+r()*20);g.stroke()}g.restore()});
// передній план: мертві дерева, огорожа, надгробки
const FRONT=layer(g=>{const tree=(x,y,a,len,w,d)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;g.strokeStyle='#050307';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();if(d>0)for(const k of[-1,1])tree(x2,y2,a+k*(.3+r()*.45),len*(.66+r()*.12),w*.66,d-1)};
  g.fillStyle=lg(g,760,H,[[0,'#0e0a12'],[1,'#030205']]);g.beginPath();g.moveTo(0,800);g.quadraticCurveTo(270,740,W,800);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  tree(40,900,-1.45,110,16,6);tree(510,880,-1.7,100,14,6);tree(110,850,-1.6,60,8,5);tree(455,840,-1.5,55,7,5);
  for(let x=150;x<400;x+=14){g.strokeStyle='#08060a';g.lineWidth=3;g.beginPath();g.moveTo(x,820+Math.abs(x-270)*.12);g.lineTo(x,790+Math.abs(x-270)*.12);g.stroke();g.fillStyle='#08060a';g.beginPath();g.moveTo(x-3,792+Math.abs(x-270)*.12);g.lineTo(x,782+Math.abs(x-270)*.12);g.lineTo(x+3,792+Math.abs(x-270)*.12);g.fill()}
  g.fillRect(150,798+14,250,3);
  for(const[x,y]of[[70,820],[480,830],[210,850],[330,860]]){g.fillStyle='#120e16';g.beginPath();g.moveTo(x-10,y);g.lineTo(x-10,y-20);g.quadraticCurveTo(x,y-32,x+10,y-20);g.lineTo(x+10,y);g.fill()}
  g.fillStyle=lg(g,700,H,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.85)']]);g.fillRect(0,700,W,H-700)});
function fog(t){for(let i=0;i<6;i++){const x=((i*190+t*(10+i*3))%(W+400))-200,y=560+i*50,q=cx.createRadialGradient(x,y,10,x,y,200);q.addColorStop(0,'rgba(160,140,170,.13)');q.addColorStop(1,'rgba(160,140,170,0)');cx.fillStyle=q;cx.beginPath();cx.ellipse(x,y,240,60,0,0,7);cx.fill()}}
const $=id=>document.getElementById(id);let page='home';
(function loop(n){if(page==='home'||n<100){const t=n/1000;cx.drawImage(BACK,0,0,W,H);drawCastle(cx,270,612,.78,t,-1.57+Math.sin(t*.7)*.5,0);fog(t);cx.drawImage(FRONT,0,0,W,H)}requestAnimationFrame(loop)})(0);
// ——— сторінки
const D=load();
$('best').textContent=totalDone(D);document.querySelector('.title h1').textContent=CH_NAMES[D.sel?.c||0];
const toast=$('toast');let tm;
const say=t=>{toast.textContent=t;toast.classList.add('show');clearTimeout(tm);tm=setTimeout(()=>toast.classList.remove('show'),1000)};
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>say('Скоро!'));
$('boss').onclick=()=>say('Боси — скоро!');
function castleLoop(){const c=$('tc');if(c&&page==='tower'){const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);drawCastle(x,c.width/2,c.height-18,c.height/440,performance.now()/1000,-1.57+Math.sin(performance.now()/1400)*.6,0)}requestAnimationFrame(castleLoop)}
requestAnimationFrame(castleLoop);
function bar(){$('souls').textContent=D.souls;$('gold').textContent=D.gold;$('gems').textContent=D.gems}
function upBtn(st){const c=cost(D,st.id),mx=maxed(D,st.id),can=!mx&&D[st.cur]>=c,v=val(D,st.id);
  return `<button class="upb" data-up="${st.id}" ${can?'':'disabled'}>${ic(st.icon)}<span>${st.name} <i>${level(D,st.id)}/${maxLevel(st.id)}</i><small>${mx?st.fmt(v)+' (максимум)':st.fmt(v)+' → '+st.fmt(Math.round((v+st.step)*1000)/1000)}</small></span><em>${mx?'MAX':ic(st.cur==='souls'?'soul':'coin')+c}</em></button>`}
function pages(){bar();
  const st=[...STATS,TARGETS].map(s=>[s.icon,s.name,s.fmt(val(D,s.id))]);
  $('p-tower').innerHTML=`<div class="panel"><h2>Замок</h2><div class="tcard"><canvas id="tc" width="360" height="460"></canvas><div class="stats">${st.map(a=>`<div><span>${ic(a[0])}${a[1]}</span><b>${a[2]}</b></div>`).join('')}</div></div></div><div class="panel"><h2>Покращення</h2>${[...STATS,TARGETS].map(upBtn).join('')}</div>`;
  $('p-up').innerHTML=`<div class="panel"><h2>Темні дари</h2>${[GOLDUP,SOULUP,SOULCH].map(upBtn).join('')}</div>`;
  skillsPage();
  $('p-shop').innerHTML=`<div class="panel"><h2>Магазин</h2><div class="empty">Скоро</div></div>`;
  document.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{if(buy(D,b.dataset.up))pages()})}
// Навички: 5 слотів (тап по слоту — зняти), список усіх навичок (тап — поставити в перший вільний слот / зняти)
function skillsPage(){const eq=D.skills;
  $('p-skills').innerHTML=`<div class="panel"><h2>Навички в бою</h2><div class="srow">${eq.map((id,i)=>`<div class="sslot${id?' has':''}" data-sl="${i}">${id?sic(id):ic('flame')}</div>`).join('')}</div><p class="shint">Перезарядка кожної навички — ${SKILL_CD} с</p></div>
  <div class="panel"><h2>Усі навички</h2>${SKILLS.map(s=>{const on=eq.includes(s.id);return `<button class="skc${on?' on':''}" data-sk="${s.id}">${sic(s.id)}<span><b>${s.name}</b><small>${s.desc}</small></span><em>${on?'Зняти':'Взяти'}</em></button>`}).join('')}</div>`;
  document.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sl;if(eq[i]){eq[i]=null;save(D);skillsPage()}});
  document.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const id=b.dataset.sk,i=eq.indexOf(id);
    if(i>=0)eq[i]=null;else{const f=eq.indexOf(null);if(f<0)return say('Усі слоти зайняті — зніміть навичку');eq[f]=id}save(D);skillsPage()})}
const show=n=>{page=n;document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+n));document.querySelectorAll('.nav [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===n))};
document.querySelectorAll('.nav [data-p]').forEach(b=>b.onclick=()=>show(b.dataset.p));
applyIcons();pages();
