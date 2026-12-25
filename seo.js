(function (FC) {
  'use strict';
  if (!FC) return;

  const MAP = {
    '/loan-emi': [FC.renderLoanPage, FC.bindLoanEvents, 'Loan & EMI Calculator — FinCalc Global'],
    '/sip-calculator': [FC.renderSipPage, FC.bindSipEvents, 'SIP & Step-Up Calculator — FinCalc Global'],
    '/compound-interest': [FC.renderCompoundPage, FC.bindCompoundEvents, 'Compound Interest & Inflation — FinCalc Global'],
    '/rent-vs-buy': [FC.renderRentBuyPage, FC.bindRentBuyEvents, 'Rent vs. Buy Calculator — FinCalc Global'],
    '/salary-estimator': [FC.renderSalaryPage, FC.bindSalaryEvents, 'Salary Take-Home Estimator — FinCalc Global'],
    '/land-converter': [FC.renderLandPage, FC.bindLandEvents, 'Land & Unit Converter — FinCalc Global']
  };

  function getRouteFromPath() {
    const p = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '');
    if (MAP[p]) return p;
    if (window.FC_PAGE && MAP[window.FC_PAGE]) return window.FC_PAGE;
    return '';
  }

  // Save & restore selected country across pages
  try {
    const saved = localStorage.getItem('fc_country');
    if (saved && FC.COUNTRIES && FC.COUNTRIES[saved]) {
      FC.applyCountryDefaults(saved);
    }
  } catch (e) {}

  const sel = document.getElementById('countrySelect');
  if (sel) {
    sel.addEventListener('change', e => {
      try { localStorage.setItem('fc_country', e.target.value); } catch (err) {}
    });
  }

  // Boot app.js directly onto the matching tool URL
  const target = getRouteFromPath();
  if (target && !window.location.hash) {
    try { window.location.hash = '#' + target; } catch (e) {}
  }

  // Safeguard: guarantee the matching calculator renders on direct URL visit
  window.addEventListener('load', () => {
    const t = getRouteFromPath();
    if (!t || !MAP[t]) return;
    const h = window.location.hash.replace(/^#/, '');
    if (h && h !== t) return;
    const app = document.getElementById('app');
    if (app && app.querySelector('.hero')) {
      const [render, bind, title] = MAP[t];
      if (typeof render === 'function') {
        document.title = title;
        app.innerHTML = render();
        if (typeof bind === 'function') bind();
        if (FC.state) FC.state.route = t;
      }
    }
  });
})(window.FC);
