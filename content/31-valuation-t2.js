// Valuation methods, Tier 2 (likely): val-football-field, val-ltm-ntm, val-private, val-when-not-dcf, val-sotp.
// Builds on the Tier 1 valuation pages (30-valuation.js) and the shared example company Northfield Co.
// Every other company named here is fictional. Only IBP.q() calls, so it loads in the browser and under Node.

IBP.q({
  id: "val-football-field",
  topic: "val",
  tier: 2,
  order: 350,
  ask: "What is a football field and how do you use it?",
  alsoAsked: ["How do you present a valuation to a client?", "How would you show whether an offer price is fair?"],
  testing: "Whether you know a valuation is shown as ranges from several methods, and can read the chart against a share price or an offer.",
  prereq: ["val-highest"],
  learn: [
    { type: "p", html: "A football field answers: <b>where do all the methods agree?</b> It is a chart with one horizontal bar per method. Each bar runs from the low to the high value per share that method gives. A vertical line marks today's share price or an offer. It gets its name from the way the stacked bars look like yard lines." },
    { type: "example", title: "Northfield's bars (C$ per share)", lines: [
      { label: "Share price over the last year (52-week range)", math: "lowest and highest trade", result: "12.40 to 17.80" },
      { label: "Comps: middle half of peers (inclusive spreadsheet percentiles, all six), 11.25x to 13.625x", math: "(11.25 × 30 − 10) ÷ 20 to (13.625 × 30 − 10) ÷ 20", result: "16.38 to 19.94" },
      { label: "Precedents: middle half of deals, 14.5x to 16.0x", math: "(14.5 × 30 − 10) ÷ 20 to (16.0 × 30 − 10) ÷ 20", result: "21.25 to 23.50" },
      { label: "DCF: discount rate 9% to 10%, long-run growth 1.5% to 2.5%", math: "lowest and highest of the grid", result: "12.39 to 15.89" },
      { label: "An offer at C$20 versus today's C$15", math: "20 ÷ 15 − 1", result: "33% premium" }
    ], note: "The DCF's discount rate is the yearly return investors demand; the long-run growth is the rate the cash flows are assumed to grow forever after the forecast.", refs: ["nf.mk.shares", "nf.mk.nd", "nf.mk.ebitda"], hi: ["nf.mk.ebitda"] },
    { type: "why", title: "Why ranges, not one number?", html: "Every method rests on judgment calls: which peers count, which deals are relevant, what growth and return to assume. A range shows that honest uncertainty, and a wide bar tells you that method is less sure. Putting the bars side by side shows where independent approaches agree, and that overlap is where you can be most confident." },
    { type: "steps", title: "How a banker reads it", steps: [
      { title: "1. Pick the bars that fit the question", html: "Selling the whole company: precedents and the DCF matter most, because a buyer pays for control. Is the stock cheap? Comps and the DCF." },
      { title: "2. Find the overlap", html: "The bars: trading range C$12.40 to C$17.80, comps C$16.38 to C$19.94, DCF C$12.39 to C$15.89, precedents C$21.25 to C$23.50. No single zone fits every bar here. Comps overlap the top of the trading range at C$16.38 to C$17.80; the DCF overlaps its bottom at C$12.40 to C$15.89. The DCF and comps never meet, which says the market is pricing in more than our base-case forecast. Precedents sit above everything, as the control premium predicts.", lines: ["nf.mk.price", "nf.mk.dcfps"], hi: ["nf.mk.price", "nf.mk.dcfps"] },
      { title: "3. Place the line", html: "The bars: trading range C$12.40 to C$17.80, comps C$16.38 to C$19.94, precedents C$21.25 to C$23.50. An offer of C$20 is above the year's trading range and just above the top of comps, but below every precedent. The seller's banker would argue for more; the buyer's would point to the trading range and the DCF." }
    ] },
    { type: "tool", id: "football", caption: "Northfield's football field. Compare each bar with the share price line." },
    { type: "quiz", q: "You advise a board selling the whole company. Which bars carry the most weight?", options: ["The 52-week trading range", "Precedents and the DCF", "Comps alone", "None: use the midpoint of all bars"], a: 1, why: "A sale transfers control, so what buyers have paid for control (precedents) and what the cash is worth (DCF) matter most." }
  ],
  skeleton: [
    "One bar per method, each a range of value per share.",
    "A line for today's price or the offer.",
    "Read the overlap, and weight the bars that fit the question.",
    "Ranges because every method rests on judgment calls."
  ],
  say: [
    "A football field is the summary chart of a valuation. Each method gets a horizontal bar showing its range of value per share: usually the 52-week trading range, comps, precedents and a DCF, sometimes an LBO. Then there's a line for the current share price or the offer.",
    "I'd read it in three ways. First, which bars fit the question: for a sale of the whole company, precedents and the DCF matter most. Second, where the bars overlap, because that's where independent methods agree. Third, where the price sits. If an offer is above the trading range and comps but below precedents, the seller's advisor would argue there's room to push for more.",
    "We use ranges rather than a single number because every method rests on judgment calls."
  ],
  followUps: [
    { ask: "Where does a football field show up in practice?", say: "In pitch books and in fairness opinions, where a bank tells a board whether a price is fair. The offer is drawn on the chart against all the ranges." },
    { ask: "Why is the 52-week range on there if it isn't a valuation?", say: "It shows what the market itself has paid recently, so it's a reality check: an offer below the year's low would be hard to sell to shareholders." }
  ],
  traps: [
    "Averaging the midpoints of all the bars into one answer.",
    "Treating the 52-week range as a valuation method rather than a reference."
  ],
  terms: [
    { term: "Football field", def: "A chart with one bar per valuation method, each showing a range of value, plus a line for the share price or offer." },
    { term: "52-week range", def: "The lowest and highest share price over the last year." }
  ],
  checks: [
    { label: "Comps low", expr: "(11.25*30-10)/20", expect: 16.38 },
    { label: "Comps high", expr: "(13.625*30-10)/20", expect: 19.94 },
    { label: "Precedents low", expr: "(14.5*30-10)/20", expect: 21.25 },
    { label: "Precedents high", expr: "(16*30-10)/20", expect: 23.50 },
    { label: "DCF low (10%, 1.5%)", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.015/(0.1-0.015)/Math.pow(1.1,5)-10)/20", expect: 12.39 },
    { label: "DCF high (9%, 2.5%)", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.025/(0.09-0.025)/Math.pow(1.09,5)-10)/20", expect: 15.89 },
    { label: "Offer premium (%)", expr: "(20/15-1)*100", expect: 33, tol: 0.5 },
    { label: "Comps 25th percentile multiple (inclusive, six peers)", expr: "11+0.25*(12-11)", expect: 11.25 },
    { label: "Comps 75th percentile multiple (inclusive, six peers)", expr: "12.5+0.75*(14-12.5)", expect: 13.625 },
    { label: "Precedents 25th percentile (five deals, second value)", expr: "14.5", expect: 14.5 },
    { label: "Precedents 75th percentile (five deals, fourth value)", expr: "16", expect: 16.0 },
    { label: "Overlap of comps and trading range: low end", expr: "Math.max((11.25*30-10)/20,12.40)", expect: 16.38 },
    { label: "Overlap of DCF and trading range: high end", expr: "Math.min(15.89,17.80)", expect: 15.89 },
    { label: "52-week range low (given)", expr: "12.40", expect: 12.40 },
    { label: "52-week range high (given)", expr: "17.80", expect: 17.80 }
  ]
});

