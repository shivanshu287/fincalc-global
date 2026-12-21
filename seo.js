(function (FC) {
  'use strict';
  if (!FC) return;

  const PAGE_URLS = {
    '/': '/',
    '/loan-emi': '/loan-emi',
    '/compound-interest': '/compound-interest',
    '/rent-vs-buy': '/rent-vs-buy',
    '/salary-estimator': '/salary-estimator',
    '/land-converter': '/land-converter'
  };

  // Restore saved country across pages
  try {
    const saved = localStorage.getItem('fc_country');
    if (saved && FC.COUNTRIES && FC.COUNTRIES[saved]) {
      FC.applyCountryDefaults(saved);
    }
  } catch (e) {}

  // Save country when user changes dropdown or footer region link
  const sel = document.getElementById('countrySelect');
  if (sel) {
    sel.addEventListener('change', e => {
      try { localStorage.setItem('fc_country', e.target.value); } catch (err) {}
    });
  }

  // Boot app.js directly on the SEO page's tool while keeping a clean URL bar
  if (window.FC_PAGE && PAGE_URLS[window.FC_PAGE] && !window.location.hash) {
    const cleanUrl = window.location.pathname + window.location.search;
    try {
      history.replaceState(null, '', cleanUrl + '#' + window.FC_PAGE);
      setTimeout(() => {
        try { history.replaceState(null, '', cleanUrl); } catch (e) {}
      }, 0);
    } catch (e) {}
  }

  // Navigate to real clean SEO URLs when clicking tool links
  document.addEventListener('click', e => {
    const cl = e.target.closest('[data-switch-country]');
    if (cl) {
      const code = cl.getAttribute('data-switch-country');
      try { localStorage.setItem('fc_country', code); } catch (err) {}
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const lk = e.target.closest('a[data-route]');
    if (!lk) return;
    const route = lk.getAttribute('data-route');
    if (!PAGE_URLS[route]) return; // let app.js handle /about, /contact, /privacy-policy, /terms
    e.preventDefault();
    e.stopImmediatePropagation();
    const targetPath = PAGE_URLS[route];
    const currentPath = window.location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
    if (currentPath === targetPath && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.href = targetPath;
  }, true);
})(window.FC);
