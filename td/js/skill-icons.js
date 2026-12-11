// Детальні кольорові іконки навичок (SVG з градієнтами й світінням). sic('wave') → <svg>
const glow=(id,s=1.2)=>`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const rg=(id,stops,cx=50,cy=50,r=50)=>`<radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="${r}%">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const lg=(id,stops,x1=0,y1=0,x2=0,y2=1)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
// фон-медальйон із кольоровим світінням
const bg=(id,c)=>({d:rg(id+'bg',[[0,c],[.55,'#1a0c12'],[1,'#060407']]),s:`<circle cx="24" cy="24" r="23" fill="url(#${id}bg)"/>`});

const I={
wave(){const b=bg('sw','#5a0a12');return `<defs>${b.d}${glow('swg',1.4)}${rg('swc',[[0,'#fff3e8'],[.35,'#ff5a40'],[1,'#8e0d18']])}</defs>${b.s}
 <g filter="url(#swg)" fill="none"><ellipse cx="24" cy="25" rx="20" ry="20" stroke="#8e1822" stroke-width="1.4" opacity=".55"/>
 <circle cx="24" cy="24" r="16" stroke="#c8202c" stroke-width="2.4" opacity=".8"/><circle cx="24" cy="24" r="16" stroke="#ffb0a0" stroke-width=".7"/>
 <circle cx="24" cy="24" r="10.5" stroke="#ff3a30" stroke-width="2.8"/><circle cx="24" cy="24" r="10.5" stroke="#ffe0d0" stroke-width=".8"/></g>
 <circle cx="24" cy="24" r="5" fill="url(#swc)" filter="url(#swg)"/>
 <path d="M24 3v4M24 41v4M3 24h4M41 24h4M9 9l3 3M39 9l-3 3M9 39l3-3M39 39l-3-3" stroke="#ff6a50" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`},

volley(){const b=bg('vo','#5a1a08');const ball=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#voc)" filter="url(#vog)"/>`;
 const tail=(x1,y1,x2,y2,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="url(#vot)" stroke-width="${w}" stroke-linecap="round"/>`;
 return `<defs>${b.d}${glow('vog',1)}${rg('voc',[[0,'#fffbe8'],[.3,'#ffc040'],[.7,'#ff4a14'],[1,'#a01008']])}${lg('vot',[[0,'#ff3a10',],[1,'#ffd080']],0,1,1,0)}</defs>${b.s}
 <circle cx="11" cy="37" r="6" fill="#ff5a20" opacity=".25" filter="url(#vog)"/><circle cx="11" cy="37" r="3.5" fill="#3a1a14" stroke="#ff8a40" stroke-width="1"/>
 ${tail(13,35,33,12,3.2)}${tail(14,37,39,26,2.8)}${tail(12,33,22,8,2.6)}${tail(14,39,30,38,2.2)}
 ${ball(34,11,4.6)}${ball(40,26,4)}${ball(22,8,3.6)}${ball(31,38,3.4)}`},

bats(){const b=bg('bt','#4a0816');
 const bat=(x,y,s,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M0-2.5l1.4-3 .9 2.4c3-3.6 8-4.6 12.6-2.4-2.3 1.1-3.4 3.5-3.5 5.6-1.7-1.1-4-1-5.6.4-.8-1.4-2.6-2-4-1.4L0 4l-1.8-4.4c-1.4-.6-3.2 0-4 1.4-1.6-1.4-3.9-1.5-5.6-.4-.1-2.1-1.2-4.5-3.5-5.6C-10.3-7.2-5.3-6.2-2.3-2.6l.9-2.4z" fill="url(#btw)" stroke="#d04a6a" stroke-width=".5"/>
 <path d="M2 -1.5l4-2.6M2-1l6 .6M-2-1.5l-4-2.6M-2-1l-6 .6" stroke="#7a2a40" stroke-width=".5"/><circle cx="-.9" cy="-1.6" r=".55" fill="#ff3a2a"/><circle cx=".9" cy="-1.6" r=".55" fill="#ff3a2a"/></g>`;
 return `<defs>${b.d}${rg('btm',[[0,'#ff6a5a'],[.6,'#a0101c'],[1,'#a0101c00']])}${lg('btw',[[0,'#3a1a28'],[1,'#0c060a']])}</defs>${b.s}
 <circle cx="27" cy="18" r="13" fill="url(#btm)" opacity=".85"/>${bat(24,22,1.25)}${bat(12,35,.75,.9)}${bat(36,36,.65,.85)}`},

eye(){const b=bg('ey','#5a0610');return `<defs>${b.d}${glow('eyg',1.3)}${rg('eyi',[[0,'#fff0c0'],[.25,'#ffb030'],[.6,'#e02014'],[1,'#4a0408']])}${lg('eys',[[0,'#3a2a2a'],[1,'#120a0c']])}</defs>${b.s}
 <path d="M3 24C9 13 16 9 24 9s15 4 21 15c-6 11-13 15-21 15S9 35 3 24z" fill="url(#eys)" stroke="#a8834e" stroke-width="1"/>
 <path d="M7 24c5-8 10.5-11 17-11s12 3 17 11c-5 8-10.5 11-17 11S12 32 7 24z" fill="#f0e0d0"/>
 <path d="M8 23c3 1 5 0 7-2M9 27c3-.5 5 .5 6 2M40 23c-3 1-5 0-7-2M39 27c-3-.5-5 .5-6 2" stroke="#c0303a" stroke-width=".7" fill="none"/>
 <circle cx="24" cy="24" r="9.5" fill="url(#eyi)" filter="url(#eyg)"/>
 <path d="M24 15.5c1.6 2.6 2.4 5.4 2.4 8.5s-.8 5.9-2.4 8.5c-1.6-2.6-2.4-5.4-2.4-8.5s.8-5.9 2.4-8.5z" fill="#120406"/>
 <circle cx="20.5" cy="20.5" r="1.6" fill="#fff" opacity=".85"/>
 <path d="M24 3l-2 5h4zM10 7l1 4.5 3-2zM38 7l-1 4.5-3-2z" fill="#d8c8a8"/>`},

curse(){const b=bg('cu','#3a0a5a');const st=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*4*Math.PI/5;return(24+Math.cos(a)*14).toFixed(1)+' '+(24+Math.sin(a)*14).toFixed(1)}).join('L');
 const runes=[...Array(10)].map((_,i)=>{const a=i*Math.PI/5+.31,x=24+Math.cos(a)*18.5,y=24+Math.sin(a)*18.5;return `<path d="M${(x-1).toFixed(1)} ${(y-1.2).toFixed(1)}l1 2.4 1-2.4" stroke="#e0b0ff" stroke-width=".7" fill="none"/>`}).join('');
 return `<defs>${b.d}${glow('cug',1.3)}${rg('cuc',[[0,'#f0d0ff'],[.5,'#9a3aff'],[1,'#3a0a6a']])}</defs>${b.s}
 <g filter="url(#cug)" fill="none" stroke="#b060ff"><circle cx="24" cy="24" r="20.5" stroke-width="1.4"/><circle cx="24" cy="24" r="16.5" stroke-width="1"/>
 <path d="M${st}Z" stroke="#d090ff" stroke-width="1.6" stroke-linejoin="round"/></g>${runes}
 <circle cx="24" cy="24" r="4.2" fill="url(#cuc)" filter="url(#cug)"/><path d="M22.2 23.2h1.2v1.2h-1.2zM24.6 23.2h1.2v1.2h-1.2z" fill="#200030"/>`},