IBP.q({
  id: "val-ltm-ntm",
  topic: "val",
  tier: 2,
  order: 355,
  ask: "Trailing or forward multiples? What is LTM and how do you calculate it?",
  alsoAsked: ["How do you calculate last twelve months EBITDA?", "Why is a forward multiple lower than a trailing one?"],
  testing: "Whether you can build an LTM figure from reported periods and explain why forward multiples are lower for a growing company.",
  prereq: ["val-comps"],
  learn: [
    { type: "p", html: "<b>LTM</b> (last twelve months, also called trailing) answers: what did the company actually earn over the most recent full year, up to its latest report? <b>Forward</b> answers: what is it expected to earn next year? The next-twelve-months version (NTM) is the forecast for the twelve months from today." },
    { type: "why", title: "Why not just use the last annual report?", html: "Because it can be almost a year old. If a quarter's results have come out since, ignoring them means valuing the company on stale numbers while the market prices it on the latest ones." },
    { type: "example", title: "Northfield's LTM EBITDA at 31 March 2026 (C$ millions)", lines: [
      { label: "Last full year (2025)", math: "given", result: "30.0" },
      { label: "Plus latest year-to-date (Q1 2026)", math: "30.0 + 8.0", result: "38.0" },
      { label: "Minus same period a year earlier (Q1 2025)", math: "38.0 − 7.5", result: "30.5 LTM" },
      { label: "LTM multiple, enterprise value 310", math: "310 ÷ 30.5", result: "10.16x" },
      { label: "Forward multiple on 2026 forecast (30% × revenue 106)", math: "310 ÷ 31.8", result: "9.75x" }
    ], note: "The quarterly figures are illustrative. LTM is the last full year, plus the new quarters, minus the same quarters a year earlier, so you count exactly twelve months.", refs: ["nf.is.ebitda", "nf.fc.margin", "nf.fc.rev1", "nf.fc.ebitda1"], hi: ["nf.is.ebitda", "nf.fc.ebitda1"] },
    { type: "why", title: "Why is the forward multiple lower for a growing company?", html: "The price is the same either way; only the profit you divide by changes. A growing company's next-year EBITDA is bigger than its last-year EBITDA, so the same price divided by a bigger number gives a smaller multiple. That's why you must compare forward with forward and trailing with trailing." },
    { type: "p", html: "Use both. LTM is real, reported data, and it is the standard for precedent deals because that is what the buyer saw. Forward reflects where the business is going, which matters most for fast growers, but it rests on estimates that can be wrong." },
    { type: "quiz", q: "Peers trade at 9x forward EBITDA. Your company's trailing EBITDA is 20 and forward is 24. Which product is right?", options: ["9 × 20 = 180", "9 × 24 = 216", "Average of the two", "Either is fine"], a: 1, why: "A forward multiple goes with forward EBITDA: 9 × 24 = 216. Using 20 mixes bases and undervalues the company." }
  ],
  skeleton: [
    "LTM = last full year + latest year-to-date − same period a year earlier.",
    "Forward = next year's forecast.",
    "Same price, bigger profit, so forward multiples are lower for growers.",
    "Match bases; LTM is real data, forward shows direction."
  ],
  say: [
    "LTM means the last twelve months, the most recent full year of results up to the latest report. You calculate it as the last full fiscal year, plus the latest year-to-date, minus the same period a year earlier. For example, 30 of EBITDA last year, plus 8 this quarter, minus 7.5 in the same quarter last year, gives 30.5.",
    "A forward multiple uses next year's forecast. For a growing company forward multiples are lower, because the price is the same but you're dividing by a bigger profit number.",
    "I'd look at both: LTM is real reported data and the norm for precedent deals, while forward captures growth, which matters for fast growers. The key is to match: forward with forward, trailing with trailing."
  ],
  followUps: [
    { ask: "When would you lean on forward multiples?", say: "For fast-growing or early-stage companies, where last year's numbers understate the business, or when a recent acquisition makes the past year unrepresentative." }
  ],
  traps: [
    "Adding the year-to-date period without subtracting the prior-year period, which counts more than twelve months.",
    "Applying a forward peer multiple to trailing numbers."
  ],
  terms: [
    { term: "LTM (last twelve months)", def: "Results for the most recent twelve months: last full year + latest year-to-date − same period a year earlier." },
    { term: "Forward / NTM", def: "Forecast results for next year, or for the next twelve months from today." },
    { term: "Year-to-date", def: "Results from the start of the fiscal year up to the latest reported quarter." }
  ],
  checks: [
    { label: "Add YTD", expr: "30+8", expect: 38 },
    { label: "LTM EBITDA", expr: "30+8-7.5", expect: 30.5 },
    { label: "LTM multiple", expr: "310/30.5", expect: 10.16 },
    { label: "2026 EBITDA", expr: "0.30*100*1.06", expect: 31.8 },
    { label: "Forward multiple", expr: "310/31.8", expect: 9.75 },
    { label: "Quiz right", expr: "9*24", expect: 216 },
    { label: "Quiz wrong", expr: "9*20", expect: 180 }
  ]
});

