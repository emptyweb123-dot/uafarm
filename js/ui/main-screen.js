// Оболонка гри: шапка (назва + налаштування), область екрана, нижнє меню з 5 кнопок.
import { renderHome } from './home.js';
import { renderRealty } from './realty.js';
import { renderBank } from './bank.js';
import { renderInvest } from './invest.js';

// title — напис у рамці зверху екрана; screen — функція екрана (null = ще не зроблено). Кнопка 4 тимчасова.
const MENU = [
  { icon: '🏠', label: 'Головна', title: 'Мій кабінет', screen: renderHome },
  { icon: '🏘️', label: 'Нерухомість', title: 'Купити нерухомість', screen: renderRealty },
  { icon: '🏦', label: 'Банк', title: 'Банк', screen: renderBank },
  { icon: '📈', label: 'Інвестиції', title: 'Інвестиції', screen: renderInvest },
  { icon: '🛒', label: 'Магазин', title: 'Магазин', screen: null },
];

let current = 0, openScreen = () => {};

// Перемальовує поточний екран (викликається, коли тік змінив стан).
export function refreshScreen() { openScreen(current); }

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
    current = i;
    buttons.forEach((b, j) => b.classList.toggle('active', i === j));
    content.innerHTML = `<h2 class="screen-title">${MENU[i].title}</h2><div class="screen-body"></div>`;
    if (MENU[i].screen) MENU[i].screen(content.querySelector('.screen-body'), state);
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  openScreen = open;
  open(0);
}
