import { CATEGORIES, GOAL, SEED } from './data.js';

const $ = (id) => document.getElementById(id);
const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: n % 1 ? 2 : 0 });

let txs = SEED.map((t, i) => ({ ...t, id: i + 1 }));
let nextId = txs.length + 1;
let month = '2026-11';
const budgets = Object.fromEntries(CATEGORIES.map((c) => [c.name, c.budget]));

const catSelect = $('f-cat');
const filterCat = $('filter-cat');
for (const c of CATEGORIES) {
  catSelect.add(new Option(c.name, c.name));
  filterCat.add(new Option(c.name, c.name));
}
catSelect.add(new Option('Income', 'Income'));

function monthLabel(m) {
  const [y, mo] = m.split('-').map(Number);
  return new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function shiftMonth(m, d) {
  const [y, mo] = m.split('-').map(Number);
  const dt = new Date(Date.UTC(y, mo - 1 + d, 1));
  return dt.toISOString().slice(0, 7);
}

function inMonth(t) { return t.date.startsWith(month); }

function totals() {
  const rows = txs.filter(inMonth);
  const income = rows.filter((t) => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
  const spent = rows.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
  const byCat = {};
  for (const t of rows) if (t.kind === 'expense') byCat[t.cat] = (byCat[t.cat] || 0) + t.amount;
  return { rows, income, spent, byCat };
}

function renderSummary() {
  const { income, spent } = totals();
  const left = income - spent;
  const rate = income ? Math.round((left / income) * 100) : 0;
  $('sum-income').textContent = money(income);
  $('sum-income-note').textContent = txs.filter((t) => inMonth(t) && t.kind === 'income').length + ' payments in';
  $('sum-spent').textContent = money(spent);
  $('sum-spent-note').textContent = income ? Math.round((spent / income) * 100) + '% of income' : '';
  $('sum-left').textContent = money(left);
  $('sum-left-note').textContent = left >= 0 ? 'on track' : 'over income';
  $('sum-saved').textContent = money(Math.max(left, 0));
  $('sum-saved-note').textContent = 'savings rate ' + rate + '%';
  $('month-label').textContent = monthLabel(month);

  const savedTotal = GOAL.savedBefore + Math.max(left, 0);
  const pct = Math.min(100, Math.round((savedTotal / GOAL.target) * 100));
  $('goal-name').textContent = GOAL.name;
  $('goal-amount').textContent = money(savedTotal) + ' of ' + money(GOAL.target);
  $('goal-fill').style.width = pct + '%';
  $('goal-note').textContent = pct + '% there · ' + money(GOAL.target - savedTotal) + ' to go';
}

function renderDonut() {
  const { byCat, spent } = totals();
  const svg = $('donut');
  const cx = 110, cy = 110, r = 82, w = 30;
  let angle = -Math.PI / 2;
  let parts = '';
  const entries = CATEGORIES.filter((c) => byCat[c.name] > 0);
  for (const c of entries) {
    const frac = byCat[c.name] / spent;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    parts += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${c.color}" stroke-width="${w}"/>`;
    angle = a2;
  }
  parts += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="20" font-weight="700" fill="#1d2a22">${money(spent)}</text>`;
  parts += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#66756c">spent</text>`;
  svg.innerHTML = parts;
  $('legend').innerHTML = entries
    .map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<span class="amt">${money(byCat[c.name])} · ${Math.round((byCat[c.name] / spent) * 100)}%</span></li>`)
    .join('');
  $('chart-note').textContent = entries.length + ' categories';
}

function renderBars() {
  const [y, mo] = month.split('-').map(Number);
  const days = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const perDay = new Array(days).fill(0);
  for (const t of txs) if (inMonth(t) && t.kind === 'expense') perDay[Number(t.date.slice(8)) - 1] += t.amount;
  const max = Math.max(...perDay, 1);
  const W = 640, H = 140, base = 118, bw = W / days;
  let parts = `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#e2e8e2"/>`;
  perDay.forEach((v, i) => {
    const h = Math.round((v / max) * 96);
    if (h > 0) parts += `<rect x="${(i * bw + 2).toFixed(1)}" y="${base - h}" width="${(bw - 4).toFixed(1)}" height="${h}" rx="2" fill="${v > 200 ? '#b23a2e' : '#1f7a4d'}"><title>Day ${i + 1}: ${money(v)}</title></rect>`;
    if ((i + 1) % 5 === 0 || i === 0) parts += `<text x="${(i * bw + bw / 2).toFixed(1)}" y="${base + 16}" text-anchor="middle" font-size="10" fill="#66756c">${i + 1}</text>`;
  });
  $('bars').innerHTML = parts;
}

function renderBudgets() {
  const { byCat } = totals();
  $('budgets').innerHTML = CATEGORIES.map((c) => {
    const spent = byCat[c.name] || 0;
    const b = budgets[c.name];
    const pct = Math.min(100, Math.round((spent / b) * 100));
    const cls = spent > b ? 'over' : pct >= 80 ? 'warn' : '';
    const status = spent > b
      ? `<span class="over">${money(spent - b)} over</span>`
      : `${money(b - spent)} left`;
    return `<div class="budget-row" data-cat="${c.name}" title="Click to edit budget">
      <div class="row-head"><span>${c.name}</span><span>${money(spent)} / ${money(b)} · ${status}</span></div>
      <div class="track"><div class="fill ${cls}" style="width:${pct}%;background:${cls ? '' : c.color}"></div></div>
    </div>`;
  }).join('');
  document.querySelectorAll('.budget-row').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.dataset.cat;
      const v = prompt(`Monthly budget for ${cat} (USD)`, budgets[cat]);
      const n = Number(v);
      if (n > 0) { budgets[cat] = n; renderBudgets(); }
    });
  });
}

