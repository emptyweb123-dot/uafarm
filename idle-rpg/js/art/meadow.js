// Фон полігона: луг із деревами, хмарами, стежкою та квітами (SVG, детермінований).
export function meadowSVG() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let trees = '';
  for (let i = -1; i < 9; i++) {
    const x = i * 52 + 20, r = 34 + (i % 3) * 5;
    trees += `<rect x="${x - 5}" y="120" width="10" height="46" fill="#5a3a22"/><circle cx="${x}" cy="${112 - (i % 2) * 8}" r="${r}" fill="#3f8c4a" stroke="#2a6334" stroke-width="3"/><circle cx="${x - 8}" cy="${104 - (i % 2) * 8}" r="${r * .45}" fill="#52a85c" opacity=".7"/>`;
  }
  let flowers = '';
  const cols = ['#fff', '#ff9bd0', '#ffe14d', '#fff'];
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 400, y = 175 + rnd() * 185;
    if (y > 232 && y < 300) continue;     // не на стежці
    flowers += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.6" fill="${cols[i % 4]}"/>`;
  }
  let tufts = '';
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 400, y = 170 + rnd() * 190;
    if (y > 228 && y < 304) continue;
    tufts += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-3 -7 M${x.toFixed(0)} ${y.toFixed(0)} l3 -7" stroke="#2f7a38" stroke-width="2" stroke-linecap="round"/>`;
  }
  let stones = '';
  for (let i = 0; i < 14; i++) stones += `<ellipse cx="${(rnd() * 400).toFixed(0)}" cy="${(250 + rnd() * 40).toFixed(0)}" rx="${(3 + rnd() * 4).toFixed(1)}" ry="2.2" fill="#b98f5c"/>`;
  return `<svg class="meadow" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec6ff"/><stop offset="1" stop-color="#d6f1ff"/></linearGradient></defs>
  <rect width="400" height="360" fill="url(#sky)"/>
  <g fill="#fff" opacity=".95"><ellipse cx="90" cy="46" rx="42" ry="14"/><ellipse cx="116" cy="38" rx="26" ry="14"/><ellipse cx="320" cy="64" rx="48" ry="15"/><ellipse cx="346" cy="54" rx="26" ry="13"/></g>
  <rect y="150" width="400" height="210" fill="#7ccf5a"/>
  <path d="M0 150 H400" stroke="#3f8c4a" stroke-width="4"/>
  ${trees}
  <rect y="165" width="400" height="195" fill="#7ccf5a"/>
  <path d="M0 232 Q200 214 400 236 L400 304 Q200 322 0 300 Z" fill="#dcb67e" stroke="#b98f5c" stroke-width="3"/>
  ${stones}${tufts}${flowers}
</svg>`;
}
