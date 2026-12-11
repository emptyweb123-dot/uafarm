// Головний екран: шапка, область екрана, нижнє меню з 6 кнопок.
// Назви та іконки кнопок тимчасові — замінити, коли визначимо розділи.
const MENU = [1, 2, 3, 4, 5, 6].map((n) => ({ icon: '▫️', label: `Меню ${n}` }));

export function renderMainScreen(root, state) {
  root.innerHTML = `
    <header class="topbar"><h1 class="title">Нова гра</h1></header>
    <main class="content"></main>
    <nav class="menu">${MENU.map((m, i) =>
      `<button data-menu="${i}"><span class="ico">${m.icon}</span>${m.label}</button>`).join('')}</nav>`;
  const buttons = root.querySelectorAll('.menu button');
  const open = (i) => buttons.forEach((b, j) => b.classList.toggle('active', i === j));
  buttons.forEach((b, i) => b.addEventListener('click', () => open(i)));
  open(0);
}
