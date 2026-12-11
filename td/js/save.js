// Постійні характеристики башти (зберігаються між боями) і валюти. Ключ: td_save
// Башта: покращення за ЗОЛОТО, до 1000 рівня (цілі — до 10). Покращення «Покращення» — за ДУШІ, у відсотках, до 100 рівня.
export const STATS=[
  {id:'hp',name:"Здоров'я",icon:'heart',base:30,step:5,cost:30,max:1000,cur:'gold',fmt:v=>v},
  {id:'dmg',name:'Сила',icon:'sword',base:10,step:2,cost:30,max:1000,cur:'gold',fmt:v=>v},
  {id:'rate',name:'Швидкість атаки',short:'Швидкість',icon:'bolt',base:1,step:.01,cost:40,max:1000,cur:'gold',fmt:v=>v.toFixed(2)+' уд/с'},
  {id:'def',name:'Захист',icon:'shield',base:5,step:1,cost:40,max:1000,cur:'gold',fmt:v=>v},
  {id:'range',name:'Радіус атаки',short:'Радіус',icon:'target',base:150,step:.5,cost:40,max:1000,cur:'gold',fmt:v=>v}
];
export const TARGETS={id:'targets',name:'Кількість цілей',short:'Цілі',icon:'crowd',base:1,step:1,cost:200,max:9,cur:'gold',fmt:v=>v,shift:1};
export const GOLDUP={id:'goldmul',name:'Золото з монстрів',icon:'coin',base:100,step:5,max:100,cur:'souls',fmt:v=>v+'%'};
export const SOULUP={id:'souls',name:'Душі з монстра',icon:'soul',base:100,step:2,max:100,cur:'souls',fmt:v=>v+'%'};
export const SOULCH={id:'soulch',name:'Шанс дропа душ',icon:'luck',base:.5,step:.045,max:100,cur:'souls',fmt:v=>v.toFixed(2)+'%'};
export const GOLD2={id:'gold2',name:'Шанс х2 золота',short:'Х2 золота',icon:'coins',base:.5,step:.045,max:100,cur:'souls',fmt:v=>v.toFixed(2)+'%'};
export const CRIT={id:'crit',name:'Шанс критичного удару',short:'Шанс криту',icon:'crit',base:2,step:.43,max:100,cur:'souls',fmt:v=>v.toFixed(2)+'%'};
export const CRITD={id:'critd',name:'Сила критичного удару',short:'Сила криту',icon:'critd',base:110,step:2.4,max:100,cur:'souls',fmt:v=>(Math.round(v*10)/10)+'%'};
export const GEMCH={id:'gemch',name:'Шанс кристала з монстра',icon:'gem',base:.01,step:.0099,max:100,cur:'souls',fmt:v=>v.toFixed(2)+'%'};
const ALL=[...STATS,TARGETS,GOLDUP,SOULUP,SOULCH,GOLD2,CRIT,CRITD,GEMCH],KEY='td_save';
export function load(){let d={};try{d=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  d.gold=+d.gold||0;d.gems=+d.gems||0;d.souls=+d.souls||0;
  if(!d.prog){d.prog=[0,1,2,3].map(()=>Array(10).fill(0));if(d.done)d.prog[0][0]=Math.min(25,+d.done)}delete d.done;
  if(!d.sel||typeof d.sel!=='object')d.sel={d:0,c:0,l:1};d.auto=d.auto!==false;d.sk=d.sk&&typeof d.sk==='object'?d.sk:{};for(const k in d.sk){const v=d.sk[k]||{};d.sk[k]={cd:Math.min(100,Math.max(0,Math.floor(+v.cd)||0)),pw:Math.min(k==='stone'?20:100,Math.max(0,Math.floor(+v.pw)||0))}}d.skills=Array.from({length:5},(_,i)=>{const v=(d.skills||[])[i];return typeof v==='string'?v:null});d.lv=d.lv||{};for(const s of ALL)d.lv[s.id]=Math.min(s.max,Math.max(0,Math.floor(+d.lv[s.id])||0));return d}
export function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
// прогрес кампанії: prog[складність][глава] = пройдено рівнів (0..25)
export const PER=25,NCH=10;
export const chDone=(d,df,c)=>d.prog[df][c];
export const diffOpen=(d,df)=>df===0||d.prog[df-1].every(v=>v>=PER);
export const chOpen=(d,df,c)=>diffOpen(d,df)&&(c===0||d.prog[df][c-1]>=PER);
export const lvOpen=(d,df,c,l)=>chOpen(d,df,c)&&l<=d.prog[df][c]+1;
export const totalDone=d=>d.prog.flat().reduce((a,b)=>a+b,0);
export function fixSel(d,df,c,l){df=+df||0;c=+c||0;l=+l||1;
  if(df<0||df>3||c<0||c>9||l<1||l>PER||!lvOpen(d,df,c,l))return {d:0,c:0,l:1};return {d:df,c,l}}
export function nextOf(d,df,c,l){if(l<PER)return {d:df,c,l:l+1};
  if(c<NCH-1)return lvOpen(d,df,c+1,1)?{d:df,c:c+1,l:1}:null;
  return df<3&&diffOpen(d,df+1)?{d:df+1,c:0,l:1}:null}
const find=id=>ALL.find(s=>s.id===id);
export const val=(d,id)=>{const s=find(id);return Math.round((s.base+s.step*d.lv[id])*1000)/1000};
export const maxed=(d,id)=>d.lv[id]>=find(id).max;
export const level=(d,id)=>{const s=find(id);return d.lv[id]+(s.shift||0)};   // рівень для показу
export const maxLevel=id=>{const s=find(id);return s.max+(s.shift||0)};
export const cost=(d,id)=>{const s=find(id),l=d.lv[id];
  if(s.cur==='souls')return 1+Math.floor(l*1.5);
  if(id==='targets')return s.cost*Math.pow(2,l);
  return Math.floor(s.cost*Math.pow(1+l/4,1.4))};
export function buy(d,id){const s=find(id),c=cost(d,id);if(maxed(d,id)||d[s.cur]<c)return false;d[s.cur]-=c;d.lv[id]++;save(d);return true}
