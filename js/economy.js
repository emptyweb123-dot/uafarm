// Лише розрахунки та дії над станом (банк). Без DOM і без localStorage.
import { METALS } from './data/metals.js';
import { REALTY_BY_ID } from './data/biz.js';
import { REALTY_BUY_FEE, REALTY_EXPENSE_RATE, REALTY_NET_RATE, REALTY_MONTH_DAYS, REALTY_SELL_TAX } from './data/realty.js';
import { STOCKS, STOCK_UNITS, STOCK_QUARTER_RATE, STOCK_QUARTER_DAYS, STOCK_SELL_TAX } from './data/stocks.js';
import { DAY_MS, MONTH_DAYS, LOAN_MAX, LOAN_MULT, LOAN_RATE, LOAN_DAYS, TERM_RATE, FLEX_RATE } from './data/bank.js';

export const maxLoan = (incomePerDay) => Math.min(LOAN_MAX, Math.max(0, incomePerDay) * LOAN_MULT);
export const loanRepayAmount = (amount) => Math.round(amount * (1 + LOAN_RATE));
export const termPayout = (amount) => Math.floor(amount * (1 + TERM_RATE) + 1e-9);
export const flexDailyInterest = (balance) => Math.floor(balance * FLEX_RATE + 1e-9);

const validAmount = (n) => Number.isInteger(n) && n > 0;
const fail = (error) => ({ ok: false, error });
const OK = { ok: true };

export function takeLoan(state, amount, now) {
  if (state.loan) return fail('Спершу поверніть поточний кредит');
  if (!validAmount(amount)) return fail('Введіть суму');
  if (amount > maxLoan(state.incomePerDay)) return fail('Сума перевищує доступний ліміт');
  state.money += amount;
  state.loan = { amount, repay: loanRepayAmount(amount), dueAt: now + LOAN_DAYS * DAY_MS };
  return OK;
}

export function openTermDeposit(state, amount, now) {
  if (state.termDeposit) return fail('Депозит на місяць уже відкрито');
  if (!validAmount(amount)) return fail('Введіть суму');
  if (amount > state.money) return fail('Недостатньо коштів');
  state.money -= amount;
  state.termDeposit = { amount, payout: termPayout(amount), unlockAt: now + MONTH_DAYS * DAY_MS };
  return OK;
}

export function addFlexDeposit(state, amount, now) {
  if (!validAmount(amount)) return fail('Введіть суму');
  if (amount > state.money) return fail('Недостатньо коштів');
  const d = state.flexDeposit;
  if (d.balance <= 0) d.nextPayoutAt = now + DAY_MS;
  state.money -= amount;
  d.balance += amount;
  return OK;
}

export function withdrawFlexDeposit(state) {
  const d = state.flexDeposit;
  if (d.balance <= 0) return fail('Депозит порожній');
  state.money += d.balance;
  d.balance = 0;
  d.nextPayoutAt = 0;
  return OK;
}

// Нараховує все, що настало до моменту now (працює і після довгої відсутності). true = стан змінився.
export function tickState(state, now) {
  let changed = false;
  if (state.loan && now >= state.loan.dueAt) {
    state.money -= state.loan.repay;   // баланс може піти в мінус (овердрафт)
    state.loan = null;
    changed = true;
  }
  if (state.termDeposit && now >= state.termDeposit.unlockAt) {
    state.money += state.termDeposit.payout;
    state.termDeposit = null;
    changed = true;
  }
  const d = state.flexDeposit;
  while (d.balance > 0 && now >= d.nextPayoutAt) {
    state.money += flexDailyInterest(d.balance);
    d.nextPayoutAt += DAY_MS;
    changed = true;
  }
  const st = state.stocks;
  while (stockHoldingsValue(state) > 0 && now >= st.nextPayoutAt) {
    state.money += stockDailyPayout(state);
    st.nextPayoutAt += DAY_MS;
    changed = true;
  }
  const rl = state.realty;
  while (realtyValue(state) > 0 && now >= rl.nextPayoutAt) {
    state.money += realtyDailyIncome(state);
    rl.nextPayoutAt += DAY_MS;
    changed = true;
  }
  return changed;
}

// Обмін гривень на метал (лише в один бік, цілі грами).
export function buyMetal(state, id, grams) {
  const m = METALS.find((x) => x.id === id);
  if (!m) return fail('Невідомий метал');
  if (!validAmount(grams)) return fail('Оберіть кількість');
  const cost = m.price * grams;
  if (cost > state.money) return fail('Недостатньо коштів');
  state.money -= cost;
  state.metals[id] = (state.metals[id] || 0) + grams;
  return OK;
}

// ---- Акції: 1 крок = 0,01% компанії; ціна кроку = price / 10000 ----
export const findStock = (id) => STOCKS.find((c) => c.id === id);
export const stockCost = (c, units) => (c.price / STOCK_UNITS) * units;
export const stockSellGain = (c, units) => Math.floor(stockCost(c, units) * (1 - STOCK_SELL_TAX) + 1e-9);
export const stockOwned = (state, id) => state.stocks.holdings[id] || 0;

