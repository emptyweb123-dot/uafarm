// Константи банку та ігрового часу.
export const DAY_MS = 60 * 60 * 1000;      // 1 ігрова доба = 60 хв реального часу
export const MONTH_DAYS = 30;              // «місяць» = 30 діб

export const LOAN_MAX = 1_000_000_000;     // стеля кредиту
export const LOAN_MULT = 100;              // макс. кредит = дохід за добу × 100
export const LOAN_RATE = 0.35;             // 35% від суми кредиту
export const LOAN_DAYS = 30;               // кредит на 30 діб

export const TERM_RATE = 0.20;             // депозит на місяць: +20% в кінці
export const FLEX_RATE = 0.005;            // депозит із добовою виплатою: 0,5% на добу
