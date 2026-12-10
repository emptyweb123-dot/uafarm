// Повзунок вибору суми/кількості від 0 до max (до 100 кроків; max ≤ 100 — крок 1).
export function sliderHTML(id, max, label) {
  const steps = Math.min(Math.floor(max), 100);
  return `<div class="slider-row"><input type="range" id="${id}" min="0" max="${Math.max(steps, 1)}" value="0" ${steps < 1 ? 'disabled' : ''}>
    <div class="slider-val" id="${id}-val">${label(0)}</div></div>`;
}

// Підключає повзунок; повертає функцію, що віддає вибране значення.
export function bindSlider(el, id, max, label) {
  const input = el.querySelector('#' + id);
  const out = el.querySelector('#' + id + '-val');
  const steps = Math.min(Math.floor(max), 100);
  const get = () => (steps < 1 ? 0 : Math.floor(max * Number(input.value) / steps));
  input.addEventListener('input', () => { out.textContent = label(get()); });
  return get;
}
