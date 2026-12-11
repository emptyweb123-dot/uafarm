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

// Коротко: «6 млн ₴», «3 трлн ₴».
export function formatShort(n) {
  const units = [[1e15, 'квадрлн'], [1e12, 'трлн'], [1e9, 'млрд'], [1e6, 'млн']];
  for (const [v, name] of units) {
    if (n >= v) return `${+(n / v).toFixed(1)} ${name} ₴`.replace('.', ',');
  }
  return formatMoney(n);
}
