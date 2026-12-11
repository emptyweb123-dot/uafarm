// Похмуре поле бою (статичний буфер), туман, монстри в готичному стилі, вогняні снаряди
export function buildField(W,H,k=1){const c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d');g.scale(k,k);let seed=21;const r=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  let q=g.createRadialGradient(W/2,H/2,30,W/2,H/2,W*.85);q.addColorStop(0,'#3e4636');q.addColorStop(.6,'#262b22');q.addColorStop(1,'#0d0f0b');g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<900;i++){const x=r()*W,y=r()*H;g.strokeStyle=`rgba(${r()<.5?'90,100,60':'40,45,30'},${.25+r()*.3})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+r()*4-2,y-3-r()*5);g.stroke()}
  for(let i=0;i<60;i++){g.fillStyle=`rgba(20,16,14,${.06+r()*.08})`;g.beginPath();g.ellipse(r()*W,r()*H,6+r()*18,3+r()*8,r()*3,0,7);g.fill()}
  // кам'яна доріжка до воріт
  for(let i=0;i<34;i++){const y=H/2+70+i*6,x=W/2+Math.sin(i*.5)*6+(r()-.5)*36,s=3+r()*3.5;q=g.createLinearGradient(x-s,y-s,x+s,y+s);q.addColorStop(0,'#6a6474');q.addColorStop(1,'#1e1b22');g.fillStyle=q;g.beginPath();g.ellipse(x,y,s*1.4,s*.7,0,0,7);g.fill()}
  // надгробки, кістки
  for(let i=0;i<14;i++){const a=r()*7,d=170+r()*120,x=W/2+Math.cos(a)*d*1.1,y=H/2+Math.sin(a)*d*1.2;g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(x+5,y+3,12,4,0,0,7);g.fill();
    q=g.createLinearGradient(x-8,0,x+8,0);q.addColorStop(0,'#77727e');q.addColorStop(1,'#26232b');g.fillStyle=q;g.beginPath();g.moveTo(x-8,y);g.lineTo(x-8,y-14);g.quadraticCurveTo(x,y-24,x+8,y-14);g.lineTo(x+8,y);g.closePath();g.fill();g.strokeStyle='#08060a';g.lineWidth=1;g.stroke();g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-.8,y-17,1.6,8);g.fillRect(x-3.5,y-14,7,1.6)}
  // мертві дерева по краях
  const branch=(x,y,a,len,w,dep)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;g.strokeStyle='#120d0c';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();if(dep>0)for(const k of[-1,1])branch(x2,y2,a+k*(.35+r()*.4),len*(.62+r()*.15),w*.62,dep-1)};
  const trees=[[25,60],[515,90],[18,250],[525,300],[30,470],[510,520],[60,600],[480,610],[150,20],[400,24],[270,10],[200,612],[350,615]];
  for(const[x,y0]of trees){const y=y0*H/620;g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(x+10,y+4,26,7,0,0,7);g.fill();branch(x,y,-Math.PI/2+(r()-.5)*.3,26+r()*10,7,4)}
  q=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.75);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(5,3,10,.7)');g.fillStyle=q;g.fillRect(0,0,W,H);return c}
