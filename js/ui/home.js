// Екран «Головна»: карта гравця (аватар, ім'я, баланс, дохід за добу).
import { formatMoney } from '../format.js';
import { stockHoldingsValue, stockQuarterPayout, stockDailyPayout } from '../economy.js';

export function renderHome(el, state) {
  el.innerHTML = `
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
    </section>`;
}
