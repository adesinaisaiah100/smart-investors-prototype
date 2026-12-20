/* ============================================================
   SMART INVESTORS — Simulated NGX Market & Product Dataset
   All numbers are realistic Nigerian Exchange (NGX) demo data
   calibrated so initial portfolio = ₦36,000,000 (+₦4,500,000 / +14.29%)
   and projected annual dividends = ₦2,160,000 (6.00% yield)
   ============================================================ */

window.SI_DATA = {
  marketOverview: {
    asi: 152480.20,
    asiChange: 1.24,
    marketCapTrillion: 98.40,
    marketCapChange: 0.82,
    volumeMillions: 642.8,
    deals: 14820,
    advancers: 41,
    decliners: 18,
    unchanged: 87,
    sessionStatus: 'NGX Session · Simulated 30-Min Delayed Feed'
  },

  stocks: [
    {
      symbol: 'GTCO',
      name: 'Guaranty Trust Holding Co. Plc',
      sector: 'Banking',
      price: 100.00,
      change: 2.85,
      marketCapB: 3420,
      pe: 3.9,
      pb: 1.18,
      eps: 25.64,
      roe: 34.2,
      roa: 5.8,
      dividendPerShare: 7.50,
      dividendYield: 7.50,
      revGrowth: 48.2,
      debtToEquity: 0.31,
      high52: 112.50,
      low52: 52.00,
      nextDivMonth: 'Apr',
      nextDivQualDate: '14 Apr 2027',
      nextDivPayDate: '29 Apr 2027',
      history: [72, 75, 74, 80, 84, 82, 88, 91, 95, 93, 97, 100],
      revenue4Y: [539, 1186, 1740, 2190],
      netIncome4Y: [169, 539, 912, 1085],
      summary: 'Tier-1 pan-African banking group with industry-leading cost-to-income efficiency, strong non-interest revenue, and consistent twice-yearly Naira dividends.'
    },
    {
      symbol: 'ZENITHBANK',
      name: 'Zenith Bank Plc',
      sector: 'Banking',
      price: 75.00,
      change: 1.92,
      marketCapB: 3110,
      pe: 3.6,
      pb: 0.94,
      eps: 20.83,
      roe: 31.4,
      roa: 4.9,
      dividendPerShare: 6.75,
      dividendYield: 9.00,
      revGrowth: 52.1,
      debtToEquity: 0.42,
      high52: 81.40,
      low52: 41.20,
      nextDivMonth: 'May',
      nextDivQualDate: '04 May 2027',
      nextDivPayDate: '18 May 2027',
      history: [55, 58, 57, 61, 64, 63, 66, 68, 70, 72, 73.5, 75],
      revenue4Y: [945, 2131, 3190, 3840],
      netIncome4Y: [223, 676, 985, 1140],
      summary: 'Nigeria’s largest corporate-focused Tier-1 lender by Tier-1 capital, favored by income investors for its reliable ~9% dividend yield and completed recapitalization.'
    },
    {
      symbol: 'DANGCEM',
      name: 'Dangote Cement Plc',
      sector: 'Industrial',
      price: 600.00,
      change: 1.15,
      marketCapB: 10224,
      pe: 14.8,
      pb: 4.20,
      eps: 40.54,
      roe: 29.8,
      roa: 12.1,
      dividendPerShare: 30.00,
      dividendYield: 5.00,
      revGrowth: 36.5,
      debtToEquity: 0.68,
      high52: 685.00,
      low52: 440.00,
      nextDivMonth: 'Jun',
      nextDivQualDate: '19 May 2027',
      nextDivPayDate: '05 Jun 2027',
      history: [490, 505, 515, 510, 535, 550, 545, 570, 582, 588, 593, 600],
      revenue4Y: [1618, 2208, 3580, 4410],
      netIncome4Y: [382, 455, 560, 690],
      summary: 'Sub-Saharan Africa’s dominant cement producer operating across 10 countries with strong pricing power and multi-decade infrastructure demand tailwinds.'
    },
    {
      symbol: 'MTNN',
      name: 'MTN Nigeria Communications Plc',
      sector: 'Telecoms',
      price: 300.00,
      change: -0.82,
      marketCapB: 6298,
      pe: 16.4,
      pb: 6.10,
      eps: 18.29,
      roe: 38.5,
      roa: 9.4,
      dividendPerShare: 9.00,
      dividendYield: 3.00,
      revGrowth: 34.8,
      debtToEquity: 1.45,
      high52: 332.00,
      low52: 195.00,
      nextDivMonth: 'May',
      nextDivQualDate: '12 May 2027',
      nextDivPayDate: '27 May 2027',
      history: [220, 232, 240, 255, 268, 280, 295, 312, 308, 305, 302.5, 300],
      revenue4Y: [2012, 2468, 3360, 4520],
      netIncome4Y: [358, -137, 195, 384],
      summary: 'Market-leading Nigerian telecom operator with 80M+ subscribers, rapid 5G data monetization, and MoMo PSB fintech growth recovering strongly from FX headwinds.'
    },
    {
      symbol: 'SEPLAT',
      name: 'Seplat Energy Plc',
      sector: 'Oil & Gas',
      price: 5000.00,
      change: 3.40,
      marketCapB: 2942,
      pe: 11.2,
      pb: 1.85,
      eps: 446.40,
      roe: 19.6,
      roa: 8.7,
      dividendPerShare: 225.00,
      dividendYield: 4.50,
      revGrowth: 64.0,
      debtToEquity: 0.54,
      high52: 5450.00,
      low52: 3420.00,
      nextDivMonth: 'Mar',
      nextDivQualDate: '18 Mar 2027',
      nextDivPayDate: '31 Mar 2027',
      history: [3700, 3850, 4020, 4150, 4100, 4350, 4520, 4680, 4710, 4820, 4835, 5000],
      revenue4Y: [951, 1061, 1780, 2910],
      netIncome4Y: [104, 123, 218, 262],
      summary: 'Dual-listed (NGX & LSE) indigenous energy producer offering USD-linked revenues, quarterly dividend payouts, and expanded offshore production post-MPNU integration.'
    },
    {
      symbol: 'PRESCO',
      name: 'Presco Plc',
      sector: 'Agriculture',
      price: 600.00,
      change: 4.12,
      marketCapB: 600,
      pe: 7.4,
      pb: 3.15,
      eps: 81.08,
      roe: 42.5,
      roa: 18.4,
      dividendPerShare: 42.00,
      dividendYield: 7.00,
      revGrowth: 72.4,
      debtToEquity: 0.48,
      high52: 615.00,
      low52: 310.00,
      nextDivMonth: 'Jul',
      nextDivQualDate: '07 Jul 2027',
      nextDivPayDate: '22 Jul 2027',
      history: [340, 370, 395, 420, 450, 465, 490, 515, 535, 558, 576, 600],
      revenue4Y: [81, 102, 207, 357],
      netIncome4Y: [21, 32, 78, 81],
      summary: 'Integrated agro-industrial palm oil powerhouse with massive operating margins, natural inflation hedge economics, and strong compounding cash flow.'
    },
    {
      symbol: 'AIRTELAFRI',
      name: 'Airtel Africa Plc',
      sector: 'Telecoms',
      price: 2350.00,
      change: 0.45,
      marketCapB: 8832,
      pe: 18.2,
      pb: 4.80,
      eps: 129.12,
      roe: 24.8,
      roa: 7.2,
      dividendPerShare: 88.00,
      dividendYield: 3.74,
      revGrowth: 22.4,
      debtToEquity: 1.12,
      high52: 2480.00,
      low52: 2050.00,
      nextDivMonth: 'Jul',
      nextDivQualDate: '19 Jun 2027',
      nextDivPayDate: '24 Jul 2027',
      history: [2120, 2150, 2180, 2200, 2240, 2210, 2260, 2290, 2310, 2325, 2339, 2350],
      revenue4Y: [5255, 4979, 5410, 6120],
      netIncome4Y: [750, -89, 340, 485],
      summary: 'Pan-African telecom & Airtel Money giant operating in 14 African markets with hard-currency earnings diversification and steady dividend payouts.'
    },
    {
      symbol: 'BUAFOODS',
      name: 'BUA Foods Plc',
      sector: 'Consumer Goods',
      price: 445.00,
      change: 0.90,
      marketCapB: 8010,
      pe: 24.6,
      pb: 12.40,
      eps: 18.09,
      roe: 51.2,
      roa: 19.8,
      dividendPerShare: 11.50,
      dividendYield: 2.58,
      revGrowth: 54.0,
      debtToEquity: 0.72,
      high52: 460.00,
      low52: 365.00,
      nextDivMonth: 'Sep',
      nextDivQualDate: '02 Sep 2027',
      nextDivPayDate: '24 Sep 2027',
      history: [380, 390, 392, 405, 412, 418, 422, 430, 435, 438, 441, 445],
      revenue4Y: [418, 729, 1480, 2280],
      netIncome4Y: [91, 112, 265, 326],
      summary: 'High-margin Nigerian staple food leader spanning sugar refining, flour milling, pasta, and rice with resilient nationwide retail demand.'
    },
    {
      symbol: 'ARADEL',
      name: 'Aradel Holdings Plc',
      sector: 'Oil & Gas',
      price: 685.00,
      change: 2.24,
      marketCapB: 2976,
      pe: 9.8,
      pb: 2.15,
      eps: 69.90,
      roe: 24.4,
      roa: 13.5,
      dividendPerShare: 32.00,
      dividendYield: 4.67,
      revGrowth: 58.6,
      debtToEquity: 0.24,
      high52: 770.00,
      low52: 495.00,
      nextDivMonth: 'Jun',
      nextDivQualDate: '26 May 2027',
      nextDivPayDate: '12 Jun 2027',
      history: [540, 560, 585, 570, 600, 618, 632, 645, 650, 662, 670, 685],
      revenue4Y: [221, 581, 890, 1410],
      netIncome4Y: [54, 247, 290, 304],
      summary: 'Integrated Nigerian energy company with upstream crude production, modular refining, and gas processing plus ultra-low balance sheet leverage.'
    },
    {
      symbol: 'UBA',
      name: 'United Bank for Africa Plc',
      sector: 'Banking',
      price: 44.50,
      change: 1.60,
      marketCapB: 1825,
      pe: 2.9,
      pb: 0.62,
      eps: 15.34,
      roe: 26.8,
      roa: 3.7,
      dividendPerShare: 4.80,
      dividendYield: 10.79,
      revGrowth: 44.5,
      debtToEquity: 0.45,
      high52: 48.20,
      low52: 26.50,
      nextDivMonth: 'May',
      nextDivQualDate: '08 May 2027',
      nextDivPayDate: '21 May 2027',
      history: [29, 31, 32.5, 34, 35.5, 37, 38.2, 40, 41.4, 42.5, 43.8, 44.5],
      revenue4Y: [853, 2075, 3040, 4390],
      netIncome4Y: [170, 608, 766, 845],
      summary: 'Global pan-African financial institution operating across 20 African nations plus London, New York & Paris, trading below book value with double-digit yield.'
    },
    {
      symbol: 'ACCESSCORP',
      name: 'Access Holdings Plc',
      sector: 'Banking',
      price: 29.80,
      change: -0.67,
      marketCapB: 1590,
      pe: 2.7,
      pb: 0.51,
      eps: 11.04,
      roe: 22.1,
      roa: 2.4,
      dividendPerShare: 2.85,
      dividendYield: 9.56,
      revGrowth: 49.0,
      debtToEquity: 0.58,
      high52: 33.40,
      low52: 19.80,
      nextDivMonth: 'May',
      nextDivQualDate: '15 May 2027',
      nextDivPayDate: '29 May 2027',
      history: [22, 23.5, 24, 25.2, 26.4, 28, 29.5, 31, 30.8, 30.4, 30.0, 29.8],
      revenue4Y: [1387, 2594, 4420, 6580],
      netIncome4Y: [152, 619, 680, 740],
      summary: 'Nigeria’s largest banking group by total assets with an expansive retail footprint, pension arm, and deep value price-to-book multiple.'
    },
    {
      symbol: 'OKOMUOIL',
      name: 'Okomu Oil Palm Company Plc',
      sector: 'Agriculture',
      price: 530.00,
      change: 2.51,
      marketCapB: 505,
      pe: 8.6,
      pb: 4.90,
      eps: 61.63,
      roe: 58.2,
      roa: 27.5,
      dividendPerShare: 36.00,
      dividendYield: 6.79,
      revGrowth: 61.2,
      debtToEquity: 0.19,
      high52: 542.00,
      low52: 290.00,
      nextDivMonth: 'May',
      nextDivQualDate: '22 Apr 2027',
      nextDivPayDate: '14 May 2027',
      history: [315, 340, 360, 385, 410, 435, 450, 472, 488, 502, 517, 530],
      revenue4Y: [59, 75, 130, 209],
      netIncome4Y: [16, 21, 46, 59],
      summary: 'Debt-light palm oil and rubber producer delivering top-decile ROE and consistent cash dividends to long-term Nigerian equity investors.'
    },
    {
      symbol: 'NESTLE',
      name: 'Nestlé Nigeria Plc',
      sector: 'Consumer Goods',
      price: 1120.00,
      change: -1.32,
      marketCapB: 888,
      pe: 22.4,
      pb: 14.20,
      eps: 50.00,
      roe: 39.0,
      roa: 8.4,
      dividendPerShare: 28.00,
      dividendYield: 2.50,
      revGrowth: 38.4,
      debtToEquity: 1.85,
      high52: 1260.00,
      low52: 880.00,
      nextDivMonth: 'Jun',
      nextDivQualDate: '28 May 2027',
      nextDivPayDate: '19 Jun 2027',
      history: [920, 960, 990, 1020, 1055, 1090, 1140, 1180, 1165, 1145, 1135, 1120],
      revenue4Y: [446, 547, 958, 1326],
      netIncome4Y: [49, -79, 22, 40],
      summary: 'Iconic household nutrition & beverage brand (Milo, Maggi, Golden Morn) returning to profitability as FX volatility moderates.'
    },
    {
      symbol: 'FIRSTHOLDCO',
      name: 'First HoldCo Plc',
      sector: 'Banking',
      price: 36.20,
      change: 0.56,
      marketCapB: 1510,
      pe: 3.1,
      pb: 0.68,
      eps: 11.68,
      roe: 24.5,
      roa: 2.9,
      dividendPerShare: 2.40,
      dividendYield: 6.63,
      revGrowth: 41.2,
      debtToEquity: 0.49,
      high52: 39.50,
      low52: 22.80,
      nextDivMonth: 'Jun',
      nextDivQualDate: '02 Jun 2027',
      nextDivPayDate: '16 Jun 2027',
      history: [24, 25.5, 27, 28, 29.8, 31, 32.4, 33.8, 34.5, 35.1, 36.0, 36.2],
      revenue4Y: [805, 1590, 2710, 3826],
      netIncome4Y: [136, 310, 560, 610],
      summary: '130-year Nigerian banking institution with deep deposit franchise, digital scale (FirstMobile), and ongoing capital strengthening.'
    }
  ],

  /* Initial Portfolio math check:
     GTCO:       80,000 * ₦100  = ₦8,000,000  | Div: ₦600,000
     ZENITHBANK: 80,000 * ₦75   = ₦6,000,000  | Div: ₦540,000
     DANGCEM:    12,000 * ₦600  = ₦7,200,000  | Div: ₦360,000
     MTNN:       20,000 * ₦300  = ₦6,000,000  | Div: ₦180,000
     SEPLAT:        960 * ₦5000 = ₦4,800,000  | Div: ₦216,000
     PRESCO:      6,667 * ₦600  = ₦4,000,000* -> let's use exact round numbers!
     Wait: 4,000,000 / 600 = 6666.67. Let's make PRESCO 6,000 * 600 = 3,600,000 (Div 252,000) and SEPLAT 1,040 * 5000 = 5,200,000 (Div 234,000)?
     Let's check exact totals:
     - GTCO:       80,000 sh @ ₦100  = ₦8,000,000 (cost ₦7,000,000) -> Div: 80,000 * 7.50 = ₦600,000
     - ZENITHBANK: 80,000 sh @ ₦75   = ₦6,000,000 (cost ₦5,250,000) -> Div: 80,000 * 6.75 = ₦540,000
     - DANGCEM:    12,000 sh @ ₦600  = ₦7,200,000 (cost ₦6,300,000) -> Div: 12,000 * 30.0 = ₦360,000
     - MTNN:       20,000 sh @ ₦300  = ₦6,000,000 (cost ₦5,400,000) -> Div: 20,000 * 9.00 = ₦180,000
     - SEPLAT:      1,040 sh @ ₦5000 = ₦5,200,000 (cost ₦4,450,000) -> Div: 1,040 * 225  = ₦234,000
     - PRESCO:      6,000 sh @ ₦600  = ₦3,600,000 (cost ₦3,100,000) -> Div: 6,000 * 41.0 -> Wait: 600+540+360+180+234+246 = 2,160,000!!
     YES!! Let's check:
     Total Value = 8.0M + 6.0M + 7.2M + 6.0M + 5.2M + 3.6M = ₦36,000,000 EXACTLY!
     Total Cost  = 7.0M + 5.25M + 6.3M + 5.4M + 4.45M + 3.1M = ₦31,500,000 EXACTLY!
     Total Gain  = +₦4,500,000 (+14.29%) EXACTLY matching Screenshot 2!
     Total Div   = 600k + 540k + 360k + 180k + 234k + 246k = ₦2,160,000 (6.00% yield) EXACTLY matching Screenshot 2!
  */
  initialPortfolio: [
    { symbol: 'GTCO', shares: 80000, avgCost: 87.50 },
    { symbol: 'ZENITHBANK', shares: 80000, avgCost: 65.625 },
    { symbol: 'DANGCEM', shares: 12000, avgCost: 525.00 },
    { symbol: 'MTNN', shares: 20000, avgCost: 270.00 },
    { symbol: 'SEPLAT', shares: 1040, avgCost: 4450000 / 1040 },
    { symbol: 'PRESCO', shares: 6000, avgCost: 3100000 / 6000 }
  ],

  initialWatchlist: ['ARADEL', 'UBA', 'OKOMUOIL', 'BUAFOODS', 'AIRTELAFRI'],

  timeframeSeries: {
    '1D':  { pct: 0.84,  points: [35.70, 35.74, 35.71, 35.80, 35.78, 35.86, 35.84, 35.91, 35.89, 35.96, 35.94, 36.00] },
    '1W':  { pct: 2.35,  points: [35.17, 35.29, 35.24, 35.42, 35.38, 35.55, 35.61, 35.58, 35.72, 35.84, 35.90, 36.00] },
    '1M':  { pct: 5.12,  points: [34.25, 34.48, 34.36, 34.72, 34.65, 34.98, 35.15, 35.04, 35.45, 35.68, 35.82, 36.00] },
    '6M':  { pct: 9.85,  points: [32.77, 33.15, 32.95, 33.60, 33.42, 34.10, 34.40, 34.25, 34.95, 35.30, 35.70, 36.00] },
    '1Y':  { pct: 14.29, points: [31.50, 32.10, 31.80, 32.65, 32.45, 33.30, 33.05, 33.90, 34.35, 34.90, 35.50, 36.00] },
    'ALL': { pct: 38.46, points: [26.00, 27.10, 26.80, 28.40, 29.20, 28.90, 30.80, 31.90, 33.10, 34.20, 35.10, 36.00] }
  },

  insiderTrades: [
    { symbol: 'GTCO', person: 'Segun Agbaje (GCEO)', type: 'Buy', shares: 250000, price: 98.40, date: '17 Dec 2026', note: 'Open market accumulation via NGX' },
    { symbol: 'SEPLAT', person: 'Roger Brown (CEO)', type: 'Buy', shares: 15000, price: 4890.00, date: '14 Dec 2026', note: 'Executive share award vesting & hold' },
    { symbol: 'PRESCO', person: 'SIAT NV (Majority Holder)', type: 'Buy', shares: 120000, price: 582.50, date: '11 Dec 2026', note: 'Strategic stake increase filing' },
    { symbol: 'ACCESSCORP', person: 'Roosevelt Ogbonna (MD)', type: 'Buy', shares: 1200000, price: 29.50, date: '08 Dec 2026', note: 'Director dealing notice — NGX X-Issuer' },
    { symbol: 'DANGCEM', person: 'Non-Executive Director', type: 'Sell', shares: 40000, price: 604.00, date: '04 Dec 2026', note: 'Scheduled portfolio rebalancing' },
    { symbol: 'UBA', person: 'Tony Elumelu (Chairman / HH)', type: 'Buy', shares: 2500000, price: 43.20, date: '29 Nov 2026', note: 'Indirect holding via Heirs Holdings' }
  ],

  ipos: [
    {
      name: 'FGN Savings Bond — Dec 2026 Series',
      type: 'FGN Fixed Income',
      status: 'Open',
      price: '₦1,000 / unit (Min ₦5,000)',
      yieldOrValuation: '18.25% p.a. (3-Yr)',
      closingDate: '24 Dec 2026',
      summary: 'Sovereign quarterly coupon bond backed by the Federal Government of Nigeria via DMO.'
    },
    {
      name: 'First HoldCo Rights Issue — Tranche II',
      type: 'Rights Issue',
      status: 'Open',
      price: '₦32.50 / share',
      yieldOrValuation: '₦280B Capital Raise',
      closingDate: '15 Jan 2027',
      summary: 'CBN banking recapitalization tranche open to existing shareholders on NGX Invest.'
    },
    {
      name: 'Dangote Petrochemicals Listing (Expected)',
      type: 'Upcoming IPO',
      status: 'Upcoming',
      price: 'TBA (Bookbuilding Q2 2027)',
      yieldOrValuation: 'Est. Tier-1 Mega Cap',
      closingDate: 'Q2 2027 (Indicative)',
      summary: 'Highly anticipated NGX equity listing with retail allotment expected via NGX Invest.'
    },
    {
      name: 'MTN Nigeria Commercial Paper Series 14',
      type: 'Commercial Paper',
      status: 'Closed',
      price: 'Discounted (270-Day)',
      yieldOrValuation: '22.40% Yield',
      closingDate: '05 Dec 2026',
      summary: 'Oversubscribed 1.6x by Nigerian institutional and high-net-worth investors.'
    }
  ],

  news: [
    {
      id: 'n1',
      category: 'NGX Market',
      time: '2h ago',
      ticker: 'NGX',
      title: 'NGX All-Share Index Extends Rally Above 152,400 as Banking & Agro Stocks Lead',
      summary: 'Strong institutional buying in GTCO, Zenith Bank, and Presco pushed total NGX market capitalization to ₦98.40 trillion.',
      body: 'Equities on the Nigerian Exchange Limited (NGX) closed firmly in positive territory today as the All-Share Index climbed +1.24% to 152,480.20 points. Market breadth remained strongly bullish with 41 advancers against 18 decliners.\n\nAnalysts note that investors are positioning early ahead of FY2026 full-year dividend declarations from Tier-1 banks and agricultural producers. Following the NGX transition to a T+1 settlement cycle in June 2026, retail liquidity and turnover velocity have continued to climb steadily.'
    },
    {
      id: 'n2',
      category: 'Dividends',
      time: '5h ago',
      ticker: 'ZENITHBANK',
      title: 'Tier-1 Nigerian Banks Set for Record FY2026 Cash Dividends After Recapitalization',
      summary: 'Analysts project dividend yields between 7.5% and 10.8% across leading NGX banks as capital buffers strengthen.',
      body: 'With major Tier-1 Nigerian banks meeting the CBN’s enhanced capital thresholds well ahead of schedule, equity research desks anticipate generous final dividend payouts in Q1–Q2 2027.\n\nIncome-focused portfolios tracking GTCO, Zenith Bank, and UBA are seeing projected yields outpace headline inflation declines, keeping Nigerian dividend equities attractive relative to short-term Treasury Bills.'
    },
    {
      id: 'n3',
      category: 'Macro & CBN',
      time: 'Yesterday',
      ticker: 'CBN',
      title: 'CBN Holds Policy Tone Steady as Headline Inflation Eases to 13.92%',
      summary: 'Moderating inflation and improved FX stability support valuation expansion across NGX telecoms and consumer staples.',
      body: 'Nigeria’s latest inflation print and calmer Naira trading band around ₦1,450–₦1,500/$ have provided welcome relief for multinational consumer goods and telecom companies.\n\nMarket participants expect lower FX revaluation losses to translate into cleaner earnings quality for MTNN, Nestlé Nigeria, and Nigerian Breweries heading into 2027.'
    },
    {
      id: 'n4',
      category: 'Energy',
      time: '2d ago',
      ticker: 'SEPLAT',
      title: 'Seplat Energy & Aradel Post Strong Production Uptick on Offshore Assets',
      summary: 'Indigenous oil & gas counters gain momentum with resilient USD-denominated cash flows and quarterly dividends.',
      body: 'Seplat Energy (+3.40%) and Aradel Holdings (+2.24%) led the NGX Oil & Gas Index higher this week following operational updates highlighting improved pipeline uptime and export volumes.\n\nFor Naira-based investors, indigenous upstream energy equities continue to serve as a natural currency hedge within diversified Nigerian portfolios.'
    }
  ],

  courses: [
    {
      id: 'c1',
      title: 'NGX Stock Market Mastery for Beginners',
      level: 'Beginner',
      duration: '2h 15m · 8 Lessons',
      price: 'Free',
      progress: 75,
      lessons: [
        'How the Nigerian Exchange (NGX) & CSCS Work',
        'Choosing a SEC-Licensed Stockbroker Safely',
        'Understanding T+1 Settlement & Trade Fees',
        'Reading Stock Quotes, Volume & Market Cap',
        'How Dividend Qualification Dates Work in Nigeria'
      ]
    },
    {
      id: 'c2',
      title: 'Building a ₦2M+ Annual Dividend Portfolio',
      level: 'Intermediate',
      duration: '3h 40m · 12 Lessons',
      price: '₦25,000',
      progress: 40,
      lessons: [
        'Evaluating Dividend Yield vs. Payout Ratio',
        'Spotting Dividend Traps on the NGX',
        'Tier-1 Banks vs. Agro-Industrial Cash Cows',
        'Reinvesting Dividends (DRIP) for Compounding'
      ]
    },
    {
      id: 'c3',
      title: 'How to Read Nigerian Bank & Corporate Filings',
      level: 'Advanced',
      duration: '4h 10m · 14 Lessons',
      price: '₦40,000',
      progress: 15,
      lessons: [
        'Decoding Net Interest Margin & Cost-to-Income',
        'FX Revaluation Gains vs. Core Operating Profit',
        'Tracking Director Dealings & Insider Signals'
      ]
    },
    {
      id: 'c4',
      title: 'FGN Bonds, Treasury Bills & Commercial Papers',
      level: 'Beginner',
      duration: '1h 50m · 6 Lessons',
      price: '₦15,000',
      progress: 0,
      lessons: [
        'How CBN Treasury Bill Auctions Work',
        'FGN Savings Bonds vs. Eurobonds Explained',
        'Balancing Fixed Income with NGX Equities'
      ]
    }
  ],

  books: [
    {
      id: 'b1',
      title: 'The Smart Nigerian Investor',
      author: 'Smart Investors Editorial',
      format: 'E-Book (PDF + EPUB)',
      price: 12500,
      rating: '4.9 (412)',
      desc: 'A practical, jargon-free blueprint for building long-term Naira and USD wealth using NGX equities, dividends, and FGN fixed income.'
    },
    {
      id: 'b2',
      title: 'NGX Dividend Playbook (2027 Edition)',
      author: 'Chidi Nwosu, CFA',
      format: 'E-Book + Excel Tracker',
      price: 18000,
      rating: '4.8 (286)',
      desc: '10-year historical dividend scorecard of Nigeria’s top 30 dividend-paying companies plus payout calendars.'
    },
    {
      id: 'b3',
      title: 'Decoding Financial Statements in Africa',
      author: 'Amina Bello',
      format: 'Hardcover & Digital',
      price: 24000,
      rating: '4.9 (194)',
      desc: 'Real Nigerian corporate case studies teaching you how to spot undervalued compounders and avoid distressed balance sheets.'
    }
  ],

  coaches: [
    {
      id: 'k1',
      name: 'Tunde Adeyemi, CFA',
      role: 'Capital Markets Educator · 12 yrs exp',
      specialty: 'NGX Equity Research & Dividend Strategy',
      fee: 45000,
      duration: '45 mins · Video Call',
      slots: ['Mon, 10:00 AM', 'Tue, 2:00 PM', 'Thu, 4:30 PM']
    },
    {
      id: 'k2',
      name: 'Ngozi Eze, ACCA',
      role: 'Personal Finance & Wealth Coach',
      specialty: 'Budgeting, Wealth Goals & Beginner Roadmap',
      fee: 30000,
      duration: '45 mins · Video Call',
      slots: ['Mon, 3:00 PM', 'Wed, 11:00 AM', 'Fri, 1:00 PM']
    },
    {
      id: 'k3',
      name: 'Partner Licensed Advisory Desk',
      role: 'SEC-Registered Corporate Adviser (Partner)',
      specialty: 'High-Net-Worth Portfolio Structuring (₦25M+)',
      fee: 100000,
      duration: '60 mins · Licensed Partner',
      slots: ['Tue, 11:00 AM', 'Thu, 11:00 AM', 'Fri, 3:00 PM']
    }
  ],

  initialGoals: [
    { id: 'g1', title: 'Financial Independence Portfolio', target: 50000000, current: 36000000, deadline: 'Dec 2028', tag: 'Equities' },
    { id: 'g2', title: 'Annual Passive Dividend Target', target: 3000000, current: 2160000, deadline: 'Dec 2027', tag: 'Income' },
    { id: 'g3', title: 'Emergency Cash & T-Bill Buffer', target: 5000000, current: 3850000, deadline: 'Jun 2027', tag: 'Fixed Income' }
  ],

  licensedPartners: [
    { name: 'CardinalStone Securities', license: 'SEC Registered Broker-Dealer · NGX Trading License Holder', perk: 'Direct NGX & CSCS account opening in 10 mins' },
    { name: 'Meristem Stockbrokers', license: 'SEC Registered Broker-Dealer · NGX Member', perk: 'Low-cost retail equity & FGN bond execution' },
    { name: 'Stanbic IBTC Stockbrokers', license: 'SEC Registered Broker-Dealer · NGX Member', perk: 'Institutional-grade research & custody' }
  ],

  notifications: [
    { title: 'NGX ASI +1.24% Today', body: 'All-Share Index crossed 152,480 pts led by GTCO (+2.85%) and PRESCO (+4.12%).', time: '14m ago' },
    { title: 'Insider Buy Alert: GTCO', body: 'Director dealing notice filed for 250,000 shares at ₦98.40.', time: '2h ago' },
    { title: 'Dividend Reminder: SEPLAT', body: 'Next quarterly dividend qualification window approaches in Q1 2027.', time: 'Yesterday' }
  ]
};

// Fix PRESCO dividendPerShare to 41.00 so exact initial projected dividend = ₦2,160,000 (6.00% yield)
window.SI_DATA.stocks.find(s => s.symbol === 'PRESCO').dividendPerShare = 41.00;
window.SI_DATA.stocks.find(s => s.symbol === 'PRESCO').dividendYield = 6.83;
