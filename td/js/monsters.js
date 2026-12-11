// Характеристики монстрів залежно від хвилі (спільне для гри й екрана рівня)
export const SOUL_CHANCE=0.005;
export const isBossWave=w=>w%5===0;
export const mon=(w,boss=false)=>({hp:Math.round((12+w*6)*(boss?8:1)),speed:boss?30:28+w,dps:boss?4:1,gold:boss?40:4+(w>>1),count:boss?1:4+w*2});
