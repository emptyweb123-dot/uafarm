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
  d.gold=+d.gold||0;d.gems=+d.gems||0;d.souls=+d.souls||0;d.done=+d.done||0;d.sel=+d.sel||1;d.auto=d.auto!==false;d.lv=d.lv||{};for(const s of ALL)d.lv[s.id]=+d.lv[s.id]||0;return d}
export function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
const find=id=>ALL.find(s=>s.id===id);
export const val=(d,id)=>{const s=find(id);return Math.round((s.base+s.step*d.lv[id])*100)/100};
export const cost=(d,id)=>{const s=find(id);return Math.floor(s.cost*Math.pow(s.grow,d.lv[id]))};
export function buy(d,id){const c=cost(d,id);if(d.gold<c)return false;d.gold-=c;d.lv[id]++;save(d);return true}
