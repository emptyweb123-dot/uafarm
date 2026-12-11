// Полігон лучника: сцена бою. Кнопка «Бій» запускає стрільбу по ворогу (слизь): стріли, урон, здоров'я, вбивства.
import { archerSVG } from './art/archer.js';
import { slimeSVG } from './art/slime.js';
import { meadowSVG } from './art/meadow.js';
import { CHARACTERS } from './data/characters.js';

const ATK = CHARACTERS[0].stats.atk;   // урон за постріл (±10%)
const ENEMY_HP = 100;
const SHOT_MS = 1200;                   // інтервал пострілів

const $ = (id) => document.getElementById(id);
const scene = $('scene'), archer = $('archer'), enemyArt = $('enemyArt'), hpBar = $('hp'), fx = $('fx');
$('bg').innerHTML = meadowSVG();
archer.innerHTML = archerSVG({ anim: 'idle' });
enemyArt.innerHTML = slimeSVG();
$('dmg').textContent = ATK;

let fighting = false, alive = true, hp = ENEMY_HP, kills = 0, timer = null;
const archerSvg = () => archer.querySelector('svg');
const rel = (r) => { const s = scene.getBoundingClientRect(); return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height }; };

function flyArrow() {
  const a = rel(archer.getBoundingClientRect()), e = rel(enemyArt.getBoundingClientRect());
  const sx = a.x + a.w * 0.9, sy = a.y + a.h * 0.5 - 6;
  const ex = e.x + e.w * 0.3, ey = e.y + e.h * 0.5 - 6;
  const el = document.createElement('div');
  el.className = 'arrow-fx';
  el.innerHTML = '<svg viewBox="0 0 54 12" width="54" height="12"><line x1="2" y1="6" x2="44" y2="6" stroke="#e9dcb5" stroke-width="3" stroke-linecap="round"/><polygon points="42,1 54,6 42,11" fill="#cfd6e0" stroke="#667085"/><path d="M3 6 l-3 -4 M3 6 l-3 4" stroke="#e0453a" stroke-width="2"/></svg>';
  fx.appendChild(el);
  const mid = { x: (sx + ex) / 2, y: Math.min(sy, ey) - 26 };
  const anim = el.animate([
    { transform: `translate(${sx}px,${sy}px) rotate(-10deg)` },
    { transform: `translate(${mid.x}px,${mid.y}px) rotate(0deg)`, offset: .5 },
    { transform: `translate(${ex}px,${ey}px) rotate(12deg)` },
  ], { duration: 380, easing: 'linear', fill: 'forwards' });
  anim.onfinish = () => { el.remove(); hit(ex, ey); };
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
  alive = false; kills++; $('kills').textContent = kills;
  enemyArt.classList.add('die');
  setTimeout(() => {
    hp = ENEMY_HP; hpBar.style.width = '100%';
    enemyArt.classList.remove('die'); alive = true;
  }, 700);
}

function shoot() {
  if (!fighting || !alive) return;
  const svg = archerSvg();
  svg.classList.remove('shot'); void svg.getBoundingClientRect(); svg.classList.add('shot');
  setTimeout(() => { if (fighting && alive) flyArrow(); }, 240);
}

$('fight').addEventListener('click', (e) => {
  fighting = !fighting;
  e.currentTarget.textContent = fighting ? '⏸ Стоп' : '⚔️ Бій';
  e.currentTarget.classList.toggle('on', fighting);
  clearInterval(timer);
  if (fighting) { shoot(); timer = setInterval(shoot, SHOT_MS); }
});