stone(){const b=bg('stn','#3a3630');return `<defs>${b.d}${lg('sts',[[0,'#d8d0c4'],[.5,'#8f877c'],[1,'#3e3934']])}${lg('sth',[[0,'#b8b0a2'],[1,'#5a544c']],0,0,1,1)}</defs>${b.s}
 <path d="M14 15C11 10 10 6 11 2c2 3 4 6 7.5 8.5M34 15c3-5 4-9 3-13-2 3-4 6-7.5 8.5" fill="url(#sth)" stroke="#2a2622" stroke-width=".8"/>
 <path d="M24 9c-8 0-12 5.5-12 13 0 4 1 7 3 10l3 6h12l3-6c2-3 3-6 3-10 0-7.5-4-13-12-13z" fill="url(#sts)" stroke="#2a2622" stroke-width="1"/>
 <path d="M15.5 22.5l5.5 1.5-1 2.6-4-1.2zM32.5 22.5L27 24l1 2.6 4-1.2z" fill="#2a2622"/>
 <path d="M18 33l2 2 2-1.8 2 1.8 2-1.8 2 1.8 2-2" stroke="#2a2622" stroke-width="1" fill="none"/>
 <path d="M24 9l-1.5 6 2 3-1.5 4M31 13l-2.5 4.5 1.5 2M13.5 28l3.5-1.2 1 3.5" stroke="#1e1b18" stroke-width=".8" fill="none"/>
 <path d="M17 13c2-1.6 4.5-2.4 7-2.4" stroke="#fff" stroke-width="1" opacity=".5" fill="none"/>
 <path d="M10 44l3-4 4 1 3-3 4 2 4-2 3 3 4-1 3 4z" fill="#5a544c" opacity=".9"/>`},