IBP.q({
  id: "val-private",
  topic: "val",
  tier: 2,
  order: 360,
  ask: "How is valuing a private company different?",
  alsoAsked: ["How would you value a private company?", "What adjustments do you make to public comps for a private company?"],
  testing: "Whether you know there is no market price, that the owner's numbers need cleaning, and that a discount applies to public comps but not to private-company deal prices.",
  prereq: ["val-comps", "val-precedents"],
  learn: [
    { type: "p", html: "A private company has no share price, so there is no market value to start from, and you usually value the whole company rather than a share (a price per share comes in when you are pricing a financing). The toolkit is the same (comps, precedents, DCF), with two adjustments." },
    { type: "why", title: "Why normalize the owner's EBITDA?", html: "Owners run personal and one-off items through the company, often to reduce tax. A buyer cares about what the business will earn under normal management. <b>Normalizing</b> answers: what would EBITDA be with market pay and without one-time events?" },
    { type: "example", title: "A fictional owner-run fabricator (C$ millions)", lines: [
      { label: "Reported EBITDA", math: "given", result: "4.0" },
      { label: "Owner pays himself 1.0; a hired manager costs 0.4", math: "+ (1.0 − 0.4)", result: "+0.6" },
      { label: "One-time lawsuit settlement", math: "+ 0.3", result: "+0.3" },
      { label: "Normalized EBITDA", math: "4.0 + 0.6 + 0.3", result: "4.9" },
      { label: "Enterprise value at public peers' 8.0x", math: "8.0 × 4.9", result: "39.2" },
      { label: "Less net debt", math: "39.2 − 4.2", result: "35.0 equity value" },
      { label: "Less an illustrative 20% illiquidity and size discount", math: "35.0 × (1 − 0.20)", result: "28.0" }
    ], note: "The 20% is for illustration. Studies of shares that cannot be freely sold put such discounts anywhere from about 5% to 50%, so the right number depends on the company and is a judgment call." },
    { type: "why", title: "Why discount public comps?", html: "A listed share can be sold tomorrow; a stake in a private company may take months to sell, and smaller companies are usually riskier. Investors pay less for both. But if your precedent deals were purchases of private companies, they already reflect this, so you don't discount them again." },
    { type: "p", html: "In a DCF there is no beta (the measure of how much a stock swings with the market) for the company itself, so you borrow public peers' betas and often add a premium for small size. Canadian private companies may also report under ASPE, the private-enterprise accounting standards, so check that their EBITDA is measured the same way as IFRS peers'. Leases are the big one: under ASPE, rent on an operating lease is an expense above EBITDA; under IFRS nearly every lease goes on the balance sheet and its cost shows up as depreciation and interest, below EBITDA. The same business therefore shows a higher EBITDA under IFRS." },
    { type: "quiz", q: "Your precedents are all acquisitions of private companies. Do you apply an illiquidity discount to them?", options: ["Yes, always", "No, the prices already reflect buying a private company", "Only to the highest deal", "Only if the buyer was private equity"], a: 1, why: "Those prices were paid for private companies, so the illiquidity is already in them. Discounting again counts it twice." }
  ],
  skeleton: [
    "No market price: value the whole company; per share only when pricing a financing.",
    "Normalize EBITDA: market pay for the owner, strip one-offs.",
    "Discount public comps for illiquidity and size; not private-company precedents.",
    "DCF with peers' beta plus a size premium; check the accounting basis."
  ],
  say: [
    "The tools are the same, but there's no share price, so I'd usually value the whole business, and only get to a price per share if we're pricing a financing.",
    "First, I'd clean up the numbers. Owners often pay themselves above or below market and run one-off costs through the company, so I'd normalize EBITDA: for example, reported EBITDA of 4, plus 0.6 of excess owner pay and 0.3 for a one-time lawsuit, gives 4.9.",
    "Second, public comps reflect shares you can sell tomorrow, so I'd apply a discount for illiquidity and size. I wouldn't discount precedents of private companies, since those prices already reflect that. For a DCF, I'd borrow peers' betas and add a size premium. And I'd check the accounting basis: Canadian private companies often report under ASPE rather than IFRS, which treats leases differently and changes EBITDA."
  ],
  followUps: [
    { ask: "What if the financials aren't audited?", say: "I'd treat them with more caution, lean on bank statements and tax filings in diligence, and expect a buyer to price in that uncertainty or ask for protections." }
  ],
  traps: [
    "Applying an illiquidity discount to precedents that were already private-company deals.",
    "Using the owner's reported EBITDA without normalizing it."
  ],
  terms: [
    { term: "Normalized EBITDA", def: "EBITDA adjusted to what the business would earn under normal management: market pay, no one-time items." },
    { term: "Illiquidity discount", def: "A reduction in value because a private stake cannot be sold quickly." },
    { term: "ASPE", def: "Accounting Standards for Private Enterprises, the Canadian standards many private companies use instead of IFRS." }
  ],
  checks: [
    { label: "Owner pay add-back", expr: "1.0-0.4", expect: 0.6 },
    { label: "Normalized EBITDA", expr: "4.0+0.6+0.3", expect: 4.9 },
    { label: "Enterprise value", expr: "8.0*4.9", expect: 39.2 },
    { label: "Equity value", expr: "39.2-4.2", expect: 35.0 },
    { label: "After discount", expr: "35*(1-0.2)", expect: 28.0 }
  ]
});

