// Екран «Купити нерухомість»: картка об'єкта і вікно покупки/продажу.
import { formatMoney, formatShort } from '../format.js';
import { REALTY, REALTY_BUY_FEE, REALTY_EXPENSE_RATE, REALTY_NET_RATE, REALTY_SELL_TAX } from '../data/realty.js';
import { STOCK_UNITS } from '../data/stocks.js';
import { findRealty, realtyBase, realtyBuyCost, realtyExpenses, realtyMonthlyNet, realtySellGain,
  realtyOwned, buyRealty, sellRealty } from '../economy.js';
import { saveState } from '../state.js';
import { pct, shade } from './stocks.js';
import { renderRegion } from './realty-region.js';

let openId = null;
let regionId = null;
let message = '';
const p0 = (r) => `${Math.round(r * 100)}%`;

function list(el, state) {
  el.innerHTML = `<div class="stock-grid">${[...REALTY].sort((a, b) => b.price - a.price).map((o) => `
    <button class="stock-card" data-obj="${o.id}" style="background:${shade(o.color)}">
      <span class="stock-img">${o.icon}</span><span class="stock-name">${o.name}</span>
      <span class="stock-price">${formatShort(o.price)}</span></button>`).join('')}</div>`;
  el.querySelectorAll('[data-obj]').forEach((b) => b.addEventListener('click', () => {
    message = '';
    if (b.dataset.obj === 'ukraine') openId = 'ukraine'; else regionId = b.dataset.obj;
    renderRealty(el, state);
  }));
}

function detail(el, state, o) {
  const owned = realtyOwned(state, o.id);
  const unit = o.price / STOCK_UNITS;
  const unitFull = realtyBuyCost(o, 1);
  const maxBuy = Math.min(STOCK_UNITS - owned, Math.floor(Math.max(0, state.money) / unitFull));
  el.innerHTML = `
    <button class="back-btn" id="back">← Назад</button>
    <div class="stock-hero" style="background:${shade(o.color)}"><span class="stock-img big">${o.icon}</span></div>
    <h2 class="stock-title">${o.name}</h2>
    <p class="stock-desc">${o.desc}</p>
    <div class="balance-box"><span>Ціна 100%</span><b>${formatMoney(o.price)}</b><span>0,01% = ${formatMoney(unit)}</span></div>
    <div class="msg">${message}</div>
    <div class="bank-card"><h3>Купити</h3>
      <div class="slider-arrow"><input type="range" id="buy" min="0" max="${maxBuy}" value="0" step="1" ${maxBuy < 1 ? 'disabled' : ''}>
        <button class="arrow-btn" id="up" ${maxBuy < 1 ? 'disabled' : ''}>▲</button></div>
      <div class="slider-val" id="buy-pct"></div>
      <div class="deal"><div><span>Сума з відсотком (+${p0(REALTY_BUY_FEE)})</span><b id="d-full"></b></div>
        <div><span>Сума без відсотка</span><b id="d-base"></b></div>
        <div><span>Витрати (${p0(REALTY_EXPENSE_RATE)})</span><b id="d-exp"></b></div></div>
      <div class="net-box"><span>Чистий дохід за місяць (${p0(REALTY_NET_RATE)})</span><b id="d-net"></b>
        <small>Виплата щодоби: <span id="d-day"></span></small></div>
      <button class="btn btn-wide" id="buy-btn">Купити</button></div>
    ${owned > 0 ? `<div class="bank-card"><h3>Продати</h3>
      <p class="hint">Податок ${p0(REALTY_SELL_TAX)} від суми.</p>
      <input type="range" id="sell" min="0" max="${owned}" value="0"><div class="slider-val" id="sell-val"></div>
      <button class="btn btn-wide btn-alt" id="sell-btn">Продати</button></div>` : ''}
    <table class="owners"><thead><tr><th>Власник</th><th>Частка</th></tr></thead>
      <tbody><tr><td>${state.name} (ви)</td><td>${pct(owned)}</td></tr></tbody></table>`;

  const $ = (id) => el.querySelector('#' + id);
  const buy = $('buy');
  const show = () => {
    const u = +buy.value, base = realtyBase(o, u);
    $('buy-pct').textContent = pct(u);
    $('d-full').textContent = formatMoney(realtyBuyCost(o, u));
    $('d-base').textContent = formatMoney(base);
    $('d-exp').textContent = formatMoney(realtyExpenses(base));
    $('d-net').textContent = formatMoney(realtyMonthlyNet(base));
    $('d-day').textContent = formatMoney(Math.floor(realtyMonthlyNet(base) / 30));
  };
  buy.addEventListener('input', show); show();
  $('up').addEventListener('click', () => { buy.value = +buy.value + 1; show(); });
  $('back').addEventListener('click', () => { openId = null; message = ''; renderRealty(el, state); });
  const act = (r) => { message = r.ok ? '' : r.error; if (r.ok) saveState(state); renderRealty(el, state); };
  $('buy-btn').addEventListener('click', () => act(buyRealty(state, o.id, +buy.value, Date.now())));
  if (owned > 0) {
    const sl = $('sell'), sv = $('sell-val');
    const showSell = () => { const u = +sl.value; sv.textContent = `${pct(u)} · отримаєте ${formatMoney(realtySellGain(o, u))}`; };
    sl.addEventListener('input', showSell); showSell();
    $('sell-btn').addEventListener('click', () => act(sellRealty(state, o.id, +sl.value)));
  }
}

export function renderRealty(el, state) {
  const o = openId && findRealty(openId);
  if (o) return detail(el, state, o);
  const region = regionId && findRealty(regionId);
  if (region) {
    return renderRegion(el, region,
      (id) => { openId = id; message = ''; renderRealty(el, state); },
      () => { regionId = null; renderRealty(el, state); });
  }
  list(el, state);
}
