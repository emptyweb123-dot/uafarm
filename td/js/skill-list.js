// Каталог навичок (спільний для меню і бою). Усі відкриті.
// Покращення за ДУШІ: перезарядка (100 рівнів: 5 с → 2 с) і сила (100 рівнів: 100% → 500%;
// у кажанів 50% → 250%; у Прокляття бонус шкоди +50% → +250%). Кам'яний погляд: тривалість 1 с → 3 с, 20 рівнів.
export const SKILLS=[
  {id:'wave',icon:'wave',name:'Ударна хвиля',kind:'dmg',desc:p=>`Червоне кільце від башти до радіуса: ${p}% сили кожному монстру`},
  {id:'volley',icon:'volley',name:'Залп',kind:'dmg',desc:p=>`Вогняний снаряд у кожного монстра в радіусі: ${p}% сили`},
  {id:'bats',icon:'bats',name:'Атака кажанів',kind:'half',desc:p=>`Зграя 1,5 с кусає монстрів: ${p}% сили за укус, лікує башту на 50% шкоди`},
  {id:'eye',icon:'eye',name:'Око демона',kind:'dmg',desc:p=>`Промінь з ока турелі робить коло по радіусу: ${p}% сили`},
  {id:'curse',icon:'curse',name:'Прокляття',kind:'half',desc:p=>`6 с монстри в радіусі вдвічі повільніші й отримують +${p}% шкоди`},
  {id:'stone',icon:'stone',name:"Кам'яний погляд",kind:'dur',desc:p=>`Монстри в радіусі на ${p} с стають камінням`},
  {id:'meteor',icon:'meteor',name:'Пекельний дощ',kind:'dmg',desc:p=>`8 метеорів падають на монстрів: вибух ${p}% сили`},
  {id:'chain',icon:'chain',name:'Пекельна блискавка',kind:'dmg',desc:p=>`Блискавка перескакує між 8 монстрами: ${p}% сили кожному`}
];
export const SKILL=Object.fromEntries(SKILLS.map(s=>[s.id,s]));
const r2=v=>Math.round(v*100)/100;
// рівні: D.sk[id] = {cd, pw}
export const skLv=(D,id)=>D.sk[id]||{cd:0,pw:0};
export const pwMax=id=>SKILL[id].kind==='dur'?20:100;
export const CD_MAX=100;
export const skCd=(D,id,lv=skLv(D,id).cd)=>r2(5-3*lv/CD_MAX);                     // секунди
export function skPow(D,id,lv=skLv(D,id).pw){const k=SKILL[id].kind;               // % або секунди
  return k==='dur'?r2(1+2*lv/20):k==='half'?50+2*lv:100+4*lv}
export const skCost=lv=>1+Math.floor(lv*1.5);   // душі (як у «Темних дарах»)
export function skBuy(D,id,kind){const L=D.sk[id]||(D.sk[id]={cd:0,pw:0}),mx=kind==='cd'?CD_MAX:pwMax(id),c=skCost(L[kind]);
  if(L[kind]>=mx||D.souls<c)return false;D.souls-=c;L[kind]++;return true}
