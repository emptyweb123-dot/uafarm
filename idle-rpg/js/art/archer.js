// Малюнок персонажа «Лучник» (SVG): капюшон з пером, плащ, колчан, перев'язь, пояс із сумкою, наручі, лук.
// Кольори та анімація задаються параметрами. anim: 'idle' (дихання), 'attack' (постріл по колу), 'none'.
// Клас «shot» (додає бій у lab.js) програє один постріл.
export const ARCHER_DEFAULTS = {
  skin: '#f2c9a0', tunic: '#3fa56b', hood: '#2c7a4b', pants: '#6b4a2f', boots: '#4a321f',
  belt: '#7a4b25', bow: '#a0693a', quiver: '#7a4b25', hair: '#6b3f1d', feather: '#e0453a',
};

function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(p < 0 ? v * (1 + p) : v + (255 - v) * p);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('');
}

let uid = 0;
export function archerSVG(opts = {}) {
  const c = { ...ARCHER_DEFAULTS, ...opts };
  const anim = opts.anim || 'idle';
  const u = ++uid;
  const K = '#241408';   // колір контуру
  const grad = (id, col) => `<linearGradient id="${id}${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(col, .25)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, -.3)}"/></linearGradient>`;
  return `<svg class="archer ${anim}" viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
  <defs>${grad('t', c.tunic)}${grad('h', c.hood)}${grad('p', c.pants)}
    <radialGradient id="f${u}" cx=".4" cy=".35" r=".85"><stop offset="0" stop-color="${shade(c.skin, .2)}"/><stop offset=".6" stop-color="${c.skin}"/><stop offset="1" stop-color="${shade(c.skin, -.18)}"/></radialGradient>
  </defs>
  <ellipse class="a-shadow" cx="100" cy="248" rx="52" ry="9" fill="rgba(0,0,0,.35)"/>
  <g class="fig">
    <path d="M72 98 Q50 146 54 206 Q76 222 106 208 L108 102 Z" fill="${shade(c.hood, -.35)}" stroke="#12291b" stroke-width="2.5"/>
    <path d="M62 120 Q58 160 62 196" stroke="${shade(c.hood, -.5)}" stroke-width="2" fill="none"/>
    <g transform="rotate(-14 62 118)">
      <line x1="54" y1="74" x2="52" y2="42" stroke="#e8d9b0" stroke-width="3"/><path d="M52 42 l-6 8 M52 42 l6 8 M52 50 l-6 8 M52 50 l6 8" stroke="${c.feather}" stroke-width="2.6"/>
      <line x1="62" y1="74" x2="63" y2="36" stroke="#e8d9b0" stroke-width="3"/><path d="M63 36 l-6 8 M63 36 l6 8 M63 44 l-6 8 M63 44 l6 8" stroke="#f4efe0" stroke-width="2.6"/>
      <line x1="70" y1="74" x2="74" y2="44" stroke="#e8d9b0" stroke-width="3"/><path d="M74 44 l-6 8 M74 44 l6 8 M74 52 l-6 8 M74 52 l6 8" stroke="${c.feather}" stroke-width="2.6"/>
      <rect x="46" y="72" width="30" height="74" rx="9" fill="${c.quiver}" stroke="${K}" stroke-width="2.5"/>
      <rect x="46" y="72" width="30" height="12" rx="6" fill="${shade(c.quiver, .3)}" stroke="${K}" stroke-width="2"/>
      <path d="M50 100 H72 M50 118 H72" stroke="${shade(c.quiver, -.4)}" stroke-width="3"/>
      <path d="M52 90 Q61 96 70 90" stroke="${shade(c.quiver, .3)}" stroke-width="2" fill="none"/>
    </g>
    <rect x="77" y="172" width="21" height="50" rx="7" fill="url(#p${u})" stroke="${K}" stroke-width="2"/>
    <rect x="103" y="172" width="21" height="50" rx="7" fill="url(#p${u})" stroke="${K}" stroke-width="2"/>
    <rect x="72" y="214" width="30" height="31" rx="10" fill="${c.boots}" stroke="${K}" stroke-width="2.5"/>
    <rect x="102" y="214" width="30" height="31" rx="10" fill="${c.boots}" stroke="${K}" stroke-width="2.5"/>
    <rect x="70" y="210" width="34" height="10" rx="5" fill="${shade(c.boots, .35)}" stroke="${K}" stroke-width="2"/>
    <rect x="100" y="210" width="34" height="10" rx="5" fill="${shade(c.boots, .35)}" stroke="${K}" stroke-width="2"/>
    <path d="M74 238 H100 M104 238 H130" stroke="${shade(c.boots, -.4)}" stroke-width="3" stroke-linecap="round"/>
    <path d="M68 102 Q100 88 132 102 L139 186 L132 195 L122 188 L112 196 L100 188 L88 196 L78 188 L68 195 L61 186 Z" fill="url(#t${u})" stroke="#1d4d31" stroke-width="3" stroke-linejoin="round"/>
    <path d="M86 95 L100 122 L114 95 Q100 89 86 95 Z" fill="${shade(c.tunic, .3)}" stroke="#1d4d31" stroke-width="2"/>
    <path d="M94 104 l12 0 M95 110 l10 0 M97 116 l6 0" stroke="${c.belt}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M80 100 L126 180" stroke="${c.belt}" stroke-width="8" stroke-linecap="round"/>
    <path d="M80 100 L126 180" stroke="${shade(c.belt, .35)}" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 5"/>
    <rect x="62" y="156" width="78" height="12" rx="4" fill="${c.belt}" stroke="${K}" stroke-width="2"/>
    <rect x="95" y="153" width="14" height="18" rx="3" fill="#ffc233" stroke="#7a5a00" stroke-width="2"/>
    <rect x="99" y="158" width="6" height="8" rx="1.5" fill="${shade(c.belt, -.3)}"/>
    <rect x="65" y="161" width="20" height="18" rx="6" fill="${shade(c.belt, .12)}" stroke="${K}" stroke-width="2"/>
    <path d="M65 168 H85" stroke="${K}" stroke-width="1.5"/><circle cx="75" cy="169" r="1.8" fill="#ffc233"/>
    <ellipse cx="72" cy="106" rx="13" ry="9" fill="${c.belt}" stroke="${K}" stroke-width="2.2" transform="rotate(-16 72 106)"/>
    <path d="M76 110 Q94 130 108 130" stroke="${c.tunic}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M76 110 Q94 130 108 130" stroke="#1d4d31" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5" transform="translate(0 -8)"/>
    <path d="M101 128 L112 130" stroke="${c.belt}" stroke-width="16" stroke-linecap="butt"/>
    <path d="M101 122 V138 M107 122 V138" stroke="${shade(c.belt, .35)}" stroke-width="1.5"/>
    <circle cx="120" cy="130" r="7.5" fill="${c.skin}" stroke="#7a5230" stroke-width="1.6"/>
    <rect x="92" y="88" width="16" height="14" fill="${shade(c.skin, -.12)}"/>
    <circle cx="73" cy="72" r="5.5" fill="${c.skin}" stroke="#7a5230" stroke-width="1.6"/><circle cx="127" cy="72" r="5.5" fill="${c.skin}" stroke="#7a5230" stroke-width="1.6"/>
    <circle cx="100" cy="68" r="27" fill="url(#f${u})" stroke="#7a5230" stroke-width="2"/>
    <path d="M76 62 Q80 48 94 51 Q86 57 88 64 Q82 58 76 68 Z" fill="${c.hair}"/>
    <path d="M124 62 Q120 49 106 52 Q114 58 112 65 Q118 59 124 68 Z" fill="${c.hair}"/>
    <path d="M72 60 Q54 70 56 94 Q70 88 75 76 Z" fill="${shade(c.hood, -.25)}" stroke="#1d4d31" stroke-width="2.5"/>
    <path d="M70 78 Q66 30 100 27 Q134 30 130 78 Q120 53 100 51 Q80 53 70 78 Z" fill="url(#h${u})" stroke="#1d4d31" stroke-width="3" stroke-linejoin="round"/>
    <path d="M77 70 Q100 46 123 70" stroke="${shade(c.hood, -.45)}" stroke-width="2" fill="none"/>
    <path d="M118 38 Q146 24 156 4 Q142 20 126 32 Z" fill="${c.feather}" stroke="#7a1f18" stroke-width="2" stroke-linejoin="round"/>
    <path d="M122 36 Q142 22 154 6" stroke="${shade(c.feather, .45)}" stroke-width="1.5" fill="none"/>
    <ellipse cx="90" cy="72" rx="4.6" ry="5.4" fill="#fff" stroke="#4a2f17" stroke-width="1"/><ellipse cx="110" cy="72" rx="4.6" ry="5.4" fill="#fff" stroke="#4a2f17" stroke-width="1"/>
    <circle cx="91.4" cy="72.6" r="3.2" fill="#3b78b5"/><circle cx="111.4" cy="72.6" r="3.2" fill="#3b78b5"/>
    <circle cx="91.6" cy="72.8" r="1.6" fill="#10101c"/><circle cx="111.6" cy="72.8" r="1.6" fill="#10101c"/>
    <circle cx="92.6" cy="71" r="1" fill="#fff"/><circle cx="112.6" cy="71" r="1" fill="#fff"/>
    <path d="M83 64 Q90 61 96 63 M104 63 Q110 61 117 64" stroke="${c.hair}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M101 77 Q105 82 100 83" stroke="${shade(c.skin, -.3)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M93 86 Q100 90 108 85" stroke="#8a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="84" cy="81" r="4.5" fill="rgba(255,110,110,.28)"/><circle cx="116" cy="81" r="4.5" fill="rgba(255,110,110,.28)"/>
    <ellipse cx="128" cy="106" rx="13" ry="9" fill="${c.belt}" stroke="${K}" stroke-width="2.2" transform="rotate(16 128 106)"/>
    <path d="M158 56 Q202 128 158 200" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M158 56 Q202 128 158 200" stroke="${c.bow}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M158 56 Q200 128 158 200" stroke="${shade(c.bow, .4)}" stroke-width="2" fill="none" stroke-linecap="round" transform="translate(-2 0)"/>
    <circle cx="158" cy="56" r="4" fill="${shade(c.bow, .45)}" stroke="${K}" stroke-width="1.5"/><circle cx="158" cy="200" r="4" fill="${shade(c.bow, .45)}" stroke="${K}" stroke-width="1.5"/>
    <path class="string-drawn" d="M158 56 L120 130 L158 200" stroke="#f5f0d0" stroke-width="1.8" fill="none"/>
    <line class="string-rest" x1="158" y1="56" x2="158" y2="200" stroke="#f5f0d0" stroke-width="1.8"/>
    <g class="arrow">
      <line x1="120" y1="130" x2="196" y2="130" stroke="#e9dcb5" stroke-width="3.4" stroke-linecap="round"/>
      <polygon points="194,123 211,130 194,137" fill="#cfd6e0" stroke="#667085" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M194 126 L204 130" stroke="#fff" stroke-width="1.2"/>
      <path d="M121 130 l-9 -7 h7 l8 7 Z M121 130 l-9 7 h7 l8 -7 Z" fill="${c.feather}" stroke="#7a1f18" stroke-width="1"/>
    </g>
    <path d="M126 108 Q150 112 174 128" stroke="${c.tunic}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M156 121 L168 126" stroke="${c.belt}" stroke-width="16" stroke-linecap="butt"/>
    <path d="M160 114 V130 M165 116 V132" stroke="${shade(c.belt, .35)}" stroke-width="1.5"/>
    <rect x="174" y="114" width="10" height="30" rx="4" fill="${shade(c.belt, -.1)}" stroke="${K}" stroke-width="1.8"/>
    <path d="M174 122 H184 M174 130 H184 M174 138 H184" stroke="${shade(c.belt, .3)}" stroke-width="1.3"/>
    <circle cx="177" cy="129" r="8" fill="${c.skin}" stroke="#7a5230" stroke-width="1.6"/>
    <path d="M173 127 Q177 123 182 126" stroke="#7a5230" stroke-width="1.4" fill="none"/>
  </g>
</svg>`;
}
