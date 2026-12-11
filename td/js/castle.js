// Фентезі-замок у «3D»-стилі: статична частина малюється один раз у буфер, прапори й смолоскипи — щоразу.
const BW=300,BH=370,G=340,OUT='#1d1626',buf=document.createElement('canvas');buf.width=BW;buf.height=BH;
let built=false,seed=3;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function build(){built=true;const g=buf.getContext('2d');
  const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>q.addColorStop(o,c));return q};
  const bricks=(x0,y0,x1,y1,h=11,w=20)=>{g.save();g.clip();let row=0;for(let y=y0;y<y1;y+=h,row++){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x0,y,x1-x0,1.4);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x0,y+1.4,x1-x0,1);
      for(let x=x0+(row%2?w/2:0);x<x1;x+=w){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x,y,1.3,h);if(rn()<.22){g.fillStyle=rn()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';g.fillRect(x+2,y+2,w-3,h-3)}}}g.restore()};
  const merlons=(x0,x1,y,n,hh=11)=>{const w=(x1-x0)/(n*2-1);for(let i=0;i<n;i++){const x=x0+i*w*2;g.fillStyle=lin(x,0,x+w,0,[[0,'#d8d2c6'],[1,'#8f8a8c']]);g.beginPath();g.rect(x,y-hh,w,hh);g.fill();g.lineWidth=2;g.strokeStyle=OUT;g.stroke();g.fillStyle='#e9e4d8';g.fillRect(x,y-hh,w,3)}};
  const stone=['#d9d3c7','#b0aaa4','#76707a'];
  // тінь і подіум
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(160,G+6,140,22,0,0,7);g.fill();
  g.fillStyle=lin(0,G-24,0,G+14,[[0,'#a8a29c'],[1,'#5f5a62']]);g.beginPath();g.ellipse(150,G-2,138,24,0,0,7);g.fill();g.lineWidth=3;g.strokeStyle=OUT;g.stroke();
  g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(150,G-6,118,17,0,Math.PI,Math.PI*2);g.fill();
  const cone=(x,yb,r,h,c)=>{g.beginPath();g.moveTo(x-r,yb);g.lineTo(x,yb-h);g.lineTo(x+r,yb);g.ellipse(x,yb,r,r*.3,0,0,Math.PI);g.closePath();g.fillStyle=lin(x-r,0,x+r,0,[[0,c[0]],[.5,c[1]],[1,c[2]]]);g.fill();
    g.save();g.clip();for(let i=1;i<9;i++){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1.3;g.beginPath();g.moveTo(x,yb-h);g.quadraticCurveTo(x-r+i*r/4.5,yb-h*.4,x-r+i*r/4.5*1.02,yb+r*.28);g.stroke()}
    for(let k=1;k<5;k++){g.strokeStyle='rgba(255,255,255,.1)';g.beginPath();g.ellipse(x,yb-h*k/5.2,r*(1-k/5.2)*1.0,r*.3*(1-k/5.2),0,0,Math.PI);g.stroke()}g.restore();
    g.lineWidth=3;g.strokeStyle=OUT;g.beginPath();g.moveTo(x-r,yb);g.lineTo(x,yb-h);g.lineTo(x+r,yb);g.ellipse(x,yb,r,r*.3,0,0,Math.PI);g.stroke();
    g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x-r*.55,yb-h*.25);g.lineTo(x-r*.05,yb-h*.95);g.lineTo(x-r*.2,yb-h*.3);g.fill()};
  const tower=(x,yt,yb,r,roof,rh,win)=>{
    g.beginPath();g.moveTo(x-r,yt);g.lineTo(x-r,yb);g.ellipse(x,yb,r,r*.3,0,Math.PI,0,true);g.lineTo(x+r,yt);g.closePath();
    g.fillStyle=lin(x-r,0,x+r,0,[[0,stone[0]],[.45,stone[1]],[1,stone[2]]]);g.fill();bricks(x-r,yt,x+r,yb+r*.3);g.lineWidth=3;g.strokeStyle=OUT;g.beginPath();g.moveTo(x-r,yt);g.lineTo(x-r,yb);g.ellipse(x,yb,r,r*.3,0,Math.PI,0,true);g.lineTo(x+r,yt);g.stroke();
    // пояс
    g.fillStyle=lin(x-r,0,x+r,0,[[0,'#e4ded2'],[1,'#85808a']]);g.fillRect(x-r-3,yt-4,2*r+6,9);g.lineWidth=2;g.strokeStyle=OUT;g.strokeRect(x-r-3,yt-4,2*r+6,9);
    if(win){g.fillStyle='#1d1626';g.beginPath();g.roundRect(x-4,yt+26,8,22,[4,4,0,0]);g.fill();g.fillStyle='#ffd25a';g.beginPath();g.roundRect(x-2.5,yt+30,5,16,[3,3,0,0]);g.fill()}
    cone(x,yt-4,r+7,rh,roof)};
  const blue=['#5b8fd6','#2f5fae','#1b3770'],red=['#e0614f','#b53a30','#78211f'];
  // донжон за замком
  tower(150,G-236,G-170,34,red,98,true);
  // корпус замка
  const kx0=96,kx1=204,ky0=G-176,ky1=G-6;
  g.beginPath();g.rect(kx1,ky0-10,26,ky1-ky0);g.fillStyle=lin(kx1,0,kx1+26,0,[[0,'#6e6970'],[1,'#4a4552']]);g.fill();bricks(kx1,ky0,kx1+26,ky1,11,16);g.lineWidth=3;g.strokeStyle=OUT;g.strokeRect(kx1,ky0-10,26,ky1-ky0);
  g.beginPath();g.rect(kx0,ky0,kx1-kx0,ky1-ky0);g.fillStyle=lin(0,ky0,0,ky1,[[0,stone[0]],[1,'#9a949a']]);g.fill();bricks(kx0,ky0,kx1,ky1);g.lineWidth=3;g.strokeStyle=OUT;g.strokeRect(kx0,ky0,kx1-kx0,ky1-ky0);
  g.fillStyle=lin(0,ky0-6,0,ky0+8,[[0,'#ece6da'],[1,'#a39da0']]);g.fillRect(kx0-4,ky0-4,kx1-kx0+8,9);g.strokeRect(kx0-4,ky0-4,kx1-kx0+8,9);
  merlons(kx0-4,kx1+4,ky0-4,6);
  // вікна
  for(const wx of[124,176]){g.fillStyle='#1d1626';g.beginPath();g.roundRect(wx-9,ky0+22,18,34,[9,9,0,0]);g.fill();g.fillStyle=lin(0,ky0+25,0,ky0+55,[[0,'#fff0a8'],[1,'#f0a030']]);g.beginPath();g.roundRect(wx-6.5,ky0+25,13,29,[7,7,0,0]);g.fill();g.fillStyle='#4a3020';g.fillRect(wx-.7,ky0+25,1.6,29);g.fillRect(wx-6.5,ky0+38,13,1.6);g.lineWidth=2;g.strokeStyle='#e4ded2';g.beginPath();g.roundRect(wx-10,ky0+20,20,37,[10,10,0,0]);g.stroke()}
  // ворота
  const gx=150,gy=ky1,gw=24,gh=62;g.fillStyle='#e4ded2';g.beginPath();g.moveTo(gx-gw-5,gy);g.lineTo(gx-gw-5,gy-gh+8);g.arc(gx,gy-gh+8,gw+5,Math.PI,0);g.lineTo(gx+gw+5,gy);g.closePath();g.fill();g.lineWidth=3;g.strokeStyle=OUT;g.stroke();
  g.fillStyle=lin(0,gy-gh,0,gy,[[0,'#6a4426'],[1,'#3d2414']]);g.beginPath();g.moveTo(gx-gw,gy);g.lineTo(gx-gw,gy-gh+8);g.arc(gx,gy-gh+8,gw,Math.PI,0);g.lineTo(gx+gw,gy);g.closePath();g.fill();g.stroke();
  g.save();g.clip();for(let x=gx-gw;x<gx+gw;x+=8){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,gy-gh-4,1.5,gh+8)}for(const yy of[gy-14,gy-36]){g.fillStyle='#2a2630';g.fillRect(gx-gw,yy,2*gw,5)}g.fillStyle='#2a2630';g.fillRect(gx-1.3,gy-gh,2.6,gh);g.restore();
  g.fillStyle='#ffd25a';g.beginPath();g.arc(gx-8,gy-24,2.6,0,7);g.arc(gx+8,gy-24,2.6,0,7);g.fill();
  // герб
  g.fillStyle='#b53a30';g.beginPath();g.moveTo(gx-12,ky0+66);g.lineTo(gx+12,ky0+66);g.lineTo(gx+12,ky0+84);g.lineTo(gx,ky0+94);g.lineTo(gx-12,ky0+84);g.closePath();g.fill();g.lineWidth=2.5;g.strokeStyle=OUT;g.stroke();g.fillStyle='#ffd25a';g.beginPath();g.moveTo(gx,ky0+70);g.lineTo(gx+3.5,ky0+79);g.lineTo(gx-3.5,ky0+79);g.fill();
  // кутові вежі
  tower(92,G-160,G-12,27,blue,86,true);tower(208,G-160,G-12,27,blue,86,true);
  // камені біля підніжжя
  for(const[x,y,s]of[[30,G+4,10],[262,G+2,12],[52,G+12,7],[240,G+12,8]]){g.fillStyle=lin(x-s,0,x+s,0,[[0,'#bdb7b0'],[1,'#6a656c']]);g.beginPath();g.ellipse(x,y,s*1.3,s*.8,0,0,7);g.fill();g.lineWidth=2;g.strokeStyle=OUT;g.stroke()}
}
const TIP=[G-338,G-250];
export function drawCastle(ctx,cx,gy,s,t=0){
  if(!built)build();
  ctx.save();ctx.translate(cx,gy);ctx.scale(s,s);ctx.translate(-150,-G);ctx.drawImage(buf,0,0);
  // кінчики веж і прапори
  for(const[x,yy,col]of[[150,TIP[0],'#e0614f'],[92,TIP[1],'#4f86d6'],[208,TIP[1],'#4f86d6']]){ctx.strokeStyle=OUT;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy-26);ctx.stroke();
    ctx.beginPath();ctx.moveTo(x,yy-26);for(let i=0;i<=8;i++){const k=i/8;ctx.lineTo(x+k*24,yy-26+Math.sin(t*6+k*4+x)*3*k+k*2)}for(let i=8;i>=0;i--){const k=i/8;ctx.lineTo(x+k*24,yy-14+Math.sin(t*6+k*4+x)*3*k+k*2)}ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.lineWidth=2;ctx.stroke()}
  // смолоскипи біля воріт
  for(const dx of[-31,31]){const x=150+dx,y=G-52;ctx.fillStyle='#4a3020';ctx.fillRect(x-2,y,4,16);ctx.strokeStyle=OUT;ctx.lineWidth=1.5;ctx.strokeRect(x-2,y,4,16);
    const f=Math.sin(t*14+dx)*2;ctx.save();ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(x,y-4,1,x,y-4,24);gr.addColorStop(0,'rgba(255,170,60,.45)');gr.addColorStop(1,'rgba(255,120,20,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(x,y-4,24,0,7);ctx.fill();ctx.restore();
    ctx.fillStyle='#ff9a2a';ctx.beginPath();ctx.moveTo(x-5,y);ctx.quadraticCurveTo(x-5,y-8,x+f*.4,y-15-f);ctx.quadraticCurveTo(x+5,y-8,x+5,y);ctx.fill();ctx.fillStyle='#ffe27a';ctx.beginPath();ctx.moveTo(x-2.5,y);ctx.quadraticCurveTo(x-2.5,y-5,x,y-9);ctx.quadraticCurveTo(x+2.5,y-5,x+2.5,y);ctx.fill()}
  ctx.restore()}
