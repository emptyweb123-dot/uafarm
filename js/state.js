// Стан гравця, збереження/завантаження (localStorage). Ключ і міграції — див. CLAUDE.md.
export const SAVE_KEY = 'uafarm_save';
export const SAVE_VERSION = 1;

export function newState() {
  return {
    version: SAVE_VERSION, name: 'Гравець', money: 100000, incomePerDay: 0,
    loan: null,          // { amount, repay, dueAt }
    termDeposit: null,   // { amount, payout, unlockAt }
    flexDeposit: { balance: 0, nextPayoutAt: 0 },
    metals: { silver: 0, gold: 0 },   // грами
    realty: { holdings: {}, nextPayoutAt: 0 }, // holdings: { id: кроків по 0,01% }
    stocks: { holdings: {}, nextPayoutAt: 0 },  // holdings: { id: кроків по 0,01% }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return { ...newState(), ...JSON.parse(raw) };
  } catch (e) { /* пошкоджене збереження — починаємо з нуля нижче */ }
  return newState();
}

export function saveState(state) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}
