// Нерухомість: об'єкти, які можна купити частками (крок 0,01%, як в акцій).
export const REALTY_BUY_FEE = 0.25;       // +25% до суми при купівлі
export const REALTY_EXPENSE_RATE = 0.85;  // витрати = 85% суми
export const REALTY_NET_RATE = 0.15;      // чистий дохід за місяць = 15% суми
export const REALTY_MONTH_DAYS = 30;      // виплата щодоби = місячний дохід / 30
export const REALTY_SELL_TAX = 0.20;      // податок при продажу, як в акцій

const COUNTRY_PRICE = 80_000_000_000_000;

export const COUNTRY = { id: 'ukraine', name: 'Україна', icon: '🇺🇦', color: '#1d6fd6', price: COUNTRY_PRICE,
  desc: 'Уся країна: землі, міста, дороги та заводи під вашим управлінням.' };

// Області та міста: [id, назва, іконка, колір, вага]. Ціна області ~ вага від 80 трлн; сума всіх областей = ціна країни.
const REGIONS = [
  ['kyiv', 'м. Київ', '🏛️', '#ab2a2a', 14],
  ['dnipro', 'Дніпропетровська область', '🏭', '#2a50ab', 9],
  ['kharkiv', 'Харківська область', '🎓', '#75ab2a', 7],
  ['odesa', 'Одеська область', '⚓', '#ab2a9b', 7],
  ['kyivobl', 'Київська область', '🌳', '#2aab95', 7],
  ['lviv', 'Львівська область', '🦁', '#ab702a', 6],
  ['donetsk', 'Донецька область', '⛏️', '#4a2aab', 6],
  ['zaporizhzhia', 'Запорізька область', '⚡', '#30ab2a', 5],
  ['poltava', 'Полтавська область', '🌻', '#ab2a56', 3.5],
  ['vinnytsia', 'Вінницька область', '🍇', '#2a7bab', 2.5],
  ['mykolaiv', 'Миколаївська область', '🚢', '#a1ab2a', 2.5],
  ['crimea', 'АР Крим', '🏖️', '#902aab', 2.5],
  ['cherkasy', 'Черкаська область', '🌾', '#2aab6a', 2.2],
  ['ivanofrankivsk', 'Івано-Франківська область', '⛰️', '#ab452a', 2.2],
  ['zhytomyr', 'Житомирська область', '🌲', '#2a36ab', 2],
  ['khmelnytskyi', 'Хмельницька область', '🍎', '#5bab2a', 2],
  ['sumy', 'Сумська область', '🥛', '#ab2a81', 2],
  ['luhansk', 'Луганська область', '⛏️', '#2aa6ab', 2],
  ['rivne', 'Рівненська область', '🌲', '#ab8a2a', 1.8],
  ['chernihiv', 'Чернігівська область', '🌾', '#642aab', 1.8],
  ['kirovohrad', 'Кіровоградська область', '🌾', '#2aab3f', 1.8],
  ['kherson', 'Херсонська область', '🍉', '#ab2a3b', 1.8],
  ['zakarpattia', 'Закарпатська область', '🏔️', '#2a61ab', 1.6],
  ['ternopil', 'Тернопільська область', '🌾', '#86ab2a', 1.5],
  ['volyn', 'Волинська область', '🌳', '#aa2aab', 1.5],
  ['chernivtsi', 'Чернівецька область', '🏰', '#2aab84', 1.2],
  ['sevastopol', 'м. Севастополь', '🌊', '#ab5f2a', 1],
];

function buildRegions() {
  const total = REGIONS.reduce((a, r) => a + r[4], 0);
  const list = REGIONS.map(([id, name, icon, color, w]) => ({
    id, name, icon, color, price: Math.round((COUNTRY_PRICE * w / total) / 1e4) * 1e4,
    desc: `${name}: ваша частка землі, міст і бізнесу в цьому регіоні.`,
  }));
  list[0].price += COUNTRY_PRICE - list.reduce((a, r) => a + r.price, 0);  // точна сума = 80 трлн
  return list;
}

export const REALTY = [COUNTRY, ...buildRegions()];
