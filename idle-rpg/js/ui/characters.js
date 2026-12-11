// Екран «Персонаж»: карточка героя (портрет, рівень, характеристики, спорядження).
import { CHARACTERS, STATS, SLOTS } from '../data/characters.js';
import { archerSVG } from '../art/archer.js';

export function renderCharacters(el, state) {
  const c = CHARACTERS[0];
  el.innerHTML = `
    <section class="hero-card">
      <header class="hero-head"><span class="hero-title">${c.name}</span><span class="hero-level">Рівень ${c.level}</span></header>
      <div class="hero-body">
        <div class="hero-portrait" style="--aura:${c.color}">${archerSVG({ anim: 'idle' })}</div>
        <div class="hero-params">
          <div class="params-title">Параметри героя</div>
          ${STATS.map((s) => `<div class="stat"><span>${s.icon} ${s.label}</span><b>${c.stats[s.id]}</b></div>`).join('')}
        </div>
      </div>
      <div class="gear-title">Спорядження</div>
      <div class="gear-grid">${SLOTS.map((s) => `
        <div class="gear-slot"><span class="gear-ico">${s.icon}</span><small>${s.label}</small></div>`).join('')}</div>
    </section>`;
}
