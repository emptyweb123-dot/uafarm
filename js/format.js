// Форматування значень для відображення.
export function formatMoney(n) {
  return Math.floor(n).toLocaleString('uk-UA') + ' ₴';
}
