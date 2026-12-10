// Форматування значень для відображення.
export function formatMoney(n) {
  return Math.floor(n).toLocaleString('uk-UA') + ' ₴';
}

// Залишок часу: «2 год 5 хв».
export function formatDuration(ms) {
  const m = Math.max(0, Math.ceil(ms / 60000));
  const h = Math.floor(m / 60);
  return h > 0 ? `${h} год ${m % 60} хв` : `${m} хв`;
}
