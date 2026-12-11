// Кампанія: 10 глав × 25 рівнів × 4 складності; характеристики монстрів
export const SOUL_CHANCE=0.005;
export const CHAPTERS=10,PER=25;
export const DIFFS=['Звичайний','Середній','Складний','Пекло'];
export const CH_NAMES=['Поля','Ліс','Болота','Печери','Гори','Пустеля','Крижані землі','Вулкан','Прокляті землі','Прірва'];
const HM=[1,2.5,6,15],DM=[1,1.5,2,3],GM=[1,2,4,8];
export const isBoss=l=>l%5===0;           // кожен 5-й рівень глави — бос
export const num=(ch,l)=>ch*PER+l;        // наскрізний номер рівня 1..250
// загальне посилення всіх монстрів (здоров'я і шкода): +10%
export const POWER=1.1;
export const mon=(n,boss=false,diff=0)=>({hp:Math.round((12+5*n)*(boss?8:1)*HM[diff]*POWER),speed:Math.round(boss?30:Math.min(70,28+n*.4)),dps:+((boss?4:1)*DM[diff]*POWER).toFixed(1),gold:Math.round((boss?40:4+(n>>3))*GM[diff]),count:Math.min(60,6+Math.floor(n*.4))});
