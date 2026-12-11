// Нерухомість: об'єкти, які можна купити частками (крок 0,01%, як в акцій).
export const REALTY_BUY_FEE = 0.25;       // +25% до суми при купівлі
export const REALTY_EXPENSE_RATE = 0.85;  // витрати = 85% суми
export const REALTY_NET_RATE = 0.15;      // чистий дохід за місяць = 15% суми
export const REALTY_MONTH_DAYS = 30;      // виплата щодоби = місячний дохід / 30
export const REALTY_SELL_TAX = 0.20;      // податок при продажу, як в акцій

export const REALTY = [
  { id: 'ukraine', name: 'Україна', icon: '🇺🇦', color: '#1d6fd6', price: 80_000_000_000_000,
    desc: 'Уся країна: землі, міста, дороги та заводи під вашим управлінням.' },
];
