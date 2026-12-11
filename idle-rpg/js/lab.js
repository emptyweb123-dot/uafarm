// Полігон для доробки персонажа: перегляд, масштаб, фон, анімація, кольори частин.
import { archerSVG, ARCHER_DEFAULTS } from './art/archer.js';

const COLORS = { skin: 'Шкіра', tunic: 'Туніка', hood: 'Каптур', pants: 'Штани', boots: 'Чоботи', belt: 'Пояс', bow: 'Лук', quiver: 'Сагайдак' };
const cfg = { ...ARCHER_DEFAULTS, anim: 'idle', zoom: 1, bg: 'dungeon' };
const stage = document.getElementById('stage'), controls = document.getElementById('controls'), out = document.getElementById('out');

function draw() {
  stage.className = 'lab-stage bg-' + cfg.bg;
  stage.innerHTML = `<div class="lab-fig" style="transform:scale(${cfg.zoom})">${archerSVG(cfg)}</div>`;
  out.value = JSON.stringify(cfg, null, 1);
}

controls.innerHTML = `
  <div class="lab-row"><span>Анімація</span><select id="anim"><option value="idle">Спокій</option><option value="attack">Постріл</option><option value="none">Без анімації</option></select></div>
  <div class="lab-row"><span>Фон</span><select id="bg"><option value="dungeon">Підземелля</option><option value="grid">Сітка</option><option value="light">Світлий</option></select></div>
  <div class="lab-row"><span>Масштаб</span><input type="range" id="zoom" min="0.5" max="1.6" step="0.05" value="1"></div>
  ${Object.entries(COLORS).map(([k, l]) => `<div class="lab-row"><span>${l}</span><input type="color" data-color="${k}" value="${cfg[k]}"></div>`).join('')}
  <button class="lab-btn alt" id="reset">Скинути кольори</button>`;

controls.querySelector('#anim').addEventListener('change', (e) => { cfg.anim = e.target.value; draw(); });
controls.querySelector('#bg').addEventListener('change', (e) => { cfg.bg = e.target.value; draw(); });
controls.querySelector('#zoom').addEventListener('input', (e) => { cfg.zoom = +e.target.value; draw(); });
controls.querySelectorAll('[data-color]').forEach((i) => i.addEventListener('input', () => { cfg[i.dataset.color] = i.value; draw(); }));
controls.querySelector('#reset').addEventListener('click', () => {
  Object.assign(cfg, ARCHER_DEFAULTS);
  controls.querySelectorAll('[data-color]').forEach((i) => { i.value = cfg[i.dataset.color]; });
  draw();
});
document.getElementById('copy').addEventListener('click', () => { out.select(); navigator.clipboard?.writeText(out.value); });
draw();
