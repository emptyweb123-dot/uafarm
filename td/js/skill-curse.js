// Навичка «Прокляття»: з турелі летять фіолетові душі до кожного монстра в радіусі;
// проклятий монстр 6 с рухається вдвічі повільніше й отримує +50% шкоди. Під ним горить печать.
export const CURSE={dur:6,slow:.5,amp:1.5};

export function castCurse(tx,ty,targets){return {wisps:targets.map((e,i)=>({e,sx:tx,sy:ty,k:-i*.03,x:tx,y:ty,tr:[]}))}}

export function curseStep(c,dt){
  for(const w of c.wisps){w.k+=dt*2.4;if(w.k<0)continue;const k=Math.min(1,w.k),e=w.e,mx=(w.sx+e.x)/2,my=Math.min(w.sy,e.y)-50;
    w.tr.push([w.x,w.y]);if(w.tr.length>7)w.tr.shift();
    w.x=(1-k)*(1-k)*w.sx+2*(1-k)*k*mx+k*k*e.x;w.y=(1-k)*(1-k)*w.sy+2*(1-k)*k*my+k*k*e.y;
    if(k>=1&&!w.done){w.done=true;if(e.hp>0){e.curse=CURSE.dur;e.cin=0}}}
  c.wisps=c.wisps.filter(w=>!w.done);return c.wisps.length>0;
}

export function drawCurseWisps(ctx,c){
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const w of c.wisps){if(w.k<0)continue;
    w.tr.forEach(([x,y],i)=>{ctx.fillStyle=`rgba(150,40,255,${.08*i})`;ctx.beginPath();ctx.arc(x,y,2+i*.6,0,7);ctx.fill()});
    const g=ctx.createRadialGradient(w.x,w.y,0,w.x,w.y,9);g.addColorStop(0,'rgba(240,200,255,1)');g.addColorStop(.35,'rgba(170,60,255,.8)');g.addColorStop(1,'rgba(80,0,160,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(w.x,w.y,9,0,7);ctx.fill()}
  ctx.restore();
}

// Печать під проклятим монстром (малювати перед монстром)
export function drawSigil(ctx,e,t){
  if(!(e.curse>0))return;const a=Math.min(1,e.curse/.6,(e.cin||0)/.25),R=e.r*2.1*(.6+.4*Math.min(1,(e.cin||0)/.25));
  ctx.save();ctx.translate(e.x,e.y+e.r*.55);ctx.scale(1,.42);ctx.rotate(t*1.4);ctx.globalCompositeOperation='lighter';
  ctx.strokeStyle=`rgba(140,30,255,${.35*a})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();
  ctx.strokeStyle=`rgba(200,110,255,${.95*a})`;ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,R*.78,0,7);ctx.stroke();
  ctx.beginPath();for(let i=0;i<=5;i++){const q=-Math.PI/2+i*4*Math.PI/5;ctx[i?'lineTo':'moveTo'](Math.cos(q)*R*.78,Math.sin(q)*R*.78)}ctx.stroke();
  ctx.fillStyle=`rgba(120,20,200,${.18*a})`;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
  ctx.restore();
}

// Фіолетовий серпанок над проклятим монстром (малювати після монстра)
export function drawCurseAura(ctx,e,t){
  if(!(e.curse>0))return;const a=Math.min(1,e.curse/.6);ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){const p=(t*.9+i/3)%1,x=e.x+Math.sin(t*3+i*2)*e.r*.6,y=e.y-e.r-p*14;
    ctx.fillStyle=`rgba(170,70,255,${.55*a*(1-p)})`;ctx.beginPath();ctx.arc(x,y,1.6+p*1.5,0,7);ctx.fill()}
  ctx.restore();
}
