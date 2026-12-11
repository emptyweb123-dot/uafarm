// Навички в бою: 5 слотів (D.skills), перезарядка й сила з рівнів (skill-list.js), кнопка АВТО сама використовує готові.
// api: {CX,CY,GY,CS,en(),range(),dmg(),hurt(e,d,c),heal(h),aim(a,f),fx}
import {SKILL,skCd,skPow} from './skill-list.js';
import {turretAt} from './castle.js';
import {castWave,waveStep,drawWaveGround,castVolley,WAVE,VOLLEY} from './skills.js';
import {castBats,batsStep,drawBats,BATS} from './skill-bats.js';
import {castBeam,beamStep,beamEnd,drawBeamGround,drawBeam,BEAM} from './skill-beam.js';
import {castCurse,curseStep,drawCurseWisps,drawSigil,drawCurseAura,CURSE} from './skill-curse.js';
import {STONE,castStone,stoneTick,stoneFx,drawStoneMon,drawStonePulse,drawChips} from './skill-stone.js';
import {castMeteors,meteorStep,drawMeteorGround,drawMeteors,METEOR} from './skill-meteor.js';
import {castChain,chainStep,drawChain,CHAIN} from './skill-chain.js';
export {CURSE};
const rnd=(a,b)=>a+Math.random()*(b-a);

export function makeSkills(slots,api,D){
  // сила з рівнів покращення
  const P=id=>skPow(D,id)/100;
  WAVE.mult=P('wave');VOLLEY.mult=P('volley');BATS.mult=P('bats');BEAM.mult=P('eye');METEOR.mult=P('meteor');CHAIN.mult=P('chain');
  CURSE.amp=1+P('curse');STONE.dur=skPow(D,'stone');
  const cdMax=slots.map(id=>id?skCd(D,id):1);
  const {CX,CY,GY,CS}=api,cd=slots.map(()=>0),A={waves:[],swarms:[],beams:[],curses:[],stones:[],meteors:[],chains:[]};let t=0;
  const inR=e=>e.hp>0&&Math.hypot(e.x-CX,e.y-CY)<=api.range()+e.r,tur=()=>turretAt(CX,GY,CS);
  // кожна навичка: повертає true, якщо спрацювала (тоді йде перезарядка)
  const cast={
    wave:()=>{A.waves.push(castWave(CX,CY,api.range(),api.dmg()));return true},
    volley:()=>{const[tx,ty]=tur(),tg=api.en().filter(inR);if(!tg.length)return false;api.aim(Math.atan2(tg[0].y-ty,tg[0].x-tx),1);api.shots(castVolley(tx,ty,tg,api.dmg()));return true},
    bats:()=>{const[tx,ty]=tur();A.swarms.push(castBats(tx,ty));return true},
    eye:()=>{const n=api.en().filter(inR).sort((a,b)=>Math.hypot(a.x-CX,a.y-CY)-Math.hypot(b.x-CX,b.y-CY))[0];A.beams.push(castBeam(n?Math.atan2(n.y-CY,n.x-CX):-Math.PI/2));return true},
    curse:()=>{const tg=api.en().filter(inR);if(!tg.length)return false;const[tx,ty]=tur();A.curses.push(castCurse(tx,ty,tg));return true},
    stone:()=>{const tg=api.en().filter(inR);if(!tg.length)return false;A.stones.push(castStone(CX,CY,api.range(),tg));return true},
    meteor:()=>{A.meteors.push(castMeteors());return true},
    chain:()=>{const[tx,ty]=tur(),c=castChain(tx,ty,api.en(),inR);if(!c.nodes.length)return false;api.aim(Math.atan2(c.nodes[0].y-ty,c.nodes[0].x-tx),1);A.chains.push(c);return true}
  };
  function use(i){const id=slots[i];if(!id||cd[i]>0||!cast[id])return false;if(cast[id]()){cd[i]=cdMax[i];return true}return false}
  function step(dt,auto){t+=dt;const en=api.en(),R=api.range(),dm=api.dmg();
    for(let i=0;i<cd.length;i++)cd[i]=Math.max(0,cd[i]-dt);
    if(auto&&en.some(inR))for(let i=0;i<slots.length;i++)if(slots[i]&&cd[i]<=0)use(i);
    A.swarms=A.swarms.filter(sw=>batsStep(sw,dt,en,inR,dm,(e,d)=>api.hurt(e,d,'#d070ff'),h=>api.heal(h)));
    A.waves=A.waves.filter(w=>waveStep(w,dt,en.filter(e=>e.hp>0),(e,d)=>api.hurt(e,d,'#ff9a50')));
    A.beams=A.beams.filter(bm=>beamStep(bm,dt,en.filter(e=>e.hp>0),CX,CY,R,dm,(e,d)=>api.hurt(e,d,'#ff5a5a')));
    const bm=A.beams[A.beams.length-1];if(bm&&bm.t<BEAM.dur){const[tx,ty]=tur(),[ex,ey]=beamEnd(bm,CX,CY,R);api.aim(Math.atan2(ey-ty,ex-tx),.7)}
    A.curses=A.curses.filter(c=>curseStep(c,dt));A.stones=A.stones.filter(f=>stoneFx(f,dt));
    A.meteors=A.meteors.filter(m=>meteorStep(m,dt,en,()=>{const c=en.filter(inR);if(c.length){const e=c[Math.random()*c.length|0];return[e.x,e.y]}const a=rnd(0,7),r=rnd(0,R);return[CX+Math.cos(a)*r,CY+Math.sin(a)*r]},dm,(e,d)=>api.hurt(e,d,'#ffb040')));
    A.chains=A.chains.filter(c=>chainStep(c,dt,dm,(e,d)=>api.hurt(e,d,'#ff70b0')))}
  // для руху монстрів: true — монстр закам'янів (стоїть і не б'є); множник швидкості від прокляття
  const frozen=(e,dt)=>{if(e.curse>0){e.curse-=dt;e.cin=(e.cin||0)+dt}return stoneTick(e,dt,A.stones[A.stones.length-1])};
  const speedMul=e=>e.curse>0?CURSE.slow:1,dmgMul=e=>e.curse>0?CURSE.amp:1;
  function drawGround(ctx){const R=api.range();for(const w of A.waves)drawWaveGround(ctx,w);for(const b of A.beams)drawBeamGround(ctx,b,CX,CY,R);
    for(const e of api.en())drawSigil(ctx,e,t);for(const f of A.stones)drawStonePulse(ctx,f);for(const m of A.meteors)drawMeteorGround(ctx,m)}
  const drawMonster=(ctx,e,tt,drawMon)=>{e.stone>0?drawStoneMon(ctx,e,tt,drawMon):drawMon(ctx,e,tt);drawCurseAura(ctx,e,tt)};
  function drawTop(ctx){const[tx,ty]=tur(),R=api.range();for(const sw of A.swarms)drawBats(ctx,sw);for(const b of A.beams)drawBeam(ctx,b,tx,ty,CX,CY,R,t);
    for(const c of A.curses)drawCurseWisps(ctx,c);for(const f of A.stones)drawChips(ctx,f);for(const m of A.meteors)drawMeteors(ctx,m);for(const c of A.chains)drawChain(ctx,c)}
  return {use,step,frozen,speedMul,dmgMul,drawGround,drawMonster,drawTop,cd,cdMax,slots,SKILL};
}
