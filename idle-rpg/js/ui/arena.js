// Арена бою у верхній частині екрана: сцена (підземелля) і персонаж.
import { CHARACTERS } from '../data/characters.js';

export function renderArena(el, state) {
  const c = CHARACTERS[0];
  el.innerHTML = `
    <div class="torch l">🔥</div><div class="torch r">🔥</div>
    <div class="floor"></div>
    <div class="hero" style="--aura:${c.color}">
      <div class="aura"></div><span class="hero-sprite">${c.icon}</span><div class="shadow"></div></div>
    <div class="hud"><span class="hud-chip">${c.icon} ${c.name}</span></div>`;
}
