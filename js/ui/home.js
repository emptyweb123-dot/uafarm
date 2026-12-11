// Екран «Головна»: карта гравця (аватар, ім'я, баланс, дохід за добу).
import { formatMoney } from '../format.js';
import { stockHoldingsValue, stockQuarterPayout, stockDailyPayout, findRealty, realtyBase, realtyMonthlyNet } from '../economy.js';
import { pct } from './stocks.js';

export function renderHome(el, state) {
  const m = state.metals;
  const rows = Object.entries(state.realty.holdings).map(([id, units]) => {
    const o = findRealty(id);
    return { o, units, month: realtyMonthlyNet(realtyBase(o, units)) };
  }).sort((a, b) => b.month - a.month);
  const totalMonth = rows.reduce((a, r) => a + r.month, 0);
  const realtyList = rows.length ? rows.map((r) => `
      <div class="re-row"><span class="re-ico" style="background:${r.o.color}">${r.o.icon}</span>
        <div class="re-name"><b>${r.o.name}</b><small>${r.o.desc}</small></div>
        <div class="re-nums"><b>${pct(r.units)}</b><small>${formatMoney(r.month)}/міс</small></div></div>`).join('')
    : '<p class="hint center">Ще нічого не куплено</p>';
  el.innerHTML = `
    <div class="metal-boxes">
      <div class="metal-box"><span class="metal-ico gold">🪙</span><div><small>Золото</small><b>${m.gold.toLocaleString('uk-UA')} г</b></div></div>
      <div class="metal-box"><span class="metal-ico silver">🪙</span><div><small>Срібло</small><b>${m.silver.toLocaleString('uk-UA')} г</b></div></div>
    </div>
    <section class="player-card">
      <div class="avatar">${[...state.name][0].toUpperCase()}</div>
      <div class="player-info">
        <div class="player-name">${state.name}</div>
        <div class="stat"><span>Баланс</span><b>${formatMoney(state.money)}</b></div>
        <div class="stat"><span>Дохід за добу</span><b>${formatMoney(state.incomePerDay)}</b></div>
      </div>
    </section>
    <section class="stocks-card">
      <div class="stocks-img">📈</div>
      <div class="stocks-info">
        <div class="stocks-title">Мої акції</div>
        <div class="stat"><span>Куплено на суму</span><b>${formatMoney(stockHoldingsValue(state))}</b></div>
        <div class="stat"><span>Дохід за квартал</span><b>${formatMoney(stockQuarterPayout(state))}</b></div>
        <div class="stat"><span>Дохід за добу</span><b>${formatMoney(stockDailyPayout(state))}</b></div>
      </div>
    </section>
    <section class="re-card">
      <div class="re-head"><span>Моя нерухомість</span><b>${formatMoney(totalMonth)}/міс</b></div>
      ${realtyList}
    </section>`;
}
