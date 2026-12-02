/* ==========================================================================
   test-engine.js: re-checks every worked example the tools show against the
   numbers in docs/SPEC.md section 5 (and the original course's worked
   examples that survived the port).

   Run:   node test-engine.js        (exits 1 on any mismatch)
   Use:   require('./test-engine.js').run({ quiet: true })
          -> { passed, failed, total, failures: [{ label, got, expect, tol }] }
          so the shell's test.js can include these checks in its own report.

   Each check states the value as the SPEC (or the tool's prose) states it,
   with a tolerance of half a unit in the last stated decimal. That way a
   check fails only if the number a reader SEES would change.
   ========================================================================== */
'use strict';
const path = require('path');
const E = require(path.join(__dirname, 'engine.js'));

/* Tolerance for a value stated to d decimals: half a unit in the last place
   (plus a hair for floating point), e.g. d = 2 -> 0.005. */
const tol = d => 0.5 * Math.pow(10, -d) + 1e-9;

/* Build the list of checks. Kept as a function so every run recomputes from
   the engine as it is now (nothing cached at require time). */
function buildChecks() {
  const C = [];
  // add(label, actual, expected, decimals stated)
  const add = (label, got, expect, d) => C.push({ label, got, expect, tol: tol(d == null ? 2 : d) });
  // same(label, got, expect): exact string match, for what the reader actually sees on screen.
  const same = (label, got, expect) => C.push({ label, got, expect, str: true });

  /* ---- Northfield 2025: income statement ---- */
  const b = E.northfieldBase(), is = b.is, cf = b.cf, bs = b.bs;
  add('IS revenue', is.revenue, 100, 0);
  add('IS COGS', is.cogs, 30, 0);
  add('IS gross profit', is.gross, 70, 0);
  add('IS SG&A', is.sga, 25, 0);
  add('IS R&D', is.rnd, 15, 0);
  add('IS EBITDA', is.ebitda, 30, 0);
  add('IS D&A', is.da, 5, 0);
  add('IS EBIT', is.ebit, 25, 0);
  add('IS interest', is.interest, 4, 0);
  add('IS interest = 8% of C$50M debt', 0.08 * b.open.debt, is.interest, 2);
  add('IS pre-tax income', is.ebt, 21, 0);
  add('IS tax at 25%', is.tax, 5.25);
  add('IS net income', is.ni, 15.75);

  /* ---- Opening balance sheet ---- */
  const o = b.open;
  add('Open BS cash', o.cash, 25.25);
  add('Open BS receivables', o.ar, 13, 0);
  add('Open BS inventory', o.inv, 10, 0);
  add('Open BS PP&E', o.ppe, 31, 0);
  add('Open BS licences', o.intang, 45, 0);
  add('Open BS total assets', b.openAssets, 124.25);
  add('Open BS payables', o.ap, 8, 0);
  add('Open BS debt', o.debt, 50, 0);
  add('Open BS equity', o.equity, 66.25);
  add('Open BS balances', o.ap + o.defrev + o.debt + o.equity, b.openAssets);

  /* ---- 2025 cash flow ---- */
  add('CF net income', cf.ni, 15.75);
  add('CF + D&A', cf.da, 5, 0);
  add('CF rise in receivables', cf.dNWC, 2, 0);
  add('CF cash from operations', cf.cfo, 18.75);
  add('CF capex', cf.cfi, -4, 0);
  add('CF financing', cf.cff, 0, 0);
  add('CF change in cash', cf.net, 14.75);
  const dir = E.directCashFromOps();
  add('Direct method: collected', dir.collected, 98, 0);
  add('Direct method: paid', dir.paid, 79.25);
  add('Direct method = indirect CFO', dir.cfo, 18.75);

  /* ---- Closing balance sheet ---- */
  add('Close BS cash', bs.cash, 40);
  add('Close BS receivables', bs.ar, 15, 0);
  add('Close BS inventory', bs.inv, 10, 0);
  add('Close BS PP&E (31 + 4 - 5)', bs.ppe, 30, 0);
  add('Close BS licences', bs.intang, 45, 0);
  add('Close BS total assets', bs.assets, 140);
  add('Close BS payables', bs.ap, 8, 0);
  add('Close BS debt', bs.debt, 50, 0);
  add('Close BS equity (66.25 + 15.75)', bs.equity, 82);
  add('Close BS liabilities + equity', bs.liabEq, 140);
  add('Assets rose by net income', bs.assets - b.openAssets, 15.75);

  /* ---- The 12 simulator events at 25% tax ----
     [net income, cash from operations, change in cash, assets, liabilities, equity] */
  const EV = {
    dep10:       [-7.5, 2.5, 2.5, -7.5, 0, -7.5],
    inv_cash:    [0, -10, -10, 0, 0, 0],
    inv_credit:  [0, 0, 0, 10, 10, 0],
    sell_cash:   [3.75, 13.75, 13.75, 3.75, 0, 3.75],
    sell_credit: [3.75, -1.25, -1.25, 3.75, 0, 3.75],
    capex:       [0, 0, -10, 0, 0, 0],
    borrow:      [0, 0, 20, 20, 20, 0],
    interest:    [-3, -3, -3, -3, 0, -3],
    prepay:      [0, 10, 10, 10, 10, 0],
    writedown:   [-7.5, 2.5, 2.5, -7.5, 0, -7.5],
    dividend:    [0, 0, -5, -5, 0, -5],
    issue:       [0, 0, 30, 30, 0, 30]
  };
  const names = ['net income', 'cash from ops', 'change in cash', 'assets', 'liabilities', 'equity'];
  if (E.EVENTS.length !== 12) C.push({ label: 'Simulator has 12 events', got: E.EVENTS.length, expect: 12, tol: 0 });
  Object.keys(EV).forEach(id => {
    const ev = E.findEvent(id);
    if (!ev) { C.push({ label: 'Event exists: ' + id, got: NaN, expect: 1, tol: 0 }); return; }
    const r = E.simulate(ev, E.NF.tax);
    const got = [r.ni, r.cfo, r.cash, r.assets, r.liab, r.equity];
    got.forEach((g, k) => add(`Event ${id}: ${names[k]}`, g, EV[id][k]));
    add(`Event ${id}: balances`, r.balanced ? 1 : 0, 1, 0);
  });

  /* ---- Enterprise value bridge and multiples ---- */
  const m = E.northfieldMarket();
  add('Equity value 15 x 20', m.equity, 300, 0);
  add('Net debt 50 - 40', m.netDebt, 10, 0);
  add('Enterprise value 300 + 50 - 40', m.ev, 310, 0);
  add('EV / EBITDA', m.evEbitda, 10.33);
  add('EV / Revenue', m.evRevenue, 3.10);
  add('P / E', m.pe, 19.05);
  add('EV / Net income (mismatch)', m.evNi, 19.68);
  add('Equity value / EBITDA (mismatch)', m.eqEbitda, 10.0, 1);
  const P = E.evPresets();
  ['today', 'borrow', 'raise'].forEach(k => add(`EV preset ${k}: EV stays 310`, E.evBridge(P[k]).ev, 310, 0));
  add('EV preset borrow: debt 70', P.borrow.debt, 70, 0);
  add('EV preset borrow: cash 60', P.borrow.cash, 60, 0);
  add('EV preset raise: 22M shares', P.raise.shares, 22, 0);
  add('EV preset raise: cash 70', P.raise.cash, 70, 0);
  add('EV preset raise: equity value 330', E.evBridge(P.raise).equity, 330, 0);

  /* ---- Treasury stock method ---- */
  const ts = E.treasuryShares(E.NF.shares, E.NF.options.count, E.NF.options.strike, E.NF.price);
  add('TSM proceeds 1M x C$10', ts.proceeds, 10, 0);
  add('TSM shares bought back 10 / 15', ts.bought, 0.667, 3);
  add('TSM net new shares', ts.added, 0.333, 3);
  add('TSM diluted shares', ts.diluted, 20.33);
  add('TSM: out-of-the-money options ignored', E.treasuryShares(20, 1, 20, 15).diluted, 20, 0);

  /* ---- Comps and precedents ---- */
  const all = E.compsStats(E.PEERS.map(p => p.m));
  add('Comps (all 6) median', all.median, 12.25);
  add('Comps (all 6) mean', all.mean, 13.83);
  add('Comps (all 6) 25th percentile', all.q1, 11.25);
  add('Comps (all 6) 75th percentile', all.q3, 13.625, 3);
  add('Comps (all 6) C$/share at median', all.psMedian, 17.875, 3);
  add('Comps (all 6) C$/share at 25th', all.psQ1, 16.375, 3);
  add('Comps (all 6) C$/share at 75th', all.psQ3, 19.9375, 4);
  const five = E.compsStats(E.PEERS.filter(p => !p.outlier).map(p => p.m));
  add('Comps (no outlier) median', five.median, 12.0, 1);
  add('Comps (no outlier) mean', five.mean, 11.8, 1);
  add('Comps (no outlier) 25th percentile', five.q1, 11.0, 1);
  add('Comps (no outlier) 75th percentile', five.q3, 12.5, 1);
  add('Comps (no outlier) C$/share at median', five.psMedian, 17.50);
  add('Comps (no outlier) C$/share range low', five.psQ1, 16.00);
  add('Comps (no outlier) C$/share range high', five.psQ3, 18.25);
  add('Formula check: (12.25 x 30 - 10) / 20', E.perShareFromMultiple(12.25, 30, 10, 20), 17.875, 3);
  const dl = E.compsStats(E.DEALS.map(d => d.m));
  add('Precedents median', dl.median, 15.0, 1);
  add('Precedents 25th percentile', dl.q1, 14.5, 1);
  add('Precedents 75th percentile', dl.q3, 16.0, 1);
  add('Precedents C$/share at median', dl.psMedian, 22.00);
  add('Precedents C$/share low', dl.psQ1, 21.25);
  add('Precedents C$/share high', dl.psQ3, 23.50);
  /* Names, order and multiples exactly as the lesson tables in content/30-valuation.js. */
  same('Peer names match val-comps', E.PEERS.map(p => p.n + ' ' + p.m.toFixed(1)).join(', '),
    'Aldercrest Industrial 9.5, Birchmont Manufacturing 11.0, Copperline Fabrication 12.0, Dunmore Components 12.5, Eastvale Machinery 14.0, Foxridge Industries 24.0');
  same('Outlier is Foxridge, a rumoured takeover target', E.PEERS.filter(p => p.outlier).map(p => p.n + ': ' + p.note).join(), 'Foxridge Industries: Rumoured takeover target');
  same('Deals match val-precedents', E.DEALS.map(x => [x.n, x.buyer, x.year, x.m.toFixed(1)].join(' | ')).join('; '),
    'Glenhaven Tooling | Rival maker | 2021 | 13.0; Hollins Castings | Private equity | 2022 | 14.5; Ironwood Plastics | Rival maker | 2023 | 15.0; Juniper Controls | Merged with peer | 2024 | 16.0; Kingsmere Metals | Auction | 2025 | 17.0');
  add('Comps (all 6) C$/share at the mean (val-comps)', all.psMean, 20.25);
  if (E.PEERS.filter(p => p.outlier).length !== 1) C.push({ label: 'Exactly one outlier peer', got: E.PEERS.filter(p => p.outlier).length, expect: 1, tol: 0 });

  /* ---- Football field ---- */
  const ff = E.footballField(true);
  const row = k => ff.filter(r => r.key === k)[0];
  add('Football: trading range low', row('range52').lo, 12.40);
  add('Football: trading range high', row('range52').hi, 17.80);
  add('Football: comps low', row('comps').lo, 16.38);
  add('Football: comps high', row('comps').hi, 19.94);
  add('Football: precedents low', row('precedents').lo, 21.25);
  add('Football: precedents high', row('precedents').hi, 23.50);
  add('Football: DCF low (WACC 10%, g 1.5%)', row('dcf').lo, 12.39);
  add('Football: DCF high (WACC 9%, g 2.5%)', row('dcf').hi, 15.89);
  add('Offer C$20 premium to C$15', 20 / E.NF.price - 1, 0.33);

  /* ---- DCF base case ---- */
  const d = E.dcf(E.DCF_BASE), y1 = d.yrs[0];
  add('DCF y1 revenue', y1.rev, 106.00);
  add('DCF y1 EBITDA', y1.ebitda, 31.80);
  add('DCF y1 D&A', y1.da, 5.30);
  add('DCF y1 EBIT', y1.ebit, 26.50);
  add('DCF y1 tax on EBIT', y1.taxes, 6.625, 3);
  add('DCF y1 NOPAT', y1.nopat, 19.875, 3);
  add('DCF y1 capex', y1.capex, 5.30);
  add('DCF y1 rise in working capital (15% x 6)', y1.dnwc, 0.90);
  [18.98, 20.11, 21.32, 22.60, 23.96].forEach((v, k) => add(`DCF UFCF ${2026 + k}`, d.yrs[k].fcf, v));
  add('DCF PV of years 1-5', d.pvSum, 81.28);
  // The lessons write "325.80" with a note that it is 325.795 before rounding; the exact value is
  // 325.7948. Checked at 1 decimal, which is how the tools display it (325.8), so the screen never
  // shows 325.79 next to a lesson that says 325.80.
  add('DCF terminal value', d.tv, 325.8, 1);
  same('DCF tool shows the terminal value as 325.8', E.fmt(d.tv, 1), '325.8');
  add('DCF PV of terminal value', d.pvTV, 206.95);
  add('DCF terminal value share of EV', d.tvShare, 0.718, 3);
  add('DCF enterprise value', d.ev, 288.23);
  add('DCF equity value', d.equity, 278.23);
  add('DCF value per share', d.perShare, 13.91);
  add('DCF implied exit multiple', d.impliedMult, 8.1, 1);
  const dx = E.dcf(Object.assign({}, E.DCF_BASE, { method: 'exit' }));
  add('DCF exit method: TV (40.15 x 10)', dx.tv, 401.5, 1);
  add('DCF exit method: PV of TV', dx.pvTV, 255.0, 1);
  add('DCF exit method: EV', dx.ev, 336.3, 1);
  add('DCF exit method: C$/share', dx.perShare, 16.32);  // 16.315 rounds to 16.32 at 2 dp (INVENTORY wrote 16.31)
  add('DCF exit method: implied growth', dx.impliedG, 0.033, 3);
  /* Mid-year convention, standard practice (content/41-dcf-t2.js, dcf-mid-year): cash flows at
     0.5 ... 4.5 years; a perpetuity-growth terminal value at N - 0.5 = 4.5 years; an exit-multiple
     terminal value (a sale price at the end of year 5) stays at 5 years. */
  const mg = E.dcf(Object.assign({}, E.DCF_BASE, { mid: true }));
  add('DCF mid-year: PV of years 1-5 (81.28 x 1.095^0.5)', mg.pvSum, 85.05);
  add('DCF mid-year: 2026 cash today (18.975 / 1.095^0.5)', mg.yrs[0].pv, 18.13);
  add('DCF mid-year + perpetuity growth: TV discounted 4.5 years', mg.tvYears, 4.5, 1);
  add('DCF mid-year + perpetuity growth: C$/share', mg.perShare, 14.58);
  add('DCF mid-year, TV left at 5 years (lesson step): C$/share', (mg.pvSum + d.pvTV - E.DCF_BASE.netDebt) / E.DCF_BASE.shares, 14.10);
  const mx = E.dcf(Object.assign({}, E.DCF_BASE, { mid: true, method: 'exit' }));
  add('DCF mid-year + exit multiple: TV stays at 5 years', mx.tvYears, 5, 0);
  add('DCF mid-year + exit multiple: PV of TV unchanged', mx.pvTV, dx.pvTV, 6);
  add('DCF mid-year + exit multiple: C$/share ((85.05 + 255.02 - 10) / 20)', mx.perShare, 16.50);
  add('DCF mid-year off: base case unchanged', E.dcf(Object.assign({}, E.DCF_BASE, { mid: false })).perShare, 13.91);
  const g = E.sensitivity(E.DCF_BASE, [0.085, 0.095, 0.105], [0.01, 0.02, 0.03]);
  add('Sensitivity: centre = base', g[1][1], 13.91);
  add('Sensitivity: WACC 9.5% -> 10.5% cuts', g[1][1] - g[2][1], 1.73);
  add('Sensitivity: growth 2% -> 3% adds', g[1][2] - g[1][1], 1.71);
  /* The grid on dcf-sensitivity (content/41-dcf-t2.js): WACC 8.5/9.5/10.5%, growth 1.5/2.0/2.5%.
     The DCF tool's grid uses the same steps (WACC +/- 1 point, growth +/- 0.5 point). */
  const LG = [[15.23, 16.18, 17.28], [13.22, 13.91, 14.71], [11.66, 12.18, 12.77]];
  const lg = E.sensitivity(E.DCF_BASE, [0.085, 0.095, 0.105], [0.015, 0.02, 0.025]);
  LG.forEach((row, i) => row.forEach((v, j) => add(`Lesson grid WACC ${[8.5, 9.5, 10.5][i]}% g ${[1.5, 2, 2.5][j]}%`, lg[i][j], v)));
  add('Terminal value quiz 10 / (10% - 2%)', 10 / (0.10 - 0.02), 125, 0);
  add('PV of 133.10 in 3 years at 10%', E.pv(133.1, 0.10, 3), 100.00);
  add('PV of 133.10 in 3 years at 20%', E.pv(133.1, 0.20, 3), 77.03);

  /* ---- CAPM and WACC ---- */
  const w = E.waccBuild(E.WACC_BASE);
  add('After-tax cost of debt 8% x 75%', w.rdAT, 0.060, 3);
  add('Cost of equity 3.5% + 1.2 x 5.5%', w.re, 0.101, 3);
  add('Equity weight 300 / 350', w.we, 0.857, 3);
  add('Debt weight 50 / 350', w.wd, 0.143, 3);
  add('WACC', w.wacc, 0.0951, 4);
  add('WACC via wacc()', E.wacc(300, 50, w.re, 0.08, 0.25), 0.0951, 4);
  add('DCF uses WACC rounded to 9.5%', E.DCF_BASE.wacc, Math.round(w.wacc * 1000) / 1000, 4);

  /* ---- Accretion / dilution: BigCo buys a target for 200 ---- */
  const acc = o2 => E.accretion(Object.assign({}, E.ACQ_BASE, { pStock: 0, pDebt: 0, pCash: 0 }, o2));
  const st = acc({ pStock: 1 }), db = acc({ pDebt: 1 }), ca = acc({ pCash: 1 });
  add('BigCo EPS 100 / 50', st.eps0, 2.00);
  add('BigCo P/E 40 / 2', st.buyerPE, 20, 0);
  add('Target earnings yield 12 / 200', st.targetYield, 0.060, 3);
  add('All stock: new shares 200 / 40', st.newShares, 5, 0);
  add('All stock: EPS', st.eps1, 2.0364, 4);
  add('All stock: change', st.change, 0.018, 3);
  add('All stock: cost = 1 / P/E', st.costStock, 0.050, 3);
  add('All debt: after-tax interest 200 x 7% x 75%', db.interest, 10.5, 1);
  add('All debt: EPS', db.eps1, 2.03, 2);
  add('All debt: change', db.change, 0.015, 3);
  add('All debt: cost after tax', db.costDebt, 0.0525, 4);
  add('All cash: lost interest 200 x 4% x 75%', ca.forgone, 6, 0);
  add('All cash: EPS', ca.eps1, 2.12, 2);
  add('All cash: change', ca.change, 0.060, 3);
  add('All cash: cost after tax', ca.costCash, 0.030, 3);
  add('Default calculator mix (all stock) = stock case', E.accretion(E.ACQ_BASE).eps1, 2.0364, 4);
  add('Quiz: P/E 25 buyer cost', 1 / 25, 0.040, 3);
  add('Quiz: target at 15x yields', 1 / 15, 0.067, 3);

  /* ---- LBO ---- */
  const L = E.lbo(E.LBO_BASE);
  add('LBO entry EV 10 x 10', L.entryEV, 100, 0);
  add('LBO equity in', L.eq0, 40, 0);
  add('LBO debt in', L.debt0, 60, 0);
  add('LBO year-5 EBITDA', L.ebitdaN, 13.03);
  add('LBO debt left', L.debtN, 35, 0);
  add('LBO exit EV', L.exitEV, 130.3, 1);
  add('LBO equity out', L.eqN, 95.3, 1);
  add('LBO MOIC', L.moic, 2.38);
  add('LBO IRR', L.irr, 0.19, 2);
  add('LBO gain = growth + multiple + paydown', L.fromGrowth + L.fromMultiple + L.fromPaydown, L.gain, 6);
  add('LBO gain from EBITDA growth', L.fromGrowth, 30.3, 1);
  add('LBO gain from paydown', L.fromPaydown, 25, 0);
  add('LBO no-debt comparison MOIC', L.noDebtMoic, 1.55);
  add('LBO downside: sale at 70 leaves the fund', 70 - L.debtN, 35, 0);

  /* ---- Formatters (what the reader actually sees) ---- */
  same('fmt rounds 18.975 for display', E.fmt(d.yrs[0].fcf), '18.98');
  same('fmt uses a real minus sign', E.fmt(-7.5), '−7.50');
  same('sgn shows +2.50', E.sgn(2.5), '+2.50');
  same('sgn hides -0', E.sgn(-1e-12), '0');
  same('cs formats C$', E.cs(13.911), 'C$13.91');
  same('pctf formats 9.51%', E.pctf(w.wacc, 2), '9.51%');
  return C;
}

/* Run every check. Returns a summary; prints unless quiet. */
function run(opts) {
  opts = opts || {};
  const C = buildChecks(), failures = [];
  C.forEach(c => {
    const ok = c.str ? c.got === c.expect : (isFinite(c.got) && Math.abs(c.got - c.expect) <= c.tol);
    if (!ok) failures.push(c);
  });
  if (!opts.quiet) {
    failures.forEach(f => console.log('FAIL', f.label, '| got', f.got, '| expected', f.expect, f.str ? '' : '± ' + f.tol));
    console.log(`engine: ${C.length - failures.length}/${C.length} checks passed`);
  }
  return { passed: C.length - failures.length, failed: failures.length, total: C.length, failures };
}

module.exports = { run, buildChecks };

if (require.main === module) process.exit(run().failed ? 1 : 0);