meteor(){const b=bg('me','#5a1a06');return `<defs>${b.d}${glow('meg',1.6)}${lg('met',[[0,'#ff2a08',],[.6,'#ff9a30'],[1,'#fff0c0']],1,0,0,1)}${rg('mer',[[0,'#7a4a3a'],[.6,'#3a1c14'],[1,'#1a0a06']],35,35,70)}</defs>${b.s}
 <path d="M44 3L22 21l-5 11 12-4z" fill="url(#met)" opacity=".55" filter="url(#meg)"/>
 <path d="M40 4L20 22M45 9L24 27M34 2L17 19" stroke="url(#met)" stroke-width="3.5" stroke-linecap="round" filter="url(#meg)"/>
 <circle cx="17" cy="31" r="10" fill="#ff6a20" opacity=".5" filter="url(#meg)"/>
 <path d="M10 26l4-5 7 0 5 4 1 7-4 6-8 1-5-4z" fill="url(#mer)" stroke="#ffb060" stroke-width="1.2"/>
 <circle cx="15" cy="28" r="1.8" fill="#1a0a06"/><circle cx="21" cy="33" r="1.3" fill="#1a0a06"/><circle cx="19" cy="26" r=".9" fill="#1a0a06"/>
 <path d="M12 36l-3 4M17 39l-1 4M23 37l2 3" stroke="#ff8a30" stroke-width="1.4" stroke-linecap="round"/>`},

chain(){const b=bg('ch','#5a0630');return `<defs>${b.d}${glow('chg',1.5)}${lg('chl',[[0,'#fff'],[.5,'#ffb0d8'],[1,'#ff2a80']])}</defs>${b.s}
 <g filter="url(#chg)" stroke-linejoin="round" stroke-linecap="round" fill="none">
 <path d="M27 3L14 22h9l-6 13 3 0-4 10 16-21h-9l7-12z" fill="url(#chl)" stroke="#ff4a9a" stroke-width="1"/>
 <path d="M30 24l6 4-2 5 5 3M19 29l-6 2-1 5-4 1M24 12l6-1 3 3" stroke="#ff7ab8" stroke-width="1.2"/></g>
 <circle cx="39" cy="36" r="2.2" fill="#ffd0e8" filter="url(#chg)"/><circle cx="8" cy="37" r="2" fill="#ffd0e8" filter="url(#chg)"/><circle cx="33" cy="14" r="1.8" fill="#ffd0e8" filter="url(#chg)"/>`}
};
export const sic=(id,cls='')=>`<svg class="si ${cls}" viewBox="0 0 48 48" aria-hidden="true">${I[id]?I[id]():''}</svg>`;
