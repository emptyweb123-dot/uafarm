// Екран «Банк»: табличка з балансом гравця.
import { formatMoney } from '../format.js';

export function renderBank(el, state) {
  el.innerHTML = `
    <section class="balance-box">
      <span>Баланс гравця</span>
      <b>${formatMoney(state.money)}</b>
    </section>`;
}