export function stockHoldingsValue(state) {
  let sum = 0;
  for (const id in state.stocks.holdings) sum += stockCost(findStock(id), state.stocks.holdings[id]);
  return sum;
}
// Виплата за добу: 15% за квартал (90 діб) від вартості всіх пакетів.
export const stockDailyPayout = (state) =>
  Math.floor(stockHoldingsValue(state) * STOCK_QUARTER_RATE / STOCK_QUARTER_DAYS + 1e-9);

// Виплата за квартал: 15% від вартості всіх пакетів.
export const stockQuarterPayout = (state) => Math.floor(stockHoldingsValue(state) * STOCK_QUARTER_RATE + 1e-9);

export function buyStock(state, id, units, now) {
  const c = findStock(id);
  if (!c) return fail('Невідома компанія');
  if (!validAmount(units)) return fail('Оберіть частку');
  if (stockOwned(state, id) + units > STOCK_UNITS) return fail('Не більше 100% компанії');
  const cost = stockCost(c, units);
  if (cost > state.money) return fail('Недостатньо коштів');
  if (stockHoldingsValue(state) === 0) state.stocks.nextPayoutAt = now + DAY_MS;
  state.money -= cost;
  state.stocks.holdings[id] = stockOwned(state, id) + units;
  return OK;
}

// Продаж назад компанії за ціною пакета мінус податок 20%.
export function sellStock(state, id, units) {
  const c = findStock(id);
  if (!c) return fail('Невідома компанія');
  if (!validAmount(units)) return fail('Оберіть частку');
  if (units > stockOwned(state, id)) return fail('У вас немає стільки акцій');
  state.money += stockSellGain(c, units);
  state.stocks.holdings[id] -= units;
  if (state.stocks.holdings[id] === 0) delete state.stocks.holdings[id];
  if (stockHoldingsValue(state) === 0) state.stocks.nextPayoutAt = 0;
  return OK;
}

// ---- Нерухомість: 1 крок = 0,01%; «сума» = ціна без відсотка ----
export const findRealty = (id) => REALTY_BY_ID.get(id);
export const realtyBase = (o, units) => (o.price / STOCK_UNITS) * units;                 // сума без відсотка
const pc = (r) => Math.round(r * 100);   // відсотки цілими: точніше на великих сумах
export const realtyBuyCost = (o, units) => Math.round(realtyBase(o, units) * (100 + pc(REALTY_BUY_FEE)) / 100); // з відсотком 25%
export const realtyExpenses = (base) => Math.floor(base * pc(REALTY_EXPENSE_RATE) / 100);   // витрати 85%
export const realtyMonthlyNet = (base) => Math.floor(base * pc(REALTY_NET_RATE) / 100);     // чистий дохід/міс 15%
export const realtySellGain = (o, units) => Math.floor(realtyBase(o, units) * (100 - pc(REALTY_SELL_TAX)) / 100);
export const realtyOwned = (state, id) => state.realty.holdings[id] || 0;

export function realtyValue(state) {
  let sum = 0;
  for (const id in state.realty.holdings) sum += realtyBase(findRealty(id), state.realty.holdings[id]);
  return sum;
}
// Дохід за добу = чистий дохід за місяць / 30.
export const realtyDailyIncome = (state) => Math.floor(realtyValue(state) * pc(REALTY_NET_RATE) / (100 * REALTY_MONTH_DAYS));
const syncIncome = (state) => { state.incomePerDay = realtyDailyIncome(state); };

export function buyRealty(state, id, units, now) {
  const o = findRealty(id);
  if (!o) return fail('Невідомий об\'єкт');
  if (!validAmount(units)) return fail('Оберіть частку');
  if (realtyOwned(state, id) + units > STOCK_UNITS) return fail('Не більше 100% об\'єкта');
  const cost = realtyBuyCost(o, units);
  if (cost > state.money) return fail('Недостатньо коштів');
  if (realtyValue(state) === 0) state.realty.nextPayoutAt = now + DAY_MS;
  state.money -= cost;
  state.realty.holdings[id] = realtyOwned(state, id) + units;
  syncIncome(state);
  return OK;
}

export function sellRealty(state, id, units) {
  const o = findRealty(id);
  if (!o) return fail('Невідомий об\'єкт');
  if (!validAmount(units)) return fail('Оберіть частку');
  if (units > realtyOwned(state, id)) return fail('У вас немає такої частки');
  state.money += realtySellGain(o, units);
  state.realty.holdings[id] -= units;
  if (state.realty.holdings[id] === 0) delete state.realty.holdings[id];
  if (realtyValue(state) === 0) state.realty.nextPayoutAt = 0;
  syncIncome(state);
  return OK;
}
