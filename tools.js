/* ==========================================================================
   tools.js: the interactive calculators. Each registers itself as
     IBP.tools[id] = { title, blurb, presets: [...], mount(el, opts) }
   where opts = { preset, state, save }.

   Ground rules (why the code looks the way it does):
   - mount() can run many times, on different elements, at the same time (a
     tool can sit inside several question pages and on the Tools tab). So
     nothing here uses document-wide ids or module-level "current" state:
     every tool keeps its state in a closure and finds its own elements with
     root.querySelector. A WeakMap remembers the instance per element only so
     a second mount on the SAME element can clean up the first.
   - Every user change calls opts.save(stateObject) straight away, and
     mount() restores from opts.state, so closing the app mid-tool loses
     nothing. Restored values are clamped to the slider ranges, because saved
     state can be older than the current code.
   - Every finance number comes from IBP.engine (engine.js). Prose strings
     build their numbers from engine results, never from typed literals, so
     the text cannot drift from the maths.
   - Phone first: sliders are 44px tall, chips and buttons at least 44px,
     tables at most 4 narrow columns, charts redraw at their real width.
   - Every term on screen is a button: tap it for a one-line plain-language
     explanation (a small popover inside the tool). Nothing depends on hover.
   ========================================================================== */
(function () {
  'use strict';

  /* Attach to the app's IBP (app.js creates it first). Create it only if the
     file is used on its own, e.g. in a test page. Never replace it. */
  var IBP = window.IBP = window.IBP || {};
  IBP.tools = IBP.tools || {};

  /* The engine is looked up when a tool mounts, not when this file loads, so
     the order of the two <script> tags cannot break anything. */
  function eng() {
    if (!IBP.engine) throw new Error('IBP: engine.js must be loaded before a tool is mounted');
    return IBP.engine;
  }

  /* ======================================================================
     Plain-language explanations for every term a tool shows.
     key: [title, one-line explanation]. Written for a learner: each says what
     the thing is FOR, not just what the letters stand for.
     ====================================================================== */
  var TERMS = {
    revenue: ['Revenue', 'Money earned from selling products in the period, whether or not customers have paid yet. The top line.'],
    cogs: ['Cost of goods sold', 'What it cost to make the products actually sold this period: materials, factory wages, freight in.'],
    gross: ['Gross profit', 'Revenue minus cost of goods sold: what is left from sales to pay for everything else.'],
    sga: ['SG&A', 'Selling, general and administrative costs: sales staff, marketing, head office, rent. The cost of running the company rather than making the product.'],
    rnd: ['R&D', 'Research and development: spending on designing new and better products. An expense now, in the hope of sales later.'],
    ebitda: ['EBITDA', 'Operating profit before interest, tax, depreciation and amortization: roughly the cash-like profit the operations throw off before lenders, the tax office and accounting write-offs take their share. Bankers use it to compare companies however they are financed.'],
    da: ['D&A', 'Depreciation and amortization: spreading the cost of long-lived assets (machines, licences) over the years they are used. An expense, but no cash leaves when it is booked.'],
    depreciation: ['Depreciation', 'The share of a machine’s cost charged as an expense each year it is used. The cash left when the machine was bought, not now.'],
    ebit: ['EBIT', 'Operating profit after depreciation and amortization, before interest and tax: what the business earns for all its funders.'],
    interest: ['Interest', 'What lenders charge for their money. An expense, and it lowers the tax bill because it is deductible.'],
    ebt: ['Pre-tax income', 'Profit after every cost including interest, before tax. Tax is charged on this number.'],
    tax: ['Tax', 'Income tax, a percentage (here 25%) of pre-tax income. Any cost that lowers pre-tax income also lowers the tax bill.'],
    ni: ['Net income', 'Profit left for shareholders after every cost, interest and tax. The bottom line, and the first line of the cash flow statement.'],
    noncash: ['Non-cash costs', 'Expenses that lowered profit without any cash leaving this period, like depreciation or a write-down. The cash flow statement adds them back.'],
    wc: ['Working capital', 'Cash tied up in day-to-day operations: receivables plus inventory, minus payables and customer prepayments. When it grows, it soaks up cash.'],
    ar: ['Receivables', 'Money customers owe for things already sold to them: the sale is booked, the cash has not arrived.'],
    inv: ['Inventory', 'Products made or bought but not yet sold. Their cost waits on the balance sheet until they sell.'],
    ap: ['Payables', 'Money owed to suppliers for things already received. Until it is paid, the company keeps the cash.'],
    defrev: ['Deferred revenue', 'Cash received before the product is delivered. A liability (the company owes the customer) until delivery turns it into revenue.'],
    accrual: ['Accrual accounting', 'Recording a sale when it is earned and a cost when it is incurred, not when cash moves. It is why profit and cash differ.'],
    cfo: ['Cash from operations', 'Cash generated by running the business: net income, plus non-cash costs, adjusted for working capital.'],
    cfi: ['Investing cash flow', 'Cash spent on or received from long-lived assets and investments, mainly capital spending.'],
    cff: ['Financing cash flow', 'Cash to or from the company’s funders: borrowing, repaying, issuing shares, paying dividends.'],
    dcash: ['Change in cash', 'Operations + investing + financing. Added to opening cash, it gives the cash on the closing balance sheet.'],
    cash: ['Cash', 'Money in the bank: the one line the cash flow statement explains, movement by movement.'],
    ppe: ['PP&E', 'Property, plant and equipment: buildings and machines, at cost minus the depreciation charged so far.'],
    licences: ['Licences', 'Rights Northfield bought to use another firm’s technology or designs. Valuable but not physical (an intangible asset).'],
    assets: ['Total assets', 'Everything the company owns or is owed: where its money is now.'],
    liab: ['Liabilities', 'What the company owes others: suppliers, customers who prepaid, lenders.'],
    debt: ['Debt', 'Borrowed money that must be repaid with interest. Lenders are paid before shareholders.'],
    equity: ['Equity (book)', 'The owners’ claim on the balance sheet: money they put in plus profits kept in the business. Assets minus liabilities.'],
    liabeq: ['Liabilities + equity', 'Where the money came from. It always equals total assets, because it lists the same money a second way.'],
    retained: ['Retained earnings', 'All past profit not paid out as dividends. Part of equity, so it rises with net income.'],
    capex: ['Capital spending (capex)', 'Cash spent on long-lived assets like machines. Not an expense when paid: it becomes depreciation over the asset’s life.'],
    writedown: ['Write-down', 'Cutting an asset’s value because it is worth less than recorded. An expense, but no cash leaves.'],
    dividend: ['Dividend', 'Cash paid to shareholders out of profits. It lowers equity directly, without touching net income.'],
    balance: ['Balance check', 'Assets must equal liabilities plus equity, because both sides list the same money: where it is, and where it came from.'],
    eqval: ['Equity value', 'What the shareholders’ stake is worth: share price × shares (market capitalization).'],
    entval: ['Enterprise value', 'What the whole operating business is worth to everyone who funds it: equity value + debt (and other claims) − spare cash.'],
    netdebt: ['Net debt', 'Debt minus cash. It is the whole gap between enterprise value and equity value here.'],
    price: ['Share price', 'What the market pays today for one share: one small slice of the owners’ claim.'],
    shares: ['Shares outstanding', 'How many slices the ownership is cut into. Price × shares = equity value.'],
    multiple: ['Multiple', 'A value divided by a profit or sales figure. “10x EBITDA” means priced at ten years of EBITDA, so companies of different sizes can be compared.'],
    evebitda: ['EV / EBITDA', 'Enterprise value ÷ EBITDA. Both belong to all funders (EBITDA is before interest), so it compares businesses whatever their debt.'],
    evrev: ['EV / Revenue', 'Enterprise value ÷ revenue. Used when there is no profit yet; revenue comes before anyone is paid.'],
    pe: ['P / E', 'Equity value ÷ net income (or price ÷ earnings per share). Both belong to shareholders only, since net income is after interest.'],
    nm: ['n/m', 'Not meaningful: a multiple with zero or a negative number on top or bottom tells you nothing.'],
    comps: ['Comparable companies', 'Valuing a company at the multiples similar listed companies trade at today.'],
    peer: ['Peer', 'A listed company close enough in business, size, growth and margins to borrow its multiple.'],
    median: ['Median', 'The middle value once sorted. One extreme peer barely moves it, which is why bankers prefer it.'],
    mean: ['Mean (average)', 'Add them all up, divide by how many. One extreme value drags it.'],
    pctl: ['25th to 75th percentile', 'The middle half of the values: a quarter sit below the 25th percentile, a quarter above the 75th. Used as the range because it ignores the extremes.'],
    outlier: ['Outlier', 'A value far from the rest, usually for a reason the company you are valuing does not share.'],
    implied: ['Implied share price', 'Multiple × Northfield’s EBITDA = enterprise value; minus net debt = equity value; ÷ shares = value per share.'],
    precedents: ['Precedent transactions', 'Valuing a company at the multiples buyers paid in past takeovers of similar companies.'],
    control: ['Control premium', 'The extra a buyer pays over the market price to own the whole company and run it, often sharing some expected synergies.'],
    football: ['Football field', 'A chart of value ranges per share from each method side by side, with the share price or offer marked. Named for its shape.'],
    range52: ['52-week trading range', 'The lowest and highest share price over the past year: where the market itself has valued the company.'],
    offer: ['Offer price', 'What a buyer offers per share for the whole company.'],
    premium: ['Takeover premium', 'Offer price ÷ the share price before the deal, minus 1: what the buyer pays above the market to gain control.'],
    dcf: ['DCF', 'Discounted cash flow: values a business as all the cash it will produce for its funders, each year’s cash shrunk to today’s money.'],
    ufcf: ['Unlevered free cash flow', 'Cash the business produces for all its funders before interest: EBIT after tax + D&A − capex − rise in working capital.'],
    nopat: ['NOPAT', 'Operating profit after the tax it would pay with no debt: EBIT × (1 − tax rate).'],
    dnwc: ['Rise in working capital', 'Extra cash tied up in receivables and inventory as sales grow. It reduces free cash flow.'],
    wacc: ['WACC', 'The blended yearly return shareholders and lenders require, weighted by how much each provides. The discount rate for unlevered free cash flow.'],
    tg: ['Long-term growth', 'How fast cash flow grows every year after the forecast, forever. Kept near inflation, since no company outgrows the economy forever.'],
    tv: ['Terminal value', 'The value, at the end of the forecast, of every later cash flow, in one number. Usually most of a DCF’s value.'],
    gordon: ['Perpetuity growth method', 'Terminal value = next year’s cash flow ÷ (WACC − long-term growth).'],
    exitm: ['Exit multiple method', 'Terminal value = final-year EBITDA × a multiple, usually taken from today’s comps.'],
    df: ['Discount factor', '1 ÷ (1 + WACC)^years: what one dollar received that year is worth today.'],
    pv: ['Present value', 'What a future amount is worth today: cash ÷ (1 + rate)^years.'],
    midyear: ['Mid-year convention', 'Treats each year’s cash as arriving mid-year (it trickles in) rather than on the last day, so years are discounted 0.5, 1.5 … 4.5 years. A perpetuity-growth terminal value, built from the same through-the-year cash, moves to 4.5 years too; an exit-multiple terminal value is a sale on the last day of year 5, so it stays at 5. Raises value.'],
    sens: ['Sensitivity table', 'The value per share recalculated for a grid of WACC and growth rates: how much the answer depends on two guesses.'],
    impmult: ['Implied exit multiple', 'Terminal value ÷ final-year EBITDA. If it is far from what similar companies trade at, the growth guess needs another look.'],
    impg: ['Implied growth', 'The forever growth rate that would give the same terminal value as the exit multiple. A sanity check on the multiple.'],
    margin: ['EBITDA margin', 'EBITDA as a share of revenue: cents of operating profit per dollar of sales.'],
    growth: ['Revenue growth', 'How much revenue rises each year of the forecast.'],
    capm: ['CAPM', 'The standard recipe for the cost of equity: risk-free rate + beta × equity risk premium.'],
    rf: ['Risk-free rate', 'The return on an (almost) riskless investment, usually a long-term government bond yield.'],
    beta: ['Beta', 'How much the stock tends to move when the whole market moves: 1.2 means about 12% when the market moves 10%.'],
    erp: ['Equity risk premium', 'The extra yearly return investors demand, on average, for owning stocks rather than risk-free bonds.'],
    re: ['Cost of equity', 'The yearly return shareholders require. Higher than debt’s, because they are paid last and nothing is guaranteed.'],
    rd: ['Cost of debt', 'The interest rate lenders charge.'],
    rdat: ['After-tax cost of debt', 'Interest rate × (1 − tax rate): what debt really costs once the tax saved on interest is counted.'],
    weights: ['Weights', 'Each funder’s share of total funding at market value: equity ÷ (equity + debt), and debt ÷ (equity + debt).'],
    mktval: ['Market value', 'What something is worth at today’s prices (for equity: share price × shares), not the accounting figure.'],
    taxrate: ['Tax rate', 'The share of pre-tax profit paid as tax. 25% here for easy arithmetic; Canadian combined corporate rates are about 26 to 27%.'],
    eps: ['Earnings per share (EPS)', 'Net income ÷ number of shares. Accretion and dilution are measured on it.'],
    accretive: ['Accretive / dilutive', 'A deal is accretive if the buyer’s earnings per share rise because of it, dilutive if they fall.'],
    eyield: ['Earnings yield', 'Earnings ÷ price: cents of yearly profit per dollar paid. It is 1 ÷ P/E.'],
    synergies: ['Synergies', 'Extra profit from combining two companies: costs cut (one head office) or extra sales (selling each other’s products).'],
    blended: ['Blended cost of funding', 'The after-tax cost of each kind of money used (cash, debt, new shares), weighted by how much of the price each pays.'],
    coststock: ['Cost of paying in shares', 'Each new share hands over a slice of the buyer’s earnings, so paying in stock costs the buyer’s earnings yield: 1 ÷ its P/E.'],
    costcash: ['Cost of using cash', 'The interest the cash was earning, after tax: spend it and that income is gone.'],
    costdebt: ['Cost of new debt', 'The interest rate on the new loan, after tax, because interest is deductible.'],
    pricepaid: ['Purchase price', 'What the buyer pays for all of the target’s shares.'],
    pfni: ['Pro forma net income', 'The combined company’s net income after the deal, including its financing costs and synergies.'],
    lbo: ['LBO', 'Leveraged buyout: a fund buys a company mostly with borrowed money, repays the debt from the company’s own cash flow, and sells it a few years later.'],
    pefund: ['Private equity fund', 'A pool of investors’ money that buys whole companies, improves them and sells them, usually within 3 to 7 years.'],
    entry: ['Entry multiple', 'The purchase price as a multiple of EBITDA.'],
    exitmult: ['Exit multiple', 'The sale price as a multiple of EBITDA when the fund sells.'],
    leverage: ['Debt share of the price', 'How much of the purchase price is borrowed. More debt means a smaller cheque from the fund and more of the gain for it, but more risk.'],
    paydown: ['Debt paydown', 'Debt repaid from the company’s own cash before the sale. Each dollar repaid is a dollar of the sale price that goes to the fund instead of the lenders.'],
    moic: ['MOIC', 'Multiple on invested capital: money out ÷ money in. 2.4x means every dollar became 2.40.'],
    irr: ['IRR', 'Internal rate of return: the yearly compound return that turns the money put in into the money taken out.']
  };

  /* ======================================================================
     Small shared helpers
     ====================================================================== */

  function qs(root, sel) { return root.querySelector(sel); }
  function qsa(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function isObj(x) { return x != null && typeof x === 'object' && !Array.isArray(x); }

  /* A tappable term. text defaults to the term's own title. */
  function term(key, text) {
    var t = TERMS[key];
    if (!t) return text || key;   // unknown key: plain text, never a broken button
    return '<button type="button" class="ibp-term" data-term="' + key + '" aria-expanded="false">' + (text || t[0]) + '</button>';
  }

  /* Tap-to-explain, wired once per tool root. The popover lives INSIDE the
     tool (absolutely positioned under the tapped term), so it scrolls with
     the content and needs no page-level element or id. Tap the same term,
     anywhere else in the tool, the close button, or press Escape to close. */
  function wireTerms(root, cleanup) {
    var pop = null, forBtn = null;
    function close() {
      if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
      if (forBtn) forBtn.setAttribute('aria-expanded', 'false');
      pop = null; forBtn = null;
    }
    function open(btn) {
      var t = TERMS[btn.getAttribute('data-term')];
      if (!t) return;
      close();
      pop = document.createElement('div');
      pop.className = 'ibp-pop';
      pop.setAttribute('role', 'note');
      pop.innerHTML = '<b>' + t[0] + '</b> ' + t[1] + '<button type="button" class="ibp-pop-x" aria-label="Close explanation">×</button>';
      root.appendChild(pop);
      var rr = root.getBoundingClientRect(), br = btn.getBoundingClientRect();
      pop.style.top = (br.bottom - rr.top + 6) + 'px';
      forBtn = btn;
      btn.setAttribute('aria-expanded', 'true');
    }
    function onClick(e) {
      var b = e.target.closest ? e.target.closest('.ibp-term') : null;
      if (b && root.contains(b)) { e.preventDefault(); if (b === forBtn) close(); else open(b); return; }
      if (pop && (!pop.contains(e.target) || e.target.closest('.ibp-pop-x'))) close();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    // Any slider move redraws numbers; an open explanation would then sit in the wrong place.
    root.addEventListener('input', close);
    cleanup.push(function () { close(); root.removeEventListener('click', onClick); root.removeEventListener('keydown', onKey); root.removeEventListener('input', close); });
  }

  /* Clamp a restored or typed value into a slider's range and step grid.
     Saved state can come from an older version with different ranges, and a
     value off the step grid would make the browser silently move the thumb. */
  function clampTo(def, v) {
    v = +v;
    if (!isFinite(v)) return def.def;
    v = Math.min(def.max, Math.max(def.min, v));
    var steps = Math.round((v - def.min) / def.step);
    return +(def.min + steps * def.step).toFixed(6);
  }

  /* Range slider markup. The value readout sits on the same line as the
     label, so the reader sees the number without lifting the thumb. */
  function sliderHTML(d) {
    return '<div class="ibp-sl" data-k="' + d.k + '"><div class="ibp-sl-top"><span class="ibp-sl-lab">' + d.label +
      '</span><output class="ibp-sl-out"></output></div><input type="range" min="' + d.min + '" max="' + d.max + '" step="' + d.step +
      '" aria-label="' + d.aria + '"></div>';
  }

  /* Wire a set of sliders to a state object (values kept in slider units,
     e.g. 6 for 6%). onChange(key) runs on every move. Returns set(), used by
     presets and reset to move thumbs programmatically. */
  function bindSliders(root, defs, st, onChange) {
    var byK = {};
    defs.forEach(function (d) {
      var box = qs(root, '.ibp-sl[data-k="' + d.k + '"]');
      if (!box) return;
      var inp = qs(box, 'input'), out = qs(box, 'output');
      byK[d.k] = { d: d, inp: inp, out: out };
      st[d.k] = clampTo(d, st[d.k] == null ? d.def : st[d.k]);
      inp.value = st[d.k];
      out.textContent = d.show(st[d.k]);
      inp.addEventListener('input', function () {
        st[d.k] = clampTo(d, inp.value);
        out.textContent = d.show(st[d.k]);
        onChange(d.k);
      });
    });
    return function set(k, v) {
      var s = byK[k]; if (!s) return;
      st[k] = clampTo(s.d, v);
      s.inp.value = st[k];
      s.out.textContent = s.d.show(st[k]);
    };
  }

  /* Horizontal bars drawn in HTML: rows [{lab, from, to, cls, val, hl, segs}].
     HTML rather than SVG because the label and value wrap naturally on a
     narrow screen. cls picks a colour class (is, cf, bs, ev, mut, neg). */
  function barRows(rows, max, min) {
    min = min || 0;
    var span = (max - min) || 1;
    return '<div class="ibp-bars">' + rows.map(function (r) {
      var segs = r.segs || [{ from: r.from, to: r.to, cls: r.cls }];
      var fills = segs.map(function (g) {
        var a = Math.min(g.from, g.to), b = Math.max(g.from, g.to);
        var left = (a - min) / span * 100, w = Math.max(0.6, (b - a) / span * 100);
        return '<span class="ibp-fill ibp-bg-' + (g.cls || 'mut') + (g.dash ? ' ibp-dash' : '') + '" style="left:' + left.toFixed(2) + '%;width:' + w.toFixed(2) + '%"></span>';
      }).join('');
      return '<div class="ibp-bar' + (r.hl ? ' ibp-hl' : '') + (r.dim ? ' ibp-dim' : '') + '"><span class="ibp-bar-lab">' + r.lab +
        '</span><span class="ibp-bar-val">' + r.val + '</span><span class="ibp-trk">' + fills + '</span></div>';
    }).join('') + '</div>';
  }

  /* A valuation multiple as the lessons write it: 11.25 and 13.63 keep two
     decimals, 14.5 and 16.0 keep one. Plain 1-decimal rounding would show the
     comps percentiles as 11.3 to 13.6, which the lessons never say. */
  function multStr(E, x) {
    var s = E.fmt(x, 2);
    return /\d\.\d0$/.test(s) ? s.slice(0, -1) : s;
  }

  /* Key-figure tiles. */
  function kpis(list) {
    return '<div class="ibp-kpis">' + list.map(function (x) {
      return '<div class="ibp-kpi"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>';
    }).join('') + '</div>';
  }

  /* "Why?" box. If the text opens with its own "Why ...?" question, that becomes the bold label. */
  function why(text) {
    var m = text.match(/^(Why[^?]*\?)\s*/);
    return '<div class="ibp-why">' + (m ? '<b>' + m[1] + '</b> ' + text.slice(m[0].length) : '<b>Why?</b> ' + text) + '</div>';
  }

  /* A row of choice chips; the active one is marked and aria-pressed. */
  function chips(items, active, attr) {
    return '<div class="ibp-chips">' + items.map(function (it) {
      var on = it[0] === active;
      return '<button type="button" class="ibp-chip' + (on ? ' ibp-on' : '') + '" data-' + attr + '="' + it[0] + '" aria-pressed="' + on + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }

  /* SVG string builder. */
  function sv(tag, attrs, text) {
    var a = Object.keys(attrs).map(function (k) { return k + '="' + attrs[k] + '"'; }).join(' ');
    return '<' + tag + ' ' + a + '>' + (text == null ? '' : text) + '</' + tag + '>';
  }

  /* An SVG that redraws at the real pixel size of its box whenever the box
     resizes (rotation, split view, the shell's layout). Without this a chart
     drawn at one width would stretch or squash its text at another. The
     observer is disconnected on destroy so a re-mounted tool leaves nothing
     running. */
  function liveSvg(svg, draw, cleanup) {
    var box = svg.parentNode;
    var go = function () { var W = box.clientWidth, H = box.clientHeight; if (W > 0 && H > 0) draw(W, H); };
    var ro = null;
    if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(function () { go(); }); ro.observe(box); }
    else window.addEventListener('resize', go);
    go();
    cleanup.push(function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', go); });
    return go;
  }

  /* Step-through: one idea per step, Back/Next under the content.
     cfg = { steps: [{ f, s, w, p: {q, o, a, why} }], draw(picEl, i), start, onStep(i) }.
     f = the formula line, s = plain explanation, w = "Why?" box,
     p = optional predict-first question for that step. */
  function stepper(host, cfg) {
    host.innerHTML = '<div class="ibp-step"><div class="ibp-step-f"></div><p class="ibp-step-s"></p><div class="ibp-pic"></div>' +
      '<div class="ibp-step-p"></div><div class="ibp-step-w"></div><div class="ibp-ctl"><button type="button" class="ibp-btn" data-st="back">Back</button>' +
      '<span class="ibp-k" aria-live="polite"></span><button type="button" class="ibp-btn ibp-pri" data-st="next">Next step</button></div></div>';
    var n = cfg.steps().length, i = Math.max(0, Math.min(n - 1, cfg.start | 0)), answered = {};
    var f = qs(host, '.ibp-step-f'), s = qs(host, '.ibp-step-s'), pic = qs(host, '.ibp-pic'), pq = qs(host, '.ibp-step-p'),
      wq = qs(host, '.ibp-step-w'), back = qs(host, '[data-st="back"]'), next = qs(host, '[data-st="next"]'), k = qs(host, '.ibp-k');
    function render() {
      var st = cfg.steps()[i];   // steps is a function so numbers are rebuilt from the latest inputs
      cfg.draw(pic, i, st);
      f.innerHTML = st.f || '';
      s.innerHTML = st.s || '';
      wq.innerHTML = st.w ? why(st.w) : '';
      if (st.p) {
        var a = answered[i];
        pq.innerHTML = '<div class="ibp-predict"><p>Predict first: ' + st.p.q + '</p><div class="ibp-chips">' + st.p.o.map(function (o, j) {
          return '<button type="button" class="ibp-chip' + (a != null && j === st.p.a ? ' ibp-on' : '') + '" data-pj="' + j + '">' + o + '</button>';
        }).join('') + '</div>' + (a != null ? '<div class="ibp-ans">' + (a === st.p.a ? '<span class="ibp-ok">Right.</span> ' : '<span class="ibp-no">Not quite.</span> ') + st.p.why + '</div>' : '') + '</div>';
      } else pq.innerHTML = '';
      k.textContent = 'Step ' + (i + 1) + ' of ' + n;
      back.disabled = i === 0;
      next.textContent = i < n - 1 ? 'Next step' : 'Start over';
    }
    host.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t || !host.contains(t)) return;
      if (t.hasAttribute('data-pj')) { answered[i] = +t.getAttribute('data-pj'); render(); return; }
      var a = t.getAttribute('data-st');
      if (a === 'next') { i = (i + 1) % n; render(); cfg.onStep(i); }
      else if (a === 'back' && i > 0) { i--; render(); cfg.onStep(i); }
    });
    render();
    // go(j): jump straight to step j (used by the links tool when a row is tapped).
    function go(j) { if (j >= 0 && j < n && j !== i) { i = j; render(); cfg.onStep(i); } }
    return { redraw: render, index: function () { return i; }, go: go };
  }

  /* Per-element instance registry, so mounting twice on one element cleans up first. */
  var instances = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

  /* Register a tool. def.mount(ctx) builds it; ctx = { root, E, preset, state, save, cleanup }. */
  function register(id, def) {
    IBP.tools[id] = {
      title: def.title,
      blurb: def.blurb,
      presets: def.presets || [],
      mount: function (el, opts) {
        opts = opts || {};
        if (instances && instances.get(el)) instances.get(el).destroy();
        var cleanup = [];
        el.innerHTML = '';
        var root = document.createElement('div');
        root.className = 'ibp-tool ibp-tool-' + id;
        el.appendChild(root);
        // save() gets a deep copy, so later changes to our live state never alter what was stored.
        var userSave = typeof opts.save === 'function' ? opts.save : null;
        var save = function (obj) { if (!userSave) return; try { userSave(JSON.parse(JSON.stringify(obj))); } catch (e) { /* storage problems must not break the tool */ } };
        wireTerms(root, cleanup);
        def.mount({ root: root, E: eng(), preset: opts.preset, state: isObj(opts.state) ? opts.state : null, save: save, cleanup: cleanup });
        var inst = { destroy: function () { cleanup.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } }); if (instances) instances.delete(el); } };
        if (instances) instances.set(el, inst);
        return inst;
      }
    };
  }

  /* ======================================================================
     sim: trace one event through Northfield's three statements
     ====================================================================== */
  /* Narration, one function per event: [income statement, cash flow,
     balance sheet, why it matters]. Every number comes from simulate(). */
  function simNarr(E, id, r) {
    var fmt = E.fmt, sgn = E.sgn;
    var taxLess = 'tax is ' + fmt(Math.abs(r.tax)) + (r.tax < 0 ? ' lower' : ' higher');
    var N = {
      dep10: [
        'Depreciation is an expense, so pre-tax income falls by ' + fmt(r.i.da) + '. Tax is ' + E.pctf(E.NF.tax, 0) + ' of pre-tax income, so ' + taxLess + '. Net income ' + sgn(r.ni) + '.',
        'Start from net income, ' + sgn(r.ni) + '. Nobody was paid the depreciation, so reverse that deduction: ' + sgn(r.nonCash) + '. Cash from operations ' + sgn(r.cfo) + '.',
        'PP&amp;E ' + sgn(r.b.ppe) + ': the machines’ remaining book value fell. Equity ' + sgn(r.equity) + ': ' + term('retained', 'retained earnings') + ' shrank with the lower profit.',
        'Depreciation itself isn’t cash, but the tax bill is, and it fell. That ' + fmt(r.cash) + ' of tax saved is the only real cash effect.'],
      inv_cash: [
        'Nothing. Buying inventory isn’t an expense: the goods haven’t been sold, so their cost waits on the balance sheet until they are.',
        'Inventory, a non-cash asset, rose by ' + fmt(r.b.inv) + ' and was paid in cash: cash from operations ' + sgn(r.cfo) + '.',
        'Cash ' + sgn(r.cash) + ', inventory ' + sgn(r.b.inv) + '. Total assets unchanged: one asset turned into another, so the owners are no poorer.',
        'Cash turned into goods on a shelf. No profit yet, less cash: that’s ' + term('wc', 'working capital') + ' soaking up cash.'],
      inv_credit: [
        'Nothing. No sale, no expense.',
        'Inventory ' + sgn(r.b.inv) + ' would use cash, but payables ' + sgn(r.b.ap) + ' means the supplier hasn’t been paid yet. Net effect on cash: ' + sgn(r.cfo) + '.',
        'Inventory ' + sgn(r.b.inv) + ' on the asset side, payables ' + sgn(r.b.ap) + ' on the liability side: the supplier is funding the inventory for now.',
        'A liability that grows is someone else’s money you’re holding for now. That’s why payables are subtracted in working capital.'],
      sell_cash: [
        'Revenue ' + sgn(r.i.revenue) + '. Cost of goods sold ' + sgn(r.i.cogs) + ': the inventory’s cost becomes an expense now, matched to the sale. Pre-tax income ' + sgn(r.ebt) + ', ' + taxLess + ', net income ' + sgn(r.ni) + '.',
        'Net income ' + sgn(r.ni) + '. The ' + fmt(r.i.cogs) + ' of inventory behind the sale was paid for earlier, so add it back: inventory falling releases cash. Cash from operations ' + sgn(r.cfo) + '.',
        'Cash ' + sgn(r.cash) + ', inventory ' + sgn(r.b.inv) + ': assets ' + sgn(r.assets) + '. Equity ' + sgn(r.equity) + ': the profit belongs to the owners.',
        'Cash rose by the full ' + fmt(r.i.revenue) + ' of sales less ' + fmt(r.tax) + ' of tax, because the inventory was paid for earlier.'],
      sell_credit: [
        'Same as a cash sale: revenue ' + sgn(r.i.revenue) + ', cost of goods sold ' + sgn(r.i.cogs) + ', net income ' + sgn(r.ni) + '. The sale counts now, though the customer pays later (' + term('accrual', 'accrual accounting') + ').',
        'Net income ' + sgn(r.ni) + ', inventory released ' + sgn(-r.b.inv) + ', but the ' + fmt(r.i.revenue) + ' of revenue is an IOU, not cash: subtract the rise in receivables, ' + sgn(-r.b.ar) + '. Cash from operations ' + sgn(r.cfo) + ' (the tax is assumed paid now).',
        'Cash ' + sgn(r.cash) + ', receivables ' + sgn(r.b.ar) + ', inventory ' + sgn(r.b.inv) + ': assets ' + sgn(r.assets) + '. Equity ' + sgn(r.equity) + '.',
        'A profitable sale that lowered cash: profit counted money the bank hasn’t seen. The clearest case of why profit isn’t cash.'],
      capex: [
        'Nothing this year. Swapping cash for equipment doesn’t make the owners poorer, so it isn’t an expense. Its cost reaches the income statement later, as depreciation.',
        'Operations: no change. But cash did leave, so it shows under investing: ' + sgn(r.cfi) + '.',
        'Cash ' + sgn(r.cash) + ', PP&amp;E ' + sgn(r.b.ppe) + '. Total assets unchanged.',
        'Capital spending is the cash moment; depreciation is the profit moment, spread over the equipment’s life.'],
      borrow: [
        'Nothing. Borrowed money isn’t income: it has to be paid back. Interest becomes an expense from next period.',
        'Financing: ' + sgn(r.cff) + '.',
        'Cash ' + sgn(r.cash) + ' on the asset side, debt ' + sgn(r.b.debt) + ' on the liability side: the bank’s money, now in Northfield’s account.',
        'Cash and debt rise together, which is why borrowing doesn’t change ' + term('entval', 'enterprise value') + '.'],
      interest: [
        'Interest is a cost: pre-tax income ' + sgn(-r.i.interest) + '. It’s tax-deductible, so ' + taxLess + '. Net income ' + sgn(r.ni) + '.',
        'Interest is paid in cash, so there’s nothing to reverse. Cash from operations ' + sgn(r.cfo) + '.',
        'Cash ' + sgn(r.cash) + ', equity ' + sgn(r.equity) + '.',
        fmt(r.i.interest) + ' of interest costs only ' + fmt(-r.ni) + ' after tax. That tax saving is why debt is cheaper than equity, and it shows up again in ' + term('wacc') + '.'],
      prepay: [
        'Nothing. Revenue counts when the product is delivered (next year), not when the cash arrives.',
        'Cash arrived without any revenue, so add the rise in deferred revenue: ' + sgn(r.b.defrev) + '.',
        'Cash ' + sgn(r.cash) + ', and a liability, ' + term('defrev', 'deferred revenue') + ', ' + sgn(r.b.defrev) + ': Northfield owes the customer the product (or the money back).',
        'Cash before revenue: the mirror image of a sale on credit.'],
      writedown: [
        'A licence Northfield bought is now worth less than recorded (say the product line it covers is being dropped), so ' + fmt(r.i.impair) + ' is written off as an expense. Pre-tax income ' + sgn(-r.i.impair) + ', ' + taxLess + ', net income ' + sgn(r.ni) + '.',
        'Nobody was paid anything: the cash left when the licence was bought. Reverse the deduction: ' + sgn(r.nonCash) + '. Cash from operations ' + sgn(r.cfo) + ', from the lower tax.',
        'Licences ' + sgn(r.b.intang) + ', cash ' + sgn(r.cash) + ': assets ' + sgn(r.assets) + '. Equity ' + sgn(r.equity) + '.',
        'Same shape as depreciation. In interviews, assume a write-down is tax-deductible unless told otherwise; in real life the tax treatment can differ.'],
      dividend: [
        'Nothing. A dividend isn’t a cost of running the business; it hands profit back to the owners.',
        'Financing: ' + sgn(r.cff) + '.',
        'Cash ' + sgn(r.cash) + ', equity ' + sgn(r.equity) + ': the owners took part of their claim out as cash.',
        'Dividends reduce equity directly, without touching net income.'],
      issue: [
        'Nothing. Selling shares isn’t earning money: investors are buying a slice of ownership.',
        'Financing: ' + sgn(r.cff) + '.',
        'Cash ' + sgn(r.cash) + ', equity ' + sgn(r.equity) + ': new owners put money in, so the owners’ claim grows.',
        'This is what a growing company does when it raises equity: new shares for cash. Equity capital markets bankers run these offerings.']
    };
    return N[id];
  }

  /* The rows of each statement for one event's CHANGES: [term key, label, value, kind]. */
  function simRows(E, r) {
    var i = r.i, b = r.b;
    return {
      is: [['revenue', 'Revenue', i.revenue], ['cogs', 'Cost of goods sold', -i.cogs], ['depreciation', 'Depreciation', -i.da], ['writedown', 'Write-down', -i.impair],
        ['interest', 'Interest', -i.interest], ['ebt', 'Pre-tax income', r.ebt, 'tot'], ['tax', 'Tax at ' + E.pctf(E.NF.tax, 0), -r.tax], ['ni', 'Net income', r.ni, 'tot']],
      cf: [['ni', 'Net income', r.ni], ['noncash', '+ Non-cash costs', r.nonCash], ['ar', 'Receivables', -b.ar, 'sub'], ['inv', 'Inventory', -b.inv, 'sub'], ['ap', 'Payables', b.ap, 'sub'],
        ['defrev', 'Deferred revenue', b.defrev, 'sub'], ['cfo', 'Cash from operations', r.cfo, 'tot'], ['cfi', 'Investing', r.cfi], ['cff', 'Financing', r.cff], ['dcash', 'Change in cash', r.cash, 'tot']],
      bs: [['cash', 'Cash', r.cash], ['ar', 'Receivables', b.ar], ['inv', 'Inventory', b.inv], ['ppe', 'PP&amp;E', b.ppe], ['licences', 'Licences', b.intang], ['assets', 'Total assets', r.assets, 'tot'],
        ['ap', 'Payables', b.ap], ['defrev', 'Deferred revenue', b.defrev], ['debt', 'Debt', b.debt], ['equity', 'Equity', r.equity], ['liabeq', 'Liabilities + equity', r.liab + r.equity, 'tot']]
    };
  }

  register('sim', {
    title: 'Trace an event through the three statements',
    blurb: 'Pick an event, predict what happens to cash, then step through the income statement, cash flow statement and balance sheet of Northfield Co., with tax at 25%.',
    // { id, label }: the ids are the SPEC section 6 presets used by lesson tool blocks; the labels are
    // what the shell's Tools screen shows on its preset chips (the ids alone read like code).
    presets: [
      { id: 'dep10', label: 'Depreciation +10' }, { id: 'inv_cash', label: 'Buy inventory, cash' }, { id: 'inv_credit', label: 'Buy inventory, credit' },
      { id: 'sell_cash', label: 'Sell, cash' }, { id: 'sell_credit', label: 'Sell, credit' }, { id: 'capex', label: 'Buy equipment' },
      { id: 'borrow', label: 'Borrow' }, { id: 'interest', label: 'More interest' }, { id: 'prepay', label: 'Customer prepays' },
      { id: 'writedown', label: 'Write-down' }, { id: 'dividend', label: 'Dividend' }, { id: 'issue', label: 'Issue shares' }
    ],
    mount: function (c) {
      var E = c.E, root = c.root, sgn = E.sgn;
      var S = c.state || {};
      // state: ev = event id, stage 0-3 (0 = not started), guess = predicted cash direction, tab = statement shown
      var st = {
        ev: E.findEvent(S.ev) ? S.ev : (E.findEvent(c.preset) ? c.preset : 'dep10'),
        stage: Math.max(0, Math.min(3, S.stage | 0)),
        guess: S.guess === 0 || S.guess === 1 || S.guess === 2 ? S.guess : null,
        tab: Math.max(1, Math.min(3, S.tab | 0 || 1))
      };
      if (st.tab > Math.max(1, st.stage)) st.tab = Math.max(1, st.stage);
      root.innerHTML =
        '<label class="ibp-field"><span>Event</span><select class="ibp-sel" aria-label="Choose an event">' +
        E.EVENTS.map(function (e) { return '<option value="' + e.id + '">' + e.label + '</option>'; }).join('') + '</select></label>' +
        '<div class="ibp-predict ibp-sim-pred"></div>' +
        '<div class="ibp-tabs" role="tablist"></div><div class="ibp-sim-card"></div><div class="ibp-sim-narr"></div>' +
        '<div class="ibp-ctl"><button type="button" class="ibp-btn" data-a="back">Back</button><span class="ibp-k" aria-live="polite"></span>' +
        '<button type="button" class="ibp-btn ibp-pri" data-a="next"></button></div>';
      var sel = qs(root, '.ibp-sel');
      var NAMES = ['', 'Income statement', 'Cash flow', 'Balance sheet'], KEYS = ['', 'is', 'cf', 'bs'];

      function render() {
        var ev = E.findEvent(st.ev), r = E.simulate(ev, E.NF.tax), R = simRows(E, r), N = simNarr(E, ev.id, r);
        sel.value = st.ev;
        // The predict-first prompt: the right answer is the sign of the change in cash.
        var truth = r.cash > 1e-9 ? 0 : r.cash < -1e-9 ? 1 : 2;
        qs(root, '.ibp-sim-pred').innerHTML = '<p>Predict first: what happens to Northfield’s ' + term('cash', 'cash') + '?</p>' +
          chips([[0, 'Cash goes up'], [1, 'Cash goes down'], [2, 'No change']].map(function (x) { return [String(x[0]), x[1]]; }), st.guess == null ? null : String(truth), 'g') +
          (st.guess != null ? '<div class="ibp-ans">' + (st.guess === truth ? '<span class="ibp-ok">Right.</span>' : '<span class="ibp-no">Not quite.</span>') +
            ' Cash changes by ' + sgn(r.cash) + '. Step through to see why.</div>' : '');
        // Tabs: a statement unlocks when you reach it, so the prediction is made before the answer shows.
        qs(root, '.ibp-tabs').innerHTML = [1, 2, 3].map(function (n) {
          var open = n <= Math.max(1, st.stage);
          return '<button type="button" role="tab" class="ibp-tab ibp-tab-' + KEYS[n] + (st.tab === n ? ' ibp-on' : '') + '" data-tab="' + n + '" aria-selected="' + (st.tab === n) + '"' + (open ? '' : ' disabled') + '>' + NAMES[n] + '</button>';
        }).join('');
        var show = st.tab, reached = st.stage >= show;
        qs(root, '.ibp-sim-card').innerHTML = '<div class="ibp-st ibp-st-' + KEYS[show] + ' ibp-live"><table class="ibp-tbl"><thead><tr><th>' + NAMES[show] +
          '</th><th>Change</th></tr></thead><tbody>' + R[KEYS[show]].map(function (x) {
            var v = x[2], z = Math.abs(v) < 1e-9, ch = reached && !z;
            return '<tr class="' + (ch ? 'ibp-ch ' : '') + (x[3] === 'tot' ? 'ibp-tot ' : '') + (x[3] === 'sub' ? 'ibp-sub' : '') + '"><td>' + term(x[0], x[1]) + '</td><td>' +
              (reached ? (z ? '–' : sgn(v)) : '?') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
        var L = [];
        if (st.stage === 0) L.push('<p class="ibp-note">Make a prediction, or tap the button below to start with the income statement.</p>');
        else if (reached) {
          L.push('<p>' + N[show - 1] + '</p>');
          if (show === 3) {
            var par = function (x) { return x < -1e-9 ? '(' + sgn(x) + ')' : sgn(x); };
            L.push('<p>' + term('balance', 'Check') + ': change in assets ' + sgn(r.assets) + ' = liabilities ' + sgn(r.liab) + ' + equity ' + sgn(r.equity) + ' ' +
              (r.balanced ? '<span class="ibp-ok">balances ✓</span>' : '<span class="ibp-no">does not balance</span>') + '</p>');
            L.push(why('Why did cash move by exactly ' + sgn(r.cash) + '? Cash = liabilities + equity − non-cash assets, so the change in cash = ' + par(r.liab) + ' + ' + par(r.equity) +
              ' − ' + par(r.assets - r.cash) + ' = <b>' + sgn(r.cash) + '</b>. Every line of the cash flow statement is one of these balance sheet changes.'));
            L.push('<p><b>Why it matters:</b> ' + N[3] + '</p>');
          }
        }
        qs(root, '.ibp-sim-narr').innerHTML = L.join('');
        qs(root, '[data-a="back"]').disabled = st.stage === 0;
        qs(root, '[data-a="next"]').textContent = st.stage === 0 ? 'Show income statement' : st.stage < 3 ? 'Next statement' : 'Try another event';
        // Empty before the first step: "Not started" wrapped into three lines beside the long first button.
        qs(root, '.ibp-k').textContent = st.stage === 0 ? '' : 'Step ' + st.stage + ' of 3';
      }
      function commit() { render(); c.save({ ev: st.ev, stage: st.stage, guess: st.guess, tab: st.tab }); }

      sel.addEventListener('change', function () { st.ev = sel.value; st.stage = 0; st.guess = null; st.tab = 1; commit(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || !root.contains(b) || b.classList.contains('ibp-term')) return;
        if (b.hasAttribute('data-g')) { st.guess = +b.getAttribute('data-g'); if (st.stage === 0) { st.stage = 1; st.tab = 1; } commit(); }
        else if (b.hasAttribute('data-tab')) { st.tab = +b.getAttribute('data-tab'); commit(); }
        else if (b.getAttribute('data-a') === 'next') {
          if (st.stage < 3) { st.stage++; st.tab = st.stage; }
          else { var k = E.EVENTS.indexOf(E.findEvent(st.ev)); st.ev = E.EVENTS[(k + 1) % E.EVENTS.length].id; st.stage = 0; st.guess = null; st.tab = 1; }
          commit();
        } else if (b.getAttribute('data-a') === 'back' && st.stage > 0) { st.stage--; st.tab = Math.max(1, st.stage); commit(); }
      });
      render();
    }
  });

  /* ======================================================================
     links: the three linked statements of Northfield, rows lighting up
     ====================================================================== */
  register('links', {
    title: 'How the three statements link',
    blurb: 'Northfield’s 2025 income statement, cash flow statement and balance sheet. Each step lights up one link between them; tap a row to jump to its link.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, b = E.northfieldBase(), is = b.is, cf = b.cf, bs = b.bs, o = b.open;
      var arrow = function (a, z) { return fmt(a) + ' → ' + fmt(z); };
      // [term key, label, value text, link id, total?]
      var L = {
        is: [['revenue', 'Revenue', fmt(is.revenue)], ['cogs', 'Costs before D&amp;A', fmt(-(is.cogs + is.opex))], ['da', 'D&amp;A', fmt(-is.da), 'is.da'],
          ['interest', 'Interest', fmt(-is.interest)], ['tax', 'Tax', fmt(-is.tax)], ['ni', 'Net income', fmt(is.ni), 'is.ni', 1]],
        cf: [['cash', 'Opening cash', fmt(o.cash), 'cf.start'], ['ni', 'Net income', fmt(cf.ni), 'cf.ni'], ['da', '+ D&amp;A', '+' + fmt(cf.da), 'cf.da'],
          ['ar', '− Rise in receivables', fmt(-cf.dNWC), 'cf.wc'], ['cfo', 'Cash from operations', fmt(cf.cfo), '', 1], ['capex', '− Capital spending', fmt(cf.cfi), 'cf.capex'],
          ['cff', 'Financing', fmt(cf.cff), 'cf.cff'], ['dcash', 'Change in cash', E.sgn(cf.net), 'cf.net', 1], ['cash', 'Ending cash', fmt(bs.cash), 'cf.end', 1]],
        bs: [['cash', 'Cash', arrow(o.cash, bs.cash), 'bs.cash'], ['ar', 'Receivables', arrow(o.ar, bs.ar), 'bs.ar'], ['inv', 'Inventory', arrow(o.inv, bs.inv)],
          ['ppe', 'PP&amp;E', arrow(o.ppe, bs.ppe), 'bs.ppe'], ['licences', 'Licences', arrow(o.intang, bs.intang)], ['assets', 'Total assets', arrow(b.openAssets, bs.assets), 'bs.ta', 1],
          ['ap', 'Payables', arrow(o.ap, bs.ap)], ['debt', 'Debt', arrow(o.debt, bs.debt), 'bs.debt'], ['equity', 'Equity', arrow(o.equity, bs.equity), 'bs.eq'],
          ['liabeq', 'Liabilities + equity', arrow(o.ap + o.defrev + o.debt + o.equity, bs.liabEq), 'bs.tl', 1]]
      };
      var dA = bs.assets - b.openAssets;
      var steps = [
        { lit: [], f: 'Northfield’s three statements for 2025', s: 'The balance sheet shows the start and the end of the year (start → end). The other two statements explain everything that happened in between. Each step lights up one link: tap Next step, or tap a row to light up the rows it links to.',
          w: 'Why do they link at all? They describe one company over one year from three angles: the income statement measures performance, the cash flow statement tracks the bank account, and the balance sheet lists what is owned and whose it is. Any event shows up in every statement it touches, and the balance sheet identity forces the numbers to agree.' },
        { lit: ['is.ni', 'cf.ni'], f: '<span class="ibp-c-is">Net income</span> → first line of the <span class="ibp-c-cf">cash flow statement</span>', s: 'The cash flow statement begins where the income statement ends.',
          w: 'Why start from profit? The cash flow statement is built as a list of corrections to profit (add back what wasn’t paid, take off cash tied up), so it has to start from profit.' },
        { lit: ['is.ni', 'bs.eq'], f: '<span class="ibp-c-is">Net income</span> → <span class="ibp-c-bs">equity</span>: ' + fmt(o.equity) + ' + ' + fmt(is.ni) + ' = ' + fmt(bs.equity), s: 'Profit kept in the business adds to equity as retained earnings.',
          w: 'Why must equity rise by exactly net income? Over the year total assets rose by ' + fmt(dA) + '. Liabilities didn’t change (payables ' + fmt(o.ap, 0) + ', debt ' + fmt(o.debt, 0) + '), so owners’ equity must have risen by ' + fmt(dA) + ', which is exactly net income, because no dividends were paid.' },
        { lit: ['is.da', 'cf.da', 'bs.ppe'], f: '<span class="ibp-c-is">D&amp;A</span> → added back in <span class="ibp-c-cf">cash flow</span> → reduces <span class="ibp-c-bs">PP&amp;E</span>',
          s: 'One ' + fmt(is.da, 0) + ' appears in three places: ' + fmt(o.ppe, 0) + ' + ' + fmt(E.NF.cfItems.capex, 0) + ' of new equipment − ' + fmt(is.da, 0) + ' of depreciation = ' + fmt(bs.ppe, 0) + '.',
          w: 'Why three places? It is one event, the equipment wearing out, seen three ways: a cost on the income statement, “not a payment” on the cash flow statement (no cash moved, so it is reversed), and a smaller asset on the balance sheet.' },
        { lit: ['cf.wc', 'bs.ar'], f: '<span class="ibp-c-bs">Receivables ' + fmt(o.ar, 0) + ' → ' + fmt(bs.ar, 0) + '</span> ↔ <span class="ibp-c-cf">' + fmt(-cf.dNWC, 0) + ' in cash from operations</span>',
          s: 'A rise in a working capital asset shows up as a negative on the cash flow statement.',
          w: 'Why negative? Cash = liabilities + equity − non-cash assets. Receivables are a non-cash asset, so when they rise by ' + fmt(cf.dNWC, 0) + ', cash is ' + fmt(cf.dNWC, 0) + ' lower than it would otherwise be: some of this year’s sales are sitting as IOUs instead of cash.' },
        { lit: ['cf.capex', 'bs.ppe'], f: '<span class="ibp-c-cf">Capital spending ' + fmt(cf.cfi, 0) + '</span> ↔ <span class="ibp-c-bs">PP&amp;E +' + fmt(-cf.cfi, 0) + '</span>', s: 'Cash spent on equipment leaves through investing and arrives as PP&amp;E.',
          w: 'Why does profit not move? Cash became equipment: one asset down, another up. The owners are no poorer, so it is not an expense; it becomes depreciation over the machine’s life.' },
        { lit: ['cf.cff', 'bs.debt', 'bs.eq'], f: '<span class="ibp-c-cf">Financing</span> ↔ <span class="ibp-c-bs">debt and equity</span>', s: 'Northfield did no financing in 2025, so debt stays at ' + fmt(bs.debt, 0) + ' and equity moves only by net income.',
          w: 'Why do they pair up? Borrowing, repaying, issuing shares and paying dividends are exactly the events that change what is owed to lenders and owners other than through profit. So every financing line has a matching move in debt or equity.' },
        { lit: ['cf.start', 'cf.net', 'cf.end', 'bs.cash', 'bs.ta', 'bs.tl'], f: '<span class="ibp-c-cf">Opening cash ' + fmt(o.cash) + ' + change ' + fmt(cf.net) + ' = ending cash ' + fmt(bs.cash) + '</span> = <span class="ibp-c-bs">cash on the balance sheet</span>',
          s: 'The cash flow statement’s last number is the balance sheet’s cash, and assets (' + fmt(bs.assets, 0) + ') still equal liabilities plus equity (' + fmt(bs.liabEq, 0) + ').',
          w: 'Why must they match? They are the same bank account measured two ways: the balance sheet says what was there on 31 December; the cash flow statement starts from 1 January and lists every movement. Opening balance plus every movement has to equal the closing balance, like the last line of a bank statement.' }
      ];
      var S = c.state || {};
      var openX = {};   // statements the reader expanded by hand on this step (reset when the step changes)
      var TITLES = { is: 'Income statement 2025', cf: 'Cash flow 2025', bs: 'Balance sheet: start → end' };
      root.innerHTML = '<div class="ibp-links-host"></div>';
      var host = qs(root, '.ibp-links-host');
      var sp = stepper(host, {
        start: S.step | 0,
        steps: function () { return steps; },
        onStep: function (i) { openX = {}; c.save({ step: i }); },
        // Phone layout: statements stack. Those with a lit row are open; the rest fold
        // to one line (tap to open), so the link being taught stays on one screen.
        draw: function (pic, i) {
          var lit = steps[i].lit;
          pic.innerHTML = ['is', 'cf', 'bs'].map(function (k) {
            var involved = L[k].some(function (r) { return lit.indexOf(r[3]) >= 0; });
            var open = lit.length === 0 || involved || openX[k];
            return '<div class="ibp-st ibp-st-' + k + (involved ? ' ibp-live' : '') + '"><button type="button" class="ibp-st-h" data-fold="' + k + '" aria-expanded="' + !!open + '">' +
              '<span>' + TITLES[k] + '</span><span class="ibp-st-tag">' + (involved ? 'linked' : open ? 'hide' : 'not in this link: show') + '</span></button>' +
              (open ? '<table class="ibp-tbl">' + L[k].map(function (r) {
                var on = lit.indexOf(r[3]) >= 0;
                // Rows that take part in a link carry data-link, so tapping them jumps to that link's step.
                return '<tr class="' + (on ? 'ibp-ch ' : '') + (r[4] ? 'ibp-tot ' : '') + (r[3] ? 'ibp-tap' : '') + '"' + (r[3] ? ' data-link="' + r[3] + '"' : '') + '><td>' + term(r[0], r[1]) + '</td><td>' + r[2] + '</td></tr>';
              }).join('') + '</table>' : '') + '</div>';
          }).join('');
        }
      });
      host.addEventListener('click', function (e) {
        // Tap a row (anywhere but its explain-a-term button): light up the next link that row is part
        // of, so tapping the same row again walks through all of its links in turn.
        var tr = e.target.closest('tr[data-link]');
        if (tr && host.contains(tr) && !e.target.closest('.ibp-term')) {
          var id = tr.getAttribute('data-link'), cur = sp.index();
          for (var k = 1; k <= steps.length; k++) {
            var j = (cur + k) % steps.length;
            if (steps[j].lit.indexOf(id) >= 0) { openX = {}; sp.go(j); return; }
          }
          return;
        }
        var f = e.target.closest('[data-fold]');
        if (!f) return;
        var k = f.getAttribute('data-fold'), i = sp.index();
        var involved = L[k].some(function (r) { return steps[i].lit.indexOf(r[3]) >= 0; });
        if (involved || steps[i].lit.length === 0) return;
        openX[k] = !openX[k];
        sp.redraw();
      });
    }
  });

  /* ======================================================================
     evbridge: equity value -> enterprise value, with presets
     ====================================================================== */
  register('evbridge', {
    title: 'Enterprise value bridge',
    blurb: 'Move the share price, shares, debt and cash, and watch equity value, enterprise value and the multiples. Borrowing or issuing shares leaves enterprise value unchanged.',
    // Labels for the shell's Tools screen; the ids are the SPEC section 6 presets.
    presets: [{ id: 'today', label: 'Northfield today' }, { id: 'borrow', label: 'Borrows C$20M' }, { id: 'raise', label: 'Issues C$30M of shares' }],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, base = E.northfieldBase(), P = E.evPresets();
      var NAMES = { today: 'Northfield today', borrow: 'Borrows C$' + fmt(P.borrow.amount, 0) + 'M', raise: 'Issues C$' + fmt(P.raise.amount, 0) + 'M of shares' };
      var defs = [
        { k: 'price', label: term('price'), aria: 'Share price in Canadian dollars', min: 1, max: 30, step: 0.5, def: 15, show: function (v) { return 'C$' + fmt(v); } },
        { k: 'shares', label: term('shares', 'Shares (millions)'), aria: 'Shares in millions', min: 10, max: 30, step: 1, def: 20, show: function (v) { return fmt(v, 0) + 'M'; } },
        { k: 'debt', label: term('debt', 'Debt (C$M)'), aria: 'Debt in millions', min: 0, max: 150, step: 5, def: 50, show: function (v) { return fmt(v, 0); } },
        { k: 'cash', label: term('cash', 'Cash (C$M)'), aria: 'Cash in millions', min: 0, max: 150, step: 5, def: 40, show: function (v) { return fmt(v, 0); } }
      ];
      var S = c.state || {};
      var st = {}, preset = P[S.preset] ? S.preset : (P[c.preset] ? c.preset : 'today');
      defs.forEach(function (d) { st[d.k] = S[d.k] != null ? S[d.k] : P[preset][d.k]; });
      root.innerHTML = '<div class="ibp-presets"></div>' + defs.map(sliderHTML).join('') +
        '<p class="ibp-note">' + term('ebitda') + ' C$' + fmt(base.is.ebitda, 0) + 'M, revenue C$' + fmt(base.is.revenue, 0) + 'M and ' + term('ni', 'net income') + ' C$' + fmt(base.is.ni) + 'M stay fixed, so you can watch the multiples move.</p>' +
        '<div class="ibp-ev-out"></div>';
      function matches(k) { return defs.every(function (d) { return Math.abs(st[d.k] - P[k][d.k]) < 1e-9; }); }
      function calc() {
        var r = E.evBridge(st), active = null;
        Object.keys(P).forEach(function (k) { if (!active && matches(k)) active = k; });
        if (active) preset = active;
        qs(root, '.ibp-presets').innerHTML = chips(Object.keys(P).map(function (k) { return [k, NAMES[k]]; }), active, 'p');
        var top = Math.max(r.equity + st.debt, r.equity, 10) * 1.05, bot = Math.min(0, r.ev) * 1.05;
        var m = function (a, z) { var x = E.multiple(a, z); return x == null ? term('nm') : fmt(x, 2) + 'x'; };
        var note;
        if (active === 'today') note = 'Northfield as it stands: equity value C$' + fmt(r.equity, 0) + 'M, enterprise value C$' + fmt(r.ev, 0) + 'M.';
        else if (active === 'borrow') note = 'Debt rose by ' + fmt(P.borrow.amount, 0) + ' and cash by the same ' + fmt(P.borrow.amount, 0) + '. Enterprise value is still C$' + fmt(r.ev, 0) + 'M: borrowing changes how the business is funded, not what it is worth.';
        else if (active === 'raise') note = fmt(P.raise.shares - P.today.shares, 0) + 'M new shares at C$' + fmt(st.price) + ' lift equity value by C$' + fmt(P.raise.amount, 0) + 'M, and cash by the same amount. Enterprise value is still C$' + fmt(r.ev, 0) + 'M.';
        else if (r.ev < 0) note = 'Enterprise value is negative: the company holds more cash than its market value plus debt. Investors are valuing the business itself below zero, usually because they expect the cash to be spent badly. The EV multiples are not meaningful.';
        else note = 'Equity value C$' + fmt(r.equity, 0) + 'M; enterprise value C$' + fmt(r.ev, 0) + 'M. ' + term('netdebt') + ' (debt minus cash) is C$' + fmt(r.netDebt, 0) + 'M: that gap is the whole difference between the two.';
        qs(root, '.ibp-ev-out').innerHTML = barRows([
          { lab: term('eqval'), from: 0, to: r.equity, cls: 'is', val: fmt(r.equity, 0) },
          { lab: '+ Debt', from: r.equity, to: r.equity + st.debt, cls: 'bs', val: '+' + fmt(st.debt, 0) },
          { lab: '− Cash', from: r.ev, to: r.equity + st.debt, cls: 'cf', val: '−' + fmt(st.cash, 0) },
          { lab: term('entval'), from: 0, to: r.ev, cls: 'ev', val: fmt(r.ev, 0), hl: 1 }
        ], top, bot) + kpis([[m(r.ev, base.is.ebitda), term('evebitda')], [m(r.ev, base.is.revenue), term('evrev')], [m(r.equity, base.is.ni), term('pe')]]) +
          '<p>' + note + '</p>';
      }
      function persist() { c.save({ price: st.price, shares: st.shares, debt: st.debt, cash: st.cash, preset: preset }); }
      var set = bindSliders(root, defs, st, function () { calc(); persist(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-p]');
        if (!b || !root.contains(b)) return;
        preset = b.getAttribute('data-p');
        defs.forEach(function (d) { set(d.k, P[preset][d.k]); });
        calc(); persist();
      });
      calc();
    }
  });

  /* ======================================================================
     comps: peer table with include/exclude, median, implied share price
     ====================================================================== */
  register('comps', {
    title: 'Comparable companies',
    blurb: 'Tick or untick Northfield’s fictional peers and watch the median, the average and the implied share price. A second tab shows fictional past deals.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, S = c.state || {};
      var on = E.PEERS.map(function (p, i) { return Array.isArray(S.on) && typeof S.on[i] === 'boolean' ? S.on[i] : true; });
      var tab = S.tab === 'deals' ? 'deals' : 'peers';
      var outIdx = -1; E.PEERS.forEach(function (p, i) { if (p.outlier) outIdx = i; });
      function render() {
        var h = '<div class="ibp-tabs" role="tablist"><button type="button" role="tab" class="ibp-tab' + (tab === 'peers' ? ' ibp-on' : '') + '" data-t="peers" aria-selected="' + (tab === 'peers') + '">Listed peers</button>' +
          '<button type="button" role="tab" class="ibp-tab' + (tab === 'deals' ? ' ibp-on' : '') + '" data-t="deals" aria-selected="' + (tab === 'deals') + '">Past deals</button></div>';
        if (tab === 'peers') {
          var ms = E.PEERS.filter(function (p, i) { return on[i]; }).map(function (p) { return p.m; });
          h += '<table class="ibp-tbl"><thead><tr><th>' + term('peer', 'Peer (fictional)') + '</th><th>' + term('evebitda') + '</th></tr></thead><tbody>' + E.PEERS.map(function (p, i) {
            return '<tr><td><label class="ibp-check"><input type="checkbox" data-i="' + i + '"' + (on[i] ? ' checked' : '') + '><span>' + p.n +
              (p.note ? '<br><span class="ibp-muted">' + p.note + '</span>' : '') + '</span></label></td><td>' + fmt(p.m, 1) + 'x</td></tr>';
          }).join('') + '</tbody></table>';
          if (ms.length >= 2) {
            var s = E.compsStats(ms);
            h += kpis([[fmt(s.median, 2) + 'x', term('median')], [fmt(s.mean, 2) + 'x', term('mean', 'average (mean)')], [fmt(s.q1, 2) + '–' + fmt(s.q3, 2) + 'x', term('pctl')],
              ['C$' + fmt(s.psMedian), term('implied', 'value per share at the median')]]);
            h += '<p>At the median: ' + fmt(s.median, 2) + ' × EBITDA ' + fmt(s.ebitda, 0) + ' = EV C$' + fmt(s.median * s.ebitda, 1) + 'M, minus ' + term('netdebt', 'net debt') + ' ' + fmt(s.netDebt, 0) +
              ' = equity C$' + fmt(s.median * s.ebitda - s.netDebt, 1) + 'M, ÷ ' + fmt(s.shares, 0) + 'M shares = <b>C$' + fmt(s.psMedian) + '</b> a share. Middle-half range: C$' + fmt(s.psQ1) + ' to C$' + fmt(s.psQ3) + '.</p>';
            if (outIdx >= 0) {
              var p = E.PEERS[outIdx];
              // The reason comes from the engine (p.why), which copies the lesson's wording.
              h += '<p class="ibp-note">' + (on[outIdx] ? 'At ' + fmt(p.m, 1) + 'x, ' + p.n + ' is an ' + term('outlier', 'outlier') + '. ' + p.why + ' It drags the average well above the median. Untick it and see which number barely moves.'
                : 'Without ' + p.n + ' the average falls a lot while the median barely moves. That’s why bankers lean on the median: one odd company can’t drag it around.') + '</p>';
            }
            h += why('Why the median and the middle half? You are estimating what a typical similar company is worth. The median is the middle company, so one unusual peer can’t move it much; the average adds every number in, so one extreme peer drags it. The 25th to 75th percentile shows how much normal peers disagree, which is why the answer is a range.');
          } else h += '<p class="ibp-note">Keep at least two peers ticked.</p>';
        } else {
          var d = E.compsStats(E.DEALS.map(function (x) { return x.m; }));
          h += '<table class="ibp-tbl"><thead><tr><th>' + term('precedents', 'Past deal (fictional)') + '</th><th>EV / EBITDA paid</th></tr></thead><tbody>' + E.DEALS.map(function (x) {
            // Target, buyer and year as in the lesson's table; buyer and year on a second line keep two columns on a phone.
            return '<tr><td>' + x.n + '<br><span class="ibp-muted">' + x.buyer + ', ' + x.year + '</span></td><td>' + fmt(x.m, 1) + 'x</td></tr>';
          }).join('') + '</tbody></table>' +
            kpis([[fmt(d.median, 1) + 'x', term('median', 'median paid')], [fmt(d.q1, 1) + '–' + fmt(d.q3, 1) + 'x', term('pctl')], ['C$' + fmt(d.psMedian), term('implied', 'value per share at the median')]]) +
            '<p>Middle-half range: C$' + fmt(d.psQ1) + ' to C$' + fmt(d.psQ3) + ' a share, against C$' + fmt(E.compsStats(E.PEERS.map(function (x) { return x.m; })).psMedian) + ' from listed peers at the median.</p>' +
            why('Why are past deals higher than listed peers? A buyer of the whole company gets control and expects synergies, and pays a ' + term('control', 'control premium') + ' for both. Listed multiples price small stakes that come with no control.');
        }
        root.innerHTML = h;
      }
      function persist() { c.save({ on: on.slice(), tab: tab }); }
      root.addEventListener('change', function (e) {
        var t = e.target;
        if (t.type === 'checkbox' && t.hasAttribute('data-i')) { on[+t.getAttribute('data-i')] = t.checked; render(); persist(); }
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-t]');
        if (b && root.contains(b)) { tab = b.getAttribute('data-t'); render(); persist(); }
      });
      render();
    }
  });

  /* ======================================================================
     football: football field of all methods, with an offer price
     ====================================================================== */
  register('football', {
    title: 'Football field',
    blurb: 'Every valuation method’s range per share, side by side, with today’s price and a takeover offer you can move.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, S = c.state || {};
      var st = { offer: S.offer, outlier: typeof S.outlier === 'boolean' ? S.outlier : true };
      var defs = [{ k: 'offer', label: term('offer', 'Offer price per share'), aria: 'Offer price per share', min: 12, max: 26, step: 0.5, def: 20, show: function (v) { return 'C$' + fmt(v); } }];
      var NAMES = { range52: ['range52', '52-week trading range'], comps: ['comps', 'Comparable companies'], precedents: ['precedents', 'Precedent transactions'], dcf: ['dcf', 'DCF'] };
      var CLS = { range52: 'mut', comps: 'bs', precedents: 'is', dcf: 'cf' };
      root.innerHTML = '<div class="ibp-ff-chips"></div>' + defs.map(sliderHTML).join('') +
        '<div class="ibp-fig ibp-fig-ff"><svg role="img" aria-label="Football field: value ranges per share by method"></svg></div><div class="ibp-ff-out"></div>';
      var rows;
      var draw = liveSvg(qs(root, 'svg'), function (W, H) {
        if (!rows) return;   // the observer fires once before the first render() has data
        // Narrow screens put each label above its bar, so the bars get the full width.
        var narrow = W < 520, Lm = narrow ? 26 : 190, Rm = 50, top = 40, bottom = 30, x0 = 10, x1 = 26;
        var X = function (v) { return Lm + (v - x0) / (x1 - x0) * (W - Lm - Rm); };
        var rowH = (H - top - bottom) / rows.length, o = '';
        for (var v = x0; v <= x1; v += 4) {
          o += sv('line', { x1: X(v), x2: X(v), y1: top - 6, y2: H - bottom, 'class': 'ibp-grid' });
          o += sv('text', { x: X(v), y: H - 8, 'text-anchor': 'middle', 'class': 'ibp-axis' }, 'C$' + v);
        }
        // Price and offer lines are drawn BEFORE the bars and labels, so the labels (which carry a
        // background-coloured halo in tools.css) stay readable where a line crosses them.
        var xp = X(E.NF.price), xo = X(st.offer);
        o += sv('line', { x1: xp, x2: xp, y1: top - 12, y2: H - bottom, 'class': 'ibp-price-line' });
        o += sv('line', { x1: xo, x2: xo, y1: top - 12, y2: H - bottom, 'class': 'ibp-offer-line' });
        rows.forEach(function (r, i) {
          var cy = top + rowH * i + rowH / 2, by = narrow ? cy + 2 : cy - 9;
          o += sv('text', { x: narrow ? Lm : 8, y: narrow ? cy - 8 : cy + 5, 'class': 'ibp-lab' }, NAMES[r.key][1]);
          o += sv('rect', { x: X(r.lo), y: by, width: Math.max(3, X(r.hi) - X(r.lo)), height: 18, rx: 4, 'class': 'ibp-f-' + CLS[r.key] });
          o += sv('text', { x: X(r.lo) - 5, y: by + 14, 'text-anchor': 'end', 'class': 'ibp-val' }, fmt(r.lo));
          o += sv('text', { x: X(r.hi) + 5, y: by + 14, 'class': 'ibp-val' }, fmt(r.hi));
        });
        // Keep the two top labels apart when the offer is close to the price.
        var sep = Math.abs(xo - xp) < 90;
        o += sv('text', { x: xp, y: sep ? 14 : top - 16, 'text-anchor': xo < xp && sep ? 'start' : sep ? 'end' : 'middle', 'class': 'ibp-price-t' }, 'Price ' + fmt(E.NF.price));
        o += sv('text', { x: xo, y: top - 16, 'text-anchor': sep ? (xo < xp ? 'end' : 'start') : 'middle', 'class': 'ibp-offer-t' }, 'Offer ' + fmt(st.offer));
        qs(root, 'svg').innerHTML = o;
      }, c.cleanup);
      function render() {
        rows = E.footballField(st.outlier);
        qs(root, '.ibp-ff-chips').innerHTML = chips([['yes', 'Outlier peer included'], ['no', 'Outlier peer excluded']], st.outlier ? 'yes' : 'no', 'o');
        var inside = rows.filter(function (r) { return st.offer >= r.lo && st.offer <= r.hi; }).map(function (r) { return NAMES[r.key][1].toLowerCase(); });
        var prem = st.offer / E.NF.price - 1;
        qs(root, '.ibp-ff-out').innerHTML = '<table class="ibp-tbl"><thead><tr><th>Method</th><th>Low</th><th>High</th></tr></thead><tbody>' + rows.map(function (r) {
          return '<tr><td>' + term(NAMES[r.key][0], NAMES[r.key][1]) + (r.mLo != null ? '<br><span class="ibp-muted">' + multStr(E, r.mLo) + '–' + multStr(E, r.mHi) + 'x EBITDA</span>' : r.sub ? '<br><span class="ibp-muted">' + r.sub + '</span>' : '') +
            '</td><td>' + fmt(r.lo) + '</td><td>' + fmt(r.hi) + '</td></tr>';
        }).join('') + '</tbody></table>' +
          '<p>An offer of C$' + fmt(st.offer) + ' is a ' + term('premium', (prem >= 0 ? E.pctf(prem, 0) + ' premium' : E.pctf(-prem, 0) + ' discount')) + ' to today’s C$' + fmt(E.NF.price) + '. ' +
          (inside.length ? 'It sits inside the ' + inside.join(' and the ') + ' range' + (inside.length > 1 ? 's' : '') + '.' : 'It sits outside every range.') + '</p>' +
          why('Why do precedent transactions sit highest? Buyers of whole companies pay a control premium and share some synergies; comps price small stakes, and a DCF moves with its assumptions. On a live deal, this chart with the offer marked is the core of a fairness opinion.');
        draw();
      }
      function persist() { c.save({ offer: st.offer, outlier: st.outlier }); }
      bindSliders(root, defs, st, function () { render(); persist(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-o]');
        if (b && root.contains(b)) { st.outlier = b.getAttribute('data-o') === 'yes'; render(); persist(); }
      });
      render();
    }
  });

  /* ======================================================================
     dcf: full five-year DCF with sliders and a sensitivity grid
     ====================================================================== */
  register('dcf', {
    title: 'DCF model',
    blurb: 'Northfield’s five-year DCF. Move any assumption and every number, the chart and the sensitivity grid recalculate.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, pctf = E.pctf, B = E.DCF_BASE, S = c.state || {};
      var pc = function (d) { return function (v) { return fmt(v, d) + '%'; }; };
      var defs = [
        { k: 'growth', label: term('growth', 'Revenue growth a year'), aria: 'Revenue growth per year', min: 0, max: 12, step: 0.5, def: B.growth * 100, show: pc(1) },
        { k: 'margin', label: term('margin'), aria: 'EBITDA margin', min: 20, max: 40, step: 1, def: B.margin * 100, show: pc(0) },
        { k: 'capexPct', label: term('capex', 'Capex, % of revenue'), aria: 'Capital spending as a percent of revenue', min: 2, max: 10, step: 0.5, def: B.capexPct * 100, show: pc(1) },
        { k: 'wacc', label: term('wacc'), aria: 'WACC', min: 7, max: 12, step: 0.1, def: B.wacc * 100, show: pc(1) },
        { k: 'tg', label: term('tg', 'Growth forever after year 5'), aria: 'Long-term growth rate', min: 0, max: 3.5, step: 0.1, def: B.tg * 100, show: pc(1) },
        { k: 'exitMult', label: term('exitmult', 'Exit multiple (EV / EBITDA)'), aria: 'Exit multiple', min: 6, max: 16, step: 0.5, def: B.exitMult, show: function (v) { return fmt(v, 1) + 'x'; } }
      ];
      var st = {};
      defs.forEach(function (d) { st[d.k] = S[d.k]; });
      st.method = S.method === 'exit' ? 'exit' : 'gordon';
      st.mid = S.mid === true;
      st.year = Math.max(1, Math.min(5, S.year | 0 || 1));
      root.innerHTML =
        '<div class="ibp-sticky"><div class="ibp-dcf-ps"></div></div>' +
        '<div class="ibp-dcf-method"></div>' + defs.map(sliderHTML).join('') +
        '<button type="button" class="ibp-btn" data-a="reset">Reset to the base case</button>' +
        '<div class="ibp-dcf-kpis"></div>' +
        '<h4 class="ibp-h">Each year’s cash, and what it’s worth today</h4>' +
        '<p class="ibp-legend"><span class="ibp-sw ibp-bg-cf"></span>' + term('ufcf', 'free cash flow') + ' <span class="ibp-sw ibp-bg-ev"></span>' + term('pv', 'worth today') + '</p>' +
        '<div class="ibp-fig ibp-fig-dcf"><svg role="img" aria-label="Free cash flow by year and its present value"></svg></div>' +
        '<div class="ibp-dcf-tbl"></div>' +
        '<h4 class="ibp-h">How one year’s cash is built</h4><div class="ibp-dcf-build"></div>' +
        '<h4 class="ibp-h">' + term('sens', 'Sensitivity') + ': value per share</h4><div class="ibp-dcf-sens"></div>';
      var R = null;
      function args() {
        return E.assign({}, B, { growth: st.growth / 100, margin: st.margin / 100, capexPct: st.capexPct / 100, wacc: st.wacc / 100, tg: st.tg / 100,
          exitMult: st.exitMult, method: st.method, mid: st.mid });
      }
      var draw = liveSvg(qs(root, '.ibp-fig-dcf svg'), function (W, H) {
        if (!R) return;   // the observer fires once before the first run() has data
        var ys = R.yrs, mx = Math.max.apply(null, ys.map(function (y) { return y.fcf; }).concat([1])) * 1.12;
        var mn = Math.min.apply(null, [0].concat(ys.map(function (y) { return y.fcf; }))) * 1.12;
        var L = 6, Bm = 26, T = 8, gw = (W - L * 2) / 5, bw = Math.min(34, gw / 3);
        var Y = function (v) { return T + (mx - v) / (mx - mn) * (H - T - Bm); }, o = sv('line', { x1: L, x2: W - L, y1: Y(0), y2: Y(0), 'class': 'ibp-grid' });
        ys.forEach(function (y, k) {
          var cx = L + gw * k + gw / 2;
          [[y.fcf, 'cf', -bw / 2 - 2], [y.pv, 'ev', bw / 2 + 2]].forEach(function (a) {
            var x = cx + a[2] - bw / 2, y0 = Y(Math.max(a[0], 0)), h = Math.abs(Y(a[0]) - Y(0));
            o += sv('rect', { x: x, y: y0, width: bw, height: Math.max(1, h), rx: 3, 'class': 'ibp-f-' + a[1] });
          });
          o += sv('text', { x: cx, y: H - 6, 'text-anchor': 'middle', 'class': 'ibp-axis' }, String(y.year));
        });
        qs(root, '.ibp-fig-dcf svg').innerHTML = o;
      }, c.cleanup);
      function run() {
        R = E.dcf(args());
        qs(root, '.ibp-dcf-method').innerHTML = chips([['gordon', 'Perpetuity growth'], ['exit', 'Exit multiple']], st.method, 'm') +
          chips([['mid', 'Mid-year convention']], st.mid ? 'mid' : null, 'mid');
        qs(root, '.ibp-sl[data-k="tg"]').hidden = st.method !== 'gordon';
        qs(root, '.ibp-sl[data-k="exitMult"]').hidden = st.method !== 'exit';
        var diff = R.perShare / E.NF.price - 1;
        qs(root, '.ibp-dcf-ps').innerHTML = '<span class="ibp-big">' + E.cs(R.perShare) + '</span><span>per share, ' + (diff >= 0 ? pctf(diff, 0) + ' above' : pctf(-diff, 0) + ' below') + ' today’s C$' + fmt(E.NF.price) + '</span>';
        var sp = Math.max(0, Math.min(1, 1 - R.tvShare)) * 100;
        qs(root, '.ibp-dcf-kpis').innerHTML = kpis([[fmt(R.ev), term('entval', 'enterprise value (C$M)')], [fmt(R.pvSum), 'PV of years 1–5'], [fmt(R.pvTV), term('tv', 'PV of terminal value')],
          st.method === 'gordon' ? [fmt(R.impliedMult, 1) + 'x', term('impmult')] : [pctf(R.impliedG), term('impg', 'implied growth forever')]]) +
          '<div class="ibp-split"><span class="ibp-bg-cf" style="width:' + sp.toFixed(1) + '%"></span><span class="ibp-bg-ev"></span></div>' +
          '<p class="ibp-note">Years 1–5: ' + pctf(1 - R.tvShare, 0) + ' of the value; terminal value: ' + pctf(R.tvShare, 0) + '. Terminal value (at the end of year 5) ' + fmt(R.tv, 1) + ', ÷ ' + fmt(1 + st.wacc / 100, 3) + '<sup>' + fmt(R.tvYears, R.tvYears % 1 ? 1 : 0) + '</sup> = ' + fmt(R.pvTV) + ' today.</p>' +
          // The terminal value is shown to one decimal (325.8): the lessons write 325.80 for 325.795, and
          // two decimals here would read 325.79, contradicting them.
          (st.mid ? '<p class="ibp-note">' + term('midyear') + ' on: each year’s cash is discounted half a year less (0.5, 1.5 … 4.5 years), because it arrives through the year, not on 31 December. ' +
            (st.method === 'exit' ? 'An exit-multiple terminal value is a sale price on the last day of year 5, so it stays at 5 years.'
              : 'A perpetuity-growth terminal value is built from cash that also arrives through each year, so standard practice discounts it 4.5 years too.') + '</p>' : '');
        qs(root, '.ibp-dcf-tbl').innerHTML = '<table class="ibp-tbl"><thead><tr><th>Year</th><th>' + term('ufcf', 'Cash flow') + '</th><th>' + term('df', 'Factor') + '</th><th>' + term('pv', 'Today') + '</th></tr></thead><tbody>' +
          R.yrs.map(function (y) { return '<tr><td>' + y.year + '</td><td>' + fmt(y.fcf) + '</td><td>' + fmt(y.df, 3) + '</td><td>' + fmt(y.pv) + '</td></tr>'; }).join('') +
          '<tr class="ibp-tot"><td>Sum</td><td></td><td></td><td>' + fmt(R.pvSum) + '</td></tr></tbody></table>';
        var y = R.yrs[st.year - 1];
        qs(root, '.ibp-dcf-build').innerHTML = chips(R.yrs.map(function (x) { return [String(x.t), String(x.year)]; }), String(st.year), 'y') +
          '<table class="ibp-tbl"><tbody>' + [[term('revenue'), fmt(y.rev)], [term('ebitda'), fmt(y.ebitda)], ['− ' + term('da'), '−' + fmt(y.da)], [term('ebit'), fmt(y.ebit), 1],
            ['− Tax on EBIT at ' + pctf(B.tax, 0), '−' + fmt(y.taxes)], [term('nopat'), fmt(y.nopat), 1], ['+ D&amp;A', '+' + fmt(y.da)], ['− ' + term('capex', 'Capital spending'), '−' + fmt(y.capex)],
            ['− ' + term('dnwc'), '−' + fmt(y.dnwc)], [term('ufcf'), fmt(y.fcf), 1]].map(function (r) {
              return '<tr' + (r[2] ? ' class="ibp-tot"' : '') + '><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
            }).join('') + '</tbody></table>';
        // 3 x 3 grid (WACC +/- 1 point, growth +/- 0.5 point, the same steps as the grid on the
        // dcf-sensitivity lesson, so at the base case the two match cell for cell): 4 columns fit a
        // phone; the outlined centre cell is the current model. Always the perpetuity method, as the
        // grid is about g.
        var ws = [-0.01, 0, 0.01].map(function (d) { return st.wacc / 100 + d; }), gs = [-0.005, 0, 0.005].map(function (d) { return st.tg / 100 + d; });
        var grid = E.sensitivity(args(), ws, gs), flat = [].concat.apply([], grid).filter(isFinite);
        var lo = Math.min.apply(null, flat), hi = Math.max.apply(null, flat);
        qs(root, '.ibp-dcf-sens').innerHTML = '<table class="ibp-tbl ibp-sens"><thead><tr><th>WACC ↓ g →</th>' + gs.map(function (g) { return '<th>' + pctf(g) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + grid.map(function (row, i) {
            return '<tr><td>' + pctf(ws[i]) + '</td>' + row.map(function (x, j) {
              var a = hi > lo ? (x - lo) / (hi - lo) : 0.5;
              return '<td class="' + (i === 1 && j === 1 ? 'ibp-cur' : '') + '" style="--ibp-heat:' + (0.06 + a * 0.4).toFixed(2) + '">' + (isFinite(x) ? fmt(x) : 'n/m') + '</td>';
            }).join('') + '</tr>';
          }).join('') + '</tbody></table>' +
          '<p class="ibp-note">Outlined: your current WACC and growth' + (st.method === 'exit' ? ' (the grid always uses the perpetuity growth method)' : '') + '. One point more WACC changes value by ' +
          E.sgn(grid[2][1] - grid[1][1]) + ' a share; half a point more long-term growth by ' + E.sgn(grid[1][2] - grid[1][1]) + '.</p>' +
          why('Why does the terminal value move so much? It holds most of the value, and both WACC and growth sit in its denominator (WACC − g), so a one-point change in either moves every year after year 5.');
        draw();
      }
      function persist() { c.save({ growth: st.growth, margin: st.margin, capexPct: st.capexPct, wacc: st.wacc, tg: st.tg, exitMult: st.exitMult, method: st.method, mid: st.mid, year: st.year }); }
      var set = bindSliders(root, defs, st, function () { run(); persist(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b || !root.contains(b) || b.classList.contains('ibp-term')) return;
        if (b.hasAttribute('data-m')) st.method = b.getAttribute('data-m');
        else if (b.hasAttribute('data-mid')) st.mid = !st.mid;
        else if (b.hasAttribute('data-y')) st.year = +b.getAttribute('data-y');
        else if (b.getAttribute('data-a') === 'reset') { defs.forEach(function (d) { set(d.k, d.def); }); st.method = 'gordon'; st.mid = false; }
        else return;
        run(); persist();
      });
      run();
    }
  });

  /* ======================================================================
     wacc: CAPM and WACC build
     ====================================================================== */
  register('wacc', {
    title: 'WACC build',
    blurb: 'Build Northfield’s discount rate: the cost of equity from the CAPM, the after-tax cost of debt, and the weights at market value.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, pctf = E.pctf, W = E.WACC_BASE, S = c.state || {};
      var pc = function (d) { return function (v) { return fmt(v, d) + '%'; }; };
      var defs = [
        { k: 'rf', label: term('rf'), aria: 'Risk-free rate', min: 0, max: 7, step: 0.1, def: W.rf * 100, show: pc(1) },
        { k: 'beta', label: term('beta'), aria: 'Beta', min: 0.3, max: 2.5, step: 0.05, def: W.beta, show: function (v) { return fmt(v, 2); } },
        { k: 'erp', label: term('erp'), aria: 'Equity risk premium', min: 3, max: 9, step: 0.1, def: W.erp * 100, show: pc(1) },
        { k: 'rd', label: term('rd', 'Interest rate on debt'), aria: 'Pre-tax cost of debt', min: 2, max: 14, step: 0.25, def: W.rd * 100, show: pc(2) },
        { k: 'tax', label: term('taxrate'), aria: 'Tax rate', min: 0, max: 40, step: 1, def: W.tax * 100, show: pc(0) },
        { k: 'E', label: term('eqval', 'Equity at market value (C$M)'), aria: 'Equity value in millions', min: 50, max: 600, step: 10, def: W.E, show: function (v) { return fmt(v, 0); } },
        { k: 'D', label: term('debt', 'Debt (C$M)'), aria: 'Debt in millions', min: 0, max: 300, step: 5, def: W.D, show: function (v) { return fmt(v, 0); } }
      ];
      var st = {};
      defs.forEach(function (d) { st[d.k] = S[d.k]; });
      root.innerHTML = '<div class="ibp-sticky"><div class="ibp-wacc-head"></div></div>' +
        '<h4 class="ibp-h">Shareholders (' + term('capm') + ')</h4>' + defs.slice(0, 3).map(sliderHTML).join('') +
        '<h4 class="ibp-h">Lenders</h4>' + defs.slice(3, 5).map(sliderHTML).join('') +
        '<h4 class="ibp-h">Funding mix</h4>' + defs.slice(5).map(sliderHTML).join('') +
        '<button type="button" class="ibp-btn" data-a="reset">Reset to Northfield</button><div class="ibp-wacc-out"></div>';
      function run() {
        var w = E.waccBuild({ rf: st.rf / 100, beta: st.beta, erp: st.erp / 100, rd: st.rd / 100, tax: st.tax / 100, E: st.E, D: st.D });
        qs(root, '.ibp-wacc-head').innerHTML = '<span class="ibp-big">' + pctf(w.wacc, 2) + '</span><span>' + term('wacc') + '</span>';
        var line = function (lab, math, res) { return '<div class="ibp-line"><div class="ibp-line-lab">' + lab + '</div><div class="ibp-line-m">' + math + ' = <b>' + res + '</b></div></div>'; };
        var mx = Math.max(w.re, w.rdAT, w.wacc, 0.01) * 100 * 1.1;
        qs(root, '.ibp-wacc-out').innerHTML =
          line('1. ' + term('re'), pctf(st.rf / 100) + ' + ' + fmt(st.beta, 2) + ' × ' + pctf(st.erp / 100), pctf(w.re)) +
          line('2. ' + term('rdat'), pctf(st.rd / 100, 2) + ' × (1 − ' + pctf(st.tax / 100, 0) + ')', pctf(w.rdAT, 2)) +
          line('3. ' + term('weights'), fmt(st.E, 0) + ' ÷ ' + fmt(st.E + st.D, 0) + ' and ' + fmt(st.D, 0) + ' ÷ ' + fmt(st.E + st.D, 0), pctf(w.we) + ' / ' + pctf(w.wd)) +
          line('4. WACC', pctf(w.we) + ' × ' + pctf(w.re) + ' + ' + pctf(w.wd) + ' × ' + pctf(w.rdAT, 2), pctf(w.wacc, 2)) +
          barRows([
            { lab: 'Cost of equity', from: 0, to: w.re * 100, cls: 'is', val: pctf(w.re) },
            { lab: 'Debt after tax', from: 0, to: w.rdAT * 100, cls: 'bs', val: pctf(w.rdAT, 2) },
            { lab: 'WACC', segs: [{ from: 0, to: w.ce * 100, cls: 'is' }, { from: w.ce * 100, to: w.wacc * 100, cls: 'bs' }], val: pctf(w.wacc, 2), hl: 1 }
          ], mx) +
          '<p class="ibp-note">Northfield’s build gives ' + pctf(E.waccBuild(W).wacc, 2) + '; the DCF rounds it to ' + pctf(E.DCF_BASE.wacc) + '.</p>' +
          why('Why is debt taken after tax? Interest is deducted before tax is worked out, so each dollar of interest saves ' + pctf(st.tax / 100, 0) + ' of a dollar in tax. That saving enters the DCF here, once, which is why free cash flow ignores interest.') +
          why('Why market values, not the balance sheet? A new investor would have to pay today’s price for the shares, not the historical accounting figure. And more debt does not lower WACC forever: past a point, lenders and shareholders both demand more because the company is riskier, which this simple build does not show.');
      }
      function persist() { var o = {}; defs.forEach(function (d) { o[d.k] = st[d.k]; }); c.save(o); }
      var set = bindSliders(root, defs, st, function () { run(); persist(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a="reset"]');
        if (b && root.contains(b)) { defs.forEach(function (d) { set(d.k, d.def); }); run(); persist(); }
      });
      run();
    }
  });

  /* ======================================================================
     accretion: BigCo buys the target
     ====================================================================== */
  register('accretion', {
    title: 'Accretion / dilution',
    blurb: 'BigCo buys a target. Change the price, how it pays (shares, debt or cash) and synergies, and see what happens to its earnings per share.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, pctf = E.pctf, A = E.ACQ_BASE, S = c.state || {};
      var defs = [
        { k: 'price', label: term('pricepaid', 'Price paid for the target (C$M)'), aria: 'Price paid in millions', min: 100, max: 400, step: 10, def: A.price, show: function (v) { return 'C$' + fmt(v, 0) + 'M'; } },
        { k: 'tni', label: term('ni', 'Target’s net income (C$M)'), aria: 'Target net income in millions', min: 4, max: 24, step: 1, def: A.targetNI, show: function (v) { return 'C$' + fmt(v, 0) + 'M'; } },
        { k: 'bp', label: term('price', 'BigCo’s share price'), aria: 'BigCo share price', min: 20, max: 80, step: 1, def: A.buyerPrice, show: function (v) { return 'C$' + fmt(v, 0); } },
        { k: 'stock', label: 'Paid in new shares', aria: 'Percent paid in new shares', min: 0, max: 100, step: 10, def: A.pStock * 100, show: function (v) { return fmt(v, 0) + '%'; } },
        { k: 'debt', label: 'Paid with new debt', aria: 'Percent paid with new debt', min: 0, max: 100, step: 10, def: A.pDebt * 100, show: function (v) { return fmt(v, 0) + '%'; } },
        { k: 'syn', label: term('synergies', 'Pre-tax synergies (C$M a year)'), aria: 'Synergies in millions per year', min: 0, max: 20, step: 1, def: A.syn, show: function (v) { return 'C$' + fmt(v, 0) + 'M'; } }
      ];
      var st = {};
      defs.forEach(function (d) { st[d.k] = S[d.k]; });
      root.innerHTML = '<div class="ibp-sticky"><div class="ibp-acc-head"></div></div>' +
        '<p class="ibp-note">BigCo earns C$' + fmt(A.buyerNI, 0) + 'M on ' + fmt(A.buyerShares, 0) + 'M shares. Its cash earns ' + pctf(A.rCash, 0) + ', new debt costs ' + pctf(A.rDebt, 0) + ', tax is ' + pctf(A.tax, 0) + '. Whatever shares and debt don’t pay is paid in cash.</p>' +
        '<div class="ibp-acc-quick"></div>' + defs.map(sliderHTML).join('') + '<div class="ibp-acc-out"></div>';
      var last = 'stock';
      function run() {
        // Shares + debt can't exceed 100%: whichever slider moved last wins and the other gives way.
        if (st.stock + st.debt > 100) { if (last === 'stock') set('debt', 100 - st.stock); else set('stock', 100 - st.debt); }
        var cashPct = 100 - st.stock - st.debt;
        var r = E.accretion(E.assign({}, A, { price: st.price, targetNI: st.tni, buyerPrice: st.bp, pStock: st.stock / 100, pDebt: st.debt / 100, pCash: cashPct / 100, syn: st.syn }));
        var acc = r.change >= 0;
        qs(root, '.ibp-acc-head').innerHTML = '<span class="ibp-big ' + (acc ? 'ibp-ok' : 'ibp-no') + '">' + E.sgn(r.change * 100, 1) + '%</span><span>' + term('accretive', acc ? 'Accretive' : 'Dilutive') +
          ': ' + term('eps', 'EPS') + ' C$' + fmt(r.eps0) + ' → C$' + fmt(r.eps1, 3) + '</span>';
        var mix = st.stock === 100 ? 'stock' : st.debt === 100 ? 'debt' : cashPct === 100 ? 'cash' : null;
        qs(root, '.ibp-acc-quick').innerHTML = chips([['stock', 'All shares'], ['debt', 'All debt'], ['cash', 'All cash']], mix, 'mix');
        var mx = Math.max(r.targetYield, r.blendedCost, 0.01) * 100 * 1.2;
        qs(root, '.ibp-acc-out').innerHTML =
          '<div class="ibp-split ibp-mix"><span class="ibp-bg-is" style="width:' + st.stock + '%"></span><span class="ibp-bg-bs" style="width:' + st.debt + '%"></span><span class="ibp-bg-cf" style="width:' + cashPct + '%"></span></div>' +
          '<p class="ibp-note">Shares ' + fmt(st.stock, 0) + '% · debt ' + fmt(st.debt, 0) + '% · cash ' + fmt(cashPct, 0) + '%</p>' +
          '<h4 class="ibp-h">What the target earns vs what paying for it costs</h4>' +
          barRows([
            { lab: term('eyield', 'Target’s earnings yield') + (st.syn ? ', with synergies' : ''), from: 0, to: r.targetYield * 100, cls: 'is', val: fmt(r.targetYield * 100, 2) + '%' },
            { lab: term('blended', 'Blended cost of funding'), from: 0, to: r.blendedCost * 100, cls: 'bs', val: fmt(r.blendedCost * 100, 2) + '%' }
          ], mx) +
          '<table class="ibp-tbl"><tbody>' +
          [['BigCo net income', fmt(A.buyerNI)], ['+ Target net income', '+' + fmt(st.tni)], ['− Lost interest on cash, after tax', '−' + fmt(r.forgone)],
            ['− Interest on new debt, after tax', '−' + fmt(r.interest)], ['+ Synergies after tax', '+' + fmt(r.syn)], [term('pfni'), fmt(r.pfNI), 1],
            ['÷ Shares: ' + fmt(A.buyerShares, 0) + ' + ' + fmt(r.newShares, 2) + ' new', fmt(A.buyerShares + r.newShares, 2)], ['New EPS', 'C$' + fmt(r.eps1, 3), 1]].map(function (x) {
              // A line that is zero shows plain 0.00, never "−0.00" or "+0.00".
              if (/^[+−]0\.00$/.test(x[1])) x[1] = '0.00';
              return '<tr' + (x[2] ? ' class="ibp-tot"' : '') + '><td>' + x[0] + '</td><td>' + x[1] + '</td></tr>';
            }).join('') + '</tbody></table>' +
          '<p class="ibp-note">' + term('coststock', 'Shares cost') + ' ' + fmt(r.costStock * 100, 2) + '% (1 ÷ BigCo’s P/E of ' + fmt(r.buyerPE, 1) + '), ' + term('costdebt', 'debt') + ' ' + fmt(r.costDebt * 100, 2) + '% and ' +
          term('costcash', 'cash') + ' ' + fmt(r.costCash * 100, 2) + '% after tax. ' + (acc ? 'The target earns more per dollar than the money costs.' : 'The money costs more than the target earns per dollar.') + '</p>' +
          why('Why does one comparison decide it? EPS rises if the earnings the deal adds are bigger than the earnings it gives up: to new shareholders, to lenders as after-tax interest, or as interest the cash no longer earns. Divide both by the price paid and you get the two rates above.');
      }
      function persist() { var o = {}; defs.forEach(function (d) { o[d.k] = st[d.k]; }); c.save(o); }
      var set = bindSliders(root, defs, st, function (k) { last = k; run(); persist(); });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-mix]');
        if (!b || !root.contains(b)) return;
        var m = b.getAttribute('data-mix');
        set('stock', m === 'stock' ? 100 : 0); set('debt', m === 'debt' ? 100 : 0);
        run(); persist();
      });
      run();
    }
  });

  /* ======================================================================
     lbo: a simple LBO, step by step, with the deal terms adjustable
     ====================================================================== */
  register('lbo', {
    title: 'LBO, step by step',
    blurb: 'A private equity fund buys a service business mostly with debt, repays some from its cash flow and sells it five years later. Step through it, then change the deal.',
    presets: [],
    mount: function (c) {
      var E = c.E, root = c.root, fmt = E.fmt, pctf = E.pctf, LB = E.LBO_BASE, S = c.state || {};
      var defs = [
        { k: 'entryMult', label: term('entry'), aria: 'Entry multiple', min: 6, max: 14, step: 0.5, def: LB.entryMult, show: function (v) { return fmt(v, 1) + 'x'; } },
        { k: 'debtPct', label: term('leverage'), aria: 'Debt share of the price', min: 0, max: 80, step: 5, def: LB.debtPct * 100, show: function (v) { return fmt(v, 0) + '%'; } },
        { k: 'growth', label: term('growth', 'EBITDA growth a year'), aria: 'EBITDA growth per year', min: 0, max: 12, step: 0.01, def: LB.growth * 100, show: function (v) { return fmt(v, 2) + '%'; } },
        { k: 'paydown', label: term('paydown', 'Debt repaid over 5 years (C$M)'), aria: 'Debt repaid in millions', min: 0, max: 60, step: 5, def: LB.paydown, show: function (v) { return fmt(v, 0); } },
        { k: 'exitMult', label: term('exitmult'), aria: 'Exit multiple', min: 6, max: 14, step: 0.5, def: LB.exitMult, show: function (v) { return fmt(v, 1) + 'x'; } }
      ];
      var st = {};
      defs.forEach(function (d) { st[d.k] = S[d.k]; });
      var step = S.step | 0;
      root.innerHTML = '<div class="ibp-lbo-step"></div><h4 class="ibp-h">Change the deal</h4>' + defs.map(sliderHTML).join('') +
        '<button type="button" class="ibp-btn" data-a="reset">Reset</button>';
      function L() { return E.lbo(E.assign({}, LB, { entryMult: st.entryMult, debtPct: st.debtPct / 100, growth: st.growth / 100, paydown: st.paydown, exitMult: st.exitMult })); }
      // Steps are rebuilt from the current sliders every time they are drawn, so the prose always matches.
      function steps() {
        var r = L(), e0 = LB.ebitda0;
        var mx = Math.max(r.entryEV, r.exitEV) * 1.08;
        var lv = [r.fromGrowth, r.fromPaydown, r.fromMultiple], lmax = Math.max.apply(null, lv.concat([1])) * 1.1, lmin = Math.min.apply(null, lv.concat([0])) * 1.1;
        var down = 0.7 * r.entryEV;   // a bad outcome: the business sells for 70% of what was paid
        return [
          { rows: [{ lab: 'Price: ' + fmt(st.entryMult, 1) + ' × EBITDA ' + fmt(e0, 0), segs: [{ from: 0, to: r.eq0, cls: 'is' }, { from: r.eq0, to: r.entryEV, cls: 'bs' }], val: fmt(r.entryEV, 0) },
            { lab: 'Equity from the fund', from: 0, to: r.eq0, cls: 'is', val: fmt(r.eq0, 0) }, { lab: 'Debt', from: 0, to: r.debt0, cls: 'bs', val: fmt(r.debt0, 0) }], max: mx,
            f: 'Buy for C$' + fmt(r.entryEV, 0) + 'M: <span class="ibp-c-is">C$' + fmt(r.eq0, 0) + 'M equity</span> + <span class="ibp-c-bs">C$' + fmt(r.debt0, 0) + 'M debt</span>',
            s: 'A ' + term('pefund', 'private equity fund') + ' buys a service business earning C$' + fmt(e0, 0) + 'M of EBITDA at ' + fmt(st.entryMult, 1) + ' times EBITDA. It puts in C$' + fmt(r.eq0, 0) + 'M of its own money and borrows C$' + fmt(r.debt0, 0) + 'M against the business’s steady cash flow. That is an ' + term('lbo') + '.',
            w: 'Why borrow so much? Lenders get a fixed return and no more, so the fund keeps every dollar of gain above what it owes them. The more of the price the lenders provide, the more of the upside belongs to the fund’s smaller cheque.' },
          { rows: [{ lab: 'EBITDA, year 0 → 5', from: 0, to: r.ebitdaN, cls: 'is', val: fmt(e0, 0) + ' → ' + fmt(r.ebitdaN) },
            { lab: 'Debt, year 0 → 5', from: 0, to: r.debtN, cls: 'bs', val: fmt(r.debt0, 0) + ' → ' + fmt(r.debtN, 0) }], max: Math.max(r.debt0, r.ebitdaN, 1) * 1.1,
            f: 'Five years: EBITDA grows to ' + fmt(r.ebitdaN) + '; cash flow repays <span class="ibp-c-bs">C$' + fmt(r.fromPaydown, 0) + 'M</span> of debt',
            s: 'The fund runs the business better and grows it: EBITDA grows ' + fmt(st.growth, 2) + '% a year. Meanwhile the business’s own cash pays the debt down from ' + fmt(r.debt0, 0) + ' to ' + fmt(r.debtN, 0) + '.',
            w: 'Why does repaying debt make the fund richer? The business is worth the same either way, but every dollar of debt repaid is a dollar of the eventual sale price that goes to the fund instead of the lenders.' },
          { rows: [{ lab: 'Sale: ' + fmt(st.exitMult, 1) + ' × EBITDA ' + fmt(r.ebitdaN), segs: [{ from: 0, to: Math.min(r.eqN, r.exitEV), cls: 'is' }, { from: Math.min(r.eqN, r.exitEV), to: r.exitEV, cls: 'bs' }], val: fmt(r.exitEV, 1) },
            { lab: 'Equity left for the fund', from: 0, to: r.eqN, cls: 'is', val: fmt(r.eqN, 1), hl: 1 }], max: mx,
            f: 'Sell for ' + fmt(r.exitEV, 1) + ', repay ' + fmt(r.debtN, 0) + ' of debt → <span class="ibp-c-is">C$' + fmt(r.eqN, 1) + 'M</span> for the fund',
            s: 'The fund sells at ' + fmt(st.exitMult, 1) + 'x EBITDA' + (st.exitMult === st.entryMult ? ', the same multiple it paid' : '') + '. After repaying the remaining debt, its C$' + fmt(r.eq0, 0) + 'M has become C$' + fmt(r.eqN, 1) + 'M.',
            w: 'Why assume the same exit multiple as the entry? So the plan does not rely on luck. A deal that only works if buyers pay a higher multiple in five years is a bet on the market, not on the business.' },
          { rows: [{ lab: 'From EBITDA growth', from: 0, to: r.fromGrowth, cls: 'is', val: E.sgn(r.fromGrowth, 1) }, { lab: 'From paying down debt', from: 0, to: r.fromPaydown, cls: 'bs', val: E.sgn(r.fromPaydown, 1) },
            { lab: 'From the exit multiple', from: 0, to: r.fromMultiple, cls: 'ev', val: E.sgn(r.fromMultiple, 1) }], max: lmax, min: lmin,
            f: term('moic') + ' = ' + fmt(r.eqN, 1) + ' ÷ ' + fmt(r.eq0, 0) + ' = ' + fmt(r.moic, 2) + 'x; ' + term('irr') + ' ≈ ' + pctf(r.irr, 0) + ' a year',
            s: 'The C$' + fmt(r.gain, 1) + 'M gain comes from three levers: growing EBITDA, paying down debt, and selling at a different multiple than you paid. The borrowing is what makes the return high: the fund put in ' + pctf(r.eq0 / r.entryEV, 0) + ' of the price but kept all the gain.',
            w: 'Why compare with no debt? Paying all C$' + fmt(r.entryEV, 0) + 'M itself, the fund would get the C$' + fmt(r.exitEV, 1) + 'M sale price plus the cash that repaid debt: about (' + fmt(r.exitEV, 1) + ' + ' + fmt(r.fromPaydown, 0) + ') ÷ ' + fmt(r.entryEV, 0) + ' = ' + fmt(r.noDebtMoic, 2) +
              'x, a little more without interest to pay, against ' + fmt(r.moic, 2) + 'x with debt. The flip side: losses hit the small equity slice first. If the business sold for ' + fmt(down, 0) + ', the fund would get back ' + fmt(Math.max(0, down - r.debtN), 0) + ' on its ' + fmt(r.eq0, 0) + '.' },
          { rows: [{ lab: 'Service business: steady cash flow', from: 0, to: 10, cls: 'cf', val: 'fits' }, { lab: 'Start-up burning cash', from: 0, to: 0.4, cls: 'neg', val: 'doesn’t' }], max: 12,
            f: 'Good LBO candidates: <span class="ibp-c-cf">steady cash flow</span>, little capital spending, room to improve',
            s: 'Lenders are repaid from cash flow, so private equity looks for steady, predictable businesses: service companies, distributors, established manufacturers. A start-up that burns cash has nothing to repay debt with, which makes it a bad LBO candidate.' }
        ];
      }
      var sp;
      function persist() { var o = { step: sp ? sp.index() : step }; defs.forEach(function (d) { o[d.k] = st[d.k]; }); c.save(o); }
      var set = bindSliders(root, defs, st, function () { sp.redraw(); persist(); });
      sp = stepper(qs(root, '.ibp-lbo-step'), {
        start: step, steps: steps, onStep: function () { persist(); },
        draw: function (pic, i, s) { pic.innerHTML = barRows(s.rows, s.max, s.min); }
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a="reset"]');
        if (b && root.contains(b)) { defs.forEach(function (d) { set(d.k, d.def); }); sp.redraw(); persist(); }
      });
    }
  });

  /* Exposed for the shell's Terms page or tests, should they want it. */
  IBP.toolTerms = TERMS;
})();
