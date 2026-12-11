// Назви та іконки кнопок 2–6 тимчасові — замінити, коли визначимо розділи.
// Головний екран: шапка, область екрана, нижнє меню з 6 кнопок.
import { renderCharacters } from './characters.js';

const MENU = [
  { icon: '🧙', label: 'Персонажі', screen: renderCharacters },
  ...[2, 3, 4, 5, 6].map((n) => ({ icon: '▫️', label: `Меню ${n}`, screen: null })),
];

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <header class="topbar"><h1 class="title">Нова гра</h1></header>
    <main class="content"></main>
    <nav class="menu">${MENU.map((m, i) =>
      `<button data-menu="${i}"><span class="ico">${m.icon}</span>${m.label}</button>`).join('')}</nav>`;
  const buttons = root.querySelectorAll('.menu button');
  const content = root.querySelector('.content');
  const open = (i) => {
    buttons.forEach((b, j) => b.classList.toggle('active', i === j));
    content.innerHTML = '';
    if (MENU[i].screen) MENU[i].screen(content, state);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  open(0);
}
