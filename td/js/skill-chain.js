// Навичка «Пекельна блискавка»: з турелі б'є блискавка в найближчого монстра й перескакує
// на наступних (до 8, стрибок до 110 px). Кожному — 120% сили башти.
export const CHAIN={n:8,jump:110,hop:.06,life:.55,mult:1.2};

export function castChain(tx,ty,enemies,inRange){
  const nodes=[],used=new Set();let px=tx,py=ty;
  let cur=enemies.filter(inRange).sort((a,b)=>Math.hypot(a.x-tx,a.y-ty)-Math.hypot(b.x-tx,b.y-ty))[0];
  while(cur&&nodes.length<CHAIN.n){used.add(cur);nodes.push({e:cur,x:cur.x,y:cur.y-cur.r*.4});px=cur.x;py=cur.y;
    cur=enemies.filter(e=>!used.has(e)&&e.hp>0&&Math.hypot(e.x-px,e.y-py)<=CHAIN.jump).sort((a,b)=>Math.hypot(a.x-px,a.y-py)-Math.hypot(b.x-px,b.y-py))[0]}
  return {t:0,tx,ty,nodes,hits:0};
}

export function chainStep(c,dt,dmg,onHit){
  c.t+=dt;while(c.hits<c.nodes.length&&c.t>=c.hits*CHAIN.hop){const n=c.nodes[c.hits++];if(n.e.hp>0){n.x=n.e.x;n.y=n.e.y-n.e.r*.4;onHit(n.e,Math.floor(dmg*CHAIN.mult))}}
  return c.t<c.nodes.length*CHAIN.hop+CHAIN.life;
}

function bolt(ctx,x1,y1,x2,y2,j){const n=Math.max(3,Math.hypot(x2-x1,y2-y1)/12|0),nx=-(y2-y1),ny=x2-x1,l=Math.hypot(nx,ny)||1;
  ctx.moveTo(x1,y1);for(let i=1;i<n;i++){const k=i/n,o=(Math.random()-.5)*j;ctx.lineTo(x1+(x2-x1)*k+nx/l*o,y1+(y2-y1)*k+ny/l*o)}ctx.lineTo(x2,y2)}

export function drawChain(ctx,c){
  const shown=c.hits;if(!shown)return;const end=c.nodes.length*CHAIN.hop,a=c.t<end?1:Math.max(0,1-(c.t-end)/CHAIN.life);
  if(a<=0)return;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';
  const pts=[[c.tx,c.ty],...c.nodes.slice(0,shown).map(n=>[n.x,n.y])];
  for(const[w,col,j]of[[9,`rgba(255,20,80,${.25*a})`,14],[4,`rgba(255,60,120,${.7*a})`,12],[1.5,`rgba(255,230,240,${a})`,12]]){
    ctx.lineWidth=w;ctx.strokeStyle=col;ctx.beginPath();for(let i=1;i<pts.length;i++)bolt(ctx,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],j);ctx.stroke()}
  for(const[x,y]of pts.slice(1)){const g=ctx.createRadialGradient(x,y,0,x,y,14);g.addColorStop(0,`rgba(255,220,235,${a})`);g.addColorStop(.4,`rgba(255,40,100,${.6*a})`);g.addColorStop(1,'rgba(120,0,40,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill()}
  ctx.restore();
}