IBP.q({
  id: "val-when-not-dcf",
  topic: "val",
  tier: 2,
  order: 365,
  ask: "When would you not use a DCF? When would you not use comps?",
  alsoAsked: ["What are the weaknesses of a DCF?", "When are comparable companies unreliable?"],
  testing: "Whether you know each method's breaking points and what to use instead.",
  prereq: ["val-methods", "val-unprofitable"],
  learn: [
    { type: "p", html: "A DCF answers: what is the cash this business will produce worth today? It breaks when you cannot forecast that cash sensibly. Comps answer: what do investors pay for similar listed companies? They break when there are no truly similar companies or their prices are distorted." },
    { type: "table", caption: "When the DCF struggles", head: ["Situation", "Why", "Use instead"], rows: [
      ["Early-stage", "Cash flows are years away and uncertain", "Revenue or industry multiples, last round"],
      ["Banks, insurers", "Debt is their raw material, not financing", "P/E, price to book"],
      ["Cyclical", "Cash swings with the cycle", "Multiples on mid-cycle profit"],
      ["Distressed", "May not survive to earn it", "Liquidation value"]
    ], note: "A DCF can still be run in each case as a cross-check; it just should not be the anchor. Resource companies are the twist: their standard yardstick, net asset value, is itself a DCF of the mine plan at an assumed commodity price." },
    { type: "why", title: "Why doesn't a DCF fit a bank?", html: "A manufacturer borrows to fund its factories, so we separate operations from financing. A bank borrows deposits in order to lend them: interest is its cost of goods. You cannot pull debt out without pulling out the business, so bankers value banks on equity measures like P/E and price to book (book value is the equity on the balance sheet)." },
    { type: "p", html: "Comps fail when there are no real peers (a one-of-a-kind business), when peers' prices are distorted (a bubble, a crash, takeover rumours), or when the peers barely trade, so their prices are not reliable. Then lean on precedents, a DCF, or peers from other markets with clear adjustments." },
    { type: "why", title: "Why do thinly traded peers mislead?", html: "If a stock trades a few thousand shares a day, the last price may reflect one small order, not what investors as a whole would pay. Its multiple can be far from fair value in either direction." },
    { type: "quiz", q: "Which company is the worst fit for a DCF as the main method?", options: ["A stable manufacturer", "A regional bank", "A utility with regulated returns", "A mature distributor"], a: 1, why: "For a bank, debt is part of the business, so the unlevered cash flow a DCF relies on does not make sense. Use P/E or price to book." }
  ],
  skeleton: [
    "No DCF as the anchor when cash flows can't be forecast: early-stage, cyclical, distressed (resource NAV is the exception: a DCF of the mine plan).",
    "No standard DCF for banks: debt is the business; use P/E, price to book.",
    "No comps when there are no true peers, prices are distorted, or peers barely trade.",
    "Use the other methods as anchors and keep the weak one as a cross-check."
  ],
  say: [
    "I'd avoid leaning on a DCF when the cash flows can't be forecast with any confidence: an early-stage company years from profit, a cyclical business whose cash swings with the economy, or a distressed company that may not survive. I'd also not use a standard DCF for banks and insurers, because debt is their raw material rather than financing, so I'd use P/E or price to book.",
    "Comps fail when there are no true peers, when peers' prices are distorted by a bubble or takeover rumours, or when the peers barely trade, so their prices don't mean much. In those cases I'd lean on precedents, a DCF or wider peer sets, and keep the weaker method as a cross-check rather than drop it."
  ],
  followUps: [
    { ask: "What about a company with no real peers at all?", say: "I'd build a DCF carefully, look for precedent deals or companies with a similar business model in other sectors or countries, and be explicit about how imperfect the comparison is." }
  ],
  traps: [
    "Saying a DCF can't be done at all for an early-stage company; it can, it's just fragile.",
    "Running enterprise value and EBITDA multiples on a bank."
  ],
  terms: [
    { term: "Price to book", def: "Share price divided by book value per share, where book value is the shareholders' equity on the balance sheet. Standard for banks." },
    { term: "Thinly traded", def: "A share that changes hands rarely, so its price may not reflect what the company is really worth." }
  ],
  checks: []
});

