// Персонаж гри та його характеристики (змінювати числа тут).
export const STATS = [
  { id: 'hp', icon: '❤️', label: 'Здоров\'я' },
  { id: 'atk', icon: '⚔️', label: 'Атака' },
  { id: 'def', icon: '🛡️', label: 'Захист' },
  { id: 'spd', icon: '⚡', label: 'Швидкість' },
];

// Комірки спорядження (поки порожні).
export const SLOTS = [
  { id: 'weapon', icon: '🏹', label: 'Зброя' },
  { id: 'helmet', icon: '🪖', label: 'Шолом' },
  { id: 'armor', icon: '🎽', label: 'Броня' },
  { id: 'gloves', icon: '🧤', label: 'Рукавиці' },
  { id: 'boots', icon: '🥾', label: 'Чоботи' },
  { id: 'amulet', icon: '📿', label: 'Амулет' },
];

export const CHARACTERS = [
  { id: 'archer', name: 'Лучник', icon: '🏹', color: '#3fa56b', level: 1, stats: { hp: 80, atk: 16, def: 6, spd: 14 } },
];