export function drawFog(ctx,t,W,H){ctx.save();for(let i=0;i<7;i++){const x=((i*173+t*(8+i*2))%(W+300))-150,y=(i*97)%H,q=ctx.createRadialGradient(x,y,10,x,y,140);q.addColorStop(0,'rgba(150,140,170,.10)');q.addColorStop(1,'rgba(150,140,170,0)');ctx.fillStyle=q;ctx.beginPath();ctx.ellipse(x,y,170,70,0,0,7);ctx.fill()}ctx.restore()}
// монстр: темний упир/демон із палаючими очима
export function drawMon(ctx,e,t){const r=e.r,x=e.x,b=Math.abs(Math.sin(e.ph))*2.5,y=e.y-b,hit=e.fl>0,boss=e.boss;
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.ellipse(x,e.y+r*.9,r*1.1,r*.35,0,0,7);ctx.fill();
  if(boss){ctx.save();ctx.globalCompositeOperation='lighter';const a=ctx.createRadialGradient(x,y,r*.5,x,y,r*2.2);a.addColorStop(0,'rgba(140,30,200,.35)');a.addColorStop(1,'rgba(80,0,120,0)');ctx.fillStyle=a;ctx.beginPath();ctx.arc(x,y,r*2.2,0,7);ctx.fill();ctx.restore()}
  ctx.lineWidth=1.2;ctx.strokeStyle='#050307';
  // крила (кажанячі) і кігті
  for(const d of[-1,1]){const fl=Math.sin(e.ph*1.6)*r*.25;ctx.fillStyle=boss?'#2a1238':'#1f1418';ctx.beginPath();ctx.moveTo(x+d*r*.5,y-r*.3);ctx.lineTo(x+d*r*1.7,y-r*1.1+fl);ctx.lineTo(x+d*r*1.45,y-r*.35+fl);ctx.lineTo(x+d*r*1.6,y+r*.1+fl);ctx.lineTo(x+d*r*1.15,y+r*.05);ctx.lineTo(x+d*r*.6,y+r*.3);ctx.closePath();ctx.fill();ctx.stroke()}
  for(const d of[-1,1]){ctx.fillStyle='#120a0c';ctx.beginPath();ctx.moveTo(x+d*r*.35,e.y+r*.55);ctx.lineTo(x+d*r*.55,e.y+r*1.0);ctx.lineTo(x+d*r*.15,e.y+r*.7);ctx.fill()}
  // тіло з об'ємом (місячне світло зліва зверху)
  const g=ctx.createRadialGradient(x-r*.4,y-r*.5,r*.1,x,y,r*1.15);const c=hit?['#fff','#ddd','#888']:boss?['#7a5a8a','#3a1e4a','#0e0614']:['#6e5a5a','#3a2626','#0e0808'];g.addColorStop(0,c[0]);g.addColorStop(.5,c[1]);g.addColorStop(1,c[2]);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y-r*1.05);ctx.quadraticCurveTo(x+r*1.05,y-r*.9,x+r*.9,y+r*.35);ctx.quadraticCurveTo(x+r*.5,y+r*1.0,x,y+r*.85);ctx.quadraticCurveTo(x-r*.5,y+r*1.0,x-r*.9,y+r*.35);ctx.quadraticCurveTo(x-r*1.05,y-r*.9,x,y-r*1.05);ctx.fill();ctx.stroke();
  // роги
  for(const d of[-1,1]){ctx.fillStyle=boss?'#d0c4a8':'#5a4a40';ctx.beginPath();ctx.moveTo(x+d*r*.35,y-r*.85);ctx.quadraticCurveTo(x+d*r*(boss?1.2:.8),y-r*(boss?1.6:1.3),x+d*r*(boss?.9:.55),y-r*(boss?2:1.55));ctx.quadraticCurveTo(x+d*r*.55,y-r*1.15,x+d*r*.1,y-r*.95);ctx.fill();ctx.stroke()}
  // палаючі очі (щілини) і паща
  ctx.save();ctx.globalCompositeOperation='lighter';for(const d of[-1,1]){const ex=x+d*r*.32,ey=y-r*.25,q=ctx.createRadialGradient(ex,ey,0,ex,ey,r*.5);q.addColorStop(0,boss?'rgba(200,120,255,.9)':'rgba(255,60,30,.9)');q.addColorStop(1,'rgba(255,0,0,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(ex,ey,r*.5,0,7);ctx.fill()}ctx.restore();
  for(const d of[-1,1]){ctx.fillStyle=boss?'#f0d8ff':'#ffd0a0';ctx.beginPath();ctx.moveTo(x+d*r*.12,y-r*.2);ctx.lineTo(x+d*r*.52,y-r*.38);ctx.lineTo(x+d*r*.44,y-r*.16);ctx.closePath();ctx.fill()}
  ctx.fillStyle='#0a0204';ctx.beginPath();ctx.moveTo(x-r*.35,y+r*.25);ctx.quadraticCurveTo(x,y+r*.6,x+r*.35,y+r*.25);ctx.quadraticCurveTo(x,y+r*.38,x-r*.35,y+r*.25);ctx.fill();
  ctx.fillStyle='#e8dcc8';for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(x+d*r*.2,y+r*.3);ctx.lineTo(x+d*r*.14,y+r*.48);ctx.lineTo(x+d*r*.08,y+r*.32);ctx.fill()}
  if(e.hp<e.max){const w=r*2.4,yy=y-r*(boss?2.2:1.8);ctx.fillStyle='#000';ctx.fillRect(x-w/2-1,yy-1,w+2,6);ctx.fillStyle=boss?'#a040e0':'#c02020';ctx.fillRect(x-w/2,yy,w*e.hp/e.max,4)}}
// вогняний снаряд турелі зі шлейфом
export function drawBolt(ctx,b){ctx.save();ctx.globalCompositeOperation='lighter';const tr=b.tr||[];
  for(let i=0;i<tr.length;i++){const k=(i+1)/tr.length,[x,y]=tr[i];ctx.fillStyle=`rgba(255,${70+k*60},30,${.25*k})`;ctx.beginPath();ctx.arc(x,y,2+k*5,0,7);ctx.fill()}
  const q=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,16);q.addColorStop(0,'rgba(255,240,200,1)');q.addColorStop(.3,'rgba(255,110,30,.9)');q.addColorStop(1,'rgba(180,0,40,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(b.x,b.y,16,0,7);ctx.fill();ctx.restore()}
