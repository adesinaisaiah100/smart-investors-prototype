/* ============================================================
   SMART INVESTORS — Interactive Mobile Prototype Controller
   Zero external runtime dependencies · Real user flows for all 18 tools
   ============================================================ */

(function () {
  'use strict';

  const DATA = window.SI_DATA;
  const STORAGE_KEY = 'smart_investors_demo_v1';

  // ---- Tool Definitions (Exact order & labels from Screenshot 1) ----
  const TOOLS = [
    { id: 'terminal',     label: 'Market\nTerminal',   sub: 'Live NGX Prices & Sectors',    icon: '<path d="M4 19h16"/><path d="M7 15V9"/><path d="M12 15V5"/><path d="M17 15v-4"/><rect x="5.5" y="9" width="3" height="4" rx="0.7"/><rect x="15.5" y="10" width="3" height="3" rx="0.7"/>' },
    { id: 'portfolio',    label: 'My Portfolio',       sub: 'Holdings & Allocation',        icon: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12.5h.01"/><path d="M6 6V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"/>' },
    { id: 'dividends',    label: 'Dividend\nTracker',  sub: 'Payouts & Yield Calendar',     icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h2v2H8zm5 0h3v2h-3z"/>' },
    { id: 'screener',     label: 'Stock\nScreener',    sub: 'Filter NGX by Metrics',        icon: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>' },
    { id: 'compare',      label: 'Compare\nStocks',    sub: 'Side-by-Side Ratios',          icon: '<line x1="4" y1="20" x2="4" y2="4"/><line x1="4" y1="20" x2="20" y2="20"/><line x1="8" y1="8" x2="17" y2="8"/><line x1="8" y1="13" x2="14" y2="13"/><line x1="8" y1="17" x2="19" y2="17"/>' },
    { id: 'ai-analyst',   label: 'AI Stock\nAnalyst',  sub: 'Educational Research Copilot', icon: '<path d="M12 4a4 4 0 0 0-4 4v1a3 3 0 0 0-2 5.2A3.5 3.5 0 0 0 9.5 20H12V4z"/><path d="M12 8h4m-4 4h6m-6 4h4"/><circle cx="18" cy="8" r="1.2"/><circle cx="20" cy="12" r="1.2"/><circle cx="18" cy="16" r="1.2"/>' },
    { id: 'fundamentals', label: 'Fundamentals',       sub: 'Earnings & Ratios',            icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="17" x2="9" y2="13"/><line x1="12" y1="17" x2="12" y2="11"/><line x1="15" y1="17" x2="15" y2="14"/>' },
    { id: 'insider',      label: 'Insider Trades',     sub: 'NGX Director Dealings',        icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'heatmap',      label: 'Market\nHeatmap',    sub: 'Sector Performance Map',       icon: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="12" x2="21" y2="12"/>' },
    { id: 'ipo',          label: 'IPO Tracker',        sub: 'Offers, Rights & FGN Bonds',   icon: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>' },
    { id: 'calculators',  label: 'Calculators',        sub: 'Compound, Dividend & Fees',    icon: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="14" y1="15" x2="16" y2="15"/><line x1="8" y1="19" x2="16" y2="19"/>' },
    { id: 'budget',       label: 'Budget\nPlanner',    sub: 'Monthly Naira Allocation',     icon: '<path d="M19 10c0-3.5-3.1-6-7-6S5 6.5 5 10c0 2.2 1.2 4.1 3 5.2V19h2v-2h4v2h2v-3.8c1.8-1.1 3-3 3-5.2z"/><circle cx="15" cy="9" r="1"/><path d="M19 10h2v2h-2"/>' },
    { id: 'goals',        label: 'Wealth Goals',       sub: 'Milestones & Targets',         icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>' },
    { id: 'news',         label: 'Market News',        sub: 'NGX & CBN Headlines',          icon: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>' },
    { id: 'watchlist',    label: 'Watchlist',          sub: 'Tracked Stocks & Alerts',      icon: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>' },
    { id: 'academy',      label: 'Academy',            sub: 'Structured Investing Courses', icon: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>' },
    { id: 'bookshop',     label: 'Bookshop',           sub: 'E-Books & Playbooks',          icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
    { id: 'consultation', label: 'Consultation',       sub: '1-on-1 Coaching & Partners',   icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M9 16l2 2 4-4"/>' }
  ];

  // ---- Persistent Application State ----
  function getDefaultState() {
    return {
      currentView: 'home',
      history: [],
      hideBalances: false,
      timeframe: '1Y',
      portfolio: JSON.parse(JSON.stringify(DATA.initialPortfolio)),
      watchlist: [...DATA.initialWatchlist],
      alerts: { MTNN: 280, ARADEL: 650 },
      goals: JSON.parse(JSON.stringify(DATA.initialGoals)),
      ipoReminders: ['FGN Savings Bond — Dec 2026 Series'],
      completedLessons: { c1: [0, 1, 2, 3], c2: [0, 1] },
      bookings: [],
      purchasedBooks: [],
      budget: { income: 1850000, needsPct: 45, wantsPct: 20, investPct: 35 },
      dripEnabled: true,
      terminalSector: 'All',
      terminalSort: 'marketCap',
      screener: { sector: 'All', maxPe: 25, minYield: 0 },
      compareA: 'GTCO',
      compareB: 'ZENITHBANK',
      fundamentalsTicker: 'GTCO',
      insiderFilter: 'All',
      newsCategory: 'All',
      calcTab: 'compound',
      calcCompound: { initial: 1000000, monthly: 150000, rate: 18, years: 10 },
      calcDividend: { monthlyIncome: 250000, yieldPct: 7.5 },
      calcFees: { side: 'buy', amount: 1000000, brokerPct: 1.35 },
      chatHistory: [
        {
          role: 'ai',
          text: 'Hello! I am your **Smart Investors Research Assistant**. Ask me about any NGX stock (e.g., GTCO, Zenith Bank, Dangote Cement, Presco, Seplat), compare two companies, or inspect your portfolio’s dividend breakdown.'
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(getDefaultState(), parsed);
    } catch (e) {
      return getDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore storage quota errors */ }
  }

  // ---- Formatting Helpers ----
  const fmtNaira = (n, compact = false) => {
    if (state.hideBalances && compact === 'mask') return '₦••••••••';
    const abs = Math.abs(n);
    const sign = n < 0 ? '-' : '';
    if (compact === true) {
      if (abs >= 1e12) return `${sign}₦${(abs / 1e12).toFixed(2)}T`;
      if (abs >= 1e9)  return `${sign}₦${(abs / 1e9).toFixed(2)}B`;
      if (abs >= 1e6)  return `${sign}₦${(abs / 1e6).toFixed(2)}M`;
      if (abs >= 1e3)  return `${sign}₦${(abs / 1e3).toFixed(1)}K`;
    }
    return `${sign}₦${Math.round(abs).toLocaleString('en-NG')}`;
  };

  const fmtPrice = (n) => `₦${Number(n).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const fmtPct = (n) => `${n >= 0 ? '+' : ''}${Number(n).toFixed(2)}%`;
  const getStock = (sym) => DATA.stocks.find(s => s.symbol === sym);

  function calcPortfolioMetrics() {
    let totalValue = 0;
    let totalCost = 0;
    let annualDividends = 0;
    const bySector = {};

    const items = state.portfolio.map(h => {
      const st = getStock(h.symbol);
      if (!st) return null;
      const value = h.shares * st.price;
      const cost = h.shares * h.avgCost;
      const gain = value - cost;
      const gainPct = cost > 0 ? (gain / cost) * 100 : 0;
      const divAnnual = h.shares * st.dividendPerShare;

      totalValue += value;
      totalCost += cost;
      annualDividends += divAnnual;
      bySector[st.sector] = (bySector[st.sector] || 0) + value;

      return { ...h, stock: st, value, cost, gain, gainPct, divAnnual };
    }).filter(Boolean);

    const totalGain = totalValue - totalCost;
    const totalGainPct = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;
    const divYield = totalValue > 0 ? (annualDividends / totalValue) * 100 : 0;

    return { items, totalValue, totalCost, totalGain, totalGainPct, annualDividends, divYield, bySector };
  }

  // ---- SVG Area Chart Builder (With animated draw + optional scrub points) ----
  function buildAreaChartSVG(points, strokeColor = '#5EF092', height = 98, interactiveId = '') {
    const w = 340;
    const h = height;
    const padY = 10;
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;

    const coords = points.map((p, i) => {
      const x = (i / (points.length - 1)) * w;
      const y = h - padY - ((p - min) / range) * (h - padY * 2);
      return [Number(x.toFixed(1)), Number(y.toFixed(1))];
    });

    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c[0]} ${c[1]}`).join(' ');
    const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;
    const gradId = 'g' + Math.random().toString(36).slice(2, 7);
    const last = coords[coords.length - 1];

    return `
      <svg ${interactiveId ? `id="${interactiveId}"` : ''} viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.38" />
            <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#${gradId})" />
        <path class="chart-line-anim" d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle class="chart-end-dot" cx="${last[0]}" cy="${last[1]}" r="3.6" fill="${strokeColor}" />
        <line class="chart-scrub-line hidden" x1="0" y1="4" x2="0" y2="${h}" stroke="rgba(236,253,245,0.35)" stroke-width="1.2" stroke-dasharray="3 3" />
        <circle class="chart-scrub-dot hidden" cx="0" cy="0" r="5" fill="${strokeColor}" stroke="#06110b" stroke-width="2" />
      </svg>
    `;
  }

  // ---- DOM References ----
  const appMain = document.getElementById('appMain');
  const menuBtn = document.getElementById('menuBtn');
  const backBtn = document.getElementById('backBtn');
  const brandLockup = document.getElementById('brandLockup');
  const pageLockup = document.getElementById('pageLockup');
  const pageTitle = document.getElementById('pageTitle');
  const pageSubtitle = document.getElementById('pageSubtitle');
  const privacyBtn = document.getElementById('privacyBtn');
  const notifBtn = document.getElementById('notifBtn');
  const sideDrawer = document.getElementById('sideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bottomSheet = document.getElementById('bottomSheet');
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const sheetDragZone = document.getElementById('sheetDragZone');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetSubtitle = document.getElementById('sheetSubtitle');
  const sheetBody = document.getElementById('sheetBody');
  const navSlider = document.getElementById('navSlider');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2500);
  }

  // ---- Navigation ----
  const TOP_TABS = ['home', 'terminal', 'portfolio', 'ai-analyst', 'tools'];

  function navigate(viewId, pushHistory = true) {
    if (pushHistory && state.currentView !== viewId) {
      state.history.push(state.currentView);
      if (state.history.length > 15) state.history.shift();
    }
    state.currentView = viewId;
    saveState();
    closeDrawer();
    renderHeader();
    renderBottomNav();
    renderCurrentView();
    appMain.scrollTop = 0;
  }

  function goBack() {
    const prev = state.history.pop() || 'home';
    navigate(prev, false);
  }

  function renderHeader() {
    const isHome = state.currentView === 'home';
    menuBtn.classList.toggle('hidden', !isHome);
    backBtn.classList.toggle('hidden', isHome);
    brandLockup.classList.toggle('hidden', !isHome);
    pageLockup.classList.toggle('hidden', isHome);

    if (!isHome) {
      if (state.currentView === 'tools') {
        pageTitle.textContent = 'My investment tools';
        pageSubtitle.textContent = 'All 18 NGX & Wealth Modules';
      } else {
        const t = TOOLS.find(x => x.id === state.currentView);
        pageTitle.textContent = t ? t.label.replace('\n', ' ') : 'Smart Investors';
        pageSubtitle.textContent = t ? t.sub : 'NGX Intelligence';
      }
    }

    const eyeIcon = document.getElementById('eyeIcon');
    eyeIcon.innerHTML = state.hideBalances
      ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>'
      : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }

  function renderBottomNav() {
    let activeIdx = 0;
    document.querySelectorAll('.nav-item').forEach(btn => {
      const tab = btn.dataset.tab;
      const isActive = state.currentView === tab || (tab === 'tools' && !TOP_TABS.includes(state.currentView));
      btn.classList.toggle('active', isActive);
      if (isActive) activeIdx = Number(btn.dataset.idx || 0);
    });
    if (navSlider) {
      navSlider.style.transform = `translateX(${activeIdx * 100}%)`;
    }
  }

  // ---- Smooth Animated Drawer & Spring Swipeable Bottom Sheet ----
  function openDrawer() {
    sideDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    sideDrawer.setAttribute('aria-hidden', 'false');
  }
  function closeDrawer() {
    sideDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    sideDrawer.setAttribute('aria-hidden', 'true');
  }
  function openSheet(title, subtitle, htmlContent) {
    sheetTitle.textContent = title;
    sheetSubtitle.textContent = subtitle || '';
    sheetBody.innerHTML = htmlContent;
    sheetBody.scrollTop = 0;
    bottomSheet.style.transform = '';
    bottomSheet.classList.remove('dragging');
    requestAnimationFrame(() => {
      bottomSheet.classList.add('open');
      sheetBackdrop.classList.add('open');
      bottomSheet.setAttribute('aria-hidden', 'false');
    });
  }
  function closeSheet() {
    bottomSheet.style.transform = '';
    bottomSheet.classList.remove('dragging');
    bottomSheet.classList.remove('open');
    sheetBackdrop.classList.remove('open');
    bottomSheet.setAttribute('aria-hidden', 'true');
  }

  // Swipe-Down Gesture on Bottom Sheet Handle
  (function initSheetSwipe() {
    if (!sheetDragZone) return;
    let startY = 0;
    let deltaY = 0;
    let isDragging = false;

    const onStart = (y) => {
      if (!bottomSheet.classList.contains('open')) return;
      isDragging = true;
      startY = y;
      deltaY = 0;
      bottomSheet.classList.add('dragging');
    };
    const onMove = (y) => {
      if (!isDragging) return;
      deltaY = Math.max(0, y - startY);
      bottomSheet.style.transform = `translateY(${deltaY}px)`;
    };
    const onEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      bottomSheet.classList.remove('dragging');
      if (deltaY > 85) {
        closeSheet();
      } else {
        bottomSheet.style.transform = '';
      }
    };

    sheetDragZone.addEventListener('pointerdown', (e) => {
      sheetDragZone.setPointerCapture(e.pointerId);
      onStart(e.clientY);
    });
    sheetDragZone.addEventListener('pointermove', (e) => onMove(e.clientY));
    sheetDragZone.addEventListener('pointerup', onEnd);
    sheetDragZone.addEventListener('pointercancel', onEnd);
  })();

  // ---- Shared Components ----
  function renderToolsGridHTML() {
    return `
      <div class="tools-grid">
        ${TOOLS.map(t => `
          <button type="button" class="tool-tile" data-open-tool="${t.id}" id="tool-${t.id}">
            <span class="tool-tile-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>
            </span>
            <span class="tool-tile-label">${t.label.replace('\n', '<br>')}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function renderStockRowHTML(st, extraRight = '') {
    const isPos = st.change >= 0;
    const isStarred = state.watchlist.includes(st.symbol);
    return `
      <button type="button" class="stock-row" data-stock-detail="${st.symbol}">
        <div class="stock-left">
          <div class="ticker-avatar">${st.symbol.slice(0, 4)}</div>
          <div class="stock-meta">
            <div class="stock-symbol">
              <span>${st.symbol}</span>
              ${isStarred ? '<span class="pos" title="In Watchlist">★</span>' : ''}
            </div>
            <div class="stock-name">${st.name}</div>
          </div>
        </div>
        <div class="stock-right">
          <div class="stock-price num">${fmtPrice(st.price)}</div>
          <div class="stock-chg num ${isPos ? 'pos' : 'neg'}">${fmtPct(st.change)}${extraRight}</div>
        </div>
      </button>
    `;
  }

  // ---- Stock Detail Sheet ----
  function openStockDetail(symbol) {
    const st = getStock(symbol);
    if (!st) return;
    const isPos = st.change >= 0;
    const isWatched = state.watchlist.includes(symbol);
    const holding = state.portfolio.find(h => h.symbol === symbol);

    const html = `
      <div class="row-between mb-8">
        <div>
          <div class="hero-value num" style="font-size:26px;margin-bottom:2px;">${fmtPrice(st.price)}</div>
          <div class="text-sm num ${isPos ? 'pos' : 'neg'}" style="font-weight:700;">${fmtPct(st.change)} today · ${st.sector}</div>
        </div>
        <span class="badge badge-pos">Yield ${st.dividendYield.toFixed(2)}%</span>
      </div>

      <div class="card-subtle" style="padding:10px;">
        <div style="height:86px;">${buildAreaChartSVG(st.history, isPos ? '#5CE68A' : '#F87171', 86)}</div>
        <div class="row-between text-xs subtle mt-8">
          <span>52W Low: ${fmtPrice(st.low52)}</span>
          <span>12-Month Trend</span>
          <span>52W High: ${fmtPrice(st.high52)}</span>
        </div>
      </div>

      <div class="metrics-grid">
        <div class="metric-box"><div class="metric-box-label">Market Cap</div><div class="metric-box-val num">₦${st.marketCapB >= 1000 ? (st.marketCapB / 1000).toFixed(2) + 'T' : st.marketCapB + 'B'}</div></div>
        <div class="metric-box"><div class="metric-box-label">P/E Ratio</div><div class="metric-box-val num">${st.pe.toFixed(1)}x</div></div>
        <div class="metric-box"><div class="metric-box-label">EPS (TTM)</div><div class="metric-box-val num">${fmtPrice(st.eps)}</div></div>
        <div class="metric-box"><div class="metric-box-label">Dividend / Share</div><div class="metric-box-val num pos">${fmtPrice(st.dividendPerShare)}</div></div>
        <div class="metric-box"><div class="metric-box-label">Return on Equity</div><div class="metric-box-val num">${st.roe.toFixed(1)}%</div></div>
        <div class="metric-box"><div class="metric-box-label">Next Div Payment</div><div class="metric-box-val">${st.nextDivPayDate}</div></div>
      </div>

      <p class="text-sm muted mb-12" style="line-height:1.55;">${st.summary}</p>

      ${holding ? `
        <div class="card-subtle row-between mb-12">
          <div>
            <div class="text-xs muted">Your Logged Position</div>
            <div class="text-sm num" style="font-weight:700;">${holding.shares.toLocaleString()} shares (${fmtNaira(holding.shares * st.price, 'mask')})</div>
          </div>
          <button type="button" class="section-action" id="sheetGoPort">Manage →</button>
        </div>
      ` : ''}

      <div class="btn-row mb-8">
        <button type="button" class="btn-primary" id="sheetLogHoldingBtn">+ Log to Portfolio</button>
        <button type="button" class="btn-secondary" id="sheetWatchBtn">${isWatched ? '★ Watching' : '☆ Watchlist'}</button>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" id="sheetAskAiBtn">Ask AI Analyst</button>
        <button type="button" class="btn-secondary" id="sheetFundBtn">Full Fundamentals</button>
      </div>
    `;

    openSheet(st.symbol, st.name, html);

    document.getElementById('sheetWatchBtn').onclick = () => {
      toggleWatchlist(symbol);
      openStockDetail(symbol);
    };
    document.getElementById('sheetLogHoldingBtn').onclick = () => openAddHoldingSheet(symbol);
    document.getElementById('sheetAskAiBtn').onclick = () => {
      closeSheet();
      navigate('ai-analyst');
      handleAiPrompt(`Analyze ${symbol} fundamentals, valuation, and dividend outlook`);
    };
    document.getElementById('sheetFundBtn').onclick = () => {
      state.fundamentalsTicker = symbol;
      closeSheet();
      navigate('fundamentals');
    };
    const gp = document.getElementById('sheetGoPort');
    if (gp) gp.onclick = () => { closeSheet(); navigate('portfolio'); };
  }

  function toggleWatchlist(symbol) {
    const idx = state.watchlist.indexOf(symbol);
    if (idx >= 0) {
      state.watchlist.splice(idx, 1);
      showToast(`Removed ${symbol} from Watchlist`);
    } else {
      state.watchlist.push(symbol);
      showToast(`Added ${symbol} to Watchlist ★`);
    }
    saveState();
    renderCurrentView();
  }

  // ---- Add Holding Sheet (Live Portfolio Recalculation) ----
  function openAddHoldingSheet(defaultSym = 'UBA') {
    const html = `
      <p class="text-sm muted mb-12">Log a Nigerian stock position to track its live value, unrealized gain/loss, and projected annual dividends across your dashboard.</p>
      <div class="field">
        <label for="addHoldSym">Select NGX Stock</label>
        <select id="addHoldSym" class="select">
          ${DATA.stocks.map(s => `<option value="${s.symbol}" ${s.symbol === defaultSym ? 'selected' : ''}>${s.symbol} — ${s.name} (${fmtPrice(s.price)})</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="addHoldShares">Number of Shares</label>
        <input id="addHoldShares" class="input num" type="number" min="1" step="100" value="10000" />
      </div>
      <div class="field">
        <label for="addHoldCost">Average Buy Price (₦)</label>
        <input id="addHoldCost" class="input num" type="number" min="0.1" step="0.5" value="${getStock(defaultSym).price}" />
      </div>
      <button type="button" class="btn-primary mt-8" id="confirmAddHoldBtn">Save Holding to Portfolio</button>
    `;
    openSheet('Log NGX Holding', 'Manual Portfolio Tracker', html);

    const symEl = document.getElementById('addHoldSym');
    const costEl = document.getElementById('addHoldCost');
    symEl.onchange = () => {
      const s = getStock(symEl.value);
      if (s) costEl.value = s.price;
    };

    document.getElementById('confirmAddHoldBtn').onclick = () => {
      const symbol = symEl.value;
      const shares = parseInt(document.getElementById('addHoldShares').value, 10);
      const avgCost = parseFloat(costEl.value);
      if (!shares || shares <= 0 || !avgCost || avgCost <= 0) {
        showToast('Enter valid shares and buy price');
        return;
      }
      const existing = state.portfolio.find(h => h.symbol === symbol);
      if (existing) {
        const totalShares = existing.shares + shares;
        existing.avgCost = ((existing.shares * existing.avgCost) + (shares * avgCost)) / totalShares;
        existing.shares = totalShares;
      } else {
        state.portfolio.push({ symbol, shares, avgCost });
      }
      saveState();
      closeSheet();
      showToast(`Logged ${shares.toLocaleString()} shares of ${symbol}`);
      renderCurrentView();
    };
  }

  // ---- Licensed Financial Partner Sheet (From Screenshot 2 Ad Banner) ----
  function openPartnerDirectorySheet() {
    const html = `
      <div class="ai-disclaimer" style="background:rgba(92,230,138,0.08);border-color:rgba(92,230,138,0.24);color:#c7f5d8;">
        <strong>Sponsored Partner Placement:</strong> Smart Investors is an independent analytics &amp; education platform. Trade execution is handled strictly by SEC-licensed Nigerian stockbrokers below.
      </div>
      <div class="stack-md">
        ${DATA.licensedPartners.map(p => `
          <div class="card-subtle">
            <div class="row-between mb-8">
              <strong style="font-size:14px;">${p.name}</strong>
              <span class="badge badge-pos">SEC Licensed</span>
            </div>
            <div class="text-xs muted mb-8">${p.license}</div>
            <div class="text-sm mb-8" style="color:#dcece2;">${p.perk}</div>
            <button type="button" class="btn-secondary btn-sm partner-ref-btn" data-partner="${p.name}">Open Partner Account ↗</button>
          </div>
        `).join('')}
      </div>
    `;
    openSheet('Financial Services Partners', 'Reserved for SEC-Licensed Institutions', html);
    document.querySelectorAll('.partner-ref-btn').forEach(btn => {
      btn.onclick = () => {
        closeSheet();
        showToast(`Referral preview: redirecting to ${btn.dataset.partner}`);
      };
    });
  }

  // ---- Notifications Sheet ----
  function openNotificationsSheet() {
    document.getElementById('notifDot').classList.add('hidden');
    const html = `
      <div class="stack-md">
        ${DATA.notifications.map(n => `
          <div class="card-subtle">
            <div class="row-between mb-8">
              <strong style="font-size:13.5px;">${n.title}</strong>
              <span class="text-xs subtle">${n.time}</span>
            </div>
            <p class="text-sm muted" style="line-height:1.45;">${n.body}</p>
          </div>
        `).join('')}
      </div>
    `;
    openSheet('Market Alerts', 'NGX Signals & Updates', html);
  }

  // ============================================================
  // VIEW RENDERERS
  // ============================================================

  function renderCurrentView() {
    const views = {
      'home': renderHomeView,
      'tools': renderToolsHubView,
      'terminal': renderTerminalView,
      'portfolio': renderPortfolioView,
      'dividends': renderDividendsView,
      'screener': renderScreenerView,
      'compare': renderCompareView,
      'ai-analyst': renderAiAnalystView,
      'fundamentals': renderFundamentalsView,
      'insider': renderInsiderView,
      'heatmap': renderHeatmapView,
      'ipo': renderIpoView,
      'calculators': renderCalculatorsView,
      'budget': renderBudgetView,
      'goals': renderGoalsView,
      'news': renderNewsView,
      'watchlist': renderWatchlistView,
      'academy': renderAcademyView,
      'bookshop': renderBookshopView,
      'consultation': renderConsultationView
    };
    const fn = views[state.currentView] || renderHomeView;
    appMain.innerHTML = `<div class="view-enter">${fn()}</div>`;
    bindCommonListeners();
    bindViewListeners();
  }

  // ---- 1. HOME VIEW (Matches Screenshot 2 + Scrollable Tools Grid) ----
  function renderHomeView() {
    const m = calcPortfolioMetrics();
    const tf = DATA.timeframeSeries[state.timeframe] || DATA.timeframeSeries['1Y'];

    // Scale timeframe curve proportionally if user added/removed holdings
    const scale = m.totalValue / 36000000;
    const scaledPoints = tf.points.map(p => p * (scale || 1));

    // For 1Y show exact live portfolio gain/loss; for other timeframes compute delta from series
    const displayGain = state.timeframe === '1Y'
      ? m.totalGain
      : m.totalValue - (m.totalValue / (1 + tf.pct / 100));
    const displayPct = state.timeframe === '1Y' ? m.totalGainPct : tf.pct;
    const isPos = displayGain >= 0;

    return `
      <!-- Search Bar -->
      <div class="search-wrap">
        <div class="search-box">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="search-input" id="globalSearchInput" placeholder="Search stocks, companies, news..." autocomplete="off" />
          <button type="button" class="search-clear hidden" id="globalSearchClear" aria-label="Clear search">×</button>
        </div>
        <div class="search-results-dropdown hidden" id="globalSearchDropdown"></div>
      </div>

      <!-- Total Portfolio Value Card (Matches Screenshot 2 + Glassmorphism) -->
      <section class="hero-card" aria-label="Portfolio summary">
        <div class="hero-label">
          <span>Total portfolio value</span>
          <span class="hero-badge">NGX Tracker</span>
        </div>
        <div class="hero-value num" id="heroLiveVal">${fmtNaira(m.totalValue, 'mask')}</div>
        <div class="hero-delta num ${isPos ? '' : 'neg'}">
          <span id="heroLiveDelta">${state.hideBalances ? '••••••' : `${isPos ? '+' : ''}${fmtNaira(displayGain)}`} (${fmtPct(displayPct)})</span>
          <span class="scrub-hint" id="heroScrubLabel">${state.timeframe} · Scrub chart</span>
        </div>
        <div class="hero-chart-box" id="heroChartBox" data-points="${scaledPoints.map(p => p.toFixed(4)).join(',')}" data-default-val="${fmtNaira(m.totalValue, 'mask')}" data-default-label="${state.timeframe} · Scrub chart">
          ${buildAreaChartSVG(scaledPoints, isPos ? '#5EF092' : '#FB7185', 98, 'heroChartSvg')}
        </div>
        <div class="tf-row">
          ${['1D', '1W', '1M', '6M', '1Y', 'ALL'].map(k => `
            <button type="button" class="tf-btn ${state.timeframe === k ? 'active' : ''}" data-tf="${k}">${k}</button>
          `).join('')}
        </div>
      </section>

      <!-- Dividend KPI Pair (Matches Screenshot 2) -->
      <section class="kpi-grid-2">
        <button type="button" class="kpi-card" data-open-tool="dividends">
          <div class="kpi-title">Projected<br>annual dividends</div>
          <div class="kpi-val num">${fmtNaira(m.annualDividends, 'mask')}</div>
        </button>
        <button type="button" class="kpi-card" data-open-tool="dividends">
          <div class="kpi-title">Dividend yield</div>
          <div class="kpi-val accent num">${m.divYield.toFixed(2)}%</div>
        </button>
      </section>

      <!-- Partner Ad Banner (Matches Screenshot 2) -->
      <button type="button" class="partner-ad-card" id="homePartnerAdBtn">
        <div class="ad-eyebrow">Advertisement · Sample placement</div>
        <div class="ad-row">
          <div class="ad-icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>
          </div>
          <div class="ad-text">
            <div class="ad-title">Financial services partner</div>
            <div class="ad-sub">Reserved for licensed financial institutions</div>
          </div>
          <svg class="ad-ext" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </div>
      </button>

      <!-- Nigerian Market Overview (Matches Screenshot 2) -->
      <div class="section-head">
        <h2 class="section-title">Nigerian market overview</h2>
        <button type="button" class="section-action" data-open-tool="terminal">Terminal →</button>
      </div>
      <section class="kpi-grid-2" style="margin-bottom:18px;">
        <button type="button" class="kpi-card" data-open-tool="terminal">
          <div class="kpi-title">NGX All-Share Index</div>
          <div class="kpi-val num" style="font-size:18px;">${DATA.marketOverview.asi.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</div>
          <div class="kpi-sub pos num">+${DATA.marketOverview.asiChange.toFixed(2)}%</div>
        </button>
        <button type="button" class="kpi-card" data-open-tool="heatmap">
          <div class="kpi-title">Market capitalisation</div>
          <div class="kpi-val num" style="font-size:18px;">₦${DATA.marketOverview.marketCapTrillion.toFixed(2)}T</div>
          <div class="kpi-sub pos num">+${DATA.marketOverview.marketCapChange.toFixed(2)}%</div>
        </button>
      </section>

      <!-- My Investment Tools Grid (Matches Screenshot 1 right below on scroll) -->
      <div class="section-head">
        <h2 class="section-title">My investment tools</h2>
        <span class="text-xs subtle">18 Modules</span>
      </div>
      ${renderToolsGridHTML()}
    `;
  }

  // ---- TOOLS HUB VIEW (Matches Screenshot 1 Dedicated Tab) ----
  function renderToolsHubView() {
    return `
      <div class="card-subtle row-between mb-12">
        <div>
          <div class="text-sm" style="font-weight:700;">Complete NGX Toolkit</div>
          <div class="text-xs muted">Tap any module below to explore its live flow</div>
        </div>
        <span class="badge badge-pos">18 Active</span>
      </div>
      ${renderToolsGridHTML()}
    `;
  }

  // ---- TOOL 1: MARKET TERMINAL ----
  function renderTerminalView() {
    const sectors = ['All', 'Banking', 'Industrial', 'Telecoms', 'Oil & Gas', 'Consumer Goods', 'Agriculture'];
    let list = DATA.stocks.filter(s => state.terminalSector === 'All' || s.sector === state.terminalSector);

    if (state.terminalSort === 'gainers') list = [...list].sort((a, b) => b.change - a.change);
    else if (state.terminalSort === 'losers') list = [...list].sort((a, b) => a.change - b.change);
    else if (state.terminalSort === 'yield') list = [...list].sort((a, b) => b.dividendYield - a.dividendYield);
    else list = [...list].sort((a, b) => b.marketCapB - a.marketCapB);

    return `
      <div class="card-subtle mb-12">
        <div class="row-between mb-8">
          <span class="text-xs muted">${DATA.marketOverview.sessionStatus}</span>
          <span class="badge badge-pos">${DATA.marketOverview.advancers} ↑ · ${DATA.marketOverview.decliners} ↓</span>
        </div>
        <div class="row-between">
          <div><div class="text-xs subtle">NGX ASI</div><strong class="num">${DATA.marketOverview.asi.toLocaleString()}</strong> <span class="pos text-xs">+1.24%</span></div>
          <div><div class="text-xs subtle">Volume</div><strong class="num">${DATA.marketOverview.volumeMillions}M</strong></div>
          <div><div class="text-xs subtle">Deals</div><strong class="num">${DATA.marketOverview.deals.toLocaleString()}</strong></div>
        </div>
      </div>

      <div class="pill-row">
        ${sectors.map(sec => `<button type="button" class="pill ${state.terminalSector === sec ? 'active' : ''}" data-term-sector="${sec}">${sec}</button>`).join('')}
      </div>

      <div class="row-between mb-12">
        <span class="text-xs muted">${list.length} NGX equities shown</span>
        <select id="terminalSortSel" class="select" style="width:auto;padding:6px 10px;font-size:12px;">
          <option value="marketCap" ${state.terminalSort === 'marketCap' ? 'selected' : ''}>Sort: Market Cap</option>
          <option value="gainers" ${state.terminalSort === 'gainers' ? 'selected' : ''}>Sort: Top Gainers</option>
          <option value="losers" ${state.terminalSort === 'losers' ? 'selected' : ''}>Sort: Top Losers</option>
          <option value="yield" ${state.terminalSort === 'yield' ? 'selected' : ''}>Sort: Dividend Yield</option>
        </select>
      </div>

      ${list.map(s => renderStockRowHTML(s, ` · Yld ${s.dividendYield.toFixed(1)}%`)).join('')}
    `;
  }

  // ---- TOOL 2: MY PORTFOLIO ----
  function renderPortfolioView() {
    const m = calcPortfolioMetrics();
    const isPos = m.totalGain >= 0;
    const sectors = Object.entries(m.bySector).sort((a, b) => b[1] - a[1]);

    return `
      <div class="hero-card">
        <div class="hero-label">
          <span>Portfolio net worth</span>
          <button type="button" class="hero-badge" id="portAddBtn">+ Log Holding</button>
        </div>
        <div class="hero-value num">${fmtNaira(m.totalValue, 'mask')}</div>
        <div class="hero-delta num ${isPos ? '' : 'neg'}">
          ${state.hideBalances ? '••••••' : `${isPos ? '+' : ''}${fmtNaira(m.totalGain)}`} (${fmtPct(m.totalGainPct)}) unrealized
        </div>
        <div class="row-between text-xs muted">
          <span>Cost Basis: ${fmtNaira(m.totalCost, 'mask')}</span>
          <span>${m.items.length} NGX Positions</span>
        </div>
      </div>

      <div class="card">
        <div class="row-between mb-8">
          <strong class="text-sm">Sector Exposure</strong>
          <button type="button" class="section-action" id="portImportBtn">CSV Import</button>
        </div>
        <div class="stack-sm">
          ${sectors.map(([sec, val]) => {
            const pct = m.totalValue > 0 ? (val / m.totalValue) * 100 : 0;
            return `
              <div>
                <div class="row-between text-xs mb-8" style="margin-bottom:4px;">
                  <span>${sec}</span>
                  <span class="num muted">${pct.toFixed(1)}% · ${fmtNaira(val, 'mask')}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct.toFixed(1)}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="section-head">
        <h3 class="section-title">Your Holdings</h3>
        <button type="button" class="section-action" id="portAddBtn2">+ Add Stock</button>
      </div>

      ${m.items.length === 0 ? `<div class="card text-sm muted">No holdings logged yet. Tap "+ Log Holding" to build your NGX portfolio.</div>` : m.items.map(it => `
        <div class="card" style="padding:12px;">
          <div class="row-between mb-8">
            <button type="button" class="stock-left" data-stock-detail="${it.symbol}" style="text-align:left;">
              <div class="ticker-avatar">${it.symbol.slice(0, 4)}</div>
              <div>
                <div class="stock-symbol">${it.symbol}</div>
                <div class="text-xs muted num">${it.shares.toLocaleString()} sh · Avg ${fmtPrice(it.avgCost)}</div>
              </div>
            </button>
            <div class="stock-right">
              <div class="stock-price num">${fmtNaira(it.value, 'mask')}</div>
              <div class="stock-chg num ${it.gain >= 0 ? 'pos' : 'neg'}">${fmtPct(it.gainPct)}</div>
            </div>
          </div>
          <div class="row-between text-xs subtle" style="border-top:1px solid var(--border-subtle);padding-top:8px;">
            <span>Est. Div: <strong class="pos num">${fmtNaira(it.divAnnual, 'mask')}/yr</strong></span>
            <button type="button" class="neg" data-remove-holding="${it.symbol}" style="font-size:11.5px;font-weight:600;">Remove</button>
          </div>
        </div>
      `).join('')}
    `;
  }

  // ---- TOOL 3: DIVIDEND TRACKER ----
  function renderDividendsView() {
    const m = calcPortfolioMetrics();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthTotals = Object.fromEntries(months.map(mo => [mo, 0]));
    m.items.forEach(it => {
      const mo = it.stock.nextDivMonth || 'May';
      monthTotals[mo] += it.divAnnual;
    });
    const maxMo = Math.max(...Object.values(monthTotals), 1);

    return `
      <div class="kpi-grid-2">
        <div class="card" style="margin-bottom:0;">
          <div class="text-xs muted mb-8">Annual Projected</div>
          <div class="kpi-val num pos">${fmtNaira(m.annualDividends, 'mask')}</div>
          <div class="text-xs subtle mt-8">~${fmtNaira(m.annualDividends / 12, 'mask')} / month</div>
        </div>
        <div class="card" style="margin-bottom:0;">
          <div class="text-xs muted mb-8">Portfolio Yield</div>
          <div class="kpi-val num">${m.divYield.toFixed(2)}%</div>
          <div class="text-xs subtle mt-8">Net of 10% WHT: ${(m.divYield * 0.9).toFixed(2)}%</div>
        </div>
      </div>

      <div class="card mt-12">
        <div class="row-between mb-8">
          <strong class="text-sm">Projected Monthly Payouts</strong>
          <button type="button" class="pill ${state.dripEnabled ? 'active' : ''}" id="dripToggleBtn" style="padding:4px 10px;font-size:11px;">
            DRIP Reinvest: ${state.dripEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
        <div class="bar-chart-row">
          ${months.map(mo => {
            const pct = Math.max((monthTotals[mo] / maxMo) * 85, monthTotals[mo] > 0 ? 12 : 4);
            return `
              <div class="bar-col" title="${mo}: ${fmtNaira(monthTotals[mo])}">
                <div class="bar-pillar" style="height:${pct}%;opacity:${monthTotals[mo] > 0 ? 1 : 0.22};"></div>
                <span class="bar-label">${mo[0]}</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="text-xs muted mt-8">
          ${state.dripEnabled ? `With DRIP ON, reinvesting dividends could grow annual payouts to <strong class="pos num">${fmtNaira(m.annualDividends * 1.38)}/yr</strong> in 5 years.` : 'Toggle DRIP ON to simulate dividend compounding.'}
        </div>
      </div>

      <div class="section-head"><h3 class="section-title">Upcoming Qualification Dates</h3></div>
      ${m.items.map(it => `
        <div class="card-subtle row-between">
          <div>
            <div style="font-size:13.5px;font-weight:700;">${it.symbol} <span class="badge badge-pos">${fmtPrice(it.stock.dividendPerShare)}/sh</span></div>
            <div class="text-xs muted mt-8" style="margin-top:4px;">Qualify: ${it.stock.nextDivQualDate} · Pay: ${it.stock.nextDivPayDate}</div>
          </div>
          <div class="stock-right">
            <div class="pos num" style="font-weight:800;font-size:13.5px;">${fmtNaira(it.divAnnual, 'mask')}</div>
            <div class="text-xs subtle">${it.stock.dividendYield.toFixed(2)}% yld</div>
          </div>
        </div>
      `).join('')}
    `;
  }

  // ---- TOOL 4: STOCK SCREENER ----
  function renderScreenerView() {
    const { sector, maxPe, minYield } = state.screener;
    const filtered = DATA.stocks.filter(s =>
      (sector === 'All' || s.sector === sector) &&
      s.pe <= maxPe &&
      s.dividendYield >= minYield
    );

    return `
      <div class="pill-row">
        <button type="button" class="pill" data-screen-preset="div">Dividend Kings (6%+)</button>
        <button type="button" class="pill" data-screen-preset="value">Undervalued Banks (P/E &lt; 5)</button>
        <button type="button" class="pill" data-screen-preset="all">Reset Filters</button>
      </div>

      <div class="card">
        <div class="field">
          <label for="scrSector">Sector</label>
          <select id="scrSector" class="select">
            ${['All', 'Banking', 'Industrial', 'Telecoms', 'Oil & Gas', 'Consumer Goods', 'Agriculture'].map(sec =>
              `<option value="${sec}" ${sector === sec ? 'selected' : ''}>${sec}</option>`
            ).join('')}
          </select>
        </div>
        <div class="field">
          <label><span>Max P/E Ratio</span><strong class="pos num">${maxPe}x</strong></label>
          <input type="range" id="scrMaxPe" min="3" max="30" step="1" value="${maxPe}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label><span>Minimum Dividend Yield</span><strong class="pos num">${minYield.toFixed(1)}%</strong></label>
          <input type="range" id="scrMinYield" min="0" max="10" step="0.5" value="${minYield}" />
        </div>
      </div>

      <div class="section-head">
        <h3 class="section-title">Matching NGX Stocks</h3>
        <span class="badge badge-pos">${filtered.length} found</span>
      </div>

      ${filtered.length === 0
        ? '<div class="card text-sm muted">No stocks match these strict filters. Try lowering minimum dividend yield or raising max P/E.</div>'
        : filtered.map(s => renderStockRowHTML(s, ` · P/E ${s.pe}x · Yld ${s.dividendYield.toFixed(1)}%`)).join('')}
    `;
  }

  // ---- TOOL 5: COMPARE STOCKS ----
  function renderCompareView() {
    const a = getStock(state.compareA) || DATA.stocks[0];
    const b = getStock(state.compareB) || DATA.stocks[1];
    const rows = [
      { label: 'Share Price', va: fmtPrice(a.price), vb: fmtPrice(b.price), win: '' },
      { label: 'Market Cap', va: `₦${a.marketCapB}B`, vb: `₦${b.marketCapB}B`, win: a.marketCapB >= b.marketCapB ? 'a' : 'b' },
      { label: 'P/E Ratio (Lower)', va: `${a.pe.toFixed(1)}x`, vb: `${b.pe.toFixed(1)}x`, win: a.pe <= b.pe ? 'a' : 'b' },
      { label: 'Dividend Yield', va: `${a.dividendYield.toFixed(2)}%`, vb: `${b.dividendYield.toFixed(2)}%`, win: a.dividendYield >= b.dividendYield ? 'a' : 'b' },
      { label: 'ROE', va: `${a.roe.toFixed(1)}%`, vb: `${b.roe.toFixed(1)}%`, win: a.roe >= b.roe ? 'a' : 'b' },
      { label: 'Revenue Growth', va: `+${a.revGrowth.toFixed(1)}%`, vb: `+${b.revGrowth.toFixed(1)}%`, win: a.revGrowth >= b.revGrowth ? 'a' : 'b' },
      { label: 'Debt / Equity (Lower)', va: `${a.debtToEquity.toFixed(2)}`, vb: `${b.debtToEquity.toFixed(2)}`, win: a.debtToEquity <= b.debtToEquity ? 'a' : 'b' }
    ];

    return `
      <div class="kpi-grid-2">
        <div class="field" style="margin-bottom:0;">
          <label for="cmpSelA">Stock A</label>
          <select id="cmpSelA" class="select">
            ${DATA.stocks.map(s => `<option value="${s.symbol}" ${s.symbol === a.symbol ? 'selected' : ''}>${s.symbol}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="margin-bottom:0;">
          <label for="cmpSelB">Stock B</label>
          <select id="cmpSelB" class="select">
            ${DATA.stocks.map(s => `<option value="${s.symbol}" ${s.symbol === b.symbol ? 'selected' : ''}>${s.symbol}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="card mt-12">
        <div class="compare-grid" style="padding-top:0;">
          <strong class="pos">${a.symbol}</strong>
          <span class="compare-metric">VS</span>
          <strong class="pos" style="text-align:right;">${b.symbol}</strong>
        </div>
        ${rows.map(r => `
          <div class="compare-grid">
            <span class="compare-val num ${r.win === 'a' ? 'win' : ''}">${r.va}</span>
            <span class="compare-metric">${r.label}</span>
            <span class="compare-val right num ${r.win === 'b' ? 'win' : ''}">${r.vb}</span>
          </div>
        `).join('')}
      </div>

      <button type="button" class="btn-primary" id="cmpAskAiBtn">Ask AI Analyst: ${a.symbol} vs ${b.symbol}</button>
    `;
  }

  // ---- TOOL 6: AI STOCK ANALYST ----
  function renderAiAnalystView() {
    const prompts = [
      'Compare GTCO vs ZENITHBANK for dividend income',
      'Analyze my portfolio sector concentration',
      'Deep dive on PRESCO fundamentals & valuation',
      'Explain NGX T+1 settlement & dividend dates'
    ];
    return `
      <div class="ai-disclaimer">
        <strong>Educational Research Only:</strong> AI Stock Analyst summarizes public NGX metrics and filings for educational purposes. It is <strong>not</strong> personalized investment advice or a SEC-licensed Robo-Adviser.
      </div>

      <div class="chat-feed" id="chatFeed">
        ${state.chatHistory.map(m => `
          <div class="chat-msg ${m.role}">${m.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</div>
        `).join('')}
      </div>

      <div class="chat-prompts">
        ${prompts.map(p => `<button type="button" class="prompt-chip" data-ai-prompt="${p}">${p}</button>`).join('')}
      </div>

      <form class="chat-composer" id="aiChatForm">
        <input type="text" id="aiChatInput" placeholder="Ask about any NGX stock or metric..." autocomplete="off" />
        <button type="submit" class="chat-send-btn">Ask</button>
      </form>
    `;
  }

  function generateAiResponse(q) {
    const lower = q.toLowerCase();
    const m = calcPortfolioMetrics();

    // Portfolio inquiry
    if (lower.includes('portfolio') || lower.includes('exposure') || lower.includes('concentration')) {
      const topSec = Object.entries(m.bySector).sort((a, b) => b[1] - a[1]);
      const breakdown = topSec.map(([sec, val]) => `• **${sec}:** ${((val / m.totalValue) * 100).toFixed(1)}% (${fmtNaira(val)})`).join('\n');
      return `**Portfolio Snapshot (${fmtNaira(m.totalValue)} across ${m.items.length} NGX positions):**\n${breakdown}\n\nYour projected annual dividend stream is **${fmtNaira(m.annualDividends)}** (**${m.divYield.toFixed(2)}%** yield). Banking represents your largest income engine, while Seplat and Presco provide inflation/USD hedging.\n\n*For personalized asset allocation advice, consider speaking with a SEC-licensed Investment Adviser.*`;
    }

    // T+1 or settlement
    if (lower.includes('t+1') || lower.includes('settlement') || lower.includes('qualification')) {
      return `**NGX Settlement & Dividends Explained:**\n• **T+1 Settlement:** Since June 2026, NGX equity trades settle one business day after execution through CSCS.\n• **Qualification Date:** To receive a declared dividend, you must hold the stock before the Register Closure / Ex-Dividend date.\n• **Withholding Tax (WHT):** Nigerian equity dividends carry a standard 10% WHT deducted automatically by registrars before e-dividend payout.`;
    }

    // Check mentioned stocks
    const mentioned = DATA.stocks.filter(s => lower.includes(s.symbol.toLowerCase()) || lower.includes(s.name.split(' ')[0].toLowerCase()));
    if (mentioned.length >= 2) {
      const [a, b] = mentioned;
      return `**Side-by-Side Research: ${a.symbol} vs ${b.symbol}**\n• **Price:** ${a.symbol} at ${fmtPrice(a.price)} vs ${b.symbol} at ${fmtPrice(b.price)}\n• **Valuation (P/E):** ${a.symbol} trades at **${a.pe}x** vs ${b.symbol} at **${b.pe}x**\n• **Dividend Yield:** ${a.symbol} offers **${a.dividendYield.toFixed(2)}%** vs ${b.symbol} at **${b.dividendYield.toFixed(2)}%**\n• **Profitability (ROE):** ${a.symbol} (${a.roe}%) vs ${b.symbol} (${b.roe}%)\n\n**Key Takeaway:** ${a.dividendYield > b.dividendYield ? a.symbol : b.symbol} currently delivers higher cash yield, while ${a.roe > b.roe ? a.symbol : b.symbol} shows stronger return on shareholder equity. Review their latest audited filings before making independent decisions.`;
    }

    if (mentioned.length === 1) {
      const s = mentioned[0];
      return `**${s.symbol} — ${s.name} (${s.sector})**\n• **Current Price:** ${fmtPrice(s.price)} (${fmtPct(s.change)} today)\n• **Valuation:** P/E **${s.pe}x** · P/B **${s.pb}x** · Market Cap **₦${s.marketCapB}B**\n• **Income Profile:** **${fmtPrice(s.dividendPerShare)}/share** (**${s.dividendYield.toFixed(2)}%** yield) · Next Est. Pay Date: ${s.nextDivPayDate}\n• **Quality:** ROE **${s.roe}%** · Rev Growth **+${s.revGrowth}%** · Debt/Equity **${s.debtToEquity}**\n\n**Overview:** ${s.summary}\n\n*Educational summary based on public metrics — not a buy/sell recommendation.*`;
    }

    return `I analyzed NGX market data for your query (**"${q}"**):\n• **Top Dividend Yields Today:** UBA (10.79%), ACCESSCORP (9.56%), ZENITHBANK (9.00%), GTCO (7.50%).\n• **Top Daily Movers:** PRESCO (+4.12%), SEPLAT (+3.40%), GTCO (+2.85%).\n\nTry mentioning any specific NGX ticker like **GTCO**, **DANGCEM**, **MTNN**, **SEPLAT**, or **PRESCO** for a detailed fundamental breakdown!`;
  }

  function handleAiPrompt(text) {
    const clean = text.trim();
    if (!clean) return;
    state.chatHistory.push({ role: 'user', text: clean });
    const reply = generateAiResponse(clean);
    state.chatHistory.push({ role: 'ai', text: reply });
    if (state.chatHistory.length > 16) state.chatHistory = state.chatHistory.slice(-16);
    saveState();
    renderCurrentView();
    setTimeout(() => { appMain.scrollTop = appMain.scrollHeight; }, 30);
  }

  // ---- TOOL 7: FUNDAMENTALS ----
  function renderFundamentalsView() {
    const s = getStock(state.fundamentalsTicker) || DATA.stocks[0];
    const years = ['2023', '2024', '2025', '2026E'];
    const maxRev = Math.max(...s.revenue4Y);

    return `
      <div class="field">
        <label for="fundTickerSel">Select NGX Company</label>
        <select id="fundTickerSel" class="select">
          ${DATA.stocks.map(st => `<option value="${st.symbol}" ${st.symbol === s.symbol ? 'selected' : ''}>${st.symbol} — ${st.name}</option>`).join('')}
        </select>
      </div>

      <div class="card">
        <div class="row-between mb-8">
          <div>
            <strong style="font-size:15px;">${s.symbol}</strong>
            <div class="text-xs muted">${s.sector} · ${fmtPrice(s.price)}</div>
          </div>
          <span class="badge badge-pos">ROE ${s.roe}%</span>
        </div>
        <p class="text-sm muted" style="line-height:1.5;">${s.summary}</p>
      </div>

      <div class="metrics-grid">
        <div class="metric-box"><div class="metric-box-label">P/E Ratio</div><div class="metric-box-val num">${s.pe}x</div></div>
        <div class="metric-box"><div class="metric-box-label">Price / Book</div><div class="metric-box-val num">${s.pb}x</div></div>
        <div class="metric-box"><div class="metric-box-label">EPS (TTM)</div><div class="metric-box-val num">${fmtPrice(s.eps)}</div></div>
        <div class="metric-box"><div class="metric-box-label">Debt / Equity</div><div class="metric-box-val num">${s.debtToEquity}</div></div>
        <div class="metric-box"><div class="metric-box-label">Rev Growth YoY</div><div class="metric-box-val num pos">+${s.revGrowth}%</div></div>
        <div class="metric-box"><div class="metric-box-label">Return on Assets</div><div class="metric-box-val num">${s.roa}%</div></div>
      </div>

      <div class="card">
        <strong class="text-sm">4-Year Revenue Trajectory (₦ Billions)</strong>
        <div class="bar-chart-row" style="height:120px;">
          ${s.revenue4Y.map((val, idx) => `
            <div class="bar-col">
              <span class="text-xs num muted">₦${val}B</span>
              <div class="bar-pillar" style="height:${Math.max((val / maxRev) * 78, 12)}%;max-width:36px;"></div>
              <span class="bar-label">${years[idx]}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ---- TOOL 8: INSIDER TRADES ----
  function renderInsiderView() {
    const list = DATA.insiderTrades.filter(t => state.insiderFilter === 'All' || t.type === state.insiderFilter);
    return `
      <div class="pill-row">
        ${['All', 'Buy', 'Sell'].map(f => `<button type="button" class="pill ${state.insiderFilter === f ? 'active' : ''}" data-insider-filter="${f}">${f === 'All' ? 'All Filings' : f + 's Only'}</button>`).join('')}
      </div>
      <div class="stack-md">
        ${list.map(t => `
          <div class="card" style="margin-bottom:0;">
            <div class="row-between mb-8">
              <button type="button" data-stock-detail="${t.symbol}" style="font-size:14px;font-weight:800;color:var(--text-primary);">${t.symbol} ↗</button>
              <span class="badge ${t.type === 'Buy' ? 'badge-pos' : 'badge-neg'}">Director ${t.type}</span>
            </div>
            <div class="text-sm" style="font-weight:600;">${t.person}</div>
            <div class="text-xs muted mt-8" style="margin-top:3px;">${t.note}</div>
            <div class="row-between text-xs mt-8" style="padding-top:8px;border-top:1px solid var(--border-subtle);">
              <span class="num">${t.shares.toLocaleString()} sh @ ${fmtPrice(t.price)}</span>
              <strong class="num ${t.type === 'Buy' ? 'pos' : 'neg'}">${fmtNaira(t.shares * t.price, true)} · ${t.date}</strong>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ---- TOOL 9: MARKET HEATMAP ----
  function renderHeatmapView() {
    const getColor = (chg) => {
      if (chg >= 2.5) return 'linear-gradient(145deg, #167942, #0f542e)';
      if (chg > 0)    return 'linear-gradient(145deg, #175432, #103a22)';
      if (chg <= -1)  return 'linear-gradient(145deg, #8b2626, #5f1818)';
      return 'linear-gradient(145deg, #6b2929, #491a1a)';
    };

    const sorted = [...DATA.stocks].sort((a, b) => b.marketCapB - a.marketCapB);
    return `
      <p class="text-xs muted mb-12">Sized by NGX market capitalization &amp; colored by daily performance. Tap any tile to inspect the stock.</p>
      <div class="heatmap-grid">
        ${sorted.map((s, idx) => `
          <button type="button" class="heat-tile ${idx < 2 ? 'span-2' : ''}" data-stock-detail="${s.symbol}" style="background:${getColor(s.change)};">
            <div>
              <div class="heat-ticker">${s.symbol}</div>
              <div class="heat-sector">${s.sector}</div>
            </div>
            <div class="heat-chg num">${fmtPct(s.change)}</div>
          </button>
        `).join('')}
      </div>
    `;
  }

  // ---- TOOL 10: IPO TRACKER ----
  function renderIpoView() {
    return `
      <p class="text-xs muted mb-12">Track Nigerian primary market offers, bank rights issues, commercial papers, and DMO FGN Savings Bonds.</p>
      <div class="stack-md">
        ${DATA.ipos.map(item => {
          const isReminded = state.ipoReminders.includes(item.name);
          const badgeClass = item.status === 'Open' ? 'badge-pos' : item.status === 'Upcoming' ? 'badge-amber' : 'badge-neutral';
          return `
            <div class="card" style="margin-bottom:0;">
              <div class="row-between mb-8">
                <span class="badge ${badgeClass}">${item.status}</span>
                <span class="text-xs muted">${item.type}</span>
              </div>
              <div style="font-size:14px;font-weight:700;margin-bottom:4px;">${item.name}</div>
              <p class="text-xs muted mb-8" style="line-height:1.45;">${item.summary}</p>
              <div class="metrics-grid" style="margin-bottom:10px;">
                <div class="metric-box"><div class="metric-box-label">Offer Price</div><div class="text-xs" style="font-weight:700;">${item.price}</div></div>
                <div class="metric-box"><div class="metric-box-label">Yield / Size</div><div class="text-xs pos" style="font-weight:700;">${item.yieldOrValuation}</div></div>
              </div>
              <div class="row-between">
                <span class="text-xs subtle">Closes: ${item.closingDate}</span>
                ${item.status !== 'Closed' ? `<button type="button" class="btn-secondary btn-sm" data-ipo-remind="${item.name}">${isReminded ? '✓ Reminder Set' : 'Set Reminder'}</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---- TOOL 11: CALCULATORS ----
  function renderCalculatorsView() {
    let body = '';
    if (state.calcTab === 'compound') {
      const c = state.calcCompound;
      const r = c.rate / 100 / 12;
      const n = c.years * 12;
      const fv = c.initial * Math.pow(1 + r, n) + c.monthly * ((Math.pow(1 + r, n) - 1) / r);
      const contributed = c.initial + (c.monthly * n);
      const earned = fv - contributed;
      body = `
        <div class="hero-card">
          <div class="hero-label"><span>Projected Future Value (${c.years} yrs)</span></div>
          <div class="hero-value num">${fmtNaira(fv)}</div>
          <div class="row-between text-xs muted mt-8">
            <span>Contributed: ${fmtNaira(contributed, true)}</span>
            <span class="pos">Growth: +${fmtNaira(earned, true)}</span>
          </div>
        </div>
        <div class="card">
          <div class="field"><label><span>Starting Capital</span><strong class="num">${fmtNaira(c.initial)}</strong></label><input type="range" id="ccInit" min="100000" max="20000000" step="100000" value="${c.initial}"></div>
          <div class="field"><label><span>Monthly Contribution</span><strong class="num">${fmtNaira(c.monthly)}</strong></label><input type="range" id="ccMo" min="10000" max="1500000" step="10000" value="${c.monthly}"></div>
          <div class="field"><label><span>Expected Annual Return</span><strong class="pos num">${c.rate}%</strong></label><input type="range" id="ccRate" min="6" max="35" step="1" value="${c.rate}"></div>
          <div class="field" style="margin-bottom:0;"><label><span>Horizon</span><strong class="num">${c.years} Years</strong></label><input type="range" id="ccYrs" min="1" max="30" step="1" value="${c.years}"></div>
        </div>
      `;
    } else if (state.calcTab === 'dividend') {
      const d = state.calcDividend;
      const annualNeed = d.monthlyIncome * 12;
      const capitalNeeded = annualNeed / (d.yieldPct / 100);
      body = `
        <div class="hero-card">
          <div class="hero-label"><span>Capital Needed for Dividend Goal</span></div>
          <div class="hero-value num">${fmtNaira(capitalNeeded)}</div>
          <div class="hero-delta">Generates ${fmtNaira(d.monthlyIncome)}/month (${fmtNaira(annualNeed)}/yr)</div>
        </div>
        <div class="card">
          <div class="field"><label><span>Target Monthly Dividend</span><strong class="pos num">${fmtNaira(d.monthlyIncome)}</strong></label><input type="range" id="cdInc" min="50000" max="2000000" step="25000" value="${d.monthlyIncome}"></div>
          <div class="field" style="margin-bottom:0;"><label><span>Average NGX Portfolio Yield</span><strong class="pos num">${d.yieldPct.toFixed(1)}%</strong></label><input type="range" id="cdYld" min="3" max="12" step="0.5" value="${d.yieldPct}"></div>
        </div>
      `;
    } else {
      const f = state.calcFees;
      const isBuy = f.side === 'buy';
      const secFee = isBuy ? f.amount * 0.003 : 0;
      const ngxFee = !isBuy ? f.amount * 0.003 : 0;
      const cscsFee = !isBuy ? f.amount * 0.003 : 0;
      const stampDuty = f.amount * 0.00075;
      const brokerFee = f.amount * (f.brokerPct / 100);
      const vat = (brokerFee + ngxFee + cscsFee) * 0.075;
      const totalFees = secFee + ngxFee + cscsFee + stampDuty + brokerFee + vat + 4;
      const netTotal = isBuy ? f.amount + totalFees : f.amount - totalFees;

      body = `
        <div class="hero-card">
          <div class="hero-label"><span>${isBuy ? 'Total Buy Cost (incl. Statutory Fees)' : 'Net Sell Proceeds'}</span></div>
          <div class="hero-value num">${fmtNaira(netTotal)}</div>
          <div class="hero-delta num">Total Fees: ${fmtNaira(totalFees)} (${((totalFees / f.amount) * 100).toFixed(2)}%)</div>
        </div>
        <div class="card">
          <div class="btn-row mb-12">
            <button type="button" class="${isBuy ? 'btn-primary' : 'btn-secondary'} btn-sm" style="flex:1;" data-fee-side="buy">Buy Order</button>
            <button type="button" class="${!isBuy ? 'btn-primary' : 'btn-secondary'} btn-sm" style="flex:1;" data-fee-side="sell">Sell Order</button>
          </div>
          <div class="field"><label><span>Trade Value (₦)</span><strong class="num">${fmtNaira(f.amount)}</strong></label><input type="range" id="cfAmt" min="50000" max="20000000" step="50000" value="${f.amount}"></div>
          <div class="stack-sm text-xs muted">
            <div class="row-between"><span>Broker Commission (${f.brokerPct}%)</span><span class="num">${fmtNaira(brokerFee)}</span></div>
            <div class="row-between"><span>SEC / NGX / CSCS Statutory</span><span class="num">${fmtNaira(secFee + ngxFee + cscsFee)}</span></div>
            <div class="row-between"><span>Stamp Duty + VAT + Trade Alert</span><span class="num">${fmtNaira(stampDuty + vat + 4)}</span></div>
          </div>
        </div>
      `;
    }

    return `
      <div class="pill-row">
        <button type="button" class="pill ${state.calcTab === 'compound' ? 'active' : ''}" data-calc-tab="compound">Compound Growth</button>
        <button type="button" class="pill ${state.calcTab === 'dividend' ? 'active' : ''}" data-calc-tab="dividend">Dividend Goal</button>
        <button type="button" class="pill ${state.calcTab === 'fees' ? 'active' : ''}" data-calc-tab="fees">NGX Trade Fees</button>
      </div>
      ${body}
    `;
  }

  // ---- TOOL 12: BUDGET PLANNER ----
  function renderBudgetView() {
    const b = state.budget;
    const needs = b.income * (b.needsPct / 100);
    const wants = b.income * (b.wantsPct / 100);
    const invest = b.income * (b.investPct / 100);

    return `
      <div class="hero-card">
        <div class="hero-label"><span>Monthly Investable Surplus</span></div>
        <div class="hero-value num pos">${fmtNaira(invest)}</div>
        <div class="text-xs muted">Annual investable capital: <strong class="pos num">${fmtNaira(invest * 12)}/yr</strong> (${b.investPct}% savings rate)</div>
      </div>

      <div class="card">
        <div class="field">
          <label><span>Monthly Net Income (₦)</span><strong class="num">${fmtNaira(b.income)}</strong></label>
          <input type="range" id="budIncome" min="150000" max="10000000" step="50000" value="${b.income}" />
        </div>
        <div class="field">
          <label><span>Essential Living Needs (${b.needsPct}%)</span><strong class="num">${fmtNaira(needs)}</strong></label>
          <input type="range" id="budNeeds" min="20" max="75" step="5" value="${b.needsPct}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label><span>Lifestyle &amp; Wants (${b.wantsPct}%)</span><strong class="num">${fmtNaira(wants)}</strong></label>
          <input type="range" id="budWants" min="5" max="50" step="5" value="${b.wantsPct}" />
        </div>
      </div>

      <div class="card-subtle">
        <div class="row-between text-xs mb-8"><span>Investments Allocation</span><strong class="pos num">${b.investPct}% · ${fmtNaira(invest)}</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${b.investPct}%"></div></div>
        <p class="text-xs muted mt-8">Tip: Channeling ${fmtNaira(invest)}/mo into 7%–9% NGX dividend equities builds ₦${Math.round((invest * 12) * 0.08).toLocaleString()}/yr in new passive cash flow every year.</p>
      </div>
    `;
  }

  // ---- TOOL 13: WEALTH GOALS ----
  function renderGoalsView() {
    return `
      <div class="row-between mb-12">
        <span class="text-xs muted">${state.goals.length} active financial milestones</span>
        <button type="button" class="btn-primary btn-sm" id="addGoalBtn">+ New Goal</button>
      </div>
      <div class="stack-md">
        ${state.goals.map(g => {
          const pct = Math.min(100, (g.current / g.target) * 100);
          return `
            <div class="card" style="margin-bottom:0;">
              <div class="row-between mb-8">
                <strong style="font-size:14px;">${g.title}</strong>
                <span class="badge badge-pos">${g.tag}</span>
              </div>
              <div class="row-between text-xs muted mb-8">
                <span class="num">${fmtNaira(g.current, 'mask')} of ${fmtNaira(g.target, 'mask')}</span>
                <strong class="pos num">${pct.toFixed(1)}%</strong>
              </div>
              <div class="progress-track mb-8"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="row-between text-xs subtle">
                <span>Target: ${g.deadline}</span>
                <span>Remaining: ${fmtNaira(Math.max(0, g.target - g.current), 'mask')}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---- TOOL 14: MARKET NEWS ----
  function renderNewsView() {
    const cats = ['All', 'NGX Market', 'Dividends', 'Macro & CBN', 'Energy'];
    const list = DATA.news.filter(n => state.newsCategory === 'All' || n.category === state.newsCategory);
    return `
      <div class="pill-row">
        ${cats.map(c => `<button type="button" class="pill ${state.newsCategory === c ? 'active' : ''}" data-news-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="stack-md">
        ${list.map(n => `
          <button type="button" class="card" style="margin-bottom:0;text-align:left;" data-news-open="${n.id}">
            <div class="row-between mb-8">
              <span class="badge badge-pos">${n.category}</span>
              <span class="text-xs subtle">${n.time}</span>
            </div>
            <div style="font-size:14px;font-weight:700;line-height:1.35;margin-bottom:6px;">${n.title}</div>
            <p class="text-xs muted" style="line-height:1.45;">${n.summary}</p>
          </button>
        `).join('')}
      </div>
    `;
  }

  // ---- TOOL 15: WATCHLIST ----
  function renderWatchlistView() {
    const watched = state.watchlist.map(getStock).filter(Boolean);
    return `
      <div class="row-between mb-12">
        <span class="text-xs muted">Tracking ${watched.length} NGX stocks</span>
        <button type="button" class="section-action" data-open-tool="terminal">+ Browse NGX</button>
      </div>
      ${watched.length === 0
        ? '<div class="card text-sm muted">Your watchlist is empty. Open any stock in the Market Terminal and tap ☆ Watchlist.</div>'
        : watched.map(s => {
            const hasAlert = !!state.alerts[s.symbol];
            return `
              <div class="card" style="padding:12px;">
                <div class="row-between mb-8">
                  <button type="button" class="stock-left" data-stock-detail="${s.symbol}" style="text-align:left;">
                    <div class="ticker-avatar">${s.symbol.slice(0, 4)}</div>
                    <div>
                      <div class="stock-symbol">${s.symbol}</div>
                      <div class="stock-name">${s.name}</div>
                    </div>
                  </button>
                  <div class="stock-right">
                    <div class="stock-price num">${fmtPrice(s.price)}</div>
                    <div class="stock-chg num ${s.change >= 0 ? 'pos' : 'neg'}">${fmtPct(s.change)}</div>
                  </div>
                </div>
                <div class="row-between text-xs" style="border-top:1px solid var(--border-subtle);padding-top:8px;">
                  <button type="button" class="${hasAlert ? 'pos' : 'muted'}" data-alert-toggle="${s.symbol}" style="font-weight:600;">
                    ${hasAlert ? `🔔 Alert @ ${fmtPrice(state.alerts[s.symbol])}` : '🔕 Set Price Alert'}
                  </button>
                  <button type="button" class="neg" data-unwatch="${s.symbol}" style="font-weight:600;">Remove</button>
                </div>
              </div>
            `;
          }).join('')}
    `;
  }

  // ---- TOOL 16: ACADEMY ----
  function renderAcademyView() {
    return `
      <p class="text-xs muted mb-12">Structured Nigerian capital-market courses designed to turn beginners into disciplined investors.</p>
      <div class="stack-md">
        ${DATA.courses.map(c => {
          const doneList = state.completedLessons[c.id] || [];
          const pct = Math.round((doneList.length / c.lessons.length) * 100);
          return `
            <div class="card" style="margin-bottom:0;">
              <div class="row-between mb-8">
                <span class="badge ${c.price === 'Free' ? 'badge-pos' : 'badge-amber'}">${c.price}</span>
                <span class="text-xs muted">${c.level} · ${c.duration}</span>
              </div>
              <div style="font-size:14.5px;font-weight:700;margin-bottom:8px;">${c.title}</div>
              <div class="row-between text-xs muted mb-8" style="margin-bottom:4px;">
                <span>${doneList.length}/${c.lessons.length} lessons completed</span>
                <strong class="pos num">${pct}%</strong>
              </div>
              <div class="progress-track mb-12"><div class="progress-fill" style="width:${pct}%"></div></div>
              <button type="button" class="btn-secondary btn-sm" data-course-open="${c.id}">Continue Learning →</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---- TOOL 17: BOOKSHOP ----
  function renderBookshopView() {
    return `
      <p class="text-xs muted mb-12">Curated e-books, playbooks, and Nigerian stock investing templates.</p>
      <div class="stack-md">
        ${DATA.books.map(b => {
          const owned = state.purchasedBooks.includes(b.id);
          return `
            <div class="card" style="margin-bottom:0;">
              <div class="row-between mb-8">
                <span class="badge badge-neutral">${b.format}</span>
                <span class="text-xs pos">★ ${b.rating}</span>
              </div>
              <div style="font-size:14.5px;font-weight:700;margin-bottom:3px;">${b.title}</div>
              <div class="text-xs muted mb-8">by ${b.author}</div>
              <p class="text-xs muted mb-12" style="line-height:1.45;">${b.desc}</p>
              <div class="row-between">
                <strong class="num" style="font-size:15px;">${fmtNaira(b.price)}</strong>
                <button type="button" class="${owned ? 'btn-secondary' : 'btn-primary'} btn-sm" data-buy-book="${b.id}">
                  ${owned ? '✓ Read E-Book' : 'Buy Now'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---- TOOL 18: CONSULTATION ----
  function renderConsultationView() {
    return `
      <div class="ai-disclaimer" style="background:rgba(92,230,138,0.08);border-color:rgba(92,230,138,0.22);color:#c7f5d8;">
        General financial literacy coaching is provided by Smart Investors educators. Regulated portfolio advisory sessions are routed directly to SEC-licensed partners.
      </div>
      ${state.bookings.length > 0 ? `
        <div class="card-subtle mb-12">
          <div class="text-xs pos" style="font-weight:700;margin-bottom:4px;">Your Confirmed Bookings (${state.bookings.length})</div>
          ${state.bookings.map(bk => `<div class="text-xs muted">• ${bk.coach} — ${bk.slot}</div>`).join('')}
        </div>
      ` : ''}
      <div class="stack-md">
        ${DATA.coaches.map(k => `
          <div class="card" style="margin-bottom:0;">
            <div class="row-between mb-8">
              <strong style="font-size:14.5px;">${k.name}</strong>
              <strong class="pos num">${fmtNaira(k.fee)}</strong>
            </div>
            <div class="text-xs muted">${k.role}</div>
            <div class="text-xs mt-8 mb-12" style="color:#dcece2;">Focus: ${k.specialty} · ${k.duration}</div>
            <div class="pill-row" style="margin-bottom:0;">
              ${k.slots.map(sl => `<button type="button" class="pill" data-book-coach="${k.id}" data-book-slot="${sl}">Book ${sl}</button>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ============================================================
  // EVENT BINDINGS
  // ============================================================

  function bindCommonListeners() {
    document.querySelectorAll('[data-open-tool]').forEach(el => {
      el.onclick = () => navigate(el.dataset.openTool);
    });
    document.querySelectorAll('[data-stock-detail]').forEach(el => {
      el.onclick = () => openStockDetail(el.dataset.stockDetail);
    });
  }

  function bindViewListeners() {
    // Home: Timeframe buttons, Interactive Chart Scrub, Partner Ad, Global Search
    document.querySelectorAll('[data-tf]').forEach(btn => {
      btn.onclick = () => {
        state.timeframe = btn.dataset.tf;
        saveState();
        renderCurrentView();
      };
    });

    const chartBox = document.getElementById('heroChartBox');
    if (chartBox) {
      const svg = document.getElementById('heroChartSvg');
      const liveVal = document.getElementById('heroLiveVal');
      const scrubLabel = document.getElementById('heroScrubLabel');
      const pts = (chartBox.dataset.points || '').split(',').map(Number);
      const scrubLine = svg ? svg.querySelector('.chart-scrub-line') : null;
      const scrubDot = svg ? svg.querySelector('.chart-scrub-dot') : null;
      const min = Math.min(...pts);
      const max = Math.max(...pts);
      const range = max - min || 1;
      const w = 340, h = 98, padY = 10;

      const updateScrub = (clientX) => {
        if (!svg || !pts.length) return;
        const rect = chartBox.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const idx = Math.round(ratio * (pts.length - 1));
        const valM = pts[idx];
        const x = (idx / (pts.length - 1)) * w;
        const y = h - padY - ((valM - min) / range) * (h - padY * 2);

        if (scrubLine && scrubDot) {
          scrubLine.setAttribute('x1', x.toFixed(1));
          scrubLine.setAttribute('x2', x.toFixed(1));
          scrubLine.classList.remove('hidden');
          scrubDot.setAttribute('cx', x.toFixed(1));
          scrubDot.setAttribute('cy', y.toFixed(1));
          scrubDot.classList.remove('hidden');
        }
        if (liveVal && !state.hideBalances) {
          liveVal.textContent = fmtNaira(valM * 1000000);
        }
        if (scrubLabel) {
          scrubLabel.textContent = `Point ${idx + 1}/${pts.length} · ${state.timeframe}`;
        }
      };

      const resetScrub = () => {
        if (scrubLine) scrubLine.classList.add('hidden');
        if (scrubDot) scrubDot.classList.add('hidden');
        if (liveVal) liveVal.textContent = chartBox.dataset.defaultVal;
        if (scrubLabel) scrubLabel.textContent = chartBox.dataset.defaultLabel;
      };

      chartBox.addEventListener('pointermove', (e) => updateScrub(e.clientX));
      chartBox.addEventListener('pointerdown', (e) => updateScrub(e.clientX));
      chartBox.addEventListener('pointerleave', resetScrub);
      chartBox.addEventListener('pointerup', resetScrub);
    }

    const partnerAdBtn = document.getElementById('homePartnerAdBtn');
    if (partnerAdBtn) partnerAdBtn.onclick = openPartnerDirectorySheet;

    const searchInput = document.getElementById('globalSearchInput');
    const searchDropdown = document.getElementById('globalSearchDropdown');
    const searchClear = document.getElementById('globalSearchClear');
    if (searchInput && searchDropdown) {
      searchInput.oninput = () => {
        const q = searchInput.value.trim().toLowerCase();
        searchClear.classList.toggle('hidden', !q);
        if (!q) {
          searchDropdown.classList.add('hidden');
          return;
        }
        const matchedStocks = DATA.stocks.filter(s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q)).slice(0, 5);
        const matchedTools = TOOLS.filter(t => t.label.toLowerCase().includes(q)).slice(0, 3);
        let html = '';
        matchedStocks.forEach(s => {
          html += `<button type="button" class="search-result-item" data-sr-stock="${s.symbol}">
            <div><strong class="text-sm">${s.symbol}</strong><div class="text-xs muted">${s.name}</div></div>
            <div class="text-right"><div class="text-sm num">${fmtPrice(s.price)}</div><div class="text-xs ${s.change >= 0 ? 'pos' : 'neg'}">${fmtPct(s.change)}</div></div>
          </button>`;
        });
        matchedTools.forEach(t => {
          html += `<button type="button" class="search-result-item" data-sr-tool="${t.id}">
            <div><strong class="text-sm">${t.label.replace('\n', ' ')}</strong><div class="text-xs muted">Investment Tool</div></div>
            <span class="badge badge-pos">Open →</span>
          </button>`;
        });
        if (!html) html = `<div class="text-xs muted" style="padding:10px;">No NGX stocks or tools found for "${searchInput.value}"</div>`;
        searchDropdown.innerHTML = html;
        searchDropdown.classList.remove('hidden');

        searchDropdown.querySelectorAll('[data-sr-stock]').forEach(b => {
          b.onclick = () => { searchDropdown.classList.add('hidden'); openStockDetail(b.dataset.srStock); };
        });
        searchDropdown.querySelectorAll('[data-sr-tool]').forEach(b => {
          b.onclick = () => { searchDropdown.classList.add('hidden'); navigate(b.dataset.srTool); };
        });
      };
      searchClear.onclick = () => {
        searchInput.value = '';
        searchClear.classList.add('hidden');
        searchDropdown.classList.add('hidden');
      };
    }

    // Terminal
    document.querySelectorAll('[data-term-sector]').forEach(b => {
      b.onclick = () => { state.terminalSector = b.dataset.termSector; renderCurrentView(); };
    });
    const sortSel = document.getElementById('terminalSortSel');
    if (sortSel) sortSel.onchange = () => { state.terminalSort = sortSel.value; renderCurrentView(); };

    // Portfolio
    const pAdd1 = document.getElementById('portAddBtn');
    const pAdd2 = document.getElementById('portAddBtn2');
    if (pAdd1) pAdd1.onclick = () => openAddHoldingSheet();
    if (pAdd2) pAdd2.onclick = () => openAddHoldingSheet();
    const pImp = document.getElementById('portImportBtn');
    if (pImp) pImp.onclick = () => openSheet('CSV & Broker Statement Import', 'Phase 1 Feature Preview', `
      <p class="text-sm muted mb-12" style="line-height:1.5;">Upload your CSCS or Nigerian stockbroker contract note (CSV / PDF) to auto-populate holdings and historical cost basis without sharing trading passwords.</p>
      <button type="button" class="btn-primary" id="simCsvBtn">Simulate Importing 25,000 UBA Shares</button>
    `);
    const simCsv = document.getElementById('simCsvBtn');
    if (simCsv) simCsv.onclick = () => {
      const ex = state.portfolio.find(h => h.symbol === 'UBA');
      if (ex) ex.shares += 25000; else state.portfolio.push({ symbol: 'UBA', shares: 25000, avgCost: 39.50 });
      saveState(); closeSheet(); showToast('Imported 25,000 UBA shares from sample CSV'); renderCurrentView();
    };
    document.querySelectorAll('[data-remove-holding]').forEach(b => {
      b.onclick = () => {
        const sym = b.dataset.removeHolding;
        state.portfolio = state.portfolio.filter(h => h.symbol !== sym);
        saveState();
        showToast(`Removed ${sym} from Portfolio`);
        renderCurrentView();
      };
    });

    // Dividends DRIP
    const dripBtn = document.getElementById('dripToggleBtn');
    if (dripBtn) dripBtn.onclick = () => { state.dripEnabled = !state.dripEnabled; saveState(); renderCurrentView(); };

    // Screener
    document.querySelectorAll('[data-screen-preset]').forEach(b => {
      b.onclick = () => {
        const p = b.dataset.screenPreset;
        if (p === 'div') state.screener = { sector: 'All', maxPe: 25, minYield: 6 };
        else if (p === 'value') state.screener = { sector: 'Banking', maxPe: 5, minYield: 5 };
        else state.screener = { sector: 'All', maxPe: 25, minYield: 0 };
        renderCurrentView();
      };
    });
    const scrSec = document.getElementById('scrSector');
    const scrPe = document.getElementById('scrMaxPe');
    const scrYld = document.getElementById('scrMinYield');
    if (scrSec) scrSec.onchange = () => { state.screener.sector = scrSec.value; renderCurrentView(); };
    if (scrPe) scrPe.oninput = () => { state.screener.maxPe = Number(scrPe.value); renderCurrentView(); };
    if (scrYld) scrYld.oninput = () => { state.screener.minYield = Number(scrYld.value); renderCurrentView(); };

    // Compare
    const cmpA = document.getElementById('cmpSelA');
    const cmpB = document.getElementById('cmpSelB');
    if (cmpA) cmpA.onchange = () => { state.compareA = cmpA.value; renderCurrentView(); };
    if (cmpB) cmpB.onchange = () => { state.compareB = cmpB.value; renderCurrentView(); };
    const cmpAi = document.getElementById('cmpAskAiBtn');
    if (cmpAi) cmpAi.onclick = () => { navigate('ai-analyst'); handleAiPrompt(`Compare ${state.compareA} vs ${state.compareB}`); };

    // AI Analyst
    document.querySelectorAll('[data-ai-prompt]').forEach(b => {
      b.onclick = () => handleAiPrompt(b.dataset.aiPrompt);
    });
    const aiForm = document.getElementById('aiChatForm');
    if (aiForm) {
      aiForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById('aiChatInput');
        handleAiPrompt(inp.value);
      };
    }

    // Fundamentals
    const fundSel = document.getElementById('fundTickerSel');
    if (fundSel) fundSel.onchange = () => { state.fundamentalsTicker = fundSel.value; renderCurrentView(); };

    // Insider
    document.querySelectorAll('[data-insider-filter]').forEach(b => {
      b.onclick = () => { state.insiderFilter = b.dataset.insiderFilter; renderCurrentView(); };
    });

    // IPO reminders
    document.querySelectorAll('[data-ipo-remind]').forEach(b => {
      b.onclick = () => {
        const name = b.dataset.ipoRemind;
        const idx = state.ipoReminders.indexOf(name);
        if (idx >= 0) { state.ipoReminders.splice(idx, 1); showToast('Reminder removed'); }
        else { state.ipoReminders.push(name); showToast('Reminder saved for offer closing date'); }
        saveState();
        renderCurrentView();
      };
    });

    // Calculators
    document.querySelectorAll('[data-calc-tab]').forEach(b => {
      b.onclick = () => { state.calcTab = b.dataset.calcTab; renderCurrentView(); };
    });
    const ccInit = document.getElementById('ccInit');
    if (ccInit) {
      ccInit.oninput = () => { state.calcCompound.initial = Number(ccInit.value); renderCurrentView(); };
      document.getElementById('ccMo').oninput = (e) => { state.calcCompound.monthly = Number(e.target.value); renderCurrentView(); };
      document.getElementById('ccRate').oninput = (e) => { state.calcCompound.rate = Number(e.target.value); renderCurrentView(); };
      document.getElementById('ccYrs').oninput = (e) => { state.calcCompound.years = Number(e.target.value); renderCurrentView(); };
    }
    const cdInc = document.getElementById('cdInc');
    if (cdInc) {
      cdInc.oninput = () => { state.calcDividend.monthlyIncome = Number(cdInc.value); renderCurrentView(); };
      document.getElementById('cdYld').oninput = (e) => { state.calcDividend.yieldPct = Number(e.target.value); renderCurrentView(); };
    }
    document.querySelectorAll('[data-fee-side]').forEach(b => {
      b.onclick = () => { state.calcFees.side = b.dataset.feeSide; renderCurrentView(); };
    });
    const cfAmt = document.getElementById('cfAmt');
    if (cfAmt) cfAmt.oninput = () => { state.calcFees.amount = Number(cfAmt.value); renderCurrentView(); };

    // Budget
    const budInc = document.getElementById('budIncome');
    if (budInc) {
      budInc.oninput = () => { state.budget.income = Number(budInc.value); saveState(); renderCurrentView(); };
      document.getElementById('budNeeds').oninput = (e) => {
        const val = Number(e.target.value);
        state.budget.needsPct = val;
        if (state.budget.needsPct + state.budget.wantsPct > 95) state.budget.wantsPct = Math.max(5, 95 - val);
        state.budget.investPct = Math.max(5, 100 - state.budget.needsPct - state.budget.wantsPct);
        saveState(); renderCurrentView();
      };
      document.getElementById('budWants').oninput = (e) => {
        const val = Number(e.target.value);
        state.budget.wantsPct = val;
        if (state.budget.needsPct + state.budget.wantsPct > 95) state.budget.needsPct = Math.max(20, 95 - val);
        state.budget.investPct = Math.max(5, 100 - state.budget.needsPct - state.budget.wantsPct);
        saveState(); renderCurrentView();
      };
    }

    // Wealth Goals
    const addGoalBtn = document.getElementById('addGoalBtn');
    if (addGoalBtn) {
      addGoalBtn.onclick = () => {
        openSheet('Create Wealth Goal', 'Track Your Target Milestone', `
          <div class="field"><label for="ngTitle">Goal Name</label><input id="ngTitle" class="input" placeholder="e.g. Lagos Rental Downpayment" value="Children's Education Fund"></div>
          <div class="field"><label for="ngTarget">Target Amount (₦)</label><input id="ngTarget" class="input num" type="number" value="15000000"></div>
          <div class="field"><label for="ngCurr">Current Saved (₦)</label><input id="ngCurr" class="input num" type="number" value="3500000"></div>
          <div class="field"><label for="ngDate">Target Year</label><input id="ngDate" class="input" value="Dec 2029"></div>
          <button type="button" class="btn-primary mt-8" id="saveNewGoalBtn">Add Wealth Goal</button>
        `);
        document.getElementById('saveNewGoalBtn').onclick = () => {
          const title = document.getElementById('ngTitle').value.trim();
          const target = Number(document.getElementById('ngTarget').value);
          const current = Number(document.getElementById('ngCurr').value);
          const deadline = document.getElementById('ngDate').value.trim() || 'Dec 2028';
          if (!title || !target) return showToast('Enter a goal title and target');
          state.goals.unshift({ id: 'g' + Date.now(), title, target, current: current || 0, deadline, tag: 'Custom' });
          saveState(); closeSheet(); showToast('New wealth goal added!'); renderCurrentView();
        };
      };
    }

    // News
    document.querySelectorAll('[data-news-cat]').forEach(b => {
      b.onclick = () => { state.newsCategory = b.dataset.newsCat; renderCurrentView(); };
    });
    document.querySelectorAll('[data-news-open]').forEach(b => {
      b.onclick = () => {
        const n = DATA.news.find(x => x.id === b.dataset.newsOpen);
        if (!n) return;
        openSheet(n.category, `${n.time} · Smart Investors Newsroom`, `
          <h3 style="font-size:16px;line-height:1.35;margin-bottom:12px;">${n.title}</h3>
          <p class="text-sm muted" style="line-height:1.65;white-space:pre-line;">${n.body}</p>
        `);
      };
    });

    // Watchlist alerts & remove
    document.querySelectorAll('[data-unwatch]').forEach(b => {
      b.onclick = () => toggleWatchlist(b.dataset.unwatch);
    });
    document.querySelectorAll('[data-alert-toggle]').forEach(b => {
      b.onclick = () => {
        const sym = b.dataset.alertToggle;
        if (state.alerts[sym]) {
          delete state.alerts[sym];
          showToast(`Price alert cleared for ${sym}`);
        } else {
          const st = getStock(sym);
          state.alerts[sym] = +(st.price * 0.95).toFixed(2);
          showToast(`Alert set: notify if ${sym} dips to ${fmtPrice(state.alerts[sym])}`);
        }
        saveState();
        renderCurrentView();
      };
    });

    // Academy courses
    document.querySelectorAll('[data-course-open]').forEach(b => {
      b.onclick = () => {
        const c = DATA.courses.find(x => x.id === b.dataset.courseOpen);
        if (!c) return;
        const renderLessons = () => {
          const done = state.completedLessons[c.id] || [];
          openSheet(c.title, `${c.level} · Tap a lesson to mark complete`, `
            <div class="stack-sm">
              ${c.lessons.map((les, idx) => {
                const isDone = done.includes(idx);
                return `
                  <button type="button" class="card-subtle row-between" data-toggle-lesson="${idx}" style="text-align:left;">
                    <span class="text-sm" style="color:${isDone ? 'var(--emerald-bright)' : 'var(--text-primary)'};">${idx + 1}. ${les}</span>
                    <span class="badge ${isDone ? 'badge-pos' : 'badge-neutral'}">${isDone ? 'Done ✓' : 'Start'}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `);
          document.querySelectorAll('[data-toggle-lesson]').forEach(lb => {
            lb.onclick = () => {
              const i = Number(lb.dataset.toggleLesson);
              const arr = state.completedLessons[c.id] || [];
              if (arr.includes(i)) state.completedLessons[c.id] = arr.filter(x => x !== i);
              else state.completedLessons[c.id] = [...arr, i];
              saveState();
              renderCurrentView();
              renderLessons();
            };
          });
        };
        renderLessons();
      };
    });

    // Bookshop
    document.querySelectorAll('[data-buy-book]').forEach(b => {
      b.onclick = () => {
        const book = DATA.books.find(x => x.id === b.dataset.buyBook);
        if (!book) return;
        if (state.purchasedBooks.includes(book.id)) {
          openSheet(book.title, 'Digital Reader Preview', `
            <p class="text-sm muted mb-12" style="line-height:1.6;"><strong>Chapter 1: Building Stability in Nigerian Markets</strong><br><br>Successful long-term investing on the NGX is built on three pillars: consistent capital allocation, disciplined focus on cash-generating businesses, and reinvesting dividends across market cycles.</p>
            <button type="button" class="btn-secondary" id="closeReaderBtn">Close Preview</button>
          `);
          document.getElementById('closeReaderBtn').onclick = closeSheet;
          return;
        }
        openSheet('Checkout Preview', `${book.title} · ${fmtNaira(book.price)}`, `
          <div class="card-subtle mb-12">
            <div class="row-between text-sm"><span>${book.title}</span><strong class="num">${fmtNaira(book.price)}</strong></div>
            <div class="text-xs muted mt-8">Instant PDF + EPUB delivery via Paystack / Card</div>
          </div>
          <button type="button" class="btn-primary" id="confirmBookPay">Simulate Paystack Payment (${fmtNaira(book.price)})</button>
        `);
        document.getElementById('confirmBookPay').onclick = () => {
          state.purchasedBooks.push(book.id);
          saveState();
          closeSheet();
          showToast(`Unlocked "${book.title}"!`);
          renderCurrentView();
        };
      };
    });

    // Consultation
    document.querySelectorAll('[data-book-coach]').forEach(b => {
      b.onclick = () => {
        const coach = DATA.coaches.find(k => k.id === b.dataset.bookCoach);
        const slot = b.dataset.bookSlot;
        openSheet('Confirm Session', `${coach.name} · ${slot}`, `
          <div class="card-subtle mb-12">
            <div class="text-sm" style="font-weight:700;">${coach.specialty}</div>
            <div class="text-xs muted mt-8">${coach.duration} · Fee: <strong class="pos num">${fmtNaira(coach.fee)}</strong></div>
          </div>
          <div class="field"><label for="bkNote">What would you like to discuss?</label><input id="bkNote" class="input" value="Reviewing my NGX dividend portfolio strategy"></div>
          <button type="button" class="btn-primary mt-8" id="confirmBookingBtn">Confirm Booking (Demo)</button>
        `);
        document.getElementById('confirmBookingBtn').onclick = () => {
          state.bookings.push({ coach: coach.name, slot });
          saveState();
          closeSheet();
          showToast(`Session confirmed with ${coach.name} (${slot})`);
          renderCurrentView();
        };
      };
    });
  }

  // ---- Global Shell Controls ----
  menuBtn.onclick = openDrawer;
  backBtn.onclick = goBack;
  document.getElementById('closeDrawerBtn').onclick = closeDrawer;
  drawerBackdrop.onclick = closeDrawer;
  document.getElementById('closeSheetBtn').onclick = closeSheet;
  sheetBackdrop.onclick = closeSheet;
  notifBtn.onclick = openNotificationsSheet;

  privacyBtn.onclick = () => {
    state.hideBalances = !state.hideBalances;
    saveState();
    renderHeader();
    renderCurrentView();
    showToast(state.hideBalances ? 'Balances hidden' : 'Balances visible');
  };

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.tab);
  });

  document.querySelectorAll('.drawer-link[data-nav]').forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.nav);
  });

  document.getElementById('drawerPartnerBtn').onclick = () => {
    closeDrawer();
    openPartnerDirectorySheet();
  };

  function resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    state = getDefaultState();
    closeDrawer();
    renderHeader();
    renderBottomNav();
    renderCurrentView();
    showToast('Demo data reset to initial ₦36,000,000 state');
  }

  document.getElementById('drawerResetBtn').onclick = resetDemo;
  const desktopReset = document.getElementById('resetDemoBtn');
  if (desktopReset) desktopReset.onclick = resetDemo;

  // Initial Render
  renderHeader();
  renderBottomNav();
  renderCurrentView();
})();
