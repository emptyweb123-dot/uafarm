// Запуск гри та зв'язування модулів.
import { loadState } from './state.js';
import { renderMainScreen } from './ui/main-screen.js';

renderMainScreen(document.getElementById('app'), loadState());
