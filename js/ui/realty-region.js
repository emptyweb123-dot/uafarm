// Сторінка регіону: картка всієї області + підприємства з фільтром (категорія, ціна, сортування).
import { formatShort } from '../format.js';
import { CATEGORIES, BIZ } from '../data/biz.js';
import { shade } from './stocks.js';

const PRICES = [
  { id: 'all', label: 'Будь-яка ціна', min: 0, max: Infinity },
  { id: 's', label: 'до 10 млн ₴', min: 0, max: 10e6 },
  { id: 'm', label: '10 – 100 млн ₴', min: 10e6, max: 100e6 },
  { id: 'l', label: '100 млн – 1 млрд ₴', min: 100e6, max: 1e9 },
  { id: 'xl', label: 'понад 1 млрд ₴', min: 1e9, max: Infinity },
];
const PAGE = 30;
let f = { cat: 'all', price: 'all', sort: 'default', limit: PAGE, region: null };

const card = (o) => `<button class="stock-card" data-obj="${o.id}" style="background:${shade(o.color)}">
  <span class="stock-img">${o.icon}</span><span class="stock-name">${o.name}</span>
  <span class="stock-price">${formatShort(o.price)}</span></button>`;

export function renderRegion(el, region, onOpen, onBack) {
  if (f.region !== region.id) f = { cat: 'all', price: 'all', sort: 'default', limit: PAGE, region: region.id };
  const range = PRICES.find((p) => p.id === f.price);
  let items = BIZ.filter((o) => o.region === region.id && (f.cat === 'all' || o.cat === f.cat)
    && o.price >= range.min && o.price < range.max);
  if (f.sort === 'asc') items.sort((a, b) => a.price - b.price);
  if (f.sort === 'desc') items.sort((a, b) => b.price - a.price);
  const shown = items.slice(0, f.limit);
  const opt = (v, cur, label) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${label}</option>`;

  el.innerHTML = `
    <button class="back-btn" id="back">← Усі області</button>
    <h2 class="stock-title">${region.name}</h2>
    <div class="stock-grid">${card({ ...region, name: `Уся територія: ${region.name}` })}</div>
    <div class="filter">
      <div class="chips">
        <button class="chip ${f.cat === 'all' ? 'active' : ''}" data-cat="all">Усі</button>
        ${CATEGORIES.map((c) => `<button class="chip ${f.cat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('')}
      </div>
      <div class="filter-row">
        <select id="f-price">${PRICES.map((p) => opt(p.id, f.price, p.label)).join('')}</select>
        <select id="f-sort">${opt('default', f.sort, 'За замовчуванням')}${opt('asc', f.sort, 'Дешевші спершу')}${opt('desc', f.sort, 'Дорожчі спершу')}</select>
      </div>
      <div class="filter-count">Знайдено: ${items.length}</div>
    </div>
    <div class="stock-grid">${shown.map(card).join('') || '<p class="hint center">Нічого не знайдено</p>'}</div>
    ${items.length > shown.length ? '<button class="btn btn-wide btn-alt" id="more">Показати ще</button>' : ''}`;

  const redraw = () => renderRegion(el, region, onOpen, onBack);
  el.querySelector('#back').addEventListener('click', onBack);
  el.querySelectorAll('[data-obj]').forEach((b) => b.addEventListener('click', () => onOpen(b.dataset.obj)));
  el.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { f.cat = b.dataset.cat; f.limit = PAGE; redraw(); }));
  el.querySelector('#f-price').addEventListener('change', (e) => { f.price = e.target.value; f.limit = PAGE; redraw(); });
  el.querySelector('#f-sort').addEventListener('change', (e) => { f.sort = e.target.value; f.limit = PAGE; redraw(); });
  el.querySelector('#more')?.addEventListener('click', () => { f.limit += PAGE; redraw(); });
}
