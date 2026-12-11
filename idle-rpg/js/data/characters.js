// Персонажі та їхні характеристики (змінювати числа тут).
export const STATS = [
  { id: 'hp', icon: '❤️', label: 'Здоров\'я' },
  { id: 'atk', icon: '⚔️', label: 'Атака' },
  { id: 'def', icon: '🛡️', label: 'Захист' },
  { id: 'spd', icon: '⚡', label: 'Швидкість' },
];

export const CHARACTERS = [
  { id: 'archer', name: 'Лучник', icon: '🏹', color: '#3fa56b', stats: { hp: 80, atk: 16, def: 6, spd: 14 } },
  { id: 'mage', name: 'Маг', icon: '🔮', color: '#7c5cff', stats: { hp: 60, atk: 20, def: 4, spd: 9 } },
  { id: 'warrior', name: 'Воїн', icon: '⚔️', color: '#d9534f', stats: { hp: 120, atk: 12, def: 15, spd: 6 } },
];
