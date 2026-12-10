// Екран «Банк»: баланс, вкладки «Кредит» і «Депозит».
import { formatMoney, formatDuration } from '../format.js';
import { maxLoan, loanRepayAmount, termPayout, takeLoan, openTermDeposit,
  addFlexDeposit, withdrawFlexDeposit, flexDailyInterest } from '../economy.js';
import { saveState } from '../state.js';
import { sliderHTML, bindSlider } from './slider.js';
import { LOAN_RATE, LOAN_DAYS, TERM_RATE, FLEX_RATE } from '../data/bank.js';

let tab = 'loan';
let message = '';

const pct = (r) => `${+(r * 100).toFixed(2)}%`;
const amountForm = (id, btn, max) => `${sliderHTML(id, max, formatMoney)}<button class="btn btn-wide" data-act="${id}">${btn}</button>`;

function loanPanel(state, now) {
  const L = state.loan;
  if (L) return `<div class="bank-card"><h3>Активний кредит</h3>
    <p>Взято: <b>${formatMoney(L.amount)}</b></p>
    <p>Буде списано: <b>${formatMoney(L.repay)}</b> через ${formatDuration(L.dueAt - now)}</p></div>`;
  const max = maxLoan(state.incomePerDay);
  return `<div class="bank-card"><h3>Кредит</h3>
    <p>Доступно: <b>${formatMoney(max)}</b></p>
    <p class="hint">Ставка ${pct(LOAN_RATE)} від суми, термін ${LOAN_DAYS} діб. Списується автоматично, баланс може піти в мінус.</p>
    ${amountForm('loan', 'Взяти кредит', max)}</div>`;
}

function depositPanel(state, now) {
  const T = state.termDeposit, F = state.flexDeposit;
  const term = T
    ? `<p>Внесено: <b>${formatMoney(T.amount)}</b></p><p>Повернення: <b>${formatMoney(T.payout)}</b> через ${formatDuration(T.unlockAt - now)}</p>`
    : `<p class="hint">+${pct(TERM_RATE)} через місяць. Достроково забрати не можна.</p>${amountForm('term', 'Покласти', Math.max(0, state.money))}`;
  const flexInfo = F.balance > 0
    ? `<p>На депозиті: <b>${formatMoney(F.balance)}</b></p><p>Наступна виплата ${formatMoney(flexDailyInterest(F.balance))} через ${formatDuration(F.nextPayoutAt - now)}</p>` : '';
  return `<div class="bank-card"><h3>Депозит на місяць</h3>${term}</div>
    <div class="bank-card"><h3>Депозит з добовою виплатою</h3>
    <p class="hint">${pct(FLEX_RATE)} на добу на баланс. Забрати гроші можна будь-коли.</p>${flexInfo}
    ${amountForm('flex', 'Покласти', Math.max(0, state.money))}
    ${F.balance > 0 ? '<button class="btn btn-alt" data-act="withdraw">Забрати все</button>' : ''}</div>`;
}

export function renderBank(el, state) {
  const now = Date.now();
  el.innerHTML = `
    <section class="balance-box"><span>Баланс гравця</span><b>${formatMoney(state.money)}</b></section>
    <div class="tabs">
      <button class="${tab === 'loan' ? 'active' : ''}" data-tab="loan">Кредит</button>
      <button class="${tab === 'deposit' ? 'active' : ''}" data-tab="deposit">Депозит</button>
    </div>
    <div class="msg">${message}</div>
    ${tab === 'loan' ? loanPanel(state, now) : depositPanel(state, now)}`;

  el.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    tab = b.dataset.tab; message = ''; renderBank(el, state);
  }));
  const maxes = { loan: maxLoan(state.incomePerDay), term: Math.max(0, state.money), flex: Math.max(0, state.money) };
  const getters = {};
  for (const id in maxes) if (el.querySelector('#' + id)) getters[id] = bindSlider(el, id, maxes[id], formatMoney);
  const val = (id) => getters[id] ? getters[id]() : 0;
  const run = (fn) => { const r = fn(); message = r.ok ? '' : r.error; if (r.ok) saveState(state); renderBank(el, state); };
  el.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.act, t = Date.now();
    if (a === 'loan') run(() => takeLoan(state, val('loan'), t));
    if (a === 'term') run(() => openTermDeposit(state, val('term'), t));
    if (a === 'flex') run(() => addFlexDeposit(state, val('flex'), t));
    if (a === 'withdraw') run(() => withdrawFlexDeposit(state));
  }));
}
