// Запуск: node tests/economy.test.js (без бібліотек).
import assert from 'node:assert/strict';
import * as eco from '../js/economy.js';
import { DAY_MS } from '../js/data/bank.js';
import { BIZ, CATEGORIES } from '../js/data/biz.js';
import { REALTY } from '../js/data/realty.js';
import { STOCKS } from '../js/data/stocks.js';

let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const mk = (o = {}) => ({ money: 0, realty: { holdings: {}, nextPayoutAt: 0 }, stocks: { holdings: {}, nextPayoutAt: 0 }, incomePerDay: 0, loan: null, termDeposit: null,
  flexDeposit: { balance: 0, nextPayoutAt: 0 }, ...o });

test('ліміт кредиту = дохід×100', () => assert.equal(eco.maxLoan(1000), 100000));
test('ліміт кредиту ≤ 1 млрд', () => assert.equal(eco.maxLoan(1e9), 1e9));
test('повернення кредиту +35%', () => assert.equal(eco.loanRepayAmount(100000), 135000));
test('кредит: видача і другий кредит заборонено', () => {
  const s = mk({ incomePerDay: 1000 });
  assert.ok(eco.takeLoan(s, 100000, 0).ok);
  assert.equal(s.money, 100000);
  assert.equal(eco.takeLoan(s, 1, 0).ok, false);
});
test('кредит понад ліміт відхиляється', () => {
  assert.equal(eco.takeLoan(mk({ incomePerDay: 1000 }), 100001, 0).ok, false);
});
test('кредит списується через 30 діб, баланс може піти в мінус', () => {
  const s = mk({ incomePerDay: 1000 });
  eco.takeLoan(s, 100000, 0);
  s.money = 0;
  assert.equal(eco.tickState(s, 30 * DAY_MS - 1), false);
  assert.ok(eco.tickState(s, 30 * DAY_MS));
  assert.equal(s.money, -135000);
  assert.equal(s.loan, null);
});
test('депозит на місяць: 1000 → 1200 через 30 діб', () => {
  const s = mk({ money: 1000 });
  assert.ok(eco.openTermDeposit(s, 1000, 0).ok);
  assert.equal(s.money, 0);
  eco.tickState(s, 30 * DAY_MS);
  assert.equal(s.money, 1200);
});
test('депозит з добовою виплатою: 1000 → +5 на добу', () => {
  const s = mk({ money: 1000 });
  eco.addFlexDeposit(s, 1000, 0);
  eco.tickState(s, 3 * DAY_MS);
  assert.equal(s.money, 15);
});
test('забрати депозит з добовою виплатою', () => {
  const s = mk({ money: 1000 });
  eco.addFlexDeposit(s, 1000, 0);
  eco.withdrawFlexDeposit(s);
  assert.equal(s.money, 1000);
  assert.equal(s.flexDeposit.balance, 0);
});
test('обидва види депозиту одночасно', () => {
  const s = mk({ money: 2000 });
  assert.ok(eco.openTermDeposit(s, 1000, 0).ok);
  assert.ok(eco.addFlexDeposit(s, 1000, 0).ok);
});
test('не можна покласти більше, ніж є', () => {
  assert.equal(eco.openTermDeposit(mk({ money: 5 }), 10, 0).ok, false);
});

test('обмін: 1000 ₴ → 1 г срібла', () => {
  const s = mk({ money: 5000, metals: { silver: 0, gold: 0 } });
  assert.ok(eco.buyMetal(s, 'silver', 3).ok);
  assert.equal(s.money, 2000);
  assert.equal(s.metals.silver, 3);
});
test('обмін: 1 000 000 ₴ → 1 г золота, без грошей — відмова', () => {
  const s = mk({ money: 999999, metals: { silver: 0, gold: 0 } });
  assert.equal(eco.buyMetal(s, 'gold', 1).ok, false);
  s.money = 1000000;
  assert.ok(eco.buyMetal(s, 'gold', 1).ok);
  assert.equal(s.money, 0);
});
test('обмін: дробова кількість відхиляється', () => {
  assert.equal(eco.buyMetal(mk({ money: 5000, metals: { silver: 0, gold: 0 } }), 'silver', 0.5).ok, false);
});

