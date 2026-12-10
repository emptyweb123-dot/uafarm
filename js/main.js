// Запуск гри та зв'язування модулів.
import { loadState, saveState } from './state.js';
import { tickState } from './economy.js';
import { renderMainScreen, refreshScreen } from './ui/main-screen.js';

const state = loadState();
if (tickState(state, Date.now())) saveState(state);
renderMainScreen(document.getElementById('app'), state);

// Раз на секунду: нарахування/списання за ігровим часом (1 доба = 60 хв).
setInterval(() => {
  if (tickState(state, Date.now())) { saveState(state); refreshScreen(); }
}, 1000);