function renderTx() {
  const q = $('search').value.trim().toLowerCase();
  const cat = filterCat.value;
  const rows = txs
    .filter(inMonth)
    .filter((t) => (!cat || t.cat === cat) && (!q || t.desc.toLowerCase().includes(q)))
    .sort((a, b) => b.date.localeCompare(a.date));
  $('tx-body').innerHTML = rows.map((t) => `<tr>
    <td>${t.date.slice(5)}</td>
    <td>${t.desc}</td>
    <td><span class="pill">${t.cat}</span></td>
    <td class="num ${t.kind === 'income' ? 'inc' : ''}">${t.kind === 'income' ? '+' : '−'}${money(t.amount)}</td>
    <td><button class="del" data-id="${t.id}" aria-label="Delete">×</button></td>
  </tr>`).join('');
  $('tx-empty').hidden = rows.length > 0;
  document.querySelectorAll('.del').forEach((b) => b.addEventListener('click', () => {
    txs = txs.filter((t) => t.id !== Number(b.dataset.id));
    renderAll();
  }));
}

function renderAll() {
  renderSummary();
  renderDonut();
  renderBars();
  renderBudgets();
  renderTx();
}

$('prev-month').addEventListener('click', () => { month = shiftMonth(month, -1); renderAll(); });
$('next-month').addEventListener('click', () => { month = shiftMonth(month, 1); renderAll(); });
$('search').addEventListener('input', renderTx);
filterCat.addEventListener('change', renderTx);
$('add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const kind = $('f-kind').value;
  txs.push({
    id: nextId++,
    date: month + '-15',
    desc: $('f-desc').value.trim(),
    cat: kind === 'income' ? 'Income' : catSelect.value,
    amount: Number($('f-amount').value),
    kind,
  });
  e.target.reset();
  renderAll();
});

// Screenshot poses: ?shot=main|add|october
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'october') month = '2026-10';
if (shot === 'add') {
  $('f-desc').value = 'Farmers market';
  $('f-amount').value = '64.20';
}
renderAll();
