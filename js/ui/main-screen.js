// Головний екран: зверху гроші, знизу 5 кнопок меню.
import { formatMoney } from '../format.js';

// Назви тимчасові — замінити, коли визначимо розділи меню.
const MENU = ['Меню 1', 'Меню 2', 'Меню 3', 'Меню 4', 'Меню 5'];

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <header class="topbar"><span id="money" class="money"></span></header>
    <main class="content"></main>
    <nav class="menu">${MENU.map((t, i) => `<button data-menu="${i}">${t}</button>`).join('')}</nav>`;
  updateMoney(root, state);
}

export function updateMoney(root, state) {
  root.querySelector('#money').textContent = formatMoney(state.money);
}
