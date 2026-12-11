// Арена бою у верхній частині екрана: луг, Лучник стріляє по ворогу (слизь), урон, здоров'я, лічильник вбитих.
// Використовується і в грі (main-screen.js), і на полігоні (lab.html).
import { archerSVG } from '../art/archer.js';
import { slimeSVG } from '../art/slime.js';
import { meadowSVG } from '../art/meadow.js';
import { CHARACTERS } from '../data/characters.js';

const ATK = CHARACTERS[0].stats.atk;   // урон за постріл (±10%)
const ENEMY_HP = 100;
const SHOT_MS = 1200;                   // інтервал пострілів

// Створює арену в елементі el. opts.autoStart — одразу почати бій. Повертає { start, stop, toggle, running }.
export function mountBattle(el, opts = {}) {
  el.classList.add('battle');
  el.innerHTML = `
    <div class="battle-bg">${meadowSVG()}</div>
    <div class="battle-hud"><div class="battle-stats">Урон: <b>${ATK}</b> · Вбито: <b class="kills">0</b></div></div>
    <div class="actor archer-wrap">${archerSVG({ anim: 'idle' })}</div>
    <div class="actor enemy-wrap"><div class="hp"><i></i></div><div class="enemy-art">${slimeSVG()}</div></div>
    <div class="fx"></div>`;
  const q = (s) => el.querySelector(s);
  const archer = q('.archer-wrap'), enemyArt = q('.enemy-art'), hpBar = q('.hp i'), fx = q('.fx');
  let fighting = false, alive = true, hp = ENEMY_HP, kills = 0, timer = null;
  const rel = (r) => { const s = el.getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }; };

  function flyArrow() {
    const a = rel(archer.getBoundingClientRect()), e = rel(enemyArt.getBoundingClientRect());
    const sx = a.x + a.w * 0.9, sy = a.y + a.h * 0.5 - 6;
    const ex = e.x + e.w * 0.3, ey = e.y + e.h * 0.5 - 6;
    const arrow = document.createElement('div');
    arrow.className = 'arrow-fx';
    arrow.innerHTML = '<svg viewBox="0 0 54 12" width="54" height="12"><line x1="2" y1="6" x2="44" y2="6" stroke="#e9dcb5" stroke-width="3" stroke-linecap="round"/><polygon points="42,1 54,6 42,11" fill="#cfd6e0" stroke="#667085"/><path d="M3 6 l-3 -4 M3 6 l-3 4" stroke="#e0453a" stroke-width="2"/></svg>';
    fx.appendChild(arrow);
    const a2 = arrow.animate([
      { transform: `translate(${sx}px,${sy}px) rotate(-10deg)` },
      { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 26}px) rotate(0deg)`, offset: .5 },
      { transform: `translate(${ex}px,${ey}px) rotate(12deg)` },
    ], { duration: 380, easing: 'linear', fill: 'forwards' });
    a2.onfinish = () => { arrow.remove(); hit(ex, ey); };
  }

  function hit(x, y) {
    if (!alive) return;
    const dmg = Math.max(1, Math.round(ATK * (0.9 + Math.random() * 0.2)));
    hp = Math.max(0, hp - dmg);
    hpBar.style.width = (hp / ENEMY_HP * 100) + '%';
    const n = document.createElement('div');
    n.className = 'dmg-fx'; n.textContent = dmg;
    n.style.setProperty('--x', (x - 6) + 'px'); n.style.setProperty('--y', (y - 40) + 'px');
    fx.appendChild(n); setTimeout(() => n.remove(), 800);
    enemyArt.classList.add('hit'); setTimeout(() => enemyArt.classList.remove('hit'), 110);
    if (hp <= 0) die();
  }

  function die() {
    alive = false; kills++; q('.kills').textContent = kills;
    enemyArt.classList.add('die');
    setTimeout(() => { hp = ENEMY_HP; hpBar.style.width = '100%'; enemyArt.classList.remove('die'); alive = true; }, 700);
  }

  function shoot() {
    if (!fighting || !alive) return;
    const svg = archer.querySelector('svg');
    svg.classList.remove('shot'); void svg.getBoundingClientRect(); svg.classList.add('shot');
    setTimeout(() => { if (fighting && alive) flyArrow(); }, 240);
  }

  const api = {
    get running() { return fighting; },
    start() { if (fighting) return; fighting = true; shoot(); timer = setInterval(shoot, SHOT_MS); },
    stop() { fighting = false; clearInterval(timer); },
    toggle() { fighting ? api.stop() : api.start(); return fighting; },
  };
  if (opts.autoStart) api.start();
  return api;
}
