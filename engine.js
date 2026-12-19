window.FC = (function () {
  'use strict';

  const COUNTRIES = {
    US: {
      code: 'US', name: 'United States', flag: '🇺🇸',
      currency: 'USD', symbol: '$', locale: 'en-US',
      compactHint: 'e.g. $450K, $1.2M',
      taxYearLabel: '2026 Federal (Illustrative)',
      defaults: {
        loan: { amount: 350000, rate: 6.5, years: 30, extra: 0 },
        compound: { initial: 25000, monthly: 750, rate: 8.0, years: 20, freq: 12, inflation: 2.8 },
        rentBuy: { homePrice: 450000, downPct: 20, rate: 6.5, term: 30, propTaxPct: 1.1, maintPct: 1.0, appreciation: 3.5, monthlyRent: 2400, rentIncrease: 3.0, investReturn: 7.0, horizon: 10, buyClosePct: 3.0, sellClosePct: 6.0 },
        salary: { gross: 95000, regime: 'single', preTaxPct: 6.0, localTaxLabel: 'State / Local Income Tax (est.)', localTaxPct: 4.5, payrollLabel: 'FICA (Social Security & Medicare)', payrollPct: 7.65, useOverride: false, overrideTaxPct: 18 },
        landPricePerSqFt: 120,
        landPresets: [
          { label: '2,000 sq ft lot', val: 2000, unit: 'sqft' },
          { label: '0.25 acre', val: 0.25, unit: 'acre' },
          { label: '1 acre', val: 1, unit: 'acre' },
          { label: '1 hectare', val: 1, unit: 'ha' },
          { label: '500 sq m', val: 500, unit: 'sqm' }
        ]
      },
      regimes: [
        { id: 'single', label: 'Federal Single (2026 Std Ded $16,100)' },
        { id: 'mfj', label: 'Married Filing Jointly (2026 Std Ded $32,200)' }
      ]
    },
    IN: {
      code: 'IN', name: 'India', flag: '🇮🇳',
      currency: 'INR', symbol: '₹', locale: 'en-IN',
      compactHint: 'Lakhs / Crores (e.g. ₹50 L, ₹1.2 Cr)',
      taxYearLabel: 'FY 2026-27 (Illustrative)',
      defaults: {
        loan: { amount: 5000000, rate: 8.65, years: 20, extra: 0 },
        compound: { initial: 500000, monthly: 25000, rate: 11.5, years: 15, freq: 12, inflation: 5.0 },
        rentBuy: { homePrice: 8000000, downPct: 20, rate: 8.65, term: 20, propTaxPct: 0.3, maintPct: 0.8, appreciation: 6.5, monthlyRent: 28000, rentIncrease: 5.0, investReturn: 10.5, horizon: 10, buyClosePct: 6.0, sellClosePct: 2.0 },
        salary: { gross: 1800000, regime: 'new', preTaxPct: 0.0, localTaxLabel: 'Additional Deductions / Surcharge %', localTaxPct: 0.0, payrollLabel: 'Health & Edu Cess on Tax / PF (as % of gross)', payrollPct: 4.0, isCessMode: true, useOverride: false, overrideTaxPct: 14 },
        landPricePerSqFt: 4500,
        landPresets: [
          { label: '1,200 sq ft flat', val: 1200, unit: 'sqft' },
          { label: '200 sq yd (gaj)', val: 200, unit: 'sqyd' },
          { label: '1 acre', val: 1, unit: 'acre' },
          { label: '1 hectare', val: 1, unit: 'ha' },
          { label: '100 sq m', val: 100, unit: 'sqm' }
        ]
      },
      regimes: [
        { id: 'new', label: 'New Tax Regime FY 2026-27 (Default, ₹75K Std Ded)' },
        { id: 'old', label: 'Old Tax Regime (₹50K Std Ded + Pre-Tax %)' }
      ]
    },
    UK: {
      code: 'UK', name: 'United Kingdom', flag: '🇬🇧',
      currency: 'GBP', symbol: '£', locale: 'en-GB',
      compactHint: 'e.g. £300K, £1.1M',
      taxYearLabel: '2026/27 (England/Wales/NI)',
      defaults: {
        loan: { amount: 280000, rate: 4.75, years: 25, extra: 0 },
        compound: { initial: 15000, monthly: 500, rate: 7.0, years: 20, freq: 12, inflation: 2.5 },
        rentBuy: { homePrice: 350000, downPct: 15, rate: 4.75, term: 25, propTaxPct: 0.6, maintPct: 1.0, appreciation: 3.0, monthlyRent: 1550, rentIncrease: 3.0, investReturn: 6.5, horizon: 10, buyClosePct: 2.5, sellClosePct: 1.8 },
        salary: { gross: 55000, regime: 'std', preTaxPct: 5.0, localTaxLabel: 'Student Loan / Extra Levy %', localTaxPct: 0.0, payrollLabel: 'Employee NI (est. effective % of gross)', payrollPct: 5.8, useAutoNI: true, useOverride: false, overrideTaxPct: 16 },
        landPricePerSqFt: 320,
        landPresets: [
          { label: '1,000 sq ft home', val: 1000, unit: 'sqft' },
          { label: '100 sq m', val: 100, unit: 'sqm' },
          { label: '0.5 acre', val: 0.5, unit: 'acre' },
          { label: '1 acre', val: 1, unit: 'acre' },
          { label: '1 hectare', val: 1, unit: 'ha' }
        ]
      },
      regimes: [{ id: 'std', label: 'Standard UK (PA £12,570 · 20/40/45%)' }]
    },
    CA: {
      code: 'CA', name: 'Canada', flag: '🇨🇦',
      currency: 'CAD', symbol: 'CA$', locale: 'en-CA',
      compactHint: 'e.g. CA$650K, CA$1.1M',
      taxYearLabel: '2026 Federal + Est. Provincial',
      defaults: {
        loan: { amount: 520000, rate: 5.1, years: 25, extra: 0 },
        compound: { initial: 30000, monthly: 800, rate: 7.2, years: 20, freq: 12, inflation: 2.4 },
        rentBuy: { homePrice: 680000, downPct: 20, rate: 5.1, term: 25, propTaxPct: 0.85, maintPct: 1.0, appreciation: 3.5, monthlyRent: 2600, rentIncrease: 2.8, investReturn: 6.8, horizon: 10, buyClosePct: 2.5, sellClosePct: 4.5 },
        salary: { gross: 95000, regime: 'fed', preTaxPct: 5.0, localTaxLabel: 'Provincial / Territorial Tax (est.)', localTaxPct: 8.5, payrollLabel: 'CPP & EI Payroll Contributions (est.)', payrollPct: 5.6, useOverride: false, overrideTaxPct: 22 },
        landPricePerSqFt: 240,
        landPresets: [
          { label: '2,500 sq ft lot', val: 2500, unit: 'sqft' },
          { label: '0.25 acre', val: 0.25, unit: 'acre' },
          { label: '1 acre', val: 1, unit: 'acre' },
          { label: '1 hectare', val: 1, unit: 'ha' },
          { label: '1 sq km', val: 1, unit: 'sqkm' }
        ]
      },
      regimes: [{ id: 'fed', label: '2026 Federal (14%–33%) + Editable Prov. %' }]
    },
    AU: {
      code: 'AU', name: 'Australia', flag: '🇦🇺',
      currency: 'AUD', symbol: 'A$', locale: 'en-AU',
      compactHint: 'e.g. A$750K, A$1.4M',
      taxYearLabel: '2026–27 ATO Resident',
      defaults: {
        loan: { amount: 640000, rate: 6.0, years: 30, extra: 0 },
        compound: { initial: 35000, monthly: 1000, rate: 7.5, years: 20, freq: 12, inflation: 2.8 },
        rentBuy: { homePrice: 820000, downPct: 20, rate: 6.0, term: 30, propTaxPct: 0.5, maintPct: 1.0, appreciation: 4.0, monthlyRent: 2800, rentIncrease: 3.5, investReturn: 7.0, horizon: 10, buyClosePct: 4.2, sellClosePct: 2.5 },
        salary: { gross: 105000, regime: 'res', preTaxPct: 0.0, localTaxLabel: 'Extra Deductions / HELP Repayment %', localTaxPct: 0.0, payrollLabel: 'Medicare Levy (default 2.0%)', payrollPct: 2.0, useOverride: false, overrideTaxPct: 21 },
        landPricePerSqFt: 180,
        landPresets: [
          { label: '450 sq m block', val: 450, unit: 'sqm' },
          { label: '650 sq m block', val: 650, unit: 'sqm' },
          { label: '0.5 acre', val: 0.5, unit: 'acre' },
          { label: '1 acre', val: 1, unit: 'acre' },
          { label: '1 hectare', val: 1, unit: 'ha' }
        ]
      },
      regimes: [{ id: 'res', label: 'Australian Resident 2026–27 (0/15/30/37/45%)' }]
    }
  };

  const LAND_UNITS = {
    sqft: { label: 'Square Feet', short: 'sq ft', toSqm: 0.09290304 },
    sqm:  { label: 'Square Meters', short: 'sq m', toSqm: 1 },
    sqyd: { label: 'Square Yards (Gaj)', short: 'sq yd', toSqm: 0.83612736 },
    acre: { label: 'Acres', short: 'acres', toSqm: 4046.8564224 },
    ha:   { label: 'Hectares', short: 'ha', toSqm: 10000 },
    sqkm: { label: 'Square Kilometers', short: 'sq km', toSqm: 1000000 }
  };

  const state = {
    country: 'US', route: '/', theme: 'light',
    loan: { ...COUNTRIES.US.defaults.loan, tenureUnit: 'years', scheduleView: 'yearly', lastSchedule: [] },
    compound: { ...COUNTRIES.US.defaults.compound },
    rentBuy: { ...COUNTRIES.US.defaults.rentBuy },
    salary: { ...COUNTRIES.US.defaults.salary, payFreq: 'monthly' },
    land: { sqm: 4046.8564224, priceUnit: 'sqft', pricePerUnit: COUNTRIES.US.defaults.landPricePerSqFt }
  };

  function getCountry() { return COUNTRIES[state.country]; }
  function applyCountryDefaults(code) {
    state.country = code;
    const c = COUNTRIES[code];
    state.loan = { ...c.defaults.loan, tenureUnit: 'years', scheduleView: state.loan.scheduleView || 'yearly', lastSchedule: [] };
    state.compound = { ...c.defaults.compound };
    state.rentBuy = { ...c.defaults.rentBuy };
    state.salary = { ...c.defaults.salary, payFreq: state.salary.payFreq || 'monthly' };
    state.land.pricePerUnit = c.defaults.landPricePerSqFt;
    const sel = document.getElementById('countrySelect');
    if (sel) sel.value = code;
  }

  function fmtMoney(val, digits = 0) {
    const c = getCountry();
    const safe = Number.isFinite(val) ? val : 0;
    try { return new Intl.NumberFormat(c.locale, { style: 'currency', currency: c.currency, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(safe); }
    catch (e) { return c.symbol + Math.round(safe).toLocaleString(); }
  }
  function fmtCompact(val) {
    const c = getCountry(), abs = Math.abs(val), sign = val < 0 ? '-' : '';
    if (c.code === 'IN') {
      if (abs >= 1e7) return `${sign}${c.symbol}${(abs / 1e7).toFixed(2)} Cr`;
      if (abs >= 1e5) return `${sign}${c.symbol}${(abs / 1e5).toFixed(2)} L`;
      if (abs >= 1e3) return `${sign}${c.symbol}${(abs / 1e3).toFixed(1)}K`;
      return `${sign}${c.symbol}${Math.round(abs)}`;
    }
    if (abs >= 1e6) return `${sign}${c.symbol}${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}${c.symbol}${(abs / 1e3).toFixed(1)}K`;
    return `${sign}${c.symbol}${Math.round(abs)}`;
  }
  function fmtNum(val, maxDec = 2) {
    return Number.isFinite(val) ? new Intl.NumberFormat(getCountry().locale, { minimumFractionDigits: 0, maximumFractionDigits: maxDec }).format(val) : '0';
  }
  function num(v, fallback = 0, min = -Infinity, max = Infinity) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }
  function esc(str) {
    return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  function adBanner(label = 'Top Responsive Banner') {
    return `<aside class="ad-slot ad-banner" aria-label="Advertisement placeholder"><span>Advertisement · Reserved Slot (${esc(label)})</span><span class="ad-dim"><span class="dim-mobile">Mobile Banner · 320×60 fixed height (CLS-safe)</span><span class="dim-desktop">Desktop/Tablet Leaderboard · 728×90 fixed height (CLS-safe)</span></span></aside>`;
  }
  function adRect(label = 'In-Content Slot') {
    return `<aside class="ad-slot ad-rect" aria-label="Advertisement placeholder"><span>Advertisement · Reserved Slot (${esc(label)})</span><span class="ad-dim"><span class="dim-mobile">Mobile · 100px fixed height (CLS-safe)</span><span class="dim-desktop">Desktop Rectangle · 250px fixed height (CLS-safe)</span></span></aside>`;
  }
  function renderFaqs(faqs) {
    return `<div class="faq-list">${faqs.map((f, i) => `<details class="faq-item" ${i === 0 ? 'open' : ''}><summary>${esc(f.q)}</summary><div class="faq-body">${f.a}</div></details>`).join('')}</div>`;
  }

  function renderDonutSVG(segments, centerTop, centerBottom) {
    const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
    const r = 68, circ = 2 * Math.PI * r; let offset = 0;
    const circles = total > 0
      ? segments.map(seg => {
          const len = (Math.max(0, seg.value) / total) * circ;
          const el = `<circle cx="92" cy="92" r="${r}" fill="none" stroke="${seg.color}" stroke-width="24" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 92 92)" />`;
          offset += len; return el;
        }).join('')
      : `<circle cx="92" cy="92" r="${r}" fill="none" stroke="var(--border)" stroke-width="24" />`;
    return `<div class="donut-layout"><svg class="donut-svg" viewBox="0 0 184 184" role="img" aria-label="Breakdown chart">${circles}<text x="92" y="86" text-anchor="middle" fill="var(--text-soft)" font-size="11" font-weight="700">${esc(centerTop)}</text><text x="92" y="106" text-anchor="middle" fill="var(--text)" font-size="16" font-weight="800">${esc(centerBottom)}</text></svg><div class="legend">${segments.map(seg => {
      const pct = total > 0 ? ((Math.max(0, seg.value) / total) * 100).toFixed(1) : '0.0';
      return `<div class="legend-item"><span class="legend-left"><span class="swatch" style="background:${seg.color}"></span>${esc(seg.label)}</span><strong>${fmtMoney(seg.value)} <span style="color:var(--text-soft);font-weight:500;">(${pct}%)</span></strong></div>`;
    }).join('')}</div></div>`;
  }

  function renderLineChartSVG(labels, seriesList, ariaLabel) {
    const W = 680, H = 260, pL = 68, pR = 18, pT = 18, pB = 34;
    const chartW = W - pL - pR, chartH = H - pT - pB;
    const allVals = seriesList.flatMap(s => s.data);
    const maxVal = Math.max(1, ...allVals), minVal = Math.min(0, ...allVals);
    const range = Math.max(1, maxVal - minVal), n = Math.max(1, labels.length - 1);
    const x = i => pL + (i / n) * chartW, y = v => pT + chartH - ((v - minVal) / range) * chartH;
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = minVal + (range * i) / 4, yy = y(val);
      grid += `<line x1="${pL}" y1="${yy}" x2="${W - pR}" y2="${yy}" stroke="var(--border)" stroke-dasharray="${i === 0 ? '' : '3 3'}" /><text x="${pL - 8}" y="${yy + 4}" text-anchor="end" fill="var(--text-soft)" font-size="11">${esc(fmtCompact(val))}</text>`;
    }
    const xStep = Math.max(1, Math.ceil(labels.length / 7));
    let xAxis = '';
    labels.forEach((lbl, i) => { if (i % xStep === 0 || i === labels.length - 1) xAxis += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" fill="var(--text-soft)" font-size="11">${esc(lbl)}</text>`; });
    const paths = seriesList.map(s => `<path d="${s.data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" ${s.dashed ? 'stroke-dasharray="6 4"' : ''} />`).join('');
    return `<svg class="line-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(ariaLabel)}">${grid}${xAxis}${paths}</svg><div class="chart-legend-inline">${seriesList.map(s => `<span class="legend-left"><span class="swatch" style="background:${s.color}"></span>${esc(s.label)}</span>`).join('')}</div>`;
  }

  function calcLoan(principal, annualRate, months, extraMonthly) {
    const P = Math.max(0, principal), r = Math.max(0, annualRate) / 100 / 12;
    const n = Math.max(1, Math.min(600, Math.round(months))), extra = Math.max(0, extraMonthly);
    const baseEmi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const baseTotalInterest = Math.max(0, baseEmi * n - P);
    let balance = P, totalInterest = 0, totalPaid = 0; const schedule = [];
    for (let m = 1; m <= n && balance > 0.005; m++) {
      const interest = balance * r; let payment = baseEmi + extra, principalPaid = payment - interest;
      if (principalPaid >= balance) { principalPaid = balance; payment = principalPaid + interest; balance = 0; }
      else balance -= principalPaid;
      totalInterest += interest; totalPaid += payment;
      schedule.push({ month: m, year: Math.ceil(m / 12), payment, principal: principalPaid, interest, balance });
    }
    const yearly = [];
    for (let y = 1; y <= Math.ceil(schedule.length / 12); y++) {
      const sl = schedule.filter(row => row.year === y);
      yearly.push({ year: y, payment: sl.reduce((s, x) => s + x.payment, 0), principal: sl.reduce((s, x) => s + x.principal, 0), interest: sl.reduce((s, x) => s + x.interest, 0), balance: sl[sl.length - 1].balance });
    }
    return { emi: baseEmi, actualMonths: schedule.length, monthsSaved: Math.max(0, n - schedule.length), interestSaved: Math.max(0, baseTotalInterest - totalInterest), totalInterest, totalPaid, schedule, yearly };
  }

  function calcCompound(initial, monthly, annualRate, years, freq, inflationRate) {
    const P = Math.max(0, initial), C = Math.max(0, monthly), r = Math.max(0, annualRate) / 100;
    const yrs = Math.max(1, Math.min(60, Math.round(years))), m = [1, 2, 4, 12].includes(freq) ? freq : 12;
    const inf = Math.max(0, inflationRate) / 100;
    const effMonthly = r === 0 ? 0 : Math.pow(1 + r / m, m / 12) - 1;
    let balance = P, totalContrib = P; const rows = [{ year: 0, contrib: P, interest: 0, nominal: P, real: P }];
    for (let y = 1; y <= yrs; y++) {
      for (let k = 1; k <= 12; k++) { balance = balance * (1 + effMonthly) + C; totalContrib += C; }
      rows.push({ year: y, contrib: totalContrib, interest: balance - totalContrib, nominal: balance, real: balance / Math.pow(1 + inf, y) });
    }
    const last = rows[rows.length - 1];
    return { nominal: last.nominal, real: last.real, contrib: last.contrib, interest: last.interest, inflationLoss: Math.max(0, last.nominal - last.real), rows };
  }

  function calcRentVsBuy(d) {
    const homePrice = Math.max(0, d.homePrice), downPayment = homePrice * (d.downPct / 100);
    const loanAmt = Math.max(0, homePrice - downPayment), buyClosing = homePrice * (d.buyClosePct / 100);
    const upfrontCash = downPayment + buyClosing, sellPct = d.sellClosePct / 100;
    const loanInfo = calcLoan(loanAmt, d.rate, d.term * 12, 0), horizon = Math.max(1, Math.min(40, Math.round(d.horizon)));
    let homeVal = homePrice, annualRent = d.monthlyRent * 12, renterPortfolio = upfrontCash, breakEvenYear = null;
    const rows = [];
    for (let y = 1; y <= horizon; y++) {
      homeVal *= (1 + d.appreciation / 100);
      const my = loanInfo.yearly[y - 1], annualMortgage = my ? my.payment : 0, remainingDebt = my ? my.balance : 0;
      const buyOutflow = annualMortgage + homeVal * (d.propTaxPct / 100) + homeVal * (d.maintPct / 100);
      renterPortfolio = renterPortfolio * (1 + d.investReturn / 100) + (buyOutflow - annualRent);
      const buyNetWealth = homeVal * (1 - sellPct) - remainingDebt, advantage = buyNetWealth - renterPortfolio;
      if (breakEvenYear === null && buyNetWealth >= renterPortfolio) breakEvenYear = y;
      rows.push({ year: y, homeVal, remainingDebt, buyOutflow, annualRent, buyNetWealth, renterPortfolio, advantage });
      annualRent *= (1 + d.rentIncrease / 100);
    }
    const last = rows[rows.length - 1];
    return { upfrontCash, monthlyMortgage: loanInfo.emi, buyNetWealth: last.buyNetWealth, rentNetWealth: last.renterPortfolio, advantage: last.advantage, buyWins: last.buyNetWealth >= last.renterPortfolio, breakEvenYear, rows };
  }

  function evalSlabs(income, slabs) {
    let tax = 0, marginal = 0; const breakdown = [];
    for (const s of slabs) {
      if (income <= s.min) break;
      const slice = Math.min(income, s.max) - s.min;
      if (slice > 0) {
        const sliceTax = slice * s.rate; tax += sliceTax; marginal = s.rate;
        breakdown.push({ range: s.max === Infinity ? `${fmtCompact(s.min)}+` : `${fmtCompact(s.min)} – ${fmtCompact(s.max)}`, rate: s.rate * 100, taxable: slice, tax: sliceTax });
      }
    }
    return { tax, marginal: marginal * 100, breakdown };
  }

  function calcSalary(code, s) {
    const gross = Math.max(0, s.gross), preTaxDeduction = gross * (Math.max(0, s.preTaxPct) / 100);
    const afterPreTax = Math.max(0, gross - preTaxDeduction);
    let incomeTax = 0, localTax = 0, payrollTax = 0, marginalRate = 0, taxableIncome = afterPreTax, slabsOut = [], note = '';
    if (code === 'US') {
      const stdDed = s.regime === 'mfj' ? 32200 : 16100; taxableIncome = Math.max(0, afterPreTax - stdDed);
      const b = s.regime === 'mfj'
        ? [{min:0,max:24800,rate:.10},{min:24800,max:100800,rate:.12},{min:100800,max:211400,rate:.22},{min:211400,max:403550,rate:.24},{min:403550,max:512450,rate:.32},{min:512450,max:768700,rate:.35},{min:768700,max:Infinity,rate:.37}]
        : [{min:0,max:12400,rate:.10},{min:12400,max:50400,rate:.12},{min:50400,max:105700,rate:.22},{min:105700,max:201775,rate:.24},{min:201775,max:256225,rate:.32},{min:256225,max:640600,rate:.35},{min:640600,max:Infinity,rate:.37}];
      const res = evalSlabs(taxableIncome, b); incomeTax = res.tax; marginalRate = res.marginal; slabsOut = res.breakdown;
      localTax = gross * (Math.max(0, s.localTaxPct) / 100); payrollTax = gross * (Math.max(0, s.payrollPct) / 100);
      note = `Includes 2026 Federal standard deduction of ${fmtMoney(stdDed)}. Adjust State Tax & FICA rates above.`;
    } else if (code === 'IN') {
      if (s.regime === 'new') {
        taxableIncome = Math.max(0, afterPreTax - 75000);
        const res = evalSlabs(taxableIncome, [{min:0,max:400000,rate:0},{min:400000,max:800000,rate:.05},{min:800000,max:1200000,rate:.10},{min:1200000,max:1600000,rate:.15},{min:1600000,max:2000000,rate:.20},{min:2000000,max:2400000,rate:.25},{min:2400000,max:Infinity,rate:.30}]);
        incomeTax = res.tax; marginalRate = res.marginal; slabsOut = res.breakdown;
        if (taxableIncome <= 1200000) { incomeTax = 0; note = 'FY 2026-27 New Regime: ₹75,000 std deduction + rebate up to ₹12L taxable (zero tax up to ₹12.75L salary).'; }
        else { if (incomeTax > taxableIncome - 1200000) incomeTax = taxableIncome - 1200000; note = 'FY 2026-27 New Regime: ₹75,000 std deduction + marginal relief checked above ₹12L taxable.'; }
      } else {
        taxableIncome = Math.max(0, afterPreTax - 50000);
        const res = evalSlabs(taxableIncome, [{min:0,max:250000,rate:0},{min:250000,max:500000,rate:.05},{min:500000,max:1000000,rate:.20},{min:1000000,max:Infinity,rate:.30}]);
        incomeTax = taxableIncome <= 500000 ? 0 : res.tax; marginalRate = res.marginal; slabsOut = res.breakdown;
        note = 'Old Regime: ₹50,000 std deduction applied; enter 80C/80D/HRA via Pre-Tax Deduction %.';
      }
      localTax = gross * (Math.max(0, s.localTaxPct) / 100); payrollTax = (incomeTax + localTax) * (Math.max(0, s.payrollPct) / 100);
    } else if (code === 'UK') {
      const pa = afterPreTax > 100000 ? Math.max(0, 12570 - (afterPreTax - 100000) / 2) : 12570;
      taxableIncome = Math.max(0, afterPreTax - pa);
      const res = evalSlabs(taxableIncome, [{min:0,max:37700,rate:.20},{min:37700,max:112570,rate:.40},{min:112570,max:Infinity,rate:.45}]);
      incomeTax = res.tax; marginalRate = res.marginal; slabsOut = res.breakdown;
      localTax = gross * (Math.max(0, s.localTaxPct) / 100);
      payrollTax = s.useOverride ? gross * (s.payrollPct / 100) : Math.max(0, Math.min(gross, 50270) - 12570) * .08 + Math.max(0, gross - 50270) * .02;
      note = `2026/27 England/Wales/NI rates with PA ${fmtMoney(pa)} and Class 1 NI (8% / 2%).`;
    } else if (code === 'CA') {
      const bpa = afterPreTax <= 181440 ? 16452 : (afterPreTax >= 258482 ? 14829 : 16452 - ((afterPreTax - 181440) / 77042) * 1623);
      const res = evalSlabs(afterPreTax, [{min:0,max:58523,rate:.14},{min:58523,max:117045,rate:.205},{min:117045,max:181440,rate:.26},{min:181440,max:258482,rate:.29},{min:258482,max:Infinity,rate:.33}]);
      incomeTax = Math.max(0, res.tax - bpa * .14); marginalRate = res.marginal; slabsOut = res.breakdown;
      localTax = afterPreTax * (Math.max(0, s.localTaxPct) / 100); payrollTax = gross * (Math.max(0, s.payrollPct) / 100);
      note = `2026 Federal brackets less BPA credit (~${fmtMoney(bpa * .14)}). Adjust provincial & CPP/EI %.`;
    } else if (code === 'AU') {
      const res = evalSlabs(afterPreTax, [{min:0,max:18200,rate:0},{min:18200,max:45000,rate:.15},{min:45000,max:135000,rate:.30},{min:135000,max:190000,rate:.37},{min:190000,max:Infinity,rate:.45}]);
      incomeTax = res.tax; marginalRate = res.marginal; slabsOut = res.breakdown;
      localTax = gross * (Math.max(0, s.localTaxPct) / 100); payrollTax = afterPreTax * (Math.max(0, s.payrollPct) / 100);
      note = '2026–27 ATO resident brackets (post 1 July 2026 15% bottom tier) + editable Medicare Levy.';
    }
    if (s.useOverride) {
      incomeTax = afterPreTax * (Math.max(0, s.overrideTaxPct) / 100); marginalRate = s.overrideTaxPct;
      slabsOut = [{ range: 'Custom Override Rate', rate: s.overrideTaxPct, taxable: afterPreTax, tax: incomeTax }];
      note = `Custom effective income tax rate (${s.overrideTaxPct}%) override active.`;
    }
    const totalTaxes = incomeTax + localTax + payrollTax, totalDeductions = totalTaxes + preTaxDeduction;
    const netAnnual = Math.max(0, gross - totalDeductions);
    const freqDiv = { annual: 1, monthly: 12, semimonthly: 24, biweekly: 26, weekly: 52 }[s.payFreq] || 12;
    return { gross, preTaxDeduction, taxableIncome, incomeTax, localTax, payrollTax, totalTaxes, totalDeductions, netAnnual, netPeriod: netAnnual / freqDiv, netMonthly: netAnnual / 12, effTaxRate: gross > 0 ? (totalTaxes / gross) * 100 : 0, marginalRate, slabsOut, note, freqDiv };
  }

  return { COUNTRIES, LAND_UNITS, state, getCountry, applyCountryDefaults, fmtMoney, fmtCompact, fmtNum, num, esc, showToast, adBanner, adRect, renderFaqs, renderDonutSVG, renderLineChartSVG, calcLoan, calcCompound, calcRentVsBuy, calcSalary };
})();