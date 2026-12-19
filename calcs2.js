(function (FC) {
  'use strict';
  const { LAND_UNITS, state, getCountry, fmtMoney, fmtCompact, fmtNum, num, esc, adBanner, adRect, renderFaqs, renderDonutSVG, renderLineChartSVG, calcRentVsBuy, calcSalary } = FC;

  /* 3. Rent vs. Buy */
  FC.renderRentBuyPage = function () {
    const c = getCountry(), d = state.rentBuy;
    const ex1 = calcRentVsBuy({ ...c.defaults.rentBuy, horizon: 5 });
    const ex2 = calcRentVsBuy({ ...c.defaults.rentBuy, horizon: 15 });
    return `
      ${adBanner('Rent vs Buy Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Rent vs. Buy</span></div>
        <h1>Rent vs. Buy Calculator</h1>
        <p>Compare net wealth after selling a home versus renting and investing the down payment and savings.</p>
        <div class="badge-row"><span class="badge badge-blue">${c.flag} ${esc(c.currency)}</span><span class="badge badge-teal">Opportunity-Cost Model</span></div>
      </header>
      <div class="calc-grid">
        <section class="card">
          <h2 style="margin-bottom:.85rem;">Home &amp; Rent Inputs</h2>
          <div class="form-grid">
            <div class="field"><label for="rbPrice">Home Price</label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="rbPrice" type="number" min="0" step="5000" value="${d.homePrice}" inputmode="decimal" /></div></div>
            <div class="form-row-2">
              <div class="field"><label for="rbDown">Down Payment</label><div class="input-group"><input id="rbDown" type="number" min="0" max="100" step="1" value="${d.downPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              <div class="field"><label for="rbRate">Mortgage Rate</label><div class="input-group"><input id="rbRate" type="number" min="0" max="25" step="0.1" value="${d.rate}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="rbTerm">Loan Term</label><div class="input-group"><input id="rbTerm" type="number" min="5" max="40" step="1" value="${d.term}" inputmode="numeric" /><span class="input-suffix">Yrs</span></div></div>
              <div class="field"><label for="rbHorizon">Holding Period</label><div class="input-group"><input id="rbHorizon" type="number" min="1" max="40" step="1" value="${d.horizon}" inputmode="numeric" /><span class="input-suffix">Yrs</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="rbRent">Monthly Rent</label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="rbRent" type="number" min="0" step="50" value="${d.monthlyRent}" inputmode="decimal" /></div></div>
              <div class="field"><label for="rbRentInc">Rent Increase/yr</label><div class="input-group"><input id="rbRentInc" type="number" min="0" max="20" step="0.2" value="${d.rentIncrease}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="rbAppr">Appreciation/yr</label><div class="input-group"><input id="rbAppr" type="number" min="-5" max="20" step="0.2" value="${d.appreciation}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              <div class="field"><label for="rbInvest">Invest. Return/yr</label><div class="input-group"><input id="rbInvest" type="number" min="0" max="25" step="0.2" value="${d.investReturn}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="rbPropTax">Property Tax/yr</label><div class="input-group"><input id="rbPropTax" type="number" min="0" max="10" step="0.1" value="${d.propTaxPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              <div class="field"><label for="rbMaint">Maint. &amp; Ins./yr</label><div class="input-group"><input id="rbMaint" type="number" min="0" max="10" step="0.1" value="${d.maintPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
            <div class="form-row-2">
              <div class="field"><label for="rbBuyClose">Buying Costs</label><div class="input-group"><input id="rbBuyClose" type="number" min="0" max="15" step="0.2" value="${d.buyClosePct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              <div class="field"><label for="rbSellClose">Selling Costs</label><div class="input-group"><input id="rbSellClose" type="number" min="0" max="15" step="0.2" value="${d.sellClosePct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
            </div>
          </div>
          ${adRect('Rent vs Buy Sidebar')}
        </section>
        <section class="card">
          <div id="rbVerdict"></div>
          <div id="rbKpis" class="kpi-grid"></div>
          <div id="rbChart" class="chart-box"></div>
          <h3 style="margin-bottom:.65rem;">Year-by-Year Comparison</h3>
          <div class="table-wrap" id="rbTableWrap"></div>
          <p class="scroll-hint">Swipe horizontally to inspect all columns.</p>
        </section>
      </div>
      <div class="info-sections">
        <section class="card"><h2>How This Works</h2><p>Compares ending net wealth under buying vs. renting with identical cash budgets. Every year, any cash saved by the cheaper option is invested at your chosen return rate.</p><div class="formula-box">Buy = Home Value×(1−Sell%) − Debt  |  Rent = Invested Upfront Cash + Annual Savings</div></section>
        <section class="card"><h2>Worked Examples (${esc(c.name)})</h2><div class="examples-grid">
          <div class="example-card"><h4>Example 1: 5-Year Stay</h4><p style="font-size:.9rem;">${ex1.buyWins ? 'Buying' : 'Renting'} leads by <strong>${fmtMoney(Math.abs(ex1.advantage))}</strong> after round-trip closing costs.</p></div>
          <div class="example-card"><h4>Example 2: 15-Year Stay</h4><p style="font-size:.9rem;">Buy equity: <strong>${fmtMoney(ex2.buyNetWealth)}</strong> vs. Rent portfolio: <strong>${fmtMoney(ex2.rentNetWealth)}</strong> (${ex2.buyWins ? 'Buy' : 'Rent'} leads by <strong>${fmtMoney(Math.abs(ex2.advantage))}</strong>).</p></div>
        </div></section>
        <section class="disclaimer-box"><strong>Disclaimer:</strong> Simplified annual model; excludes tax deductions, capital gains exemptions, HOA fees, and lifestyle preferences.</section>
        <section class="card"><h2>FAQs</h2>${renderFaqs([
          { q: 'What is the break-even year?', a: 'The first year Buying Net Wealth equals or beats the Renter Investment Portfolio.' },
          { q: 'Why do closing costs matter?', a: 'Stamp duty, legal fees, and agent commissions (5%–10% round-trip) often make stays under 5 years favor renting.' },
          { q: 'What if renters spend the savings?', a: 'If savings are not invested, buying acts as forced equity savings and usually builds more wealth.' },
          { q: 'What investment return should I use?', a: 'A conservative diversified benchmark (5%–8% nominal, higher in high-inflation economies) keeps results realistic.' }
        ])}</section>
      </div>`;
  };

  function updateRentBuy() {
    const d = state.rentBuy, res = calcRentVsBuy(d);
    document.getElementById('rbVerdict').innerHTML = `<div class="verdict ${res.buyWins ? 'verdict-buy' : 'verdict-rent'}"><div><h3>${res.buyWins ? '🏡 Buying builds more wealth' : '📈 Renting & investing builds more wealth'} over ${d.horizon} yrs</h3><p>Advantage: <strong>${fmtMoney(Math.abs(res.advantage))}</strong> · ${res.breakEvenYear ? `Break-even: <strong>Year ${res.breakEvenYear}</strong>` : `No break-even in ${d.horizon} yrs`}</p></div><span class="badge ${res.buyWins ? 'badge-teal' : 'badge-blue'}">${res.buyWins ? 'BUY WINS' : 'RENT WINS'}</span></div>`;
    document.getElementById('rbKpis').innerHTML = `
      <div class="kpi kpi-teal"><div class="kpi-label">Buy Net Wealth</div><div class="kpi-val">${fmtMoney(res.buyNetWealth)}</div></div>
      <div class="kpi kpi-primary"><div class="kpi-label">Rent Portfolio</div><div class="kpi-val">${fmtMoney(res.rentNetWealth)}</div></div>
      <div class="kpi"><div class="kpi-label">Upfront Cash</div><div class="kpi-val">${fmtMoney(res.upfrontCash)}</div></div>
      <div class="kpi kpi-amber"><div class="kpi-label">Monthly Mortgage</div><div class="kpi-val">${fmtMoney(res.monthlyMortgage)}</div></div>`;
    document.getElementById('rbChart').innerHTML = renderLineChartSVG(res.rows.map(r => `Y${r.year}`), [
      { label: 'Buying Net Equity', color: 'var(--teal)', data: res.rows.map(r => r.buyNetWealth) },
      { label: 'Renting Portfolio', color: 'var(--primary)', data: res.rows.map(r => r.renterPortfolio) }
    ], 'Rent vs Buy chart');
    document.getElementById('rbTableWrap').innerHTML = `<table><thead><tr><th>Year</th><th>Home Val</th><th>Buy Cost/yr</th><th>Rent/yr</th><th>Buy Wealth</th><th>Rent Wealth</th><th>Diff</th></tr></thead><tbody>${res.rows.map(r => `<tr><td>Y${r.year}</td><td>${fmtMoney(r.homeVal)}</td><td>${fmtMoney(r.buyOutflow)}</td><td>${fmtMoney(r.annualRent)}</td><td>${fmtMoney(r.buyNetWealth)}</td><td>${fmtMoney(r.renterPortfolio)}</td><td class="${r.advantage >= 0 ? 'text-positive' : 'text-danger'}">${r.advantage >= 0 ? '+' : ''}${fmtMoney(r.advantage)}</td></tr>`).join('')}</tbody></table>`;
  }

  FC.bindRentBuyEvents = function () {
    [['rbPrice','homePrice',0,1e10],['rbDown','downPct',0,100],['rbRate','rate',0,25],['rbTerm','term',5,40,1],['rbHorizon','horizon',1,40,1],['rbRent','monthlyRent',0,1e7],['rbRentInc','rentIncrease',0,20],['rbAppr','appreciation',-5,20],['rbInvest','investReturn',0,25],['rbPropTax','propTaxPct',0,10],['rbMaint','maintPct',0,10],['rbBuyClose','buyClosePct',0,15],['rbSellClose','sellClosePct',0,15]].forEach(([id, k, mn, mx, isInt]) => {
      document.getElementById(id).addEventListener('input', e => { const v = num(e.target.value, 0, mn, mx); state.rentBuy[k] = isInt ? Math.round(v) : v; updateRentBuy(); });
    });
    updateRentBuy();
  };

  /* 4. Salary Take-Home Estimator */
  FC.renderSalaryPage = function () {
    const c = getCountry(), s = state.salary;
    const ex1 = calcSalary(c.code, { ...c.defaults.salary, payFreq: 'monthly' });
    const hg = Math.round(c.defaults.salary.gross * 1.5);
    const ex2 = calcSalary(c.code, { ...c.defaults.salary, gross: hg, payFreq: 'monthly' });
    return `
      ${adBanner('Salary Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Salary Estimator</span></div>
        <h1>Salary Take-Home Estimator</h1>
        <p>Estimate net pay after taxes and deductions using editable ${esc(c.taxYearLabel)} assumptions.</p>
        <div class="badge-row"><span class="badge badge-amber">⚠ Estimate Only · Editable Assumptions</span><span class="badge badge-blue">${c.flag} ${esc(c.taxYearLabel)}</span></div>
      </header>
      <div class="calc-grid">
        <section class="card">
          <h2 style="margin-bottom:.85rem;">Salary &amp; Tax Settings</h2>
          <div class="form-grid">
            <div class="field"><label for="salGross">Gross Annual Salary <span class="hint">${esc(c.compactHint)}</span></label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="salGross" type="number" min="0" step="1000" value="${s.gross}" inputmode="decimal" /></div></div>
            <div class="form-row-2">
              <div class="field"><label for="salFreq">Pay Frequency</label><select id="salFreq" class="standalone-select"><option value="monthly" ${s.payFreq==='monthly'?'selected':''}>Monthly (÷12)</option><option value="biweekly" ${s.payFreq==='biweekly'?'selected':''}>Bi-Weekly (÷26)</option><option value="semimonthly" ${s.payFreq==='semimonthly'?'selected':''}>Semi-Monthly (÷24)</option><option value="weekly" ${s.payFreq==='weekly'?'selected':''}>Weekly (÷52)</option><option value="annual" ${s.payFreq==='annual'?'selected':''}>Annual (÷1)</option></select></div>
              <div class="field"><label for="salRegime">Filing / Regime</label><select id="salRegime" class="standalone-select">${c.regimes.map(rg => `<option value="${rg.id}" ${s.regime===rg.id?'selected':''}>${esc(rg.label)}</option>`).join('')}</select></div>
            </div>
            <div class="assumptions-panel">
              <h3>⚙ Editable Assumptions</h3>
              <div class="form-grid">
                <div class="field"><label for="salPreTax">Pre-Tax Deductions / Retirement %</label><div class="input-group"><input id="salPreTax" type="number" min="0" max="60" step="0.5" value="${s.preTaxPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
                <div class="field"><label for="salLocal">${esc(s.localTaxLabel)}</label><div class="input-group"><input id="salLocal" type="number" min="0" max="30" step="0.25" value="${s.localTaxPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
                <div class="field"><label for="salPayroll">${esc(s.payrollLabel)}</label><div class="input-group"><input id="salPayroll" type="number" min="0" max="30" step="0.25" value="${s.payrollPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
                <label class="check-label"><input type="checkbox" id="salOverrideToggle" ${s.useOverride?'checked':''} /> Override with custom effective income tax %</label>
                <div id="salOverrideWrap" class="field ${s.useOverride?'':'hidden'}"><label for="salOverridePct">Custom Effective Rate</label><div class="input-group"><input id="salOverridePct" type="number" min="0" max="65" step="0.5" value="${s.overrideTaxPct}" inputmode="decimal" /><span class="input-suffix">%</span></div></div>
              </div>
            </div>
          </div>
          ${adRect('Salary Sidebar')}
        </section>
        <section class="card">
          <div id="salNote" class="disclaimer-box mb-1" style="background:var(--primary-soft);border-color:rgba(29,78,216,.25);"></div>
          <div id="salKpis" class="kpi-grid"></div>
          <div id="salChart" class="chart-box"></div>
          <h3 style="margin-bottom:.65rem;">Annual &amp; Paycheck Breakdown</h3>
          <div class="table-wrap mb-1" id="salBreakdownWrap"></div>
          <h3 style="margin:1rem 0 .65rem;">Tax Slab Breakdown</h3>
          <div class="table-wrap" id="salSlabsWrap"></div>
        </section>
      </div>
      <div class="info-sections">
        <section class="card"><h2>How This Works</h2><p>Progressive brackets charge higher rates only on income inside each slab. Pre-tax deductions and standard allowances reduce taxable income before slabs run.</p><div class="formula-box">Take-Home = Gross − Income Tax − Local Tax − Payroll/Cess − Pre-Tax Deductions</div></section>
        <section class="card"><h2>Worked Examples (${esc(c.name)})</h2><div class="examples-grid">
          <div class="example-card"><h4>Example 1: ${fmtMoney(c.defaults.salary.gross)}/yr</h4><p style="font-size:.9rem;">Net: <strong>${fmtMoney(ex1.netAnnual)}/yr</strong> (${fmtMoney(ex1.netMonthly)}/mo) · Eff. tax: <strong>${ex1.effTaxRate.toFixed(1)}%</strong>.</p></div>
          <div class="example-card"><h4>Example 2: ${fmtMoney(hg)}/yr</h4><p style="font-size:.9rem;">Net: <strong>${fmtMoney(ex2.netAnnual)}/yr</strong> (${fmtMoney(ex2.netMonthly)}/mo) · Eff. tax: <strong>${ex2.effTaxRate.toFixed(1)}%</strong>.</p></div>
        </div></section>
        <section class="disclaimer-box"><strong>Tax Disclaimer:</strong> Simplified educational estimates only — not tax advice. Excludes dependents, surcharges, benefit premiums, and local exceptions. Verify with a tax advisor or official portal.</section>
        <section class="card"><h2>FAQs</h2>${renderFaqs([
          { q: 'Does a higher bracket lower my net pay?', a: 'No — higher rates apply only to income above the bracket threshold.' },
          { q: 'Marginal vs Effective tax rate?', a: 'Marginal is the tax on your next dollar; effective is total tax ÷ gross salary.' },
          { q: 'Why "Estimate Only"?', a: 'Real payslips vary by state/province rules, wage caps, benefits, and credits.' },
          { q: 'India FY 2026–27 New Regime rebate?', a: '₹75K std deduction + Sec 87A rebate means zero income tax up to ₹12.75L salaried gross (₹12L taxable).' }
        ])}</section>
      </div>`;
  };

  function updateSalary() {
    const s = state.salary, res = calcSalary(state.country, s);
    const pLabel = { annual:'Annual', monthly:'Monthly', semimonthly:'Semi-Monthly', biweekly:'Bi-Weekly', weekly:'Weekly' }[s.payFreq] || 'Monthly';
    document.getElementById('salNote').innerHTML = `<strong>Active Model:</strong> ${esc(res.note)}`;
    document.getElementById('salKpis').innerHTML = `
      <div class="kpi kpi-teal"><div class="kpi-label">Est. ${pLabel} Net</div><div class="kpi-val">${fmtMoney(res.netPeriod)}</div><div class="kpi-sub">${fmtMoney(res.netAnnual)} / yr</div></div>
      <div class="kpi kpi-primary"><div class="kpi-label">Net Monthly</div><div class="kpi-val">${fmtMoney(res.netMonthly)}</div><div class="kpi-sub">${s.gross ? ((res.netAnnual/s.gross)*100).toFixed(1) : '0'}% kept</div></div>
      <div class="kpi kpi-rose"><div class="kpi-label">Total Taxes</div><div class="kpi-val">${fmtMoney(res.totalTaxes)}</div><div class="kpi-sub">Eff. tax: ${res.effTaxRate.toFixed(1)}%</div></div>
      <div class="kpi kpi-amber"><div class="kpi-label">Marginal Slab</div><div class="kpi-val">${res.marginalRate.toFixed(1)}%</div></div>`;
    document.getElementById('salChart').innerHTML = renderDonutSVG([
      { label: 'Take-Home', value: res.netAnnual, color: 'var(--teal)' },
      { label: 'Income Tax', value: res.incomeTax, color: 'var(--rose)' },
      { label: 'Local Tax', value: res.localTax, color: 'var(--purple)' },
      { label: 'Payroll / Cess / NI', value: res.payrollTax, color: 'var(--amber)' },
      { label: 'Pre-Tax Ded.', value: res.preTaxDeduction, color: 'var(--primary)' }
    ], 'GROSS PAY', fmtCompact(res.gross));
    const d = res.freqDiv, pct = v => res.gross ? ((v / res.gross) * 100).toFixed(1) + '%' : '0.0%';
    document.getElementById('salBreakdownWrap').innerHTML = `<table><thead><tr><th>Item</th><th>Annual</th><th>${pLabel}</th><th>% Gross</th></tr></thead><tbody>
      <tr><td><strong>Gross Salary</strong></td><td><strong>${fmtMoney(res.gross)}</strong></td><td>${fmtMoney(res.gross/d)}</td><td>100.0%</td></tr>
      <tr><td>Pre-Tax Deductions</td><td>−${fmtMoney(res.preTaxDeduction)}</td><td>−${fmtMoney(res.preTaxDeduction/d)}</td><td>${pct(res.preTaxDeduction)}</td></tr>
      <tr><td>Income Tax</td><td class="text-danger">−${fmtMoney(res.incomeTax)}</td><td class="text-danger">−${fmtMoney(res.incomeTax/d)}</td><td>${pct(res.incomeTax)}</td></tr>
      <tr><td>Local / Extra Levy</td><td class="text-danger">−${fmtMoney(res.localTax)}</td><td class="text-danger">−${fmtMoney(res.localTax/d)}</td><td>${pct(res.localTax)}</td></tr>
      <tr><td>Payroll / NI / Cess</td><td class="text-danger">−${fmtMoney(res.payrollTax)}</td><td class="text-danger">−${fmtMoney(res.payrollTax/d)}</td><td>${pct(res.payrollTax)}</td></tr>
      <tr style="background:var(--teal-soft);"><td><strong>Est. Take-Home</strong></td><td class="text-positive">${fmtMoney(res.netAnnual)}</td><td class="text-positive">${fmtMoney(res.netPeriod)}</td><td><strong>${pct(res.netAnnual)}</strong></td></tr>
    </tbody></table>`;
    document.getElementById('salSlabsWrap').innerHTML = `<table><thead><tr><th>Bracket</th><th>Rate</th><th>Taxable</th><th>Tax</th></tr></thead><tbody>${res.slabsOut.length ? res.slabsOut.map(sl => `<tr><td>${esc(sl.range)}</td><td>${sl.rate.toFixed(1)}%</td><td>${fmtMoney(sl.taxable)}</td><td>${fmtMoney(sl.tax)}</td></tr>`).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--text-soft);">No taxable income above allowance.</td></tr>'}</tbody></table>`;
  }

  FC.bindSalaryEvents = function () {
    [['salGross','gross',1e10],['salPreTax','preTaxPct',60],['salLocal','localTaxPct',30],['salPayroll','payrollPct',30],['salOverridePct','overrideTaxPct',65]].forEach(([id, k, mx]) => {
      document.getElementById(id).addEventListener('input', e => { state.salary[k] = num(e.target.value, 0, 0, mx); updateSalary(); });
    });
    document.getElementById('salFreq').addEventListener('change', e => { state.salary.payFreq = e.target.value; updateSalary(); });
    document.getElementById('salRegime').addEventListener('change', e => { state.salary.regime = e.target.value; updateSalary(); });
    document.getElementById('salOverrideToggle').addEventListener('change', e => { state.salary.useOverride = e.target.checked; document.getElementById('salOverrideWrap').classList.toggle('hidden', !e.target.checked); updateSalary(); });
    updateSalary();
  };

  /* 5. Land & Unit Converter */
  FC.renderLandPage = function () {
    const c = getCountry(), l = state.land;
    return `
      ${adBanner('Land Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Land Converter</span></div>
        <h1>Land &amp; Unit Converter</h1>
        <p>Convert sq ft, acres, hectares, sq meters, sq yards (gaj), and sq km instantaneously.</p>
      </header>
      <section class="card mb-1">
        <div class="table-toolbar"><h2 style="margin:0;">Instant Conversion</h2><div class="chips">${c.defaults.landPresets.map((p, i) => `<button type="button" class="chip" data-land-preset="${i}">${esc(p.label)}</button>`).join('')}</div></div>
        <div class="unit-grid">${Object.entries(LAND_UNITS).map(([k, u]) => `<div class="field"><label for="unit_${k}">${esc(u.label)}</label><div class="input-group"><input id="unit_${k}" type="number" min="0" step="any" inputmode="decimal" /><span class="input-suffix">${esc(u.short)}</span></div></div>`).join('')}</div>
        <div class="assumptions-panel mt-1">
          <h3>💰 Optional Land Value Estimator (${esc(c.currency)})</h3>
          <div class="form-row-2" style="align-items:end;">
            <div class="field"><label for="landPrice">Price per Unit</label><div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="landPrice" type="number" min="0" step="any" value="${l.pricePerUnit}" inputmode="decimal" /><select id="landPriceUnit" aria-label="Price unit" style="max-width:118px;border-left:1px solid var(--border);background:var(--surface-alt);font-weight:700;">${Object.entries(LAND_UNITS).map(([k, u]) => `<option value="${k}" ${l.priceUnit===k?'selected':''}>/ ${esc(u.short)}</option>`).join('')}</select></div></div>
            <div class="kpi kpi-teal" style="margin:0;"><div class="kpi-label">Total Land Value</div><div class="kpi-val" id="landTotalVal">${fmtMoney(0)}</div></div>
          </div>
        </div>
      </section>
      <div class="calc-grid">
        <section class="card"><h2>Relative Visual Scale</h2><div id="landScaleBars" class="scale-bars"></div></section>
        <section class="card"><h2>Reference Table</h2><div class="table-wrap"><table><thead><tr><th>Unit</th><th>= sq ft</th><th>= sq m</th><th>= Acres</th><th>= ha</th></tr></thead><tbody>
          <tr><td><strong>1 sq ft</strong></td><td>1</td><td>0.0929</td><td>0.000023</td><td>0.0000093</td></tr>
          <tr><td><strong>1 sq yd (Gaj)</strong></td><td>9</td><td>0.8361</td><td>0.000207</td><td>0.0000836</td></tr>
          <tr><td><strong>1 sq m</strong></td><td>10.7639</td><td>1</td><td>0.000247</td><td>0.0001</td></tr>
          <tr><td><strong>1 Acre</strong></td><td>43,560</td><td>4,046.86</td><td>1</td><td>0.4047</td></tr>
          <tr><td><strong>1 Hectare</strong></td><td>107,639.1</td><td>10,000</td><td>2.4711</td><td>1</td></tr>
        </tbody></table></div></section>
      </div>
      ${adRect('Land Mid-Page')}
      <div class="info-sections">
        <section class="card"><h2>How This Works</h2><div class="formula-box">1 Acre = 43,560 sq ft = 4,046.8564224 sq m  |  1 Hectare = 10,000 sq m = 2.47105 acres</div></section>
        <section class="card"><h2>Worked Examples (${esc(c.name)})</h2><div class="examples-grid">
          <div class="example-card"><h4>Example 1: 2,400 sq ft Plot</h4><p style="font-size:.9rem;">Equals <strong>222.97 sq m</strong>, <strong>266.67 sq yd (gaj)</strong>, or <strong>0.0551 acres</strong> (value: <strong>${fmtMoney(2400 * c.defaults.landPricePerSqFt)}</strong> at ${fmtMoney(c.defaults.landPricePerSqFt)}/sq ft).</p></div>
          <div class="example-card"><h4>Example 2: 2.5 Hectares</h4><p style="font-size:.9rem;">Equals <strong>6.178 acres</strong>, <strong>25,000 sq m</strong>, or <strong>269,098 sq ft</strong>.</p></div>
        </div></section>
        <section class="disclaimer-box"><strong>Note:</strong> Regional units like bigha, katha, guntha, or kanal vary by state; this tool uses exact international metric and imperial units.</section>
        <section class="card"><h2>FAQs</h2>${renderFaqs([
          { q: 'How many sq ft in 1 acre?', a: 'Exactly 43,560 sq ft.' },
          { q: 'Acre vs Hectare?', a: '1 hectare = 2.471 acres (10,000 sq m).' },
          { q: 'Is 1 gaj = 1 sq yd?', a: 'Yes, 1 gaj = 1 sq yd = 9 sq ft.' }
        ])}</section>
      </div>`;
  };

  function updateLandFields(src = null) {
    const sqm = Math.max(0, state.land.sqm);
    Object.entries(LAND_UNITS).forEach(([k, u]) => {
      if (k === src) return;
      const el = document.getElementById(`unit_${k}`); if (!el) return;
      const v = sqm / u.toSqm;
      el.value = v === 0 ? '0' : (v >= 1000 ? +v.toFixed(2) : (v >= 1 ? +v.toFixed(4) : +v.toFixed(6)));
    });
    const pu = LAND_UNITS[state.land.priceUnit] || LAND_UNITS.sqft;
    const te = document.getElementById('landTotalVal'); if (te) te.textContent = fmtMoney((sqm / pu.toSqm) * Math.max(0, state.land.pricePerUnit));
    const bm = [{n:'Your Area',v:sqm},{n:'Home (185 m²)',v:185},{n:'1 Acre (4,047 m²)',v:4046.86},{n:'Soccer Pitch (7,140 m²)',v:7140},{n:'1 Hectare (10,000 m²)',v:10000}];
    const mx = Math.max(1, ...bm.map(b => b.v)), be = document.getElementById('landScaleBars');
    if (be) be.innerHTML = bm.map((b, i) => `<div class="scale-row"><span style="font-weight:${i?500:800};color:${i?'var(--text-muted)':'var(--primary)'};">${b.n}</span><div class="scale-track"><div class="scale-fill" style="width:${Math.max(b.v>0?2:0,(b.v/mx)*100).toFixed(1)}%;${i?'background:var(--border-strong);':''}"></div></div><span style="font-size:.8rem;color:var(--text-soft);">${fmtNum(b.v,0)} m²</span></div>`).join('');
  }

  FC.bindLandEvents = function () {
    Object.entries(LAND_UNITS).forEach(([k, u]) => { document.getElementById(`unit_${k}`).addEventListener('input', e => { state.land.sqm = num(e.target.value, 0, 0, 1e14) * u.toSqm; updateLandFields(k); }); });
    document.querySelectorAll('[data-land-preset]').forEach(btn => btn.addEventListener('click', () => {
      const p = getCountry().defaults.landPresets[parseInt(btn.getAttribute('data-land-preset'), 10)];
      if (p) { state.land.sqm = p.val * LAND_UNITS[p.unit].toSqm; updateLandFields(null); }
    }));
    document.getElementById('landPrice').addEventListener('input', e => { state.land.pricePerUnit = num(e.target.value, 0, 0, 1e12); updateLandFields('none'); });
    document.getElementById('landPriceUnit').addEventListener('change', e => { state.land.priceUnit = e.target.value; updateLandFields('none'); });
    updateLandFields(null);
  };
})(window.FC);