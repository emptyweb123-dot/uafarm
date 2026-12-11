// Малюнок персонажа «Лучник» (SVG). Кольори та анімація задаються параметрами — див. полігон lab.html.
export const ARCHER_DEFAULTS = {
  skin: '#f2c9a0', tunic: '#3fa56b', hood: '#2c7a4b', pants: '#6b4a2f',
  boots: '#4a321f', belt: '#7a4b25', bow: '#a0693a', quiver: '#7a4b25',
};

// anim: 'idle' (дихання), 'attack' (постріл), 'none'.
export function archerSVG(opts = {}) {
  const c = { ...ARCHER_DEFAULTS, ...opts };
  const anim = opts.anim || 'idle';
  return `<svg class="archer ${anim}" viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
  <ellipse class="a-shadow" cx="100" cy="248" rx="50" ry="9" fill="rgba(0,0,0,.35)"/>
  <g class="fig">
    <g transform="rotate(-16 70 120)">
      <rect x="52" y="72" width="22" height="72" rx="7" fill="${c.quiver}" stroke="#2b1a0e" stroke-width="2"/>
      <line x1="58" y1="72" x2="55" y2="50" stroke="#e8d9b0" stroke-width="3"/><path d="M55 50 l-5 6 M55 50 l5 6" stroke="#d94a4a" stroke-width="3"/>
      <line x1="66" y1="72" x2="68" y2="46" stroke="#e8d9b0" stroke-width="3"/><path d="M68 46 l-5 6 M68 46 l5 6" stroke="#d94a4a" stroke-width="3"/>
    </g>
    <rect x="78" y="170" width="19" height="58" rx="7" fill="${c.pants}"/>
    <rect x="104" y="170" width="19" height="58" rx="7" fill="${c.pants}"/>
    <rect x="73" y="218" width="28" height="26" rx="9" fill="${c.boots}" stroke="#241408" stroke-width="2"/>
    <rect x="103" y="218" width="28" height="26" rx="9" fill="${c.boots}" stroke="#241408" stroke-width="2"/>
    <path d="M70 100 Q100 88 130 100 L137 184 Q100 198 63 184 Z" fill="${c.tunic}" stroke="#1d4d31" stroke-width="3"/>
    <rect x="65" y="150" width="72" height="11" rx="4" fill="${c.belt}" stroke="#2b1a0e" stroke-width="2"/>
    <circle cx="101" cy="155.5" r="5" fill="#ffc233" stroke="#7a5a00" stroke-width="1.5"/>
    <path d="M74 108 Q92 130 118 130" stroke="${c.tunic}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M96 124 Q108 130 118 130" stroke="${c.skin}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <rect x="92" y="88" width="16" height="14" fill="${c.skin}"/>
    <circle cx="100" cy="68" r="27" fill="${c.skin}" stroke="#7a5230" stroke-width="2"/>
    <path d="M71 76 Q69 34 100 32 Q131 34 129 76 Q118 56 100 56 Q82 56 71 76 Z" fill="${c.hood}" stroke="#1d4d31" stroke-width="3"/>
    <circle cx="90" cy="72" r="3.4" fill="#1a1a2e"/><circle cx="110" cy="72" r="3.4" fill="#1a1a2e"/>
    <path d="M84 64 l10 2 M116 64 l-10 2" stroke="#4a2f17" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M93 82 Q100 88 107 82" stroke="#7a3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M126 108 Q146 112 160 128" stroke="${c.tunic}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M148 118 Q155 122 160 128" stroke="${c.skin}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M158 58 Q200 128 158 198" stroke="${c.bow}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path class="string-drawn" d="M158 58 L118 130 L158 198" stroke="#f5f0d0" stroke-width="1.8" fill="none"/>
    <line class="string-rest" x1="158" y1="58" x2="158" y2="198" stroke="#f5f0d0" stroke-width="1.8"/>
    <g class="arrow">
      <line x1="118" y1="130" x2="192" y2="130" stroke="#e8d9b0" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="190,124 206,130 190,136" fill="#c9ced6" stroke="#6c7480" stroke-width="1.5"/>
      <path d="M118 130 l-8 -6 M118 130 l-8 6 M126 130 l-8 -6 M126 130 l-8 6" stroke="#d94a4a" stroke-width="2.5"/>
    </g>
  </g>
</svg>`;
}
