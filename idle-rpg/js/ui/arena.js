// Арена бою у верхній частині екрана: сцена (підземелля) і обраний персонаж.
import { CHARACTERS } from '../data/characters.js';

export function renderArena(el, state) {
  const c = CHARACTERS.find((x) => x.id === state.selectedCharacter);
  el.innerHTML = `
    <div class="torch l">🔥</div><div class="torch r">🔥</div>
    <div class="floor"></div>
    ${c ? `<div class="hero" style="--aura:${c.color}">
        <div class="aura"></div><span class="hero-sprite">${c.icon}</span><div class="shadow"></div></div>
      <div class="hud"><span class="hud-chip">${c.icon} ${c.name}</span></div>`
      : '<div class="arena-hint">Оберіть персонажа в розділі «Персонажі»</div>'}`;
}

// Перемальовує арену (викликається, коли змінився обраний персонаж).
export function refreshArena(state) {
  const el = document.querySelector('.arena');
  if (el) renderArena(el, state);
}