const C = { ...STOCKS[0], price: 10_000_000 }; // 0,01% = 1000 ₴
STOCKS.push(C); C.id = 'test';
test('акції: 36 компаній з унікальними id', () => {
  assert.equal(STOCKS.length - 1, 36);
  assert.equal(new Set(STOCKS.map((c) => c.id)).size, 37);
});
test('акції: купівля 1% за 100 000', () => {
  const s = mk({ money: 100000 });
  assert.ok(eco.buyStock(s, 'test', 100, 0).ok);
  assert.equal(s.money, 0);
  assert.equal(s.stocks.holdings.test, 100);
});
test('акції: понад 100% і без грошей — відмова', () => {
  assert.equal(eco.buyStock(mk({ money: 1e12 }), 'test', 10001, 0).ok, false);
  assert.equal(eco.buyStock(mk({ money: 999 }), 'test', 1, 0).ok, false);
});
test('акції: виплата за добу = 15%/90 від вартості пакета', () => {
  const s = mk({ money: 600000 });
  eco.buyStock(s, 'test', 600, 0);          // 6% = 600 000 ₴
  s.money = 0;
  eco.tickState(s, 2 * DAY_MS);
  assert.equal(s.money, 2000);              // 600000*0.15/90 = 1000 за добу
});
test('акції: дохід за квартал = 15% від вартості, за добу = /90', () => {
  const s = mk({ money: 600000 });
  eco.buyStock(s, 'test', 600, 0);
  assert.equal(eco.stockQuarterPayout(s), 90000);
  assert.equal(eco.stockDailyPayout(s), 1000);
});
test('акції: продаж з податком 20%', () => {
  const s = mk({ money: 100000 });
  eco.buyStock(s, 'test', 100, 0);
  assert.ok(eco.sellStock(s, 'test', 100).ok);
  assert.equal(s.money, 80000);
  assert.equal(s.stocks.holdings.test, undefined);
});

test('нерухомість: 1% України = 9 квадрлн, з відсотком 25% = 11,25 квадрлн', () => {
  const s = mk({ money: 2e17 });
  assert.ok(eco.buyRealty(s, 'ukraine', 100, 0).ok);
  assert.equal(s.money, 2e17 - 11_250_000_000_000_000);
  assert.equal(eco.realtyExpenses(800e9), 680e9);
  assert.equal(eco.realtyMonthlyNet(800e9), 120e9);
});
test('нерухомість: дохід за добу = 15%/30, синхронізується в incomePerDay і виплачується', () => {
  const s = mk({ money: 2e17 });
  eco.buyRealty(s, 'ukraine', 100, 0);
  assert.equal(s.incomePerDay, 45_000_000_000_000);
  const m = s.money;
  eco.tickState(s, 2 * DAY_MS);
  assert.equal(s.money, m + 90_000_000_000_000);
});
test('нерухомість: продаж з податком 20%, без грошей/понад 100% — відмова', () => {
  const s = mk({ money: 2e17 });
  eco.buyRealty(s, 'ukraine', 100, 0);
  const m = s.money;
  assert.ok(eco.sellRealty(s, 'ukraine', 100).ok);
  assert.equal(s.money, m + 7_200_000_000_000_000);
  assert.equal(s.incomePerDay, 0);
  assert.equal(eco.buyRealty(mk({ money: 1 }), 'ukraine', 1, 0).ok, false);
  assert.equal(eco.buyRealty(mk({ money: 1e19 }), 'ukraine', 10001, 0).ok, false);
});

test('нерухомість: 27 областей/міст, сума цін = 900 квадрлн, кожна від 20 до 100, ціни кратні 10 000', () => {
  const regions = REALTY.filter((o) => o.id !== 'ukraine');
  assert.equal(regions.length, 27);
  assert.ok(Math.abs(regions.reduce((a, o) => a + o.price, 0) - 900e15) < 1e6);  // з точністю до похибки чисел
  assert.ok(REALTY.every((o) => o.price % 10000 === 0));
  assert.ok(regions.every((o) => o.price >= 20e15 && o.price <= 100e15));
  assert.equal(new Set(REALTY.map((o) => o.id)).size, 28);
});

test('міграція v1→v2: +10 000 000 ₴ один раз', () => {
  globalThis.localStorage = { d: {}, setItem(k, v) { this.d[k] = v; }, getItem(k) { return this.d[k] ?? null; } };
  return import('../js/state.js').then((m) => {
    localStorage.setItem(m.SAVE_KEY, JSON.stringify({ version: 1, money: 500 }));
    assert.equal(m.loadState().money, 10_000_500);
    assert.equal(m.loadState().money, 10_000_500);
    assert.equal(m.newState().money, 10_100_000);
  });
});

test('підприємства: 1350 (по 50 на регіон, 10 категорій × 5), ціни ≥ 50 млн і кратні 10 000, id унікальні', () => {
  assert.equal(BIZ.length, 1350);
  assert.equal(CATEGORIES.length, 10);
  assert.equal(BIZ.filter((o) => o.region === 'kyiv').length, 50);
  assert.ok(BIZ.every((o) => o.price >= 50e6 && o.price % 10000 === 0));
  assert.equal(new Set(BIZ.map((o) => o.id)).size, 1350);
});
test('підприємство: купівля, дохід за добу, продаж як у нерухомості', () => {
  const o = BIZ[0];                       // 1% = 100 кроків
  const s = mk({ money: 1e12 });
  assert.ok(eco.buyRealty(s, o.id, 100, 0).ok);
  assert.equal(s.money, 1e12 - Math.round(o.price / 100 * 1.25));
  assert.equal(s.incomePerDay, Math.floor(o.price / 100 * 0.15 / 30));
  assert.ok(eco.sellRealty(s, o.id, 100).ok);
  assert.equal(s.incomePerDay, 0);
});

console.log(`\nПройшло: ${passed}`);
