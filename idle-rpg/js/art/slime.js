// Ворог для полігона: слизь (SVG).
export function slimeSVG() {
  return `<svg class="slime" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ff08f"/><stop offset="1" stop-color="#37a837"/></linearGradient></defs>
  <ellipse cx="60" cy="92" rx="44" ry="7" fill="rgba(0,0,0,.3)"/>
  <g class="slime-body">
    <path d="M12 86 Q8 42 40 24 Q60 14 80 24 Q112 42 108 86 Q60 100 12 86 Z" fill="url(#sg)" stroke="#1f6b2a" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="38" cy="40" rx="11" ry="6" fill="#fff" opacity=".4" transform="rotate(-28 38 40)"/>
    <circle cx="46" cy="58" r="9" fill="#fff" stroke="#1f6b2a" stroke-width="2"/><circle cx="76" cy="58" r="9" fill="#fff" stroke="#1f6b2a" stroke-width="2"/>
    <circle cx="44" cy="59" r="4.2" fill="#10101c"/><circle cx="74" cy="59" r="4.2" fill="#10101c"/>
    <circle cx="42.5" cy="57" r="1.4" fill="#fff"/><circle cx="72.5" cy="57" r="1.4" fill="#fff"/>
    <path d="M52 74 Q60 80 68 74" stroke="#1f6b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;
}
