// Екран «Інвестиції»: вкладки «Акції» і «Дорогоцінні метали» (обмінник гривні → метал).
import { formatMoney } from '../format.js';
import { buyMetal } from '../economy.js';
import { saveState } from '../state.js';
import { METALS } from '../data/metals.js';
import { renderStocks } from './stocks.js';
import { sliderHTML, bindSlider } from './slider.js';

let tab = 'metals';
let message = '';
const grams = (n) => `${n.toLocaleString('uk-UA')} г`;

function metalsPanel(state) {
  return METALS.map((m) => {
    const max = Math.floor(Math.max(0, state.money) / m.price);
    return `<div class="bank-card"><h3><span class="metal-ico ${m.id}">${m.icon}</span> ${m.name}</h3>
      <p>1 г = <b>${formatMoney(m.price)}</b></p>
      <p>У вас: <b>${grams(state.metals[m.id] || 0)}</b></p>
      ${sliderHTML(m.id, max, grams)}
      <p class="hint" id="${m.id}-cost">Вартість: 0 ₴</p>
      <button class="btn btn-wide" data-buy="${m.id}">Обміняти</button></div>`;
  }).join('');
}

export function renderInvest(el, state) {
  el.innerHTML = `
    <div class="tabs">
      <button class="${tab === 'stocks' ? 'active' : ''}" data-tab="stocks">Акції</button>
      <button class="${tab === 'metals' ? 'active' : ''}" data-tab="metals">Дорогоцінні метали</button>
    </div>
    <div class="msg">${message}</div>
    ${tab === 'metals' ? metalsPanel(state) : '<div id="stocks"></div>'}`;
  if (tab === 'stocks') renderStocks(el.querySelector('#stocks'), state);

  el.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    tab = b.dataset.tab; message = ''; renderInvest(el, state);
  }));
  const getters = {};
  if (tab === 'metals') METALS.forEach((m) => {
    const max = Math.floor(Math.max(0, state.money) / m.price);
    const cost = el.querySelector('#' + m.id + '-cost');
    getters[m.id] = bindSlider(el, m.id, max, grams);
    el.querySelector('#' + m.id).addEventListener('input', () => {
      cost.textContent = 'Вартість: ' + formatMoney(getters[m.id]() * m.price);
    });
  });
  el.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
    const r = buyMetal(state, b.dataset.buy, getters[b.dataset.buy]());
    message = r.ok ? '' : r.error;
    if (r.ok) saveState(state);
    renderInvest(el, state);
  }));
}
