// Екран «Персонажі»: комірка для персонажа (+ ім'я й характеристики після вставки) і список персонажів.
import { CHARACTERS, STATS } from '../data/characters.js';
import { saveState } from '../state.js';
import { refreshArena } from './arena.js';

export function renderCharacters(el, state) {
  const sel = CHARACTERS.find((c) => c.id === state.selectedCharacter);
  el.innerHTML = `
    <section class="char-top">
      <button class="char-slot ${sel ? 'filled' : ''}" id="slot" ${sel ? `style="background:${sel.color}" title="Прибрати"` : ''}>
        ${sel ? sel.icon : '+'}
      </button>
      ${sel ? `<div class="char-info"><div class="char-name">${sel.name}</div>
        ${STATS.map((s) => `<div class="stat"><span>${s.icon} ${s.label}</span><b>${sel.stats[s.id]}</b></div>`).join('')}</div>` : ''}
    </section>
    <h3 class="char-hint">${sel ? 'Змінити персонажа' : 'Оберіть персонажа'}</h3>
    <div class="char-list">${CHARACTERS.map((c) => `
      <button class="char-card ${sel && sel.id === c.id ? 'active' : ''}" data-char="${c.id}" style="background:linear-gradient(135deg, ${c.color}, ${c.color}88)">
        <span class="char-ico">${c.icon}</span><span>${c.name}</span></button>`).join('')}</div>`;

  const set = (id) => { state.selectedCharacter = id; saveState(state); refreshArena(state); renderCharacters(el, state); };
  el.querySelector('#slot').addEventListener('click', () => { if (sel) set(null); });
  el.querySelectorAll('[data-char]').forEach((b) => b.addEventListener('click', () => set(b.dataset.char)));
}
