// Постійні характеристики башти (зберігаються між боями) і валюти. Ключ: td_save
export const STATS=[
  {id:'hp',name:"Здоров'я",icon:'❤️',base:30,step:5,cost:30,grow:1.3,fmt:v=>v},
  {id:'dmg',name:'Сила',icon:'⚔️',base:10,step:2,cost:30,grow:1.3,fmt:v=>v},
  {id:'rate',name:'Швидкість атаки',icon:'⚡',base:1,step:.1,cost:40,grow:1.3,fmt:v=>v.toFixed(1)+' уд/с'},
  {id:'def',name:'Захист',icon:'🛡️',base:5,step:1,cost:40,grow:1.3,fmt:v=>v},
  {id:'range',name:'Радіус атаки',icon:'🎯',base:150,step:10,cost:40,grow:1.3,fmt:v=>v}
];
export const TARGETS={id:'targets',name:'Кількість цілей',icon:'🎯',base:1,step:1,cost:200,grow:2.5,fmt:v=>v};
export const GOLDUP={id:'goldmul',name:'Золото з монстрів',icon:'🪙',base:100,step:10,cost:60,grow:1.5,fmt:v=>v+'%'};
export const SOULUP={id:'souls',name:'Душі з монстра',icon:'👻',base:1,step:1,cost:150,grow:2,fmt:v=>v};
const ALL=[...STATS,TARGETS,GOLDUP,SOULUP],KEY='td_save';
export function load(){let d={};try{d=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  d.gold=+d.gold||0;d.gems=+d.gems||0;d.souls=+d.souls||0;
  if(!d.prog){d.prog=[0,1,2,3].map(()=>Array(10).fill(0));if(d.done)d.prog[0][0]=Math.min(25,+d.done)}delete d.done;
  if(!d.sel||typeof d.sel!=='object')d.sel={d:0,c:0,l:1};d.auto=d.auto!==false;d.lv=d.lv||{};for(const s of ALL)d.lv[s.id]=+d.lv[s.id]||0;return d}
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
export const val=(d,id)=>{const s=find(id);return Math.round((s.base+s.step*d.lv[id])*100)/100};
export const cost=(d,id)=>{const s=find(id);return Math.floor(s.cost*Math.pow(s.grow,d.lv[id]))};
export function buy(d,id){const c=cost(d,id);if(d.gold<c)return false;d.gold-=c;d.lv[id]++;save(d);return true}
