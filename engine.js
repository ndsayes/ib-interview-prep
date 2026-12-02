/* ==========================================================================
   engine.js: the pure finance functions behind every interactive tool.

   Rules for this file:
   - No DOM, no window, no localStorage. Every function takes numbers in and
     gives numbers out, so Node can load it and test-engine.js can re-check
     every worked example independently of the screen.
   - Units: C$ millions unless a name says otherwise. Rates are decimals
     (0.25 = 25%). Results keep full precision; rounding happens only when a
     number is formatted for display (fmt, sgn, cs, pctf below).
   - The example company is Northfield Co., a fictional Canadian manufacturer.
     Its numbers must match docs/SPEC.md section 5 exactly; test-engine.js
     fails if they drift.

   Exposed as IBP.engine in the browser and as module.exports under Node.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Northfield Co.: the one fictional company used everywhere ---------- */
  /* Only the INPUTS live here. Every subtotal (gross profit, EBITDA, net income,
     closing balance sheet, enterprise value...) is calculated by the functions
     below, so changing one input can never leave a stale total behind. */
  var NF = {
    name: 'Northfield Co.',
    tax: 0.25,               // tax rate used everywhere (Canadian combined rates are ~26-27%; 25% keeps arithmetic easy)
    shares: 20,              // millions of shares outstanding
    price: 15,               // C$ per share today
    // Income statement for 2025. interest 4 = C$50M of debt at 8%.
    is: { revenue: 100, cogs: 30, sga: 25, rnd: 15, da: 5, interest: 4 },
    // Balance sheet at the START of 2025 (end of 2024). intang = licences.
    bsOpen: { cash: 25.25, ar: 13, inv: 10, ppe: 31, intang: 45, ap: 8, defrev: 0, debt: 50, equity: 66.25 },
    // 2025 cash flow items that are not on the income statement.
    // dAR: receivables rose by 2 (sales not yet collected); capex: equipment bought for cash.
    cfItems: { dAR: 2, dInv: 0, dAP: 0, capex: 4 },
    // Employee options for the treasury stock method example.
    options: { count: 1, strike: 10 },
    // An invented 52-week trading range, only used as a bar on the football field.
    tradingRange: { lo: 12.40, hi: 17.80 }
  };

  /* Round for display or comparison only; calculations keep full precision. */
  function r2(x) { return Math.round(x * 100) / 100; }

  /* ---------- The three statements ---------- */

  /* Build the income statement top to bottom from its inputs.
     Each line is a subtraction from the line above, which is exactly how an
     interviewer expects you to walk it: revenue down to net income. */
  function incomeStatement(is, t) {
    var gross = is.revenue - is.cogs;          // left after paying for what was sold
    var opex = is.sga + is.rnd;                // running the business: selling, admin, research
    var ebitda = gross - opex;                 // operating profit before the non-cash D&A charge
    var ebit = ebitda - is.da;                 // operating profit after D&A
    var ebt = ebit - is.interest;              // after the lenders are paid, before tax
    var tax = ebt * t;                         // tax is a share of pre-tax profit
    var ni = ebt - tax;                        // what belongs to shareholders
    return { revenue: is.revenue, cogs: is.cogs, gross: gross, sga: is.sga, rnd: is.rnd, opex: opex,
      ebitda: ebitda, da: is.da, ebit: ebit, interest: is.interest, ebt: ebt, tax: tax, ni: ni };
  }

  /* Cash flow statement, indirect method: start at net income, undo the
     non-cash items, take off cash tied up in working capital, then add
     investing and financing. Northfield did no financing in 2025. */
  function cashFlow(ni, da, c) {
    var dNWC = c.dAR + c.dInv - c.dAP;         // a rise in working capital uses cash
    var cfo = ni + da - dNWC;                  // cash from operations
    var cfi = -c.capex;                        // cash spent on equipment
    var cff = 0;                               // no borrowing, repaying, issuing or dividends
    return { ni: ni, da: da, dNWC: dNWC, cfo: cfo, cfi: cfi, cff: cff, net: cfo + cfi + cff };
  }

  /* Close the balance sheet: last year's balances plus this year's movements.
     Returns totals on both sides so callers can check they still agree. */
  function closingBS(o, ni, da, c, cf) {
    var b = {
      cash: o.cash + cf.net,
      ar: o.ar + c.dAR,
      inv: o.inv + c.dInv,
      ppe: o.ppe + c.capex - da,               // new equipment in, depreciation out
      intang: o.intang,
      ap: o.ap + c.dAP,
      defrev: o.defrev,
      debt: o.debt,
      equity: o.equity + ni                    // profit kept in the business (no dividends)
    };
    b.assets = b.cash + b.ar + b.inv + b.ppe + b.intang;
    b.liabEq = b.ap + b.defrev + b.debt + b.equity;
    return b;
  }

  /* Total assets of the opening balance sheet (used by the links tool and tests). */
  function openingAssets(o) { return o.cash + o.ar + o.inv + o.ppe + o.intang; }

  /* Northfield's whole 2025: income statement, cash flow, closing balance sheet. */
  function northfieldBase() {
    var is = incomeStatement(NF.is, NF.tax);
    var cf = cashFlow(is.ni, NF.is.da, NF.cfItems);
    var bs = closingBS(NF.bsOpen, is.ni, NF.is.da, NF.cfItems, cf);
    return { is: is, cf: cf, bs: bs, open: NF.bsOpen, openAssets: openingAssets(NF.bsOpen) };
  }

  /* Direct-method proof of cash from operations: count the cash that actually
     came in and went out. It must equal the indirect method's 18.75, which is
     why the add-backs are a shortcut, not a trick. */
  function directCashFromOps() {
    var is = incomeStatement(NF.is, NF.tax);
    var collected = is.revenue - NF.cfItems.dAR;               // sales less what customers still owe
    var paid = is.cogs + is.opex + is.interest + is.tax;       // product, staff and research, interest, tax
    return { collected: collected, paid: paid, cfo: collected - paid };
  }

  /* ---------- The event simulator ---------- */
  /* Each event lists only what it changes:
     inc: pre-tax income effects as positive amounts (revenue up, or a cost up)
     bs:  changes to non-cash balance sheet lines
     cfi / cff: investing and financing cash; eq: new shares issued; div: dividends paid.
     The ids are the tool presets in SPEC section 6. */
  var EVENTS = [
    { id: 'dep10',       label: 'Depreciation rises by $10',                        inc: { da: 10 }, bs: { ppe: -10 } },
    { id: 'inv_cash',    label: 'Buy $10 of inventory with cash',                   bs: { inv: 10 } },
    { id: 'inv_credit',  label: 'Buy $10 of inventory on credit',                   bs: { inv: 10, ap: 10 } },
    { id: 'sell_cash',   label: 'Sell $10 of inventory for $15 cash',               inc: { revenue: 15, cogs: 10 }, bs: { inv: -10 } },
    { id: 'sell_credit', label: 'Sell $10 of inventory for $15, customer pays later', inc: { revenue: 15, cogs: 10 }, bs: { inv: -10, ar: 15 } },
    { id: 'capex',       label: 'Buy $10 of equipment with cash',                   bs: { ppe: 10 }, cfi: -10 },
    { id: 'borrow',      label: 'Borrow $20 from a bank',                           bs: { debt: 20 }, cff: 20 },
    { id: 'interest',    label: 'Pay $4 more interest',                             inc: { interest: 4 } },
    { id: 'prepay',      label: 'A customer prepays $10 for next year',             bs: { defrev: 10 } },
    { id: 'writedown',   label: 'Write down $10 of licences',                       inc: { impair: 10 }, bs: { intang: -10 } },
    { id: 'dividend',    label: 'Pay a $5 dividend',                                cff: -5, div: 5 },
    { id: 'issue',       label: 'Sell $30 of new shares to investors',              cff: 30, eq: 30 }
  ];

  function findEvent(id) {
    for (var k = 0; k < EVENTS.length; k++) if (EVENTS[k].id === id) return EVENTS[k];
    return null;
  }

  /* Trace one event through all three statements at tax rate t.
     Returns CHANGES only (the deltas on top of Northfield's 2025), plus a
     balance check. The cash flow is built exactly like the real one: net
     income, add back non-cash costs, working capital, then investing and
     financing, so the teaching matches the statement. */
  function simulate(ev, t) {
    var i = assign({ revenue: 0, cogs: 0, opex: 0, da: 0, impair: 0, interest: 0 }, ev.inc || {});
    var b = assign({ ar: 0, inv: 0, ppe: 0, intang: 0, ap: 0, defrev: 0, debt: 0 }, ev.bs || {});
    var ebit = i.revenue - i.cogs - i.opex - i.da - i.impair;
    var ebt = ebit - i.interest;
    var tax = ebt * t;                         // a cost that cuts profit also cuts tax (the tax shield)
    var ni = ebt - tax;
    var nonCash = i.da + i.impair;             // expenses that used no cash this period
    var wc = -b.ar - b.inv + b.ap + b.defrev;  // working capital: asset up = cash down; liability up = cash kept
    var cfo = ni + nonCash + wc;
    var cfi = ev.cfi || 0, cff = ev.cff || 0;
    var cash = cfo + cfi + cff;
    var assets = cash + b.ar + b.inv + b.ppe + b.intang;
    var liab = b.ap + b.defrev + b.debt;
    var equity = ni + (ev.eq || 0) - (ev.div || 0);  // retained earnings move with profit; shares and dividends move equity directly
    return { i: i, b: b, ebit: ebit, ebt: ebt, tax: tax, ni: ni, nonCash: nonCash, wc: wc, cfo: cfo,
      cfi: cfi, cff: cff, cash: cash, assets: assets, liab: liab, equity: equity,
      balanced: Math.abs(assets - liab - equity) < 1e-9 };
  }

  /* ---------- Enterprise value vs equity value ---------- */

  /* Equity value = price x shares. Enterprise value adds every other claim on
     the operating business (debt, preferred, non-controlling interest) and
     takes off spare cash a buyer would pocket. */
  function evBridge(p) {
    var equity = p.price * p.shares;
    var ev = equity + p.debt + (p.pref || 0) + (p.nci || 0) - p.cash;
    return { equity: equity, ev: ev, netDebt: p.debt - p.cash };
  }

  /* A multiple only means something when top and bottom are positive;
     otherwise it is "not meaningful" and returned as null. */
  function multiple(top, bottom) { return (top > 0 && bottom > 0) ? top / bottom : null; }

  /* Northfield's market numbers and the standard multiples. Matching rule:
     enterprise value pairs with numbers before interest (EBITDA, revenue),
     equity value with numbers after interest (net income). The last two are
     the deliberately MISmatched pairs used to show why the rule exists. */
  function northfieldMarket() {
    var b = northfieldBase();
    var br = evBridge({ price: NF.price, shares: NF.shares, debt: b.bs.debt, cash: b.bs.cash });
    return {
      price: NF.price, shares: NF.shares, debt: b.bs.debt, cash: b.bs.cash,
      equity: br.equity, ev: br.ev, netDebt: br.netDebt,
      evEbitda: br.ev / b.is.ebitda, evRevenue: br.ev / b.is.revenue, pe: br.equity / b.is.ni,
      evNi: br.ev / b.is.ni, eqEbitda: br.equity / b.is.ebitda
    };
  }

  /* The three bridge scenarios (tool presets). Both "raise money" cases keep
     enterprise value at 310: funding changes who owns the business, not what
     the business is worth. Numbers are derived, not typed in. */
  function evPresets() {
    var m = northfieldMarket();
    var borrow = 20, raise = 30;
    return {
      today: { price: m.price, shares: m.shares, debt: m.debt, cash: m.cash },
      borrow: { price: m.price, shares: m.shares, debt: m.debt + borrow, cash: m.cash + borrow, amount: borrow },
      raise: { price: m.price, shares: m.shares + raise / m.price, debt: m.debt, cash: m.cash + raise, amount: raise }
    };
  }

  /* Treasury stock method: in-the-money options add shares, but the exercise
     cash is assumed to buy shares back at today's price, so only the NET new
     shares dilute. Out-of-the-money options are ignored (nobody exercises them). */
  function treasuryShares(basic, options, strike, price) {
    if (price <= strike) return { diluted: basic, added: 0, bought: 0, proceeds: 0 };
    var proceeds = options * strike;
    var bought = proceeds / price;
    return { diluted: basic + options - bought, added: options - bought, bought: bought, proceeds: proceeds };
  }

  /* ---------- Comps, precedents, football field ---------- */

  function median(a) {
    var s = a.slice().sort(function (x, y) { return x - y; }), n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  }
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  /* Percentile with linear interpolation, the same as Excel PERCENTILE.INC /
     QUARTILE.INC, which is what a banker's comps sheet uses. q = 0.25 is the
     25th percentile. */
  function pct(a, q) {
    var s = a.slice().sort(function (x, y) { return x - y; }), h = (s.length - 1) * q, lo = Math.floor(h);
    return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (h - lo);
  }

  /* Fictional listed peers of Northfield (EV / EBITDA). Names, order,
     multiples and notes are copied from the lesson table in
     content/30-valuation.js (val-comps), which is the source of truth: the
     tool sits on that page, so any difference would contradict the lesson.
     The last one is the outlier: its price is inflated by takeover talk, a
     reason Northfield does not share, which is what makes the median-vs-mean
     lesson work. note = the lesson table's Note column; why = the lesson's
     one-line explanation under the table. */
  var PEERS = [
    { n: 'Aldercrest Industrial', m: 9.5 },
    { n: 'Birchmont Manufacturing', m: 11.0 },
    { n: 'Copperline Fabrication', m: 12.0 },
    { n: 'Dunmore Components', m: 12.5 },
    { n: 'Eastvale Machinery', m: 14.0 },
    { n: 'Foxridge Industries', m: 24.0, outlier: true, note: 'Rumoured takeover target',
      why: 'Foxridge’s share price is inflated by takeover talk, not by its business.' }
  ];
  /* Fictional past acquisitions of similar manufacturers (EV paid / EBITDA),
     copied from the val-precedents table in content/30-valuation.js:
     target name, buyer type and year exactly as the lesson gives them. */
  var DEALS = [
    { n: 'Glenhaven Tooling', buyer: 'Rival maker', year: 2021, m: 13.0 },
    { n: 'Hollins Castings', buyer: 'Private equity', year: 2022, m: 14.5 },
    { n: 'Ironwood Plastics', buyer: 'Rival maker', year: 2023, m: 15.0 },
    { n: 'Juniper Controls', buyer: 'Merged with peer', year: 2024, m: 16.0 },
    { n: 'Kingsmere Metals', buyer: 'Auction', year: 2025, m: 17.0 }
  ];

  /* A multiple of EBITDA -> a price per share: multiple x EBITDA = EV,
     minus net debt = equity value, divided by shares. */
  function perShareFromMultiple(mult, ebitda, netDebt, shares) { return (mult * ebitda - netDebt) / shares; }

  /* Summary statistics of a set of multiples and the per-share values they
     imply for Northfield. Needs at least two multiples to be meaningful. */
  function compsStats(ms) {
    var b = northfieldBase(), nd = b.bs.debt - b.bs.cash;
    var ps = function (m) { return perShareFromMultiple(m, b.is.ebitda, nd, NF.shares); };
    var md = median(ms), q1 = pct(ms, 0.25), q3 = pct(ms, 0.75);
    return { n: ms.length, median: md, mean: mean(ms), q1: q1, q3: q3,
      psMedian: ps(md), psMean: ps(mean(ms)), psQ1: ps(q1), psQ3: ps(q3),
      ebitda: b.is.ebitda, netDebt: nd, shares: NF.shares };
  }

  /* ---------- Time value of money, WACC, DCF ---------- */

  /* Present value: future cash divided by (1 + r) once for every year waited. */
  function pv(cf, r, t) { return cf / Math.pow(1 + r, t); }
  /* CAPM: shareholders want the risk-free return plus a premium scaled by beta
     (how much the stock moves with the whole market). */
  function capm(rf, beta, erp) { return rf + beta * erp; }
  /* WACC: each funder's required return, weighted by its share of the funding
     at MARKET values; debt is after tax because interest is deductible. */
  function wacc(E, D, re, rd, t) { var V = E + D; return (E / V) * re + (D / V) * rd * (1 - t); }

  /* Northfield's WACC inputs (SPEC section 5) and the full build. */
  var WACC_BASE = { E: 300, D: 50, rd: 0.08, tax: 0.25, rf: 0.035, beta: 1.2, erp: 0.055 };
  function waccBuild(p) {
    var re = capm(p.rf, p.beta, p.erp);
    var rdAT = p.rd * (1 - p.tax);
    var V = p.E + p.D;
    var we = V > 0 ? p.E / V : 0, wd = V > 0 ? p.D / V : 0;
    return { re: re, rdAT: rdAT, we: we, wd: wd, ce: we * re, cd: wd * rdAT, wacc: we * re + wd * rdAT };
  }

  /* A five-year unlevered DCF.
     Each year: revenue grows; EBITDA is a margin of revenue; tax is charged on
     EBIT as if there were no debt (debt's tax saving is already in WACC, so
     counting it here too would count it twice); add back D&A, subtract capex
     and the extra working capital that growth ties up.
     Terminal value: perpetuity growth on year-6 cash flow, or an exit multiple
     of year-5 EBITDA. Either way it is a value AT the end of year 5, so it is
     discounted five years, not six.
     Mid-year convention (standard practice, as taught in dcf-mid-year in
     content/41-dcf-t2.js): each year's cash trickles in through the year, so
     year t is discounted t − 0.5 years (0.5, 1.5, ... 4.5). The terminal value
     then depends on the method:
     - perpetuity growth: it is built from the same through-the-year cash
       flows (year 6 onward, also arriving mid-year), so it moves to N − 0.5 =
       4.5 years. Base case: C$14.58 a share.
     - exit multiple: it is a sale price on the last day of year 5, so it
       stays at 5 years. */
  function dcf(a) {
    var yrs = [], prev = a.rev0, pvSum = 0;
    for (var t = 1; t <= 5; t++) {
      var rev = prev * (1 + a.growth);
      var ebitda = rev * a.margin;
      var da = rev * a.daPct;
      var ebit = ebitda - da;
      var taxes = ebit * a.tax;
      var nopat = ebit - taxes;
      var capex = rev * a.capexPct;
      var dnwc = a.nwcPct * (rev - prev);      // more sales ties up more working capital
      var fcf = nopat + da - capex - dnwc;
      var tt = a.mid ? t - 0.5 : t;
      var df = 1 / Math.pow(1 + a.wacc, tt);
      var pvf = fcf * df;
      pvSum += pvf;
      yrs.push({ t: t, year: 2025 + t, rev: rev, ebitda: ebitda, da: da, ebit: ebit, taxes: taxes, nopat: nopat,
        capex: capex, dnwc: dnwc, fcf: fcf, df: df, pv: pvf });
      prev = rev;
    }
    var last = yrs[4], tv, impliedMult = null, impliedG = null;
    if (a.method === 'exit') {
      tv = last.ebitda * a.exitMult;
      // The growth rate that would give the same TV: solve TV = FCF5 (1+g) / (r - g) for g.
      impliedG = (tv * a.wacc - last.fcf) / (tv + last.fcf);
    } else {
      // Perpetuity growth breaks (infinite or negative value) when growth >= the discount rate.
      tv = a.wacc > a.tg ? last.fcf * (1 + a.tg) / (a.wacc - a.tg) : NaN;
      impliedMult = tv / last.ebitda;
    }
    // Years the terminal value is discounted (see the comment above the function).
    var tvYears = a.mid && a.method !== 'exit' ? 4.5 : 5;
    var dfTV = 1 / Math.pow(1 + a.wacc, tvYears);
    var pvTV = tv * dfTV;
    var ev = pvSum + pvTV;
    var equity = ev - a.netDebt;
    return { yrs: yrs, pvSum: pvSum, tv: tv, tvYears: tvYears, dfTV: dfTV, pvTV: pvTV, ev: ev, equity: equity, perShare: equity / a.shares,
      tvShare: pvTV / ev, impliedMult: impliedMult, impliedG: impliedG };
  }

  /* Northfield's base-case DCF inputs (SPEC section 5). WACC is the CAPM
     build's 9.51% rounded to 9.5%, as bankers would quote it. Net debt and
     shares come from the balance sheet and market data, not retyped. */
  var DCF_BASE = (function () {
    var b = northfieldBase();
    return { rev0: NF.is.revenue, growth: 0.06, margin: 0.30, daPct: 0.05, capexPct: 0.05, nwcPct: 0.15, tax: NF.tax,
      wacc: 0.095, tg: 0.02, method: 'gordon', exitMult: 10, netDebt: b.bs.debt - b.bs.cash, shares: NF.shares, mid: false };
  })();

  /* Value per share for every WACC (rows) x long-term growth (columns) pair.
     Always perpetuity growth, because the grid is about those two inputs. */
  function sensitivity(a, waccs, gs) {
    return waccs.map(function (w) {
      return gs.map(function (g) { return dcf(assign({}, a, { wacc: w, tg: g, method: 'gordon' })).perShare; });
    });
  }

  /* ---------- Football field ---------- */
  /* The four value ranges per share, side by side. includeOutlier decides
     whether the outlier peer counts in the comps range. */
  function footballField(includeOutlier) {
    var ms = PEERS.filter(function (p) { return includeOutlier || !p.outlier; }).map(function (p) { return p.m; });
    var c = compsStats(ms), d = compsStats(DEALS.map(function (x) { return x.m; }));
    var grid = sensitivity(DCF_BASE, [0.09, 0.095, 0.10], [0.015, 0.02, 0.025]);
    var flat = [].concat.apply([], grid);
    return [
      { key: 'range52', lo: NF.tradingRange.lo, hi: NF.tradingRange.hi, sub: 'fictional' },
      { key: 'comps', lo: c.psQ1, hi: c.psQ3, mLo: c.q1, mHi: c.q3 },
      { key: 'precedents', lo: d.psQ1, hi: d.psQ3, mLo: d.q1, mHi: d.q3 },
      { key: 'dcf', lo: Math.min.apply(null, flat), hi: Math.max.apply(null, flat), sub: 'WACC 9–10%, growth 1.5–2.5%' }
    ];
  }

  /* ---------- Accretion / dilution ---------- */
  /* BigCo buys a target. Pro forma net income = both companies' earnings,
     minus the after-tax interest the buyer's cash no longer earns, minus the
     after-tax interest on new debt, plus after-tax synergies; divided by the
     share count including any new shares issued. The quick test: the deal is
     accretive when the target's earnings yield (with synergies) beats the
     blended after-tax cost of the money used. */
  var ACQ_BASE = { buyerNI: 100, buyerShares: 50, buyerPrice: 40, price: 200, targetNI: 12,
    pCash: 0, pDebt: 0, pStock: 1, rCash: 0.04, rDebt: 0.07, tax: 0.25, syn: 0 };
  function accretion(d) {
    var eps0 = d.buyerNI / d.buyerShares;
    var newShares = d.price * d.pStock / d.buyerPrice;
    var forgone = d.price * d.pCash * d.rCash * (1 - d.tax);      // interest the spent cash no longer earns
    var interest = d.price * d.pDebt * d.rDebt * (1 - d.tax);     // after-tax cost of new debt
    var syn = (d.syn || 0) * (1 - d.tax);
    var pfNI = d.buyerNI + d.targetNI - forgone - interest + syn;
    var eps1 = pfNI / (d.buyerShares + newShares);
    var costStock = d.buyerNI / (d.buyerShares * d.buyerPrice);   // earnings yield = 1 / P/E
    var blendedCost = d.pCash * d.rCash * (1 - d.tax) + d.pDebt * d.rDebt * (1 - d.tax) + d.pStock * costStock;
    return { eps0: eps0, eps1: eps1, change: eps1 / eps0 - 1, newShares: newShares, forgone: forgone, interest: interest,
      syn: syn, pfNI: pfNI, costStock: costStock, costCash: d.rCash * (1 - d.tax), costDebt: d.rDebt * (1 - d.tax),
      targetYield: (d.targetNI + syn) / d.price, blendedCost: blendedCost, buyerPE: d.buyerPrice * d.buyerShares / d.buyerNI };
  }

  /* ---------- LBO ---------- */
  /* A one-page LBO: buy at entry multiple x EBITDA with part debt, grow
     EBITDA, repay some debt from cash flow, sell at the exit multiple, repay
     what is left. The fund keeps everything above the remaining debt; equity
     cannot be worth less than zero (the fund can lose only what it put in).
     IRR = MOIC^(1/years) - 1 is exact here because there is one cheque in
     and one cheque out. */
  var LBO_BASE = { ebitda0: 10, entryMult: 10, debtPct: 0.6, growth: 0.0544, years: 5, exitMult: 10, paydown: 25 };
  function lbo(p) {
    var entryEV = p.ebitda0 * p.entryMult;
    var debt0 = entryEV * p.debtPct;
    var eq0 = entryEV - debt0;
    var ebitdaN = p.ebitda0 * Math.pow(1 + p.growth, p.years);
    var exitEV = ebitdaN * p.exitMult;
    var debtN = Math.max(0, debt0 - p.paydown);
    var eqN = Math.max(0, exitEV - debtN);
    var moic = eqN / eq0;
    // Where the gain came from: EBITDA growth at the entry multiple, a change
    // in multiple on the exit EBITDA, and debt repaid. They add up exactly.
    var fromGrowth = (ebitdaN - p.ebitda0) * p.entryMult;
    var fromMultiple = (p.exitMult - p.entryMult) * ebitdaN;
    var fromPaydown = debt0 - debtN;
    return { entryEV: entryEV, debt0: debt0, eq0: eq0, ebitdaN: ebitdaN, exitEV: exitEV, debtN: debtN, eqN: eqN, moic: moic,
      irr: moic > 0 ? Math.pow(moic, 1 / p.years) - 1 : -1,
      gain: eqN - eq0, fromGrowth: fromGrowth, fromMultiple: fromMultiple, fromPaydown: fromPaydown,
      // The same deal paid all in cash, for comparison: sale price plus at least the cash that repaid debt.
      noDebtMoic: (exitEV + fromPaydown) / entryEV };
  }

  /* ---------- Number formatting (shared by every tool) ---------- */
  /* Round |x| to d decimals, halves away from zero, and immune to binary
     floating-point noise. Why: the DCF's year-1 cash flow is exactly 18.975 in
     arithmetic but 18.974999999999998 in floating point, so plain rounding
     would show 18.97 while the content (and an interviewer) says 18.98. The
     tiny relative nudge (1e-12) fixes that without moving any real value. */
  function roundAbs(x, d) {
    var f = Math.pow(10, d);
    return Math.round(Math.abs(x) * f * (1 + 1e-12)) / f;
  }
  /* Real minus sign (U+2212), thousands separators, and tiny values shown as
     zero so that -0.00 never appears. */
  function fmt(x, d) {
    d = d == null ? 2 : d;
    if (!isFinite(x)) return 'n/m';
    var a = roundAbs(x, d);
    var s = a.toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (x < 0 && a > 0 ? '−' : '') + s;
  }
  /* Signed change: +2.50 / −7.50 / 0. */
  function sgn(x, d) {
    d = d == null ? 2 : d;
    if (!isFinite(x)) return 'n/m';
    var a = roundAbs(x, d);
    if (a === 0) return '0';
    return (x > 0 ? '+' : '−') + a.toLocaleString('en-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  /* Canadian dollars: C$15.00, −C$30.00. */
  function cs(x, d) { return (x < 0 ? '−' : '') + 'C$' + fmt(Math.abs(x), d); }
  /* Percent from a decimal: 0.0951 -> 9.5% (d = 1) or 9.51% (d = 2). */
  function pctf(x, d) { return fmt(x * 100, d == null ? 1 : d) + '%'; }

  /* Small Object.assign stand-in so the file has no dependencies. */
  function assign(t) {
    for (var k = 1; k < arguments.length; k++) {
      var s = arguments[k];
      if (s) for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  }

  var engine = {
    NF: NF, r2: r2, incomeStatement: incomeStatement, cashFlow: cashFlow, closingBS: closingBS, openingAssets: openingAssets,
    northfieldBase: northfieldBase, directCashFromOps: directCashFromOps,
    EVENTS: EVENTS, findEvent: findEvent, simulate: simulate,
    evBridge: evBridge, multiple: multiple, northfieldMarket: northfieldMarket, evPresets: evPresets, treasuryShares: treasuryShares,
    median: median, mean: mean, pct: pct, PEERS: PEERS, DEALS: DEALS, perShareFromMultiple: perShareFromMultiple, compsStats: compsStats,
    pv: pv, capm: capm, wacc: wacc, WACC_BASE: WACC_BASE, waccBuild: waccBuild,
    dcf: dcf, DCF_BASE: DCF_BASE, sensitivity: sensitivity, footballField: footballField,
    ACQ_BASE: ACQ_BASE, accretion: accretion, LBO_BASE: LBO_BASE, lbo: lbo,
    fmt: fmt, sgn: sgn, cs: cs, pctf: pctf, assign: assign
  };

  /* Node (test-engine.js, the shell's test.js): plain CommonJS export. */
  if (typeof module !== 'undefined' && module.exports) module.exports = engine;
  /* Browser: attach to the app's global. app.js normally defines IBP first;
     creating it here if missing keeps the file usable on its own (e.g. in a
     test harness). Never replace an existing IBP, or the shell's state would be lost. */
  if (typeof window !== 'undefined') {
    window.IBP = window.IBP || {};
    window.IBP.engine = engine;
  } else if (typeof IBP !== 'undefined' && IBP) {
    IBP.engine = engine;   // e.g. a Node vm context that defines IBP
  }
})();
