// Стан гравця, збереження/завантаження (localStorage). Ключ і міграції — див. CLAUDE.md.
export const SAVE_KEY = 'uafarm_save';
export const SAVE_VERSION = 2;

export function newState() {
  return {
    version: SAVE_VERSION, name: 'Гравець', money: 10_100_000, incomePerDay: 0,
    loan: null,          // { amount, repay, dueAt }
    termDeposit: null,   // { amount, payout, unlockAt }
    flexDeposit: { balance: 0, nextPayoutAt: 0 },
    metals: { silver: 0, gold: 0 },   // грами
    realty: { holdings: {}, nextPayoutAt: 0 }, // holdings: { id: кроків по 0,01% }
    stocks: { holdings: {}, nextPayoutAt: 0 },  // holdings: { id: кроків по 0,01% }
  };
}

// Міграції збережень: v1 → v2: одноразово +10 000 000 ₴ на баланс.
export function migrate(st) {
  if (st.version < 2) { st.money += 10_000_000; st.version = 2; saveState(st); }
  return st;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const st = { ...newState(), ...JSON.parse(raw) };
      migrate(st);
      return st;
    }
  } catch (e) { /* пошкоджене збереження — починаємо з нуля нижче */ }
  return newState();
}

export function saveState(state) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}
