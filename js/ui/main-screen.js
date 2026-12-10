// Оболонка гри: шапка (назва + налаштування), область екрана, нижнє меню з 5 кнопок.
import { renderHome } from './home.js';
import { renderRealty } from './realty.js';

// screen — функція екрана; null = ще не зроблено. Назви кнопок 3–4 тимчасові.
const MENU = [
  { icon: '🏠', label: 'Головна', screen: renderHome },
  { icon: '🏘️', label: 'Нерухомість', screen: renderRealty },
  { icon: '▫️', label: 'Меню 3', screen: null },
  { icon: '▫️', label: 'Меню 4', screen: null },
  { icon: '🛒', label: 'Магазин', screen: null },
];

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <header class="topbar">
      <h1 class="title">Правитель України</h1>
      <button class="settings-btn" id="settings" aria-label="Налаштування">⚙️</button>
    </header>
    <main class="content"></main>
    <nav class="menu">${MENU.map((m, i) =>
      `<button data-menu="${i}"><span class="ico">${m.icon}</span>${m.label}</button>`).join('')}</nav>`;
  const content = root.querySelector('.content');
  const buttons = root.querySelectorAll('.menu button');

  function open(i) {
    buttons.forEach((b, j) => b.classList.toggle('active', i === j));
    content.innerHTML = '';
    if (MENU[i].screen) MENU[i].screen(content, state);
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  open(0);
}
