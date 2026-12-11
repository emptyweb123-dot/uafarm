// Навичка «Кам'яний погляд»: усі монстри в радіусі на 1 с стають камінням (не рухаються).
// Камінь наростає знизу вгору, з тріщинами; наприкінці розсипається уламками.
export const STONE={dur:1};
let oc=null,ox=null,mc=null,mx=null;const K=2,B=90;   // буфер для перефарбовування монстра в камінь

export function castStone(x,y,R,targets){for(const e of targets){e.stone=STONE.dur;e.sin=0}return {x,y,R,t:0,chips:[]}}

// кожен кадр для кожного монстра; повертає true, якщо монстр закам'янілий
export function stoneTick(e,dt,fx){
  if(!(e.stone>0))return false;e.stone-=dt;e.sin+=dt;
  if(e.stone<=0&&fx)for(let i=0;i<10;i++){const a=Math.random()*7,v=30+Math.random()*60;
    fx.chips.push({x:e.x+Math.cos(a)*e.r*.5,y:e.y-Math.random()*e.r,vx:Math.cos(a)*v,vy:-40-Math.random()*60,t:.6,s:1+Math.random()*2.2,g:e.y+e.r*.8})}
  return true;
}
export function stoneFx(fx,dt){fx.t+=dt;for(const c of fx.chips){c.t-=dt;c.vy+=300*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>c.g){c.y=c.g;c.vy*=-.3;c.vx*=.6}}fx.chips=fx.chips.filter(c=>c.t>0);return fx.t<STONE.dur+.8}

// Малює монстра кам'яним (замість звичайного drawMon)
export function drawStoneMon(ctx,e,t,drawMon){
  if(!oc){oc=document.createElement('canvas');oc.width=oc.height=B*K;ox=oc.getContext('2d');mc=document.createElement('canvas');mc.width=mc.height=B*K;mx=mc.getContext('2d')}
  const h=B/2,grow=Math.min(1,e.sin/.18);
  ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,B*K,B*K);ox.setTransform(K,0,0,K,(h-e.x)*K,(h-e.y)*K);
  drawMon(ox,{...e,fl:0},t);
  mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,B*K,B*K);mx.drawImage(oc,0,0);                    // маска форми
  const T=()=>ox.setTransform(K,0,0,K,(h-e.x)*K,(h-e.y)*K),top=e.y+e.r*1.3-(e.r*4.5)*grow,r=e.r;T();
  ox.save();ox.beginPath();ox.rect(e.x-h,top,B,B);ox.clip();
  ox.globalCompositeOperation='saturation';ox.fillStyle='#808080';ox.fillRect(e.x-h,top,B,B);       // знебарвити
  ox.globalCompositeOperation='screen';const g=ox.createLinearGradient(0,e.y-r*2,0,e.y+r);
  g.addColorStop(0,'#77716a');g.addColorStop(1,'#3e3a36');ox.fillStyle=g;ox.fillRect(e.x-h,top,B,B); // освітлити до сірого каменю
  ox.globalCompositeOperation='source-over';ox.strokeStyle=e.stone<.25?'rgba(255,235,210,.8)':'rgba(25,22,20,.9)';ox.lineWidth=.8;ox.beginPath();
  ox.moveTo(e.x-r*.6,e.y-r*.7);ox.lineTo(e.x-r*.2,e.y-r*.2);ox.lineTo(e.x-r*.4,e.y+r*.4);
  ox.moveTo(e.x+r*.5,e.y-r*.5);ox.lineTo(e.x+r*.15,e.y+r*.1);ox.lineTo(e.x+r*.45,e.y+r*.5);ox.stroke();
  ox.restore();
  ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='destination-in';ox.drawImage(mc,0,0);                             // повернути форму монстра
  ox.globalCompositeOperation='source-over';ox.setTransform(1,0,0,1,0,0);
  ctx.drawImage(oc,e.x-h,e.y-h,B,B);
}

// Сірий імпульс від башти (на землі) та уламки (зверху)
export function drawStonePulse(ctx,fx){
  const k=Math.min(1,fx.t/.3);if(k>=1)return;const r=fx.R*k;
  ctx.save();const g=ctx.createRadialGradient(fx.x,fx.y,Math.max(0,r-30),fx.x,fx.y,r+2);
  g.addColorStop(0,'rgba(200,195,185,0)');g.addColorStop(.85,`rgba(210,205,195,${.35*(1-k)})`);g.addColorStop(1,'rgba(230,225,215,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(fx.x,fx.y,r+2,0,7);ctx.fill();ctx.restore();
}
export function drawChips(ctx,fx){for(const c of fx.chips){ctx.globalAlpha=Math.min(1,c.t*3);ctx.fillStyle=c.s>2?'#8a837a':'#5a544e';ctx.fillRect(c.x-c.s/2,c.y-c.s/2,c.s,c.s)}ctx.globalAlpha=1}