IBP.q({
  id: "val-sotp",
  topic: "val",
  tier: 2,
  order: 370,
  ask: "What is a sum-of-the-parts valuation and when is it used?",
  alsoAsked: ["How would you value a company with two very different divisions?", "What is a conglomerate discount?"],
  testing: "Whether you know to value unlike divisions separately on their own multiples, and can do the arithmetic.",
  prereq: ["val-comps"],
  learn: [
    { type: "p", html: "Sum-of-the-parts answers: <b>what would each division be worth on its own?</b> If a company has a slow-growing packaging business and a fast-growing software business, one blended multiple fits neither. Value each with its own peers' multiple, add them up, then bridge to equity." },
    { type: "example", title: "A fictional two-division group (C$ millions)", lines: [
      { label: "Packaging: EBITDA 20 at packaging peers' 8.0x", math: "8.0 × 20", result: "160" },
      { label: "Software: EBITDA 10 at software peers' 15.0x", math: "15.0 × 10", result: "150" },
      { label: "Enterprise value of the parts", math: "160 + 150", result: "310" },
      { label: "Less net debt", math: "310 − 40", result: "270 equity value" },
      { label: "Per share", math: "270 ÷ 10M shares", result: "C$27.00" },
      { label: "Market values the whole at 9.0x", math: "(9.0 × 30 − 40) ÷ 10", result: "C$23.00" },
      { label: "Gap", math: "27.00 ÷ 23.00 − 1", result: "about 17%" }
    ], note: "In practice you also subtract the value of head-office costs that no division carries." },
    { type: "why", title: "Why would the market value the whole below its parts?", html: "Investors who want software growth don't want to own packaging, and the other way round, so a mixed company can trade at a <b>conglomerate discount</b>. A gap like this is the case for selling or spinning off a division (giving its shares directly to shareholders)." },
    { type: "quiz", q: "When is sum-of-the-parts most useful?", options: ["A single-product company", "A company with divisions that deserve very different multiples", "Any company with debt", "A company with no revenue"], a: 1, why: "It exists for unlike divisions. On a single-business company it just reproduces ordinary comps." }
  ],
  skeleton: [
    "Value each division separately, on its own peers' multiple.",
    "Add them up for enterprise value, subtract net debt.",
    "Used for companies with unlike divisions.",
    "A gap to the market value suggests a conglomerate discount and a case for a spin-off."
  ],
  say: [
    "Sum-of-the-parts values each division separately, using the right multiple for each, then adds them up. It's used when a company has businesses that deserve very different multiples.",
    "Say a group has a packaging division with 20 of EBITDA, where peers trade at 8 times, and a software division with 10 of EBITDA, at 15 times. That's 160 plus 150, so 310 of enterprise value. Subtract net debt of 40 and you get 270 of equity.",
    "If the market values the whole company at a single blended multiple below that, the gap is a conglomerate discount, and it's often the argument for selling or spinning off one of the divisions."
  ],
  followUps: [
    { ask: "What else do you have to deduct?", say: "Head-office costs that no division carries, valued at a multiple, and any debt or obligations that sit at the parent rather than in the divisions." }
  ],
  traps: [
    "Using sum-of-the-parts on a single-business company.",
    "Forgetting head-office costs, which overstates the total."
  ],
  terms: [
    { term: "Sum-of-the-parts", def: "Valuing each division on its own multiple and adding them up." },
    { term: "Conglomerate discount", def: "When the market values a multi-division company below the sum of its divisions' standalone values." },
    { term: "Spin-off", def: "Separating a division into its own company and handing its shares to existing shareholders." }
  ],
  checks: [
    { label: "Packaging value", expr: "8*20", expect: 160 },
    { label: "Software value", expr: "15*10", expect: 150 },
    { label: "Total EV", expr: "160+150", expect: 310 },
    { label: "Equity", expr: "310-40", expect: 270 },
    { label: "Per share", expr: "270/10", expect: 27 },
    { label: "Market per share", expr: "(9*30-40)/10", expect: 23 },
    { label: "Gap (%)", expr: "(27/23-1)*100", expect: 17, tol: 0.5 }
  ]
});
// FILE-COMPLETE
