(function (FC) {
  'use strict';
  if (!FC) return;
  const { state, getCountry, fmtMoney, fmtCompact, num, esc, adBanner, adRect, renderFaqs, renderDonutSVG, renderLineChartSVG } = FC;

  const SIP_DEFAULTS = {
    US: { monthly: 500, rate: 10.0, years: 15, stepUp: 5 },
    IN: { monthly: 10000, rate: 12.0, years: 15, stepUp: 10 },
    UK: { monthly: 400, rate: 8.0, years: 15, stepUp: 5 },
    CA: { monthly: 600, rate: 8.0, years: 15, stepUp: 5 },
    AU: { monthly: 600, rate: 8.5, years: 15, stepUp: 5 }
  };

  function getSipDefault(code) {
    return { ...(SIP_DEFAULTS[code] || SIP_DEFAULTS.US) };
  }

  state.sip = getSipDefault(state.country);

  // Sync SIP defaults automatically whenever country changes
  const origApply = FC.applyCountryDefaults;
  FC.applyCountryDefaults = function (code) {
    origApply(code);
    state.sip = getSipDefault(code);
  };

  // Auto-add SIP card to Home Overview
  const origHome = FC.renderHome;
  FC.renderHome = function () {
    const html = origHome();
    const sipCard = `<a href="/sip-calculator" class="hub-card" data-route="/sip-calculator"><div class="hub-icon" aria-hidden="true">💰</div><h3>SIP &amp; Step-Up Calculator</h3><p style="font-size:.92rem;margin:0;">Estimate mutual fund SIP returns with optional annual step-up percentage, charts, and year-by-year growth.</p><span class="hub-cta">Open calculator →</span></a>`;
    return html.replace(/(<div class="hub-grid">[\s\S]*?)(<\/div>\s*<\/section>)/, '$1' + sipCard + '$2');
  };

  function calcSip(monthly, annualRate, years, stepUpPct) {
    const P = Math.max(0, monthly);
    const r = Math.max(0, annualRate) / 100 / 12;
    const yrs = Math.max(1, Math.min(50, Math.round(years)));
    const s = Math.max(0, stepUpPct) / 100;

    let bal = 0, inv = 0;
    let regBal = 0, regInv = 0;
    const rows = [{ year: 0, monthly: P, invested: 0, returns: 0, total: 0, regTotal: 0 }];

    for (let y = 1; y <= yrs; y++) {
      const mAmt = P * Math.pow(1 + s, y - 1);
      for (let m = 1; m <= 12; m++) {
        bal = (bal + mAmt) * (1 + r);
        inv += mAmt;
        regBal = (regBal + P) * (1 + r);
        regInv += P;
      }
      rows.push({
        year: y,
        monthly: mAmt,
        invested: inv,
        returns: bal - inv,
        total: bal,
        regTotal: regBal
      });
    }

    return {
      invested: inv,
      returns: bal - inv,
      total: bal,
      regTotal: regBal,
      extraGain: Math.max(0, bal - regBal),
      multiple: inv > 0 ? bal / inv : 0,
      rows
    };
  }

  FC.renderSipPage = function () {
    const c = getCountry(), d = state.sip;
    const def = getSipDefault(c.code);
    const ex1 = calcSip(def.monthly, def.rate, def.years, 0);
    const ex2 = calcSip(def.monthly, def.rate, def.years, def.stepUp);
    const presets = c.code === 'IN' ? [2000, 5000, 10000, 25000, 50000] : [100, 250, 500, 1000, 2000];

    return `
      ${adBanner('SIP Top Banner')}
      <header class="page-header">
        <div class="breadcrumb"><a href="/" data-route="/">Home</a> / <span>SIP &amp; Step-Up Calculator</span></div>
        <h1>SIP &amp; Step-Up Mutual Fund Calculator</h1>
        <p>Estimate systematic investment plan (SIP) wealth over time and compare regular monthly investing against an annual step-up in ${esc(c.name)}.</p>
        <div class="badge-row"><span class="badge badge-blue">${c.flag} ${esc(c.currency)}</span><span class="badge badge-teal">Regular vs. Step-Up Comparison</span></div>
      </header>
      <div class="calc-grid">
        <section class="card" aria-label="SIP inputs">
          <h2 style="margin-bottom:.85rem;">SIP Details</h2>
          <div class="chips mb-1">
            ${presets.map(amt => `<button type="button" class="chip" data-sip-preset="${amt}">${esc(c.symbol)}${amt.toLocaleString(c.locale)}</button>`).join('')}
          </div>
          <div class="form-grid">
            <div class="field">
              <label for="sipMonthly">Monthly SIP Amount</label>
              <div class="input-group"><span class="input-prefix">${esc(c.symbol)}</span><input id="sipMonthly" type="number" min="0" step="100" value="${d.monthly}" inputmode="decimal" /></div>
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="sipRate">Expected Return</label>
                <div class="input-group"><input id="sipRate" type="number" min="0" max="40" step="0.25" value="${d.rate}" inputmode="decimal" /><span class="input-suffix">% / yr</span></div>
              </div>
              <div class="field">
                <label for="sipYears">Time Horizon</label>
                <div class="input-group"><input id="sipYears" type="number" min="1" max="50" step="1" value="${d.years}" inputmode="numeric" /><span class="input-suffix">Yrs</span></div>
              </div>
            </div>
            <div class="field">
              <label for="sipStepUp">Annual Step-Up <span class="hint">Increase SIP yearly (optional)</span></label>
              <div class="input-group"><input id="sipStepUp" type="number" min="0" max="50" step="1" value="${d.stepUp}" inputmode="decimal" /><span class="input-suffix">% / yr</span></div>
            </div>
          </div>
          ${adRect('SIP Sidebar')}
        </section>
        <section class="card" aria-label="SIP results">
          <div id="sipKpis" class="kpi-grid"></div>
          <div id="sipDonut" class="chart-box"></div>
          <div id="sipLine" class="chart-box"></div>
          <h3 style="margin-bottom:.65rem;">Year-by-Year SIP Growth</h3>
          <div class="table-wrap" id="sipTableWrap"></div>
          <p class="scroll-hint">Swipe horizontally to inspect all schedule columns.</p>
        </section>
      </div>
      <div class="info-sections">
        <section class="card">
          <h2>How This Works</h2>
          <p>Each monthly SIP deposit is assumed invested at the start of the month (standard annuity-due method) and compounds monthly. Adding an annual <strong>Step-Up %</strong> increases your monthly contribution every year in line with salary raises, dramatically boosting long-term wealth.</p>
          <div class="formula-box">FV = P × [((1 + r/12)^(12·t) − 1) ÷ (r/12)] × (1 + r/12)</div>
        </section>
        <section class="card">
          <h2>Worked Examples (${esc(c.name)})</h2>
          <div class="examples-grid">
            <div class="example-card"><h4>Example 1: Regular SIP (0% Step-Up)</h4><p style="font-size:.9rem;">Investing <strong>${fmtMoney(def.monthly)}/mo</strong> at <strong>${def.rate}%</strong> for <strong>${def.years} years</strong> invests ${fmtMoney(ex1.invested)} and grows to <strong>${fmtMoney(ex1.total)}</strong>.</p></div>
            <div class="example-card"><h4>Example 2: ${def.stepUp}% Annual Step-Up SIP</h4><p style="font-size:.9rem;">Increasing the same SIP by <strong>${def.stepUp}% every year</strong> builds <strong>${fmtMoney(ex2.total)}</strong> — an extra <strong>${fmtMoney(ex2.extraGain)}</strong> over a regular SIP!</p></div>
          </div>
        </section>
        <section class="disclaimer-box"><strong>Assumptions &amp; Disclaimer:</strong> Mutual fund returns are market-linked and not guaranteed. Results are illustrative pre-tax projections before expense ratios, exit loads, or capital gains taxes.</section>
        <section class="card">
          <h2>Frequently Asked Questions</h2>
          ${renderFaqs([
            { q: 'What is a Step-Up SIP?', a: 'A Step-Up (or Top-Up) SIP automatically raises your monthly investment by a fixed percentage each year, helping your wealth grow faster alongside income increases.' },
            { q: 'Why does the formula multiply by (1 + r/12) at the end?', a: 'That assumes deposits happen at the beginning of each month so every installment earns a full month of compounding, matching standard SIP calculators.' },
            { q: 'Are these returns guaranteed?', a: 'No. Equity and hybrid mutual funds fluctuate with markets; using conservative long-term return assumptions (10%–12% in India, 7%–10% in US/UK/CA/AU) is recommended.' },
            { q: 'Does this include LTCG or income tax?', a: 'No — calculations are shown before taxes and fund expense ratios.' }
          ])}
        </section>
      </div>`;
  };

  function updateSip() {
    const d = state.sip;
    const res = calcSip(d.monthly, d.rate, d.years, d.stepUp);
    document.getElementById('sipKpis').innerHTML = `
      <div class="kpi kpi-primary"><div class="kpi-label">Total Future Value</div><div class="kpi-val">${fmtMoney(res.total)}</div><div class="kpi-sub">${res.multiple.toFixed(2)}× invested amount</div></div>
      <div class="kpi kpi-teal"><div class="kpi-label">Est. Wealth Gained</div><div class="kpi-val">${fmtMoney(res.returns)}</div><div class="kpi-sub">After ${d.years} years @ ${d.rate}%</div></div>
      <div class="kpi"><div class="kpi-label">Total Invested</div><div class="kpi-val">${fmtMoney(res.invested)}</div><div class="kpi-sub">${d.stepUp > 0 ? `With ${d.stepUp}% yearly step-up` : 'Flat monthly SIP'}</div></div>
      ${d.stepUp > 0 ? `<div class="kpi kpi-amber"><div class="kpi-label">Step-Up Extra Gain</div><div class="kpi-val">${fmtMoney(res.extraGain)}</div><div class="kpi-sub">vs. flat ${fmtCompact(res.regTotal)}</div></div>` : ''}`;

    document.getElementById('sipDonut').innerHTML = renderDonutSVG([
      { label: 'Total Invested', value: res.invested, color: 'var(--primary)' },
      { label: 'Est. Returns', value: res.returns, color: 'var(--teal)' }
    ], 'FUTURE VALUE', fmtCompact(res.total));

    const series = [
      { label: d.stepUp > 0 ? 'Step-Up SIP Value' : 'SIP Value', color: 'var(--teal)', data: res.rows.map(r => r.total) },
      { label: 'Total Invested', color: 'var(--primary)', data: res.rows.map(r => r.invested), dashed: true }
    ];
    if (d.stepUp > 0) series.push({ label: 'Flat SIP (0% Step-Up)', color: 'var(--amber)', data: res.rows.map(r => r.regTotal) });
    document.getElementById('sipLine').innerHTML = renderLineChartSVG(res.rows.map(r => `Y${r.year}`), series, 'SIP growth chart');

    document.getElementById('sipTableWrap').innerHTML = `<table><thead><tr><th>Year</th><th>Monthly SIP</th><th>Total Invested</th><th>Est. Returns</th><th>Total Value</th></tr></thead><tbody>${res.rows.filter(r => r.year > 0).map(r => `<tr><td>Year ${r.year}</td><td>${fmtMoney(r.monthly)}</td><td>${fmtMoney(r.invested)}</td><td class="text-positive">${fmtMoney(r.returns)}</td><td><strong>${fmtMoney(r.total)}</strong></td></tr>`).join('')}</tbody></table>`;
  }

  FC.bindSipEvents = function () {
    [['sipMonthly', 'monthly', false, 1e9], ['sipRate', 'rate', false, 40], ['sipYears', 'years', true, 50], ['sipStepUp', 'stepUp', false, 50]].forEach(([id, k, isInt, mx]) => {
      document.getElementById(id).addEventListener('input', e => {
        state.sip[k] = num(e.target.value, 0, 0, mx);
        if (isInt) state.sip[k] = Math.max(1, Math.round(state.sip[k]));
        updateSip();
      });
    });
    document.querySelectorAll('[data-sip-preset]').forEach(btn => btn.addEventListener('click', () => {
      state.sip.monthly = num(btn.getAttribute('data-sip-preset'), 1000, 0, 1e9);
      document.getElementById('sipMonthly').value = state.sip.monthly;
      updateSip();
    }));
    updateSip();
  };
})(window.FC);
