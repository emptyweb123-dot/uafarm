// Полігон лучника: та сама арена, що й у грі; кнопка «Бій» вмикає/зупиняє стрільбу.
import { mountBattle } from './ui/arena.js';

const battle = mountBattle(document.getElementById('arena'));
const btn = document.getElementById('fight');
btn.addEventListener('click', () => {
  const on = battle.toggle();
  btn.textContent = on ? '⏸ Стоп' : '⚔️ Бій';
  btn.classList.toggle('on', on);
});
