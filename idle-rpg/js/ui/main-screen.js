// Назви та іконки кнопок 2–6 тимчасові — замінити, коли визначимо розділи.
// Головний екран: арена бою зверху (бій іде сам), панель розділу, нижнє меню з 6 кнопок.
import { renderCharacters } from './characters.js';
import { mountBattle } from './arena.js';

const MENU = [
  { icon: '🏹', label: 'Персонаж', screen: renderCharacters },
  ...[2, 3, 4, 5, 6].map((n) => ({ icon: '▫️', label: `Меню ${n}`, screen: null })),
];

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <section class="arena"></section>
    <div class="panel-tab"><span id="panel-title"></span></div>
    <main class="content"></main>
    <nav class="menu">${MENU.map((m, i) =>
      `<button data-menu="${i}"><span class="ico">${m.icon}</span>${m.label}</button>`).join('')}</nav>`;
  const buttons = root.querySelectorAll('.menu button');
  mountBattle(root.querySelector('.arena'), { autoStart: true });
  const content = root.querySelector('.content');
  const open = (i) => {
    buttons.forEach((b, j) => b.classList.toggle('active', i === j));
    root.querySelector('#panel-title').textContent = MENU[i].label;
    content.innerHTML = '';
    if (MENU[i].screen) MENU[i].screen(content, state);
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  open(0);
}
