// Замок вампіра (готика) у 3D-подачі + демонічна турель на центральній вежі.
// Статика малюється один раз у буфер; турель, вогні вікон, кажани й туман — щокадру.
const BW=320,BH=430,G=400,buf=document.createElement('canvas');buf.width=BW;buf.height=BH;
const INK='#07050a';let built=false,seed=9;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const TURRET={x:160,y:G-356};   // точка вильоту снарядів (в координатах замку)
const WINS=[];                          // вікна для пульсуючого світла
function build(){built=true;const g=buf.getContext('2d');
  const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
  const rad=(x,y,r0,r1,st)=>{const q=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
  // кладка: тонкі шви, сколи, мох/плями (у межах поточного clip)
  const masonry=(x0,y0,x1,y1,h=9,w=16)=>{g.save();g.clip();let row=0;for(let y=y0;y<y1;y+=h,row++){g.fillStyle='rgba(0,0,0,.42)';g.fillRect(x0,y,x1-x0,1.2);g.fillStyle='rgba(160,170,210,.07)';g.fillRect(x0,y+1.2,x1-x0,1);
      for(let x=x0+(row%2?w/2:0)+rn()*3;x<x1;x+=w*(.8+rn()*.4)){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y,1.1,h);const k=rn();if(k<.25){g.fillStyle=k<.12?'rgba(170,180,220,.06)':'rgba(0,0,0,.18)';g.fillRect(x+1,y+1.5,w*.8,h-2)}}}
    for(let i=0;i<14;i++){g.fillStyle=`rgba(${rn()<.5?'40,60,40':'60,20,30'},${.12+rn()*.12})`;g.beginPath();g.ellipse(x0+rn()*(x1-x0),y0+rn()*(y1-y0),4+rn()*10,2+rn()*5,0,0,7);g.fill()}g.restore()};
  const stoneV=(x0,x1)=>lin(x0,0,x1,0,[[0,'#5d5a6e'],[.35,'#3a3746'],[1,'#121018']]);
  // стрілчасте (готичне) вікно
  const lancet=(x,y,w,h)=>{g.beginPath();g.moveTo(x-w/2,y+h);g.lineTo(x-w/2,y+h*.35);g.quadraticCurveTo(x-w/2,y,x,y-h*.08);g.quadraticCurveTo(x+w/2,y,x+w/2,y+h*.35);g.lineTo(x+w/2,y+h);g.closePath()};
  const win=(x,y,w,h)=>{lancet(x,y-2,w+5,h+4);g.fillStyle='#2a2733';g.fill();g.lineWidth=1.2;g.strokeStyle=INK;g.stroke();
    lancet(x,y,w,h);g.fillStyle=lin(0,y,0,y+h,[[0,'#ffb060'],[.45,'#e0401c'],[1,'#5a0608']]);g.fill();
    g.fillStyle=INK;g.fillRect(x-.8,y+h*.1,1.6,h*.9);g.fillRect(x-w/2,y+h*.55,w,1.4);WINS.push([x,y+h*.55,w])};
  // ріжучий шпиль
  const spire=(x,yb,r,h)=>{g.beginPath();g.moveTo(x-r,yb);g.quadraticCurveTo(x-r*.35,yb-h*.45,x,yb-h);g.quadraticCurveTo(x+r*.35,yb-h*.45,x+r,yb);g.ellipse(x,yb,r,r*.28,0,0,Math.PI);g.closePath();
    g.fillStyle=lin(x-r,0,x+r,0,[[0,'#4a5270'],[.3,'#262b40'],[1,'#07080e']]);g.fill();
    g.save();g.clip();for(let y=yb-h;y<yb+r;y+=6){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-r,y,2*r,1)}g.fillStyle='rgba(150,165,220,.18)';g.beginPath();g.moveTo(x-r*.6,yb);g.quadraticCurveTo(x-r*.25,yb-h*.45,x-1,yb-h*.95);g.lineTo(x-r*.35,yb);g.fill();g.restore();
    g.lineWidth=1.4;g.strokeStyle=INK;g.stroke();
    for(const k of[.35,.62]){const yy=yb-h*k,ww=r*(1-k)*1.05;for(const d of[-1,1]){g.fillStyle='#14161f';g.beginPath();g.moveTo(x+d*ww*.7,yy);g.lineTo(x+d*(ww+7),yy-9);g.lineTo(x+d*ww*.55,yy-4);g.fill()}}
    g.strokeStyle='#1a1a22';g.lineWidth=2;g.beginPath();g.moveTo(x,yb-h);g.lineTo(x,yb-h-16);g.stroke();g.fillStyle='#8a1a20';g.beginPath();g.arc(x,yb-h-6,2.4,0,7);g.fill()};
  // кругла вежа
  const tower=(x,yt,yb,r)=>{g.beginPath();g.moveTo(x-r,yt);g.lineTo(x-r,yb);g.ellipse(x,yb,r,r*.28,0,Math.PI,0,true);g.lineTo(x+r,yt);g.closePath();g.fillStyle=stoneV(x-r,x+r);g.fill();masonry(x-r,yt,x+r,yb+r);
    g.lineWidth=1.4;g.strokeStyle=INK;g.stroke();
    g.fillStyle=lin(x-r,0,x+r,0,[[0,'#6a6678'],[1,'#141218']]);g.fillRect(x-r-4,yt-3,2*r+8,7);g.strokeRect(x-r-4,yt-3,2*r+8,7);
    for(let i=0;i<5;i++){const xx=x-r-4+i*(2*r+8)/4;g.fillStyle='#1c1a24';g.beginPath();g.moveTo(xx-4,yt-3);g.lineTo(xx,yt-12);g.lineTo(xx+4,yt-3);g.fill()}
    win(x,yt+28,9,24);win(x,yt+92,7,18)};
  // —— скеля-основа
  g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.ellipse(165,G+10,150,24,0,0,7);g.fill();
  const rock=[[10,G+6],[24,G-18],[44,G-30],[70,G-34],[100,G-28],[130,G-36],[170,G-32],[205,G-38],[240,G-30],[268,G-34],[292,G-20],[310,G+4],[280,G+16],[200,G+22],[120,G+22],[50,G+16]];
  g.beginPath();rock.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=lin(0,G-40,0,G+22,[[0,'#4a4552'],[.5,'#26222c'],[1,'#0c0a10']]);g.fill();g.lineWidth=1.4;g.strokeStyle=INK;g.stroke();
  g.save();g.clip();for(let i=0;i<26;i++){const x=20+rn()*280,y=G-30+rn()*44;g.strokeStyle=rn()<.5?'rgba(0,0,0,.6)':'rgba(140,150,190,.15)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+rn()*16-8,y+rn()*12);g.lineTo(x+rn()*16-8,y+rn()*16);g.stroke()}g.restore();
  // —— центральна вежа (за корпусом) з майданчиком під турель
  const cx=160,ct=G-330,cw=30;g.beginPath();g.rect(cx-cw,ct,cw*2,170);g.fillStyle=stoneV(cx-cw,cx+cw);g.fill();masonry(cx-cw,ct,cx+cw,ct+170);g.lineWidth=1.4;g.strokeStyle=INK;g.strokeRect(cx-cw,ct,cw*2,170);
  g.beginPath();g.moveTo(cx+cw,ct);g.lineTo(cx+cw+14,ct-8);g.lineTo(cx+cw+14,ct+160);g.lineTo(cx+cw,ct+170);g.closePath();g.fillStyle='#0d0b12';g.fill();g.stroke();
  win(cx,ct+30,12,34);win(cx-16,ct+96,7,18);win(cx+16,ct+96,7,18);
  g.fillStyle=lin(cx-cw-8,0,cx+cw+8,0,[[0,'#6a6678'],[1,'#141218']]);g.beginPath();g.moveTo(cx-cw-10,ct);g.lineTo(cx+cw+22,ct-8);g.lineTo(cx+cw+22,ct-1);g.lineTo(cx-cw-10,ct+8);g.closePath();g.fill();g.stroke();
  for(const d of[-1,1]){g.fillStyle='#1c1a24';g.beginPath();g.moveTo(cx+d*(cw+10),ct+6);g.lineTo(cx+d*(cw+22),ct-26);g.lineTo(cx+d*(cw+4),ct-2);g.fill();g.stroke()}
  // —— корпус (фасад + бічна грань)
  const kx0=104,kx1=216,ky0=G-212,ky1=G-24;
  g.beginPath();g.moveTo(kx1,ky0);g.lineTo(kx1+30,ky0-14);g.lineTo(kx1+30,ky1-12);g.lineTo(kx1,ky1);g.closePath();g.fillStyle=lin(kx1,0,kx1+30,0,[[0,'#1d1a24'],[1,'#09080c']]);g.fill();masonry(kx1,ky0-14,kx1+30,ky1,9,12);g.lineWidth=1.4;g.strokeStyle=INK;g.stroke();
  g.beginPath();g.rect(kx0,ky0,kx1-kx0,ky1-ky0);g.fillStyle=lin(kx0,ky0,kx1,ky1,[[0,'#56536a'],[.5,'#34313f'],[1,'#17151c']]);g.fill();masonry(kx0,ky0,kx1,ky1);g.strokeStyle=INK;g.strokeRect(kx0,ky0,kx1-kx0,ky1-ky0);
  // контрфорси
  for(const bx of[124,196]){g.fillStyle=lin(bx-6,0,bx+6,0,[[0,'#5e5b70'],[1,'#17151c']]);g.beginPath();g.moveTo(bx-6,ky1);g.lineTo(bx-6,ky0+70);g.lineTo(bx,ky0+58);g.lineTo(bx+6,ky0+70);g.lineTo(bx+6,ky1);g.closePath();g.fill();g.stroke()}
  // зубці-шипи по верху
  g.fillStyle=lin(0,ky0-6,0,ky0+6,[[0,'#6a6678'],[1,'#1a1820']]);g.fillRect(kx0-5,ky0-5,kx1-kx0+10,9);g.strokeRect(kx0-5,ky0-5,kx1-kx0+10,9);
  for(let i=0;i<9;i++){const x=kx0-3+i*(kx1-kx0+6)/8;g.fillStyle=lin(x-5,0,x+5,0,[[0,'#4a4758'],[1,'#0e0c12']]);g.beginPath();g.moveTo(x-5,ky0-5);g.lineTo(x,ky0-20-(i%2)*6);g.lineTo(x+5,ky0-5);g.closePath();g.fill();g.stroke()}
  win(140,ky0+40,13,40);win(180,ky0+40,13,40);
  // розірвані стяги
  for(const bx of[112,208]){g.fillStyle=lin(0,ky0+10,0,ky0+110,[[0,'#7a0f18'],[1,'#3a0508']]);g.beginPath();g.moveTo(bx-9,ky0+8);g.lineTo(bx+9,ky0+8);g.lineTo(bx+9,ky0+96);g.lineTo(bx+4,ky0+88);g.lineTo(bx+1,ky0+104);g.lineTo(bx-3,ky0+90);g.lineTo(bx-9,ky0+98);g.closePath();g.fill();g.lineWidth=1.2;g.strokeStyle=INK;g.stroke();
    g.strokeStyle='#b08a3a';g.lineWidth=1.3;g.beginPath();g.moveTo(bx,ky0+30);g.lineTo(bx,ky0+60);g.moveTo(bx-6,ky0+40);g.lineTo(bx+6,ky0+40);g.stroke();g.fillStyle='#2a2630';g.fillRect(bx-11,ky0+5,22,4)}
  // ворота: стрілчаста арка, червоне сяйво, решітка-ікла
  const gx=160,gy=ky1,gw=22,gh=66;lancet(gx,gy-gh-6,gw*2+12,gh+6);g.fillStyle=lin(0,gy-gh,0,gy,[[0,'#5a566a'],[1,'#25222c']]);g.fill();g.lineWidth=1.4;g.strokeStyle=INK;g.stroke();
  lancet(gx,gy-gh,gw*2,gh);g.fillStyle=rad(gx,gy-10,4,60,[[0,'#ff5a20'],[.35,'#9a1208'],[1,'#120204']]);g.fill();g.stroke();
  g.save();lancet(gx,gy-gh,gw*2,gh);g.clip();g.fillStyle='#141218';for(let x=gx-gw+5;x<gx+gw;x+=8){g.fillRect(x-1.5,gy-gh,3,gh-8);g.beginPath();g.moveTo(x-3,gy-8);g.lineTo(x,gy);g.lineTo(x+3,gy-8);g.fill()}for(const yy of[gy-gh*.6,gy-gh*.3])g.fillRect(gx-gw,yy,gw*2,3);g.restore();
  // череп над воротами
  const sx=gx,sy=gy-gh-18;g.fillStyle=lin(sx-9,sy-9,sx+9,sy+9,[[0,'#e6dcc4'],[1,'#7a7060']]);g.beginPath();g.arc(sx,sy,9,0,7);g.fill();g.beginPath();g.roundRect(sx-5,sy+4,10,8,2);g.fill();g.lineWidth=1.2;g.strokeStyle=INK;g.beginPath();g.arc(sx,sy,9,0,7);g.stroke();
  g.fillStyle='#200406';g.beginPath();g.ellipse(sx-3.5,sy,2.6,3,0,0,7);g.ellipse(sx+3.5,sy,2.6,3,0,0,7);g.fill();for(const d of[-2.5,0,2.5])g.fillRect(sx+d-.5,sy+7,1,4);
  // бічні вежі зі шпилями
  tower(80,G-232,G-28,24);tower(240,G-232,G-28,24);spire(80,G-236,30,122);spire(240,G-236,30,122);
  // місячне контрове світло зліва й червоний відсвіт знизу
  g.globalCompositeOperation='source-atop';g.fillStyle=lin(0,G-260,0,G+20,[[0,'rgba(0,0,0,0)'],[.7,'rgba(0,0,0,0)'],[1,'rgba(120,10,10,.25)']]);g.fillRect(0,0,BW,BH);
  g.fillStyle=lin(0,0,BW,0,[[0,'rgba(140,160,230,.12)'],[.4,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.25)']]);g.fillRect(0,0,BW,BH);g.globalCompositeOperation='source-over';
}
// турель: роги, броньована голова, палаюче око дивиться на ціль; fire 0..1 — віддача/спалах
function turret(ctx,t,aim,fire){ctx.save();ctx.translate(TURRET.x,TURRET.y+18);ctx.scale(1.35,1.35);ctx.translate(-TURRET.x,-TURRET.y-18);const x=TURRET.x,y=TURRET.y+18,ca=Math.cos(aim),sa=Math.sin(aim);
  const L=(x0,y0,x1,y1,st)=>{const q=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
  ctx.lineWidth=1.4;ctx.strokeStyle=INK;
  // кільце-основа з кігтями
  ctx.fillStyle=L(x-34,0,x+34,0,[[0,'#5a5668'],[.5,'#2a2632'],[1,'#0c0a10']]);ctx.beginPath();ctx.ellipse(x,y+16,34,9,0,0,7);ctx.fill();ctx.stroke();
  for(let i=0;i<6;i++){const a=Math.PI*(.08+i*.168),px=x+Math.cos(a)*32,py=y+16+Math.sin(a)*8;ctx.fillStyle='#1a1820';ctx.beginPath();ctx.moveTo(px-4,py);ctx.lineTo(px+Math.cos(a)*10,py+10);ctx.lineTo(px+4,py);ctx.fill();ctx.stroke()}
  // роги
  for(const d of[-1,1]){ctx.fillStyle=L(x+d*10,y-40,x+d*44,y,[[0,'#d8ccb0'],[.6,'#8a7a62'],[1,'#2a2018']]);ctx.beginPath();ctx.moveTo(x+d*12,y-6);ctx.bezierCurveTo(x+d*40,y-2,x+d*48,y-30,x+d*30,y-52);ctx.bezierCurveTo(x+d*36,y-30,x+d*26,y-16,x+d*10,y-16);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.35)';for(let k=1;k<5;k++){ctx.beginPath();ctx.moveTo(x+d*(14+k*5),y-8-k*2);ctx.lineTo(x+d*(14+k*6),y-14-k*3);ctx.stroke()}ctx.strokeStyle=INK}
  // голова (поворот до цілі)
  const kx=x+ca*3*(1-fire*.5)-ca*fire*4,ky=y-6+sa*2;
  ctx.fillStyle=L(kx-20,ky-24,kx+20,ky+10,[[0,'#6a667c'],[.45,'#2c2836'],[1,'#08070b']]);ctx.beginPath();ctx.moveTo(kx-20,ky+8);ctx.quadraticCurveTo(kx-24,ky-18,kx,ky-26);ctx.quadraticCurveTo(kx+24,ky-18,kx+20,ky+8);ctx.quadraticCurveTo(kx,ky+16,kx-20,ky+8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#14121a';ctx.beginPath();ctx.moveTo(kx,ky-26);ctx.lineTo(kx-4,ky-40);ctx.lineTo(kx+4,ky-30);ctx.fill();
  // око-ядро: пульсує, спалахує при пострілі
  const pul=.6+.4*Math.sin(t*5),ex=kx+ca*5,ey=ky-6+sa*4,er=8+fire*3;
  ctx.save();ctx.globalCompositeOperation='lighter';const gl=ctx.createRadialGradient(ex,ey,1,ex,ey,34+fire*30);gl.addColorStop(0,`rgba(255,80,40,${.55*pul+.45*fire})`);gl.addColorStop(1,'rgba(160,0,40,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(ex,ey,34+fire*30,0,7);ctx.fill();ctx.restore();
  const eg=ctx.createRadialGradient(ex-2,ey-2,1,ex,ey,er);eg.addColorStop(0,'#fff2c0');eg.addColorStop(.35,'#ff6a20');eg.addColorStop(1,'#6a0010');ctx.fillStyle=eg;ctx.beginPath();ctx.arc(ex,ey,er,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#200004';ctx.beginPath();ctx.ellipse(ex+ca*2,ey+sa*2,1.6,5,0,0,7);ctx.fill();
  for(const d of[-1,1]){ctx.fillStyle='#ff4020';ctx.beginPath();ctx.moveTo(kx+d*7,ky-14);ctx.lineTo(kx+d*15,ky-17);ctx.lineTo(kx+d*12,ky-12);ctx.fill()}ctx.restore()}
export function drawCastle(ctx,cx,gy,s,t=0,aim=-1.57,fire=0){
  if(!built)build();
  ctx.save();ctx.translate(cx,gy);ctx.scale(s,s);ctx.translate(-160,-G);ctx.drawImage(buf,0,0);
  // мерехтіння світла у вікнах
  ctx.save();ctx.globalCompositeOperation='lighter';for(const[x,y,w]of WINS){const f=.18+.1*Math.sin(t*3+x*.7)+.06*Math.sin(t*11+y);const q=ctx.createRadialGradient(x,y,1,x,y,w*2.6);q.addColorStop(0,`rgba(255,90,30,${f})`);q.addColorStop(1,'rgba(255,40,0,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(x,y,w*2.6,0,7);ctx.fill()}
  const q=ctx.createRadialGradient(160,G-40,4,160,G-40,70);q.addColorStop(0,`rgba(255,70,20,${.3+.1*Math.sin(t*4)})`);q.addColorStop(1,'rgba(255,30,0,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(160,G-40,70,0,7);ctx.fill();ctx.restore();
  turret(ctx,t,aim,fire);
  // кажани навколо шпилів
  ctx.fillStyle='#08060c';for(let i=0;i<4;i++){const a=t*(.8+i*.15)+i*1.7,bx=160+Math.cos(a)*(110+i*12),by=G-300+Math.sin(a*1.3)*40-i*10,f=Math.sin(t*18+i)*5;
    ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-6,by-4-f,bx-12,by-1+f*.4);ctx.quadraticCurveTo(bx-7,by+1,bx,by+3);ctx.quadraticCurveTo(bx+7,by+1,bx+12,by-1+f*.4);ctx.quadraticCurveTo(bx+6,by-4-f,bx,by);ctx.fill()}
  ctx.restore()}
// світові координати точки вильоту снарядів
export const turretAt=(cx,gy,s)=>[cx+(TURRET.x-160)*s,gy+(TURRET.y+12-G)*s];
