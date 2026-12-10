// Головний екран: шапка (назва + налаштування), карта гравця, нижнє меню з 5 кнопок.
import { formatMoney } from '../format.js';

// Назви/іконки перших 4 кнопок тимчасові. Остання — Магазин.
const MENU = [
  { icon: '▫️', label: 'Меню 1' },
  { icon: '▫️', label: 'Меню 2' },
  { icon: '▫️', label: 'Меню 3' },
  { icon: '▫️', label: 'Меню 4' },
  { icon: '🛒', label: 'Магазин' },
];

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <header class="topbar">
      <h1 class="title">Правитель України</h1>
      <button class="settings-btn" id="settings" aria-label="Налаштування">⚙️</button>
    </header>
    <main class="content">
      <section class="player-card">
        <div class="avatar">${[...state.name][0].toUpperCase()}</div>
        <div class="player-info">
          <div class="player-name">${state.name}</div>
          <div class="stat"><span>Баланс</span><b id="money"></b></div>
          <div class="stat"><span>Дохід за добу</span><b id="income"></b></div>
        </div>
      </section>
    </main>
    <nav class="menu">${MENU.map((m, i) =>
      `<button data-menu="${i}"><span class="ico">${m.icon}</span>${m.label}</button>`).join('')}</nav>`;
  updateStats(root, state);
}

export function updateStats(root, state) {
  root.querySelector('#money').textContent = formatMoney(state.money);
  root.querySelector('#income').textContent = formatMoney(state.incomePerDay);
}
