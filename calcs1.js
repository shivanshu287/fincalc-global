(function (FC) {
  'use strict';
  const { state, getCountry, fmtMoney, fmtCompact, num, esc, showToast, adBanner, adRect, renderFaqs, renderDonutSVG, renderLineChartSVG, calcLoan, calcCompound } = FC;

  FC.renderHome = function () {
    const c = getCountry();
    const cards = [
      { route: '/loan-emi', icon: '🏦', title: 'Loan & EMI Calculator', desc: 'Compute monthly payments, extra-payment savings, full amortization schedules, and export to CSV.' },
      { route: '/compound-interest', icon: '📈', title: 'Compound Interest & Inflation', desc: 'Compare nominal growth against real inflation-adjusted purchasing power with interactive SVG charts.' },
      { route: '/rent-vs-buy', icon: '🏡', title: 'Rent vs. Buy Calculator', desc: 'Model down payment opportunity cost, appreciation, closing costs, and rent growth to find your break-even year.' },
      { route: '/salary-estimator', icon: '💼', title: 'Salary Take-Home Estimator', desc: `Estimate net paycheck using editable ${c.taxYearLabel} slabs, deductions, and local levies.` },
      { route: '/land-converter', icon: '📐', title: 'Land & Unit Converter', desc: 'Convert sq ft, acres, hectares, sq meters, and sq yards (gaj) instantaneously with total plot valuation.' }
    ];
    return `
      ${adBanner('Home Leaderboard')}
      <section class="hero">
        <div class="badge-row" style="margin:0 0 .75rem;">
          <span class="badge badge-blue">${c.flag} Active Region: ${esc(c.name)} (${esc(c.currency)})</span>
          <span class="badge badge-teal">100% Client-Side · Zero API Calls</span>
        </div>
        <h1>Smart Finance &amp; Tax Calculators for Global Decisions</h1>
        <p>Instant, mobile-first calculators tailored for the US, India, UK, Canada, and Australia. Switch regions in the top bar to update currency symbols, number formatting (${esc(c.compactHint)}), and default rates automatically.</p>
        <div class="btn-row">
          <a href="#/loan-emi" class="btn btn-primary" data-route="/loan-emi">Open Loan &amp; EMI</a>
          <a href="#/salary-estimator" class="btn btn-outline" data-route="/salary-estimator">Estimate Take-Home Pay</a>
        </div>
      </section>
      <section aria-label="Calculator directory">
        <h2 style="margin-bottom:.85rem;">Choose a Calculator</h2>
        <div class="hub-grid">
          ${cards.map(i => `<a href="#${i.route}" class="hub-card" data-route="${i.route}"><div class="hub-icon" aria-hidden="true">${i.icon}</div><h3>${esc(i.title)}</h3><p style="font-size:.92rem;margin:0;">${esc(i.desc)}</p><span class="hub-cta">Open calculator →</span></a>`).join('')}
        </div>
      </section>
      ${adRect('Mid-Page Responsive')}
      <section class="card">
        <h2>Built for Clarity, Speed &amp; Accuracy</h2>
        <div class="examples-grid">
          <div class="example-card"><h4>Instant Multi-Country Formatting</h4><p style="font-size:.9rem;margin:0;">India uses lakh/crore grouping (<code>en-IN</code>), while US, UK, Canada, and Australia use standard thousands grouping.</p></div>
          <div class="example-card"><h4>Complete Privacy</h4><p style="font-size:.9rem;margin:0;">Your salaries, loan balances, and property assumptions never leave your device. Read our <a href="#/privacy-policy" data-route="/privacy-policy">Privacy Policy</a>.</p></div>
        </div>
      </section>`;
  };

  /* 1. Loan & EMI Calculator */
  FC.renderLoanPage = function () {
    const c = getCountry(), l = state.loan;
    const ex1 = calcLoan(c.defaults.loan.amount, c.defaults.loan.rate, c.defaults.loan.years * 12, 0);
    const extraAmt = Math.round(ex1.emi * 0.12);
    const ex2 = calcLoan(c.defaults.loan.amount, c.defaults.loan.rate, c.defaults.loan.years * 12, extraAmt);
    return `
      ${adBanner('Loan Top Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Loan &amp; EMI Calculator</span></div>
        <h1>Loan &amp; EMI Calculator</h1>
        <p>Calculate fixed monthly payments, total interest cost, and early-payoff savings in ${esc(c.name)}.</p>
        <div class="badge-row"><span class="badge badge-blue">${c.flag} ${esc(c.currency)}</span><span class="badge badge-teal">Amortization + CSV Export</span></div>
      </header>
      <div class="calc-grid">
        <section class="card" aria-label="Loan inputs">
          <h2 style="margin-bottom:.85rem;">Loan Details</h2>
          <div class="chips mb-1">
            <button type="button" class="chip" data-loan-preset="home">Home Loan</button>
            <button type="button" class="chip" data-loan-preset="auto">Auto Loan</button>
            <button type="button" class="chip" data-loan-preset="personal">Personal Loan</button>
          </div>
          <div class="form-grid">
            <div class="field"><label for="loanAmount">Loan Amount <span class="hint">${esc(c.compactHint)}</span></label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="loanAmount" type="number" min="0" step="1000" value="${l.amount}" inputmode="decimal" /></div></div>
            <div class="form-row-2">
              <div class="field"><label for="loanRate">Interest Rate (APR)</label><div class="input-group"><input id="loanRate" type="number" min="0" max="45" step="0.05" value="${l.rate}" inputmode="decimal" /><span class="input-suffix">% / yr</span></div></div>
              <div class="field"><label for="loanTenure">Tenure</label><div class="input-group"><input id="loanTenure" type="number" min="1" max="${l.tenureUnit === 'years' ? 50 : 600}" step="1" value="${l.years}" inputmode="numeric" /><select id="loanTenureUnit" aria-label="Tenure unit" style="max-width:96px;border-left:1px solid var(--border);background:var(--surface-alt);font-weight:700;"><option value="years" ${l.tenureUnit === 'years' ? 'selected' : ''}>Yrs</option><option value="months" ${l.tenureUnit === 'months' ? 'selected' : ''}>Mos</option></select></div></div>
            </div>
            <div class="field"><label for="loanExtra">Extra Monthly Payment <span class="hint">Optional</span></label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="loanExtra" type="number" min="0" step="50" value="${l.extra}" inputmode="decimal" /></div></div>
          </div>
          ${adRect('Loan Sidebar')}
        </section>
        <section class="card" aria-label="Loan results">
          <div id="loanKpis" class="kpi-grid"></div>
          <div id="loanChart" class="chart-box"></div>
          <div class="table-toolbar">
            <h3 style="margin:0;">Amortization Schedule</h3>
            <div class="btn-row">
              <div class="seg-group" role="group" aria-label="Schedule view">
                <button type="button" class="seg-btn ${l.scheduleView === 'yearly' ? 'active' : ''}" data-sched-view="yearly">Yearly</button>
                <button type="button" class="seg-btn ${l.scheduleView === 'monthly' ? 'active' : ''}" data-sched-view="monthly">Monthly</button>
              </div>
              <button type="button" id="exportCsvBtn" class="btn btn-primary">⬇ Export CSV</button>
            </div>
          </div>
          <div class="table-wrap" id="loanTableWrap"></div>
          <p class="scroll-hint">Swipe horizontally on smaller screens to inspect all schedule columns.</p>
        </section>
      </div>
      <div class="info-sections">
        <section class="card"><h2>How This Works</h2><p>Each fixed monthly payment (EMI) splits between interest owed on the remaining balance and principal repayment. Early payments go mostly toward interest; later payments rapidly reduce principal.</p><div class="formula-box">EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)</div></section>
        <section class="card"><h2>Worked Examples (${esc(c.name)})</h2><div class="examples-grid">
          <div class="example-card"><h4>Example 1: Baseline Loan</h4><p style="font-size:.9rem;">Borrowing <strong>${fmtMoney(c.defaults.loan.amount)}</strong> at <strong>${c.defaults.loan.rate}%</strong> for <strong>${c.defaults.loan.years} years</strong> gives <strong>${fmtMoney(ex1.emi)}/mo</strong> EMI and <strong>${fmtMoney(ex1.totalInterest)}</strong> total interest.</p></div>
          <div class="example-card"><h4>Example 2: Extra Monthly Payment</h4><p style="font-size:.9rem;">Adding <strong>${fmtMoney(extraAmt)}/mo</strong> extra finishes <strong>${ex2.monthsSaved} months earlier</strong> and saves <strong>${fmtMoney(ex2.interestSaved)}</strong> in interest.</p></div>
        </div></section>
        <section class="disclaimer-box"><strong>Assumptions &amp; Disclaimer:</strong> Fixed interest rate with monthly compounding; excludes fees, taxes, insurance escrow, or prepayment penalties.</section>
        <section class="card"><h2>Frequently Asked Questions</h2>${renderFaqs([
          { q: 'Do extra payments reduce my required EMI?', a: 'Usually no—instead they shorten the loan tenure and cut total interest dramatically.' },
          { q: 'What if APR is 0%?', a: 'Principal is divided evenly by total months (P ÷ n) with zero interest.' },
          { q: 'Can I open the CSV in Excel or Sheets?', a: 'Yes, Export CSV produces a standard comma-separated schedule.' },
          { q: 'Why is early interest so high?', a: 'Interest accrues on the unpaid principal, which is largest at the start of the loan.' }
        ])}</section>
      </div>`;
  };

  function updateLoan() {
    const l = state.loan, months = l.tenureUnit === 'years' ? l.years * 12 : l.years;
    const res = calcLoan(l.amount, l.rate, months, l.extra); l.lastSchedule = res.schedule;
    document.getElementById('loanKpis').innerHTML = `
      <div class="kpi kpi-primary"><div class="kpi-label">Monthly EMI</div><div class="kpi-val">${fmtMoney(res.emi)}</div><div class="kpi-sub">${l.extra > 0 ? `+ ${fmtMoney(l.extra)} extra/mo` : 'Base P + I'}</div></div>
      <div class="kpi kpi-amber"><div class="kpi-label">Total Interest</div><div class="kpi-val">${fmtMoney(res.totalInterest)}</div><div class="kpi-sub">${l.amount > 0 ? ((res.totalInterest / l.amount) * 100).toFixed(1) : '0'}% of principal</div></div>
      <div class="kpi"><div class="kpi-label">Total Payment</div><div class="kpi-val">${fmtMoney(res.totalPaid)}</div><div class="kpi-sub">Payoff in ${Math.floor(res.actualMonths / 12)}y ${res.actualMonths % 12}m</div></div>
      ${l.extra > 0 ? `<div class="kpi kpi-teal"><div class="kpi-label">Interest Saved</div><div class="kpi-val">${fmtMoney(res.interestSaved)}</div><div class="kpi-sub">${res.monthsSaved} months faster</div></div>` : ''}`;
    document.getElementById('loanChart').innerHTML = renderDonutSVG([{ label: 'Principal', value: l.amount, color: 'var(--primary)' }, { label: 'Total Interest', value: res.totalInterest, color: 'var(--amber)' }], 'TOTAL COST', fmtCompact(res.totalPaid));
    const rows = l.scheduleView === 'yearly' ? res.yearly : res.schedule.slice(0, 600);
    document.getElementById('loanTableWrap').innerHTML = `<table><thead><tr><th>${l.scheduleView === 'yearly' ? 'Year' : 'Month'}</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead><tbody>${rows.map(r => `<tr><td>${l.scheduleView === 'yearly' ? 'Year ' + r.year : 'Month ' + r.month}</td><td>${fmtMoney(r.payment)}</td><td class="text-positive">${fmtMoney(r.principal)}</td><td>${fmtMoney(r.interest)}</td><td>${fmtMoney(r.balance)}</td></tr>`).join('')}</tbody></table>`;
  }

  FC.bindLoanEvents = function () {
    [['loanAmount', 'amount', false], ['loanRate', 'rate', false], ['loanTenure', 'years', true], ['loanExtra', 'extra', false]].forEach(([id, k, isInt]) => {
      document.getElementById(id).addEventListener('input', e => { state.loan[k] = num(e.target.value, 0, 0, k === 'rate' ? 45 : 1e10); if (isInt) state.loan[k] = Math.max(1, Math.round(state.loan[k])); updateLoan(); });
    });
    document.getElementById('loanTenureUnit').addEventListener('change', e => {
      const nu = e.target.value, cur = num(document.getElementById('loanTenure').value, 1, 1);
      if (nu !== state.loan.tenureUnit) {
        state.loan.years = nu === 'months' ? Math.round(cur * 12) : Math.max(1, Math.round(cur / 12));
        state.loan.tenureUnit = nu;
        document.getElementById('loanTenure').value = state.loan.years;
        document.getElementById('loanTenure').max = nu === 'years' ? 50 : 600;
        updateLoan();
      }
    });
    document.querySelectorAll('[data-loan-preset]').forEach(btn => btn.addEventListener('click', () => {
      const d = getCountry().defaults.loan, kind = btn.getAttribute('data-loan-preset');
      state.loan.tenureUnit = 'years'; state.loan.extra = 0;
      if (kind === 'home') { state.loan.amount = d.amount; state.loan.rate = d.rate; state.loan.years = d.years; }
      if (kind === 'auto') { state.loan.amount = Math.round(d.amount * .12); state.loan.rate = +(d.rate + 1.1).toFixed(2); state.loan.years = 5; }
      if (kind === 'personal') { state.loan.amount = Math.round(d.amount * .05); state.loan.rate = +(d.rate + 4.5).toFixed(2); state.loan.years = 3; }
      document.getElementById('loanAmount').value = state.loan.amount; document.getElementById('loanRate').value = state.loan.rate;
      document.getElementById('loanTenure').value = state.loan.years; document.getElementById('loanTenureUnit').value = 'years'; document.getElementById('loanExtra').value = 0;
      updateLoan();
    }));
    document.querySelectorAll('[data-sched-view]').forEach(btn => btn.addEventListener('click', () => {
      state.loan.scheduleView = btn.getAttribute('data-sched-view');
      document.querySelectorAll('[data-sched-view]').forEach(b => b.classList.toggle('active', b === btn));
      updateLoan();
    }));
    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      const rows = state.loan.lastSchedule || []; if (!rows.length) return;
      const csv = ['Month,Year,Payment,Principal,Interest,Ending Balance', ...rows.map(r => [r.month, r.year, r.payment.toFixed(2), r.principal.toFixed(2), r.interest.toFixed(2), r.balance.toFixed(2)].join(','))].join('\n');
      try {
        const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
        const a = document.createElement('a'); a.href = url; a.download = `loan-amortization-${state.country.toLowerCase()}.csv`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`Exported ${rows.length} rows to CSV!`);
      } catch (err) { if (navigator.clipboard) navigator.clipboard.writeText(csv).catch(() => {}); showToast('CSV copied to clipboard.'); }
    });
    updateLoan();
  };

  /* 2. Compound Interest & Inflation */
  FC.renderCompoundPage = function () {
    const c = getCountry(), d = state.compound;
    const ex1 = calcCompound(c.defaults.compound.initial, c.defaults.compound.monthly, c.defaults.compound.rate, c.defaults.compound.years, 12, c.defaults.compound.inflation);
    const ex2 = calcCompound(c.defaults.compound.initial, c.defaults.compound.monthly, c.defaults.compound.rate, c.defaults.compound.years + 10, 12, c.defaults.compound.inflation);
    return `
      ${adBanner('Compound Top Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Compound Interest &amp; Inflation</span></div>
        <h1>Compound Interest &amp; Inflation Calculator</h1>
        <p>Project long-term wealth growth and see how much remains in today's purchasing power after inflation.</p>
        <div class="badge-row"><span class="badge badge-blue">${c.flag} ${esc(c.currency)}</span><span class="badge badge-teal">Nominal vs. Real Value Chart</span></div>
      </header>
      <div class="calc-grid">
        <section class="card">
          <h2 style="margin-bottom:.85rem;">Growth Inputs</h2>
          <div class="form-grid">
            <div class="field"><label for="ciInitial">Initial Investment</label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="ciInitial" type="number" min="0" step="500" value="${d.initial}" inputmode="decimal" /></div></div>
            <div class="field"><label for="ciMonthly">Monthly Contribution</label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="ciMonthly" type="number" min="0" step="50" value="${d.monthly}" inputmode="decimal" /></div></div>
            <div class="form-row-2">
              <div class="field"><label for="ciRate">Annual Return</label><div class="input-group"><input id="ciRate" type="number" min="0" max="40" step="0.1" value="${d.rate}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              <div class="field"><label for="ciYears">Time Horizon</label><div class="input-group"><input id="ciYears" type="number" min="1" max="60" step="1" value="${d.years}" inputmode="numeric" /><span class="input-suffix">Yrs</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="ciFreq">Compounding</label><select id="ciFreq" class="standalone-select"><option value="12" ${d.freq === 12 ? 'selected' : ''}>Monthly (12×/yr)</option><option value="4" ${d.freq === 4 ? 'selected' : ''}>Quarterly (4×/yr)</option><option value="2" ${d.freq === 2 ? 'selected' : ''}>Semi-Annual (2×/yr)</option><option value="1" ${d.freq === 1 ? 'selected' : ''}>Annual (1×/yr)</option></select></div>
              <div class="field"><label for="ciInflation">Annual Inflation</label><div class="input-group"><input id="ciInflation" type="number" min="0" max="25" step="0.1" value="${d.inflation}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
          </div>
          ${adRect('Compound Sidebar')}
        </section>
        <section class="card">
          <div id="ciKpis" class="kpi-grid"></div>
          <div id="ciChart" class="chart-box"></div>
          <h3 style="margin-bottom:.65rem;">Year-by-Year Growth Schedule</h3>
          <div class="table-wrap" id="ciTableWrap"></div>
        </section>
      </div>
      <div class="info-sections">
        <section class="card"><h2>How This Works</h2><p>Compounding reinvests prior gains so returns earn their own returns. Inflation adjustment converts nominal value into today's purchasing power.</p><div class="formula-box">A = P(1 + r/m)^(m·t)   |   Real = Nominal ÷ (1 + inflation)^t</div></section>
        <section class="card"><h2>Worked Examples (${esc(c.name)})</h2><div class="examples-grid">
          <div class="example-card"><h4>Example 1: ${c.defaults.compound.years}-Year Plan</h4><p style="font-size:.9rem;"><strong>${fmtMoney(c.defaults.compound.initial)}</strong> + <strong>${fmtMoney(c.defaults.compound.monthly)}/mo</strong> at <strong>${c.defaults.compound.rate}%</strong> reaches <strong>${fmtMoney(ex1.nominal)}</strong> nominal (<strong>${fmtMoney(ex1.real)}</strong> real).</p></div>
          <div class="example-card"><h4>Example 2: +10 Extra Years</h4><p style="font-size:.9rem;">Holding <strong>${c.defaults.compound.years + 10} years</strong> grows nominal wealth to <strong>${fmtMoney(ex2.nominal)}</strong> and total interest to <strong>${fmtMoney(ex2.interest)}</strong>.</p></div>
        </div></section>
        <section class="disclaimer-box"><strong>Assumptions &amp; Disclaimer:</strong> Models steady annual average returns before taxes and fund fees. Real markets fluctuate.</section>
        <section class="card"><h2>Frequently Asked Questions</h2>${renderFaqs([
          { q: 'Why is Real Value lower than Nominal?', a: 'Inflation gradually reduces what each unit of currency can buy.' },
          { q: 'Does compounding frequency matter?', a: 'More frequent compounding adds a modest yield edge that builds meaningfully over decades.' },
          { q: 'What is the Rule of 72?', a: '72 ÷ annual return % roughly equals the years needed to double a lump sum.' },
          { q: 'Should I use pre-tax or after-tax returns?', a: 'For taxable accounts, a slightly lower after-tax estimate is more conservative.' }
        ])}</section>
      </div>`;
  };

  function updateCompound() {
    const d = state.compound, res = calcCompound(d.initial, d.monthly, d.rate, d.years, d.freq, d.inflation);
    document.getElementById('ciKpis').innerHTML = `
      <div class="kpi kpi-primary"><div class="kpi-label">Nominal Future Value</div><div class="kpi-val">${fmtMoney(res.nominal)}</div><div class="kpi-sub">After ${d.years} years</div></div>
      <div class="kpi kpi-teal"><div class="kpi-label">Inflation-Adjusted</div><div class="kpi-val">${fmtMoney(res.real)}</div><div class="kpi-sub">Today's purchasing power</div></div>
      <div class="kpi"><div class="kpi-label">Total Contributions</div><div class="kpi-val">${fmtMoney(res.contrib)}</div><div class="kpi-sub">Principal + deposits</div></div>
      <div class="kpi kpi-amber"><div class="kpi-label">Total Interest</div><div class="kpi-val">${fmtMoney(res.interest)}</div><div class="kpi-sub">Inflation loss: ${fmtCompact(res.inflationLoss)}</div></div>`;
    document.getElementById('ciChart').innerHTML = renderLineChartSVG(res.rows.map(r => `Y${r.year}`), [
      { label: 'Nominal Value', color: 'var(--primary)', data: res.rows.map(r => r.nominal) },
      { label: 'Real Value (Inflation-Adj.)', color: 'var(--teal)', data: res.rows.map(r => r.real) },
      { label: 'Total Contributed', color: 'var(--amber)', data: res.rows.map(r => r.contrib), dashed: true }
    ], 'Compound growth comparison chart');
    document.getElementById('ciTableWrap').innerHTML = `<table><thead><tr><th>Year</th><th>Contributed</th><th>Interest Earned</th><th>Nominal Value</th><th>Real Value</th></tr></thead><tbody>${res.rows.filter(r => r.year > 0).map(r => `<tr><td>Year ${r.year}</td><td>${fmtMoney(r.contrib)}</td><td class="text-positive">${fmtMoney(r.interest)}</td><td><strong>${fmtMoney(r.nominal)}</strong></td><td>${fmtMoney(r.real)}</td></tr>`).join('')}</tbody></table>`;
  }

  FC.bindCompoundEvents = function () {
    [['ciInitial', 'initial', false, 1e10], ['ciMonthly', 'monthly', false, 1e10], ['ciRate', 'rate', false, 40], ['ciYears', 'years', true, 60], ['ciInflation', 'inflation', false, 25]].forEach(([id, k, isInt, mx]) => {
      document.getElementById(id).addEventListener('input', e => { state.compound[k] = num(e.target.value, 0, 0, mx); if (isInt) state.compound[k] = Math.max(1, Math.round(state.compound[k])); updateCompound(); });
    });
    document.getElementById('ciFreq').addEventListener('change', e => { state.compound.freq = parseInt(e.target.value, 10) || 12; updateCompound(); });
    updateCompound();
  };
})(window.FC);