(function (FC) {
  'use strict';
  const { COUNTRIES, state, applyCountryDefaults, showToast } = FC;

  function renderAboutPage() {
    return `
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>About</span></div>
        <h1>About FinCalc Global</h1>
        <p>Independent, lightweight, and privacy-respecting financial calculators built for global households.</p>
      </header>
      <section class="card policy-article">
        <h2>Our Mission</h2>
        <p>FinCalc Global helps everyday borrowers, savers, homebuyers, employees, and landowners run clear numbers across five major economies: the United States, India, the United Kingdom, Canada, and Australia.</p>
        <h2 class="mt-1">Design Principles</h2>
        <ul class="policy-list">
          <li><strong>Instant Local Math:</strong> Zero waiting on remote APIs—your inputs update results immediately.</li>
          <li><strong>Privacy by Default:</strong> Calculator inputs never leave your device. Read our <a href="#/privacy-policy" data-route="/privacy-policy">Privacy Policy</a>.</li>
          <li><strong>Mobile-First Clarity:</strong> Fluid spacing, 44px tap targets, scrollable tables, and CLS-safe ad slots.</li>
        </ul>
      </section>`;
  }

  function renderContactPage() {
    return `
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Contact</span></div>
        <h1>Contact Us</h1>
        <p>Feedback, tax-rate updates, or privacy questions? Email us at <a href="mailto:shivanshudubey287@gmail.com">shivanshudubey287@gmail.com</a> or use the form below.</p>
      </header>
      <section class="card" style="max-width:680px;">
        <form id="contactForm" class="form-grid" novalidate>
          <div class="form-row-2">
            <div class="field"><label for="ctName">Full Name</label><input id="ctName" class="standalone-input" type="text" required placeholder="Alex Morgan" /></div>
            <div class="field"><label for="ctEmail">Email Address</label><input id="ctEmail" class="standalone-input" type="email" required placeholder="alex@example.com" /></div>
          </div>
          <div class="field"><label for="ctTopic">Topic</label><select id="ctTopic" class="standalone-select"><option>Calculator Feedback</option><option>Tax Rate Update</option><option>Privacy / Data Inquiry</option><option>New Region Request</option><option>Bug Report</option></select></div>
          <div class="field"><label for="ctMsg">Message</label><textarea id="ctMsg" class="standalone-textarea" required placeholder="How can we improve FinCalc Global?"></textarea></div>
          <div class="btn-row"><button type="submit" class="btn btn-primary">Send Message</button></div>
          <div id="ctStatus" class="hidden disclaimer-box"></div>
        </form>
      </section>`;
  }

  function bindContactEvents() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = document.getElementById('ctName').value.trim();
      const email = document.getElementById('ctEmail').value.trim();
      const topic = document.getElementById('ctTopic').value;
      const msg = document.getElementById('ctMsg').value.trim();
      const st = document.getElementById('ctStatus');
      const btn = form.querySelector('button[type="submit"]');
      const mailLink = document.querySelector('a[href^="mailto:"]');
      const toEmail = mailLink ? mailLink.getAttribute('href').replace('mailto:', '').trim() : '';

      const showMsg = (bg, border, text) => {
        st.style.background = bg;
        st.style.borderColor = border;
        st.textContent = text;
        st.classList.remove('hidden');
      };

      if (!name || !email || !email.includes('@') || !msg) {
        showMsg('var(--rose-soft)', 'rgba(220,38,38,.35)', 'Please complete your name, a valid email address, and a message.');
        return;
      }
      if (!toEmail || toEmail === 'contact@yourdomain.com') {
        showMsg('var(--amber-soft)', 'rgba(217,119,6,.35)', 'Please add your real email in app.js first.');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Sending...';
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ name, email, topic, message: msg, _subject: `FinCalc Global: ${topic}`, _template: 'table' })
        });
        const data = await res.json();
        if (data.success === true || data.success === 'true') {
          showMsg('var(--teal-soft)', 'rgba(13,148,136,.35)', `Thank you, ${name}! Your message has been sent. We'll reply soon.`);
          form.reset();
        } else {
          showMsg('var(--amber-soft)', 'rgba(217,119,6,.35)', data.message || `First-time setup: please check ${toEmail} and click Activate Form.`);
        }
      } catch (err) {
        showMsg('var(--rose-soft)', 'rgba(220,38,38,.35)', `Could not send right now. Please email ${toEmail} directly.`);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    });
  }

  function renderPrivacyPolicyPage() {
    return `
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Privacy Policy</span></div>
        <div class="btn-row mb-1"><a href="#/" class="btn btn-outline" data-route="/">← Back to Calculators</a></div>
        <h1>Privacy Policy</h1>
        <p class="policy-meta">
          <span class="badge badge-blue">Effective Date: <time datetime="2026-12-20">December 20, 2026</time></span>
          <span class="badge badge-teal">Last Updated: <time datetime="2026-12-20">December 20, 2026</time></span>
        </p>
      </header>
      <article class="card policy-article" aria-labelledby="policy-intro">
        <p id="policy-intro">At <strong>FinCalc Global</strong>, your privacy matters. This Privacy Policy explains in plain English what information is—and is not—collected when you visit or use our calculators.</p>

        <section class="policy-section">
          <h2>1. Information We Collect</h2>
          <div class="policy-highlight">
            <strong>Calculator inputs stay on your device:</strong> All math runs 100% client-side in your browser using JavaScript. Loan amounts, salaries, tax assumptions, property values, and land measurements are <strong>never sent to or stored on our servers</strong>.
          </div>
          <p>Like most standard websites, we or our hosting and analytics providers may automatically receive limited technical data:</p>
          <ul class="policy-list">
            <li><strong>Basic server logs:</strong> IP address, browser type/version, operating system, device type, referring URL, pages visited, and timestamps.</li>
            <li><strong>Aggregated usage analytics:</strong> General metrics such as popular calculators, approximate region, and page load speed.</li>
            <li><strong>Messages you send us:</strong> Any name, email address, and message you submit if you contact us directly.</li>
          </ul>
        </section>

        <section class="policy-section">
          <h2>2. Cookies &amp; Third-Party Advertising</h2>
          <p>We may use <strong>Google AdSense</strong> and other third-party advertising vendors to keep our calculators free. These vendors may place or read cookies, web beacons, or similar technologies in your browser.</p>
          <ul class="policy-list">
            <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites on the internet.</li>
            <li>Google's use of advertising cookies enables it and its partners to serve personalized ads based on your browsing activity.</li>
            <li>You can opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</li>
            <li>You can also opt out of third-party vendors' use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>.</li>
            <li>You may disable or clear cookies anytime in your browser settings.</li>
          </ul>
        </section>

        <section class="policy-section">
          <h2>3. How We Use Information</h2>
          <ul class="policy-list">
            <li>Operate, maintain, and improve calculator accuracy, speed, and mobile usability.</li>
            <li>Monitor site performance, fix bugs, and prevent spam or abuse.</li>
            <li>Keep this website free to access through advertising.</li>
            <li>Respond to feedback, tax-rate updates, or privacy inquiries you send us.</li>
          </ul>
        </section>

        <section class="policy-section">
          <h2>4. Third-Party Links &amp; Services</h2>
          <p>We rely on third-party infrastructure and may link to external sites (such as ad opt-out tools or official tax portals), including hosting/CDN providers (such as Cloudflare Pages), analytics tools, and advertising networks (such as Google AdSense). Their practices are governed by their own privacy policies.</p>
        </section>

        <section class="policy-section">
          <h2>5. Children's Privacy</h2>
          <p>FinCalc Global is intended for a general adult audience and is <strong>not directed at children under 13</strong>. We do not knowingly collect personal information from children under 13. If you believe a child has submitted personal data, please contact us so we can promptly remove it.</p>
        </section>

        <section class="policy-section">
          <h2>6. Data Rights &amp; Contact</h2>
          <p>Depending on your location, privacy laws grant you rights over your personal data:</p>
          <ul class="policy-list">
            <li><strong>EU / UK (GDPR &amp; UK GDPR):</strong> Rights to access, correct, delete, restrict, or object to processing, and to withdraw cookie consent.</li>
            <li><strong>California (CCPA / CPRA):</strong> Rights to know, delete, and opt out of personalized advertising sharing.</li>
            <li><strong>India (DPDP Act):</strong> Rights to access, correct, erase personal data, and raise privacy grievances.</li>
          </ul>
          <p>For any privacy questions or removal requests, contact us at: <a href="mailto:contact@yourdomain.com"><strong>contact@yourdomain.com</strong></a> (replace this placeholder with your real email before launch).</p>
        </section>

        <section class="policy-section">
          <h2>7. Changes to This Policy</h2>
          <p>We may update this Privacy Policy periodically when adding new tools, analytics, or ad partners. Updates will be posted on this page with a revised <strong>Last Updated</strong> date at the top.</p>
        </section>

        <div class="policy-actions">
          <a href="#/" class="btn btn-primary" data-route="/">← Back to Calculators</a>
          <a href="#/terms" class="btn btn-outline" data-route="/terms">View Terms &amp; Disclaimer</a>
        </div>
      </article>`;
  }

  function renderTermsPage() {
    return `
      <header class="page-header">
        <div class="breadcrumb"><a href="#/" data-route="/">Home</a> / <span>Terms &amp; Disclaimer</span></div>
        <h1>Terms of Use &amp; Financial Disclaimer</h1>
        <p>Last updated: <time datetime="2026-12-20">December 20, 2026</time></p>
      </header>
      <section class="card policy-article">
        <h2>1. Educational Estimates Only</h2>
        <p>All calculators, charts, worked examples, and tax slab models on FinCalc Global are for educational purposes only and do <strong>not</strong> constitute financial, investment, legal, or tax advice.</p>
        <h2>2. Accuracy &amp; Tax Assumptions</h2>
        <p>Illustrative 2026 / 2026–27 rates are editable; always verify important decisions with a licensed advisor or official government agency.</p>
        <h2>3. Privacy &amp; Local Processing</h2>
        <p>All math executes locally in your browser. See our <a href="#/privacy-policy" data-route="/privacy-policy">Privacy Policy</a> for cookie and advertising disclosures.</p>
        <h2>4. Advertising Placeholders</h2>
        <p>Reserved dashed boxes are CLS-safe layout placeholders until you add your own ad tags.</p>
        <h2>5. Limitation of Liability</h2>
        <p>FinCalc Global and its authors are not liable for any financial outcomes resulting from reliance on calculator outputs.</p>
      </section>`;
  }

  const ROUTES = {
    '/': { render: FC.renderHome, title: 'FinCalc Global — Multi-Country Finance & Tax Calculators' },
    '/loan-emi': { render: FC.renderLoanPage, bind: FC.bindLoanEvents, title: 'Loan & EMI Calculator — FinCalc Global' },
    '/sip-calculator': { render: FC.renderSipPage, bind: FC.bindSipEvents, title: 'SIP & Step-Up Calculator — FinCalc Global' },
    '/compound-interest': { render: FC.renderCompoundPage, bind: FC.bindCompoundEvents, title: 'Compound Interest & Inflation — FinCalc Global' },
    '/rent-vs-buy': { render: FC.renderRentBuyPage, bind: FC.bindRentBuyEvents, title: 'Rent vs. Buy Calculator — FinCalc Global' },
    '/salary-estimator': { render: FC.renderSalaryPage, bind: FC.bindSalaryEvents, title: 'Salary Take-Home Estimator — FinCalc Global' },
    '/land-converter': { render: FC.renderLandPage, bind: FC.bindLandEvents, title: 'Land & Unit Converter — FinCalc Global' },
    '/about': { render: renderAboutPage, title: 'About — FinCalc Global' },
    '/contact': { render: renderContactPage, bind: bindContactEvents, title: 'Contact — FinCalc Global' },
    '/privacy-policy': { render: renderPrivacyPolicyPage, title: 'Privacy Policy — FinCalc Global' },
    '/terms': { render: renderTermsPage, title: 'Terms & Disclaimer — FinCalc Global' }
  };

  function getHashRoute() {
    try { const h = window.location.hash.replace(/^#/, ''); return ROUTES[h] ? h : '/'; }
    catch (e) { return '/'; }
  }
  function navigate(route, pushHash = true) {
    state.route = ROUTES[route] ? route : '/';
    if (pushHash) { try { window.location.hash = '#' + state.route; } catch (e) {} }
    renderApp(); closeDrawer(); window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function renderApp() {
    const def = ROUTES[state.route] || ROUTES['/'];
    document.title = def.title;
    document.getElementById('app').innerHTML = def.render();
    if (def.bind) def.bind();
    document.querySelectorAll('.nav-link[data-route]').forEach(a => a.classList.toggle('active', a.getAttribute('data-route') === state.route));
  }

  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const openBtn = document.getElementById('menuOpenBtn');
  function openDrawer() { drawer.classList.add('open'); backdrop.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); openBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawer.classList.remove('open'); backdrop.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); openBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  openBtn.addEventListener('click', openDrawer);
  document.getElementById('menuCloseBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  document.addEventListener('click', e => {
    const cl = e.target.closest('[data-switch-country]');
    if (cl) {
      e.preventDefault();
      const code = cl.getAttribute('data-switch-country');
      if (COUNTRIES[code]) { applyCountryDefaults(code); showToast(`Switched to ${COUNTRIES[code].flag} ${COUNTRIES[code].name}`); navigate(cl.getAttribute('href').replace(/^#/, '') || state.route); }
      return;
    }
    const lk = e.target.closest('[data-route]');
    if (lk) { e.preventDefault(); navigate(lk.getAttribute('data-route')); }
  });

  document.getElementById('countrySelect').addEventListener('change', e => {
    if (!COUNTRIES[e.target.value]) return;
    applyCountryDefaults(e.target.value); renderApp();
    showToast(`Switched to ${COUNTRIES[e.target.value].flag} ${COUNTRIES[e.target.value].name} (${COUNTRIES[e.target.value].currency})`);
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeIcon').innerHTML = state.theme === 'dark'
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  });

  window.addEventListener('hashchange', () => { const r = getHashRoute(); if (r !== state.route) { state.route = r; renderApp(); } });

  state.route = getHashRoute();
  renderApp();
})(window.FC);
