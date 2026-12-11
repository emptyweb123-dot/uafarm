// Підприємства: 10 категорій × 5 об'єктів у кожному з 27 регіонів = 1350 об'єктів (генеруються шаблонами).
// Назви вигадані, але впізнавані за духом. Ціна 100% — від min до max категорії, множник за розміром регіону.
import { REALTY } from './realty.js';

export const CATEGORIES = [
  { id: 'supermarket', name: 'Супермаркети', icon: '🛒', color: '#e05d5d', min: 150e6, max: 1000e6,
    brands: ['Сільпак', 'Атебе', 'Форта', 'Новус Лайт', 'Рукавичка Плюс'] },
  { id: 'gas', name: 'АЗС', icon: '⛽', color: '#2a9d8f', min: 200e6, max: 1500e6,
    brands: ['ОККА', 'ВОГ-Нафта', 'УкрНафта Стоп', 'Паливо Плюс', 'БРСМ-Нафта'] },
  { id: 'mall', name: 'Торгові центри', icon: '🏬', color: '#8a3ffc', min: 1000e6, max: 8000e6,
    brands: ['Океан Плаза', 'Лавина Молл', 'Дафі Центр', 'Республіка Парк', 'Мегамаркет'] },
  { id: 'coffee', name: 'Кав\'ярні', icon: '☕', color: '#8b5e3c', min: 50e6, max: 120e6,
    brands: ['Кава Мрія', 'Арома Кава', 'Кавова Хата', 'Чорна Кава', 'Лате Стріт'] },
  { id: 'restaurant', name: 'Ресторани', icon: '🍽️', color: '#c0392b', min: 90e6, max: 400e6,
    brands: ['Пузата Хата Плюс', 'Мафія Піца', 'Козак Бургер', 'Бургер Хата', 'Домашня Кухня'] },
  { id: 'pharmacy', name: 'Аптеки', icon: '💊', color: '#2e9e6b', min: 60e6, max: 200e6,
    brands: ['Аптека Здоров\'я', 'Подорожник', 'Аптека 24', 'Бажаємо Здоров\'я', 'Зелена Аптека'] },
  { id: 'hotel', name: 'Готелі', icon: '🏨', color: '#3d8bd9', min: 400e6, max: 3000e6,
    brands: ['Готель Прем\'єр', 'Дніпро Готель', 'Рамада Лайт', 'Карпат Резорт', 'Готель Козак'] },
  { id: 'fitness', name: 'Фітнес', icon: '🏋️', color: '#e63946', min: 70e6, max: 250e6,
    brands: ['Спорт Лайф', 'Фітнес Хата', 'Силач', 'Атлет Клуб', 'Тонус'] },
  { id: 'auto', name: 'Автосервіси', icon: '🔧', color: '#6c757d', min: 80e6, max: 300e6,
    brands: ['Автосервіс Мотор', 'Шина Плюс', 'Автодоктор', 'Гараж Майстер', 'Експрес Сервіс'] },
  { id: 'electronics', name: 'Електроніка', icon: '📱', color: '#4ea8de', min: 100e6, max: 500e6,
    brands: ['Тех Плюс', 'Фокс Електро', 'Комфорт Лайт', 'Ельдо Лайт', 'Цифра'] },
];

const TAGS = ['Центр', 'Північний', 'Південний', 'Привокзальний', 'Новий'];
const regions = REALTY.slice(1);
const P_MIN = Math.min(...regions.map((r) => r.price)), P_MAX = Math.max(...regions.map((r) => r.price));

export const BIZ = [];
regions.forEach((reg, ri) => {
  const factor = 1 + (reg.price - P_MIN) / (P_MAX - P_MIN);     // 1 … 2 за розміром регіону
  for (const cat of CATEGORIES) {
    for (let i = 0; i < 5; i++) {
      const base = cat.min * (cat.max / cat.min) ** (i / 4) * factor;
      BIZ.push({
        id: `${reg.id}-${cat.id}-${i}`, kind: 'biz', region: reg.id, cat: cat.id,
        name: `${cat.brands[i]} «${TAGS[(i + ri) % 5]}»`, icon: cat.icon, color: cat.color,
        price: Math.max(50e6, Math.round(base / 1e4) * 1e4),
        desc: `${cat.name}: ${reg.name}.`,
      });
    }
  }
});

export const ALL_REALTY = [...REALTY, ...BIZ];
export const REALTY_BY_ID = new Map(ALL_REALTY.map((o) => [o.id, o]));
