// Вкладка «Акції»: сітка карток компаній і сторінка однієї акції.
import { formatMoney, formatShort } from '../format.js';
import { STOCKS, STOCK_UNITS, STOCK_SELL_TAX } from '../data/stocks.js';
import { findStock, stockCost, stockSellGain, stockOwned, stockDailyPayout, buyStock, sellStock } from '../economy.js';
import { saveState } from '../state.js';

let openId = null;
let message = '';
export const pct = (u) => (u / 100).toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
export const shade = (c) => `linear-gradient(135deg, ${c}, ${c}88)`;

function list(el, state) {
  const sorted = [...STOCKS].sort((a, b) => a.price - b.price);
  el.innerHTML = `<div class="stock-grid">${sorted.map((c) => `
    <button class="stock-card" data-stock="${c.id}" style="background:${shade(c.color)}">
      <span class="stock-img">${c.icon}</span>
      <span class="stock-name">${c.name}</span>
      <span class="stock-price">100% = ${formatShort(c.price)}</span>
    </button>`).join('')}</div>`;
  el.querySelectorAll('[data-stock]').forEach((b) => b.addEventListener('click', () => {
    openId = b.dataset.stock; message = ''; renderStocks(el, state);
  }));
}

function detail(el, state, c) {
  const owned = stockOwned(state, c.id);
  const unit = c.price / STOCK_UNITS;
  const maxBuy = Math.min(STOCK_UNITS - owned, Math.floor(Math.max(0, state.money) / unit));
  const sell = owned > 0 ? `<div class="bank-card"><h3>Продати</h3>
    <p class="hint">Продаж назад компанії, податок ${STOCK_SELL_TAX * 100}% від суми.</p>
    <input type="range" id="sell" min="0" max="${owned}" value="0">
    <div class="slider-val" id="sell-val"></div>
    <button class="btn btn-wide btn-alt" id="sell-btn">Продати</button></div>` : '';
  el.innerHTML = `
    <button class="back-btn" id="back">← Назад</button>
    <div class="stock-hero" style="background:${shade(c.color)}"><span class="stock-img big">${c.icon}</span></div>
    <h2 class="stock-title">${c.name}</h2>
    <p class="stock-desc">${c.desc}</p>
    <div class="balance-box"><span>Ціна 100% акцій</span><b>${formatMoney(c.price)}</b>
      <span>0,01% = ${formatMoney(unit)}</span></div>
    <div class="msg">${message}</div>
    <div class="bank-card"><h3>Купити</h3>
      <div class="slider-arrow"><input type="range" id="buy" min="0" max="${maxBuy}" value="0" step="1" ${maxBuy < 1 ? 'disabled' : ''}>
        <button class="arrow-btn" id="up" ${maxBuy < 1 ? 'disabled' : ''}>▲</button></div>
      <div class="slider-val" id="buy-val"></div>
      <button class="btn btn-wide" id="buy-btn">Купити</button></div>
    ${sell}
    ${owned > 0 ? `<p class="hint center">Ваша виплата: ${formatMoney(stockDailyPayout({ stocks: { holdings: { [c.id]: owned } } }))} за добу</p>` : ''}
    <table class="owners"><thead><tr><th>Власник</th><th>Частка</th></tr></thead>
      <tbody><tr><td>${state.name} (ви)</td><td>${pct(owned)}</td></tr></tbody></table>`;

  const buy = el.querySelector('#buy'), buyVal = el.querySelector('#buy-val');
  const showBuy = () => { const u = +buy.value; buyVal.textContent = `${pct(u)} · ${formatMoney(stockCost(c, u))}`; };
  buy.addEventListener('input', showBuy); showBuy();
  el.querySelector('#up').addEventListener('click', () => { buy.value = +buy.value + 1; showBuy(); });
  el.querySelector('#back').addEventListener('click', () => { openId = null; message = ''; renderStocks(el, state); });
  const act = (r) => { message = r.ok ? '' : r.error; if (r.ok) saveState(state); renderStocks(el, state); };
  el.querySelector('#buy-btn').addEventListener('click', () => act(buyStock(state, c.id, +buy.value, Date.now())));
  if (owned > 0) {
    const sl = el.querySelector('#sell'), sv = el.querySelector('#sell-val');
    const showSell = () => { const u = +sl.value; sv.textContent = `${pct(u)} · отримаєте ${formatMoney(stockSellGain(c, u))}`; };
    sl.addEventListener('input', showSell); showSell();
    el.querySelector('#sell-btn').addEventListener('click', () => act(sellStock(state, c.id, +sl.value)));
  }
}

export function renderStocks(el, state) {
  const c = openId && findStock(openId);
  if (c) detail(el, state, c); else list(el, state);
}
