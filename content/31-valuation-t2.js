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

IBP.q({
  id: "val-drug-company",
  topic: "val",
  tier: 2,
  order: 345,
  ask: "How do you value a drug company before approval?",
  alsoAsked: ["Walk me through a risk-adjusted DCF for a biotech.", "Why is there no terminal value in a biotech DCF?", "Would you use a higher discount rate for a drug that might fail?"],
  testing: "Whether you can build revenue from patients and price, put the risk of failure in one place only, and explain why the value ends with the patent.",
  prereq: ["fnd-risk-return", "dcf-forever", "val-unprofitable"],
  learn: [
    { type: "p", html: "A drug company before approval sells nothing, and may sell nothing for years. Yet it's easier to forecast than most start-ups. For a new app, nobody knows how many people want it. For a drug, health agencies already count how many people have the disease, and similar drugs already have a price. The big unknown is a different one: <i>will this drug ever be approved?</i>" },
    { type: "p", html: "So split the work in two. First, forecast the drug as if everything goes well. Then deal with the chance that it doesn't. We'll do it for a made-up company, <b>DrugCo</b>, with one drug for a long-lasting skin disease. It has 25 million shares, C$30 million of cash and no debt." },
    { type: "p", html: "<b>Where the drug stands today.</b> A new drug is tested on people in three rounds. <b>Phase I</b>: is it safe? <b>Phase II</b>: does it seem to work, in a few hundred patients? <b>Phase III</b>: does it really work, in a much larger group? Then a government regulator says yes or no. DrugCo is in Phase II. Year 1 finishes it, years 2 and 3 are Phase III and the regulator's decision, and year 4 would be the first year of sales." },

    { type: "p", html: "<b>Step 1. Patients, price, share of the market, revenue.</b> Start with everyone who has the disease and narrow it down." },
    { type: "example", title: "Revenue in a peak year, if the drug is approved", lines: [
      { label: "People with the disease where DrugCo plans to sell (health statistics)", math: "", result: "1,000,000" },
      { label: "Those who are diagnosed and open to treatment: 20%", math: "1,000,000 × 20%", result: "200,000" },
      { label: "Price per patient per year (what similar drugs cost)", math: "", result: "C$20,000" },
      { label: "Patients who take DrugCo's drug and not a rival's: 10% at its best", math: "200,000 × 10%", result: "20,000" },
      { label: "<b>Peak revenue</b> in a year", math: "20,000 × C$20,000", result: "C$400M" }
    ], note: "All the inputs are made up. The order is the real one." },
    { type: "why", title: "Why would anyone pay C$20,000 a year for a pill?", html: "Two reasons. The patient mostly isn't the one paying: an insurance company or a government health plan is. And for a while nobody else may sell the same drug. A <b>patent</b> is a legal right to be the only seller, and it's there so companies will risk years of costly trials." },
    { type: "why", title: "Why 10% of the market, and not 50%?", html: "This is the softest number on the page, so test it. At 50%, DrugCo would treat 100,000 patients and sell C$2 billion a year. Does any drug for this disease sell that much, with several rivals already there? If not, the number is wrong, however good the story sounds. Lower it until the revenue looks like what similar drugs really sell." },
    { type: "p", html: "Sales don't reach the peak in one day either, because doctors have to hear about the drug and trust it. Say DrugCo gets half its peak in year 4 (C$200M) and the full C$400M in years 5, 6 and 7. In year 8 the patent runs out. Other companies may now sell copies, called <b>generics</b>, and we assume the price falls 90%: C$400M becomes C$40M." },

    { type: "p", html: "<b>Step 2. Costs.</b> There are two very different periods. Before approval there is only spending: C$10M to finish Phase II, then C$30M in each of the two years of Phase III. (Real trials can cost hundreds of millions.) After approval, a pill is cheap to make, so the main costs are selling it and running the company. Say all of them together take 40% of revenue." },
    { type: "example", title: "From peak revenue to cash, in one year", lines: [
      { label: "Revenue", math: "", result: "C$400M" },
      { label: "All running costs, 40% of revenue", math: "400 × 40%", result: "C$160M" },
      { label: "Operating profit: a 60% margin", math: "400 − 160", result: "C$240M" },
      { label: "Tax at 25%", math: "240 × 25%", result: "C$60M" },
      { label: "Cash the drug produces", math: "240 − 60", result: "C$180M" }
    ], note: "So C$0.45 of every revenue dollar ends up as cash. Year 4: 200 × 0.45 = 90. Year 8: 40 × 0.45 = 18. Margins of 50 to 80% are normal for a patented drug. Equipment and working capital are small, so we leave them out." },

    { type: "p", html: "<b>Step 3. The chance of approval.</b> Everything so far assumed the drug gets there. Most don't. People have studied thousands of past trials and published how often drugs pass each phase, by type of disease. Say those studies give DrugCo's kind of drug a 40% chance of passing Phase II, and then a 50% chance of passing Phase III and being approved. It has to clear both: 40% × 50% = <span class=\"num\">20%</span>." },
    { type: "table", caption: "Count each year's cash by the chance it happens (C$ millions)", head: ["Year", "If it happens", "Chance", "Cash to count"], rows: [
      ["1: finish Phase II", "−10", "100%", "−10"],
      ["2: Phase III", "−30", "40%", "−12"],
      ["3: Phase III, decision", "−30", "40%", "−12"],
      ["4: first sales", "90", "20%", "18"],
      ["5: peak", "180", "20%", "36"],
      ["6: peak", "180", "20%", "36"],
      ["7: peak", "180", "20%", "36"],
      ["8: generics arrive", "18", "20%", "3.6"]
    ] },
    { type: "why", title: "Why do the first three years get different chances?", html: "Ask of each year: <i>what has to go right before this money moves?</i> For year 1, nothing. DrugCo is already in Phase II and will pay for it whatever the result, so it counts in full. Phase III only happens if Phase II works, so its cost counts at 40%. If Phase II fails, that money is never spent. Sales need both, so they count at 20%." },

    { type: "p", html: "<b>Step 4. Today's money.</b> Cash in year 5 is worth less than cash now, so divide each amount by 1.10 for every year you wait. The 10% is the <b>discount rate</b>: the yearly return investors want from listed drug companies at this stage (given here)." },
    { type: "table", caption: "What each year is worth today (C$ millions)", head: ["Year", "Cash to count", "Divide by", "Today"], rows: [
      ["1", "−10", "1.100", "−9.09"],
      ["2", "−12", "1.210", "−9.92"],
      ["3", "−12", "1.331", "−9.02"],
      ["4", "18", "1.464", "12.29"],
      ["5", "36", "1.611", "22.35"],
      ["6", "36", "1.772", "20.32"],
      ["7", "36", "1.949", "18.47"],
      ["8", "3.6", "2.144", "1.68"],
      ["<b>Total</b>", "", "", "<b>47.1</b>"]
    ], note: "C$47.1M is the value of the drug today: DrugCo's enterprise value. This method is called a risk-adjusted DCF." },
    { type: "why", title: "Why not just use a higher discount rate, since the drug might fail?", html: "You could. Some people skip the chances, start with a very high rate during the trials, and lower it once the drug is on the market. It's one way or the other, <b>never both</b>. We've already cut the sales to a fifth because the drug might fail. Raise the rate to 20% for that same reason and the value drops from 47.1 to <span class=\"num\">22.5</span>. You've charged DrugCo twice for one risk.<br><br>The chance is also the cleaner tool. A trial fails or passes once, by year 3. A high rate would go on punishing years 5, 6 and 7 for a question that was already settled. The 10% still has a job: it pays investors for waiting, and for the ordinary ups and downs that a company with an approved drug has too." },
    { type: "p", html: "<b>Another way to see it.</b> Stand at the end of year 1, when the Phase II result comes in. If it failed, the drug is worth nothing. If it worked, Phase III is now certain to be paid for, and sales have a 50% chance instead of 20%. So the cash to count from there is −30, −30, 45, 90, 90, 90 and 9. Divide each by 1.10 for every year after that date, add them up, and the drug is worth <span class=\"num\">C$154.5M</span>." },
    { type: "example", title: "The same C$47.1M, as a fork in the road", lines: [
      { label: "40% chance of a drug worth C$154.5M", math: "40% × 154.5", result: "C$61.8M" },
      { label: "60% chance of a drug worth nothing", math: "60% × 0", result: "C$0" },
      { label: "Take off year 1's trial cost, paid either way", math: "61.8 − 10", result: "C$51.8M" },
      { label: "Bring it back one year at 10%", math: "51.8 ÷ 1.10", result: "C$47.1M" }
    ], note: "So 47.1 is an average of two very different futures. DrugCo will never be worth 47 once the result is known. That is why drug shares can double or collapse in one morning." },

    { type: "why", title: "Why is there no terminal value?", html: "In a normal DCF the forecast stops after a few years and one big number, the <b>terminal value</b>, stands for all the cash after that. It assumes the business keeps going, usually growing a little every year. A drug doesn't. When the patent ends, copies arrive and the price collapses. This is the <b>patent cliff</b>.<br><br>See what happens if you forget it. C$36M a year for ever is worth 36 ÷ 10% = C$360M at the end of year 7, or 360 ÷ 1.949 = <span class=\"num\">C$184.7M</span> today. That's nearly four times the whole drug, made of cash that will never exist. So forecast every year up to the cliff, and then use zero, or close to it.<br><br>A patent lasts 20 years, but the clock starts when it's filed, and the trials use up much of that. Often 10 to 15 years of sales are left. That's why real models run for about 20 years. Ours is squeezed into eight so that every sum fits." },

    { type: "p", html: "<b>Step 5. From the drug to one share.</b> Shareholders own the drug and the cash in the bank." },
    { type: "example", title: "DrugCo's share price", lines: [
      { label: "Value of the drug (enterprise value)", math: "", result: "C$47.1M" },
      { label: "Plus cash, less debt", math: "+ 30 − 0", result: "C$30M" },
      { label: "Value of all the shares (equity value)", math: "47.1 + 30", result: "C$77.1M" },
      { label: "Per share", math: "77.1 ÷ 25M", result: "C$3.08" }
    ], note: "Of that C$3.08, 30 ÷ 25 = C$1.20 is simply cash." },
    { type: "why", title: "Why add the cash, if the trials are about to eat it?", html: "Because the trial costs are already in the 47.1, as the minus signs in years 1 to 3. Leave the cash out as well and you'd count them twice." },
    { type: "p", html: "But watch how fast the cash goes. The amount a company uses up in a year is its <b>burn</b>. DrugCo has 30 and burns 10 in year 1, so 20 is left. Phase III costs 60. It will be <b>C$40M short</b>, and with no sales, it can only sell new shares. <i>When</i> it sells them matters a lot. If it sells now, at C$3.08, it needs 13.0M new shares, and the new holders own 34% of the company. If it waits for a good Phase II result, the shares are worth (154.5 + 20) ÷ 25M = C$6.98. Then 5.7M shares are enough, and they own 19%. But if it waits and the result is bad, nobody will buy. And once everyone can see the bank account is nearly empty, buyers ask for a steep discount." },

    { type: "p", html: "<b>Step 6. Several drugs.</b> Do all of this once per drug, because each has its own patients, price, phase, chance and patent date. Then add them up. That's a <b>sum of the parts</b>. Suppose DrugCo had a second drug worth C$20M on its own sums, and head office costs that belong to neither drug, worth −C$12M today. The company would be worth 47.1 + 20 − 12 = <span class=\"num\">C$55.1M</span> before cash. The chance must go on each drug separately, never on the total. And a company that keeps launching new drugs to replace old ones may deserve a terminal value after all, though a cautious one." },

    { type: "p", html: "<b>Step 7. Don't stop at one number.</b> Nobody knows the right market share. So change one input at a time and see which ones matter." },
    { type: "table", caption: "What moves the value?", head: ["Change one thing", "Drug worth", "Per share"], rows: [
      ["As above", "C$47.1M", "C$3.08"],
      ["Peak share 5%, not 10%", "C$9.5M", "C$1.58"],
      ["Peak share 15%", "C$84.7M", "C$4.59"],
      ["Generics one year later", "C$63.7M", "C$3.75"],
      ["Discount rate 12%", "C$40.8M", "C$2.83"]
    ], note: "Each row redoes the tables above with that one input changed." },
    { type: "p", html: "Now you can use it. If somebody offers you DrugCo shares at C$6, ask what you'd have to believe. Even 15% of the market only gets you to C$4.59. You'd need several good surprises at once." },

    { type: "quiz", q: ["A drug has just started Phase III, which will cost C$50 million this year.", "If it works, the drug earns C$200 million of cash next year. The chance of that is 60%.", "What cash do you count for each year, before discounting?"], options: ["−50 and 120", "−30 and 120", "−50 and 200, with a higher discount rate and a 60% chance on top"], a: 0, why: "Phase III has already started, so its cost is certain: count all 50. The sales depend on it working: 60% × 200 = 120. The second answer puts the chance on money that will be spent either way. The third counts the same risk twice, once in the rate and once in the chance." }
  ],
  skeleton: [
    "Revenue: patients × diagnosed × market share × price.",
    "Costs: trials first, then about 40% of revenue. Take off tax.",
    "Chance: weight each year by the odds of getting that far. The current phase counts in full.",
    "Today's money at a normal rate, about 10%. Don't raise it for the same risk.",
    "No terminal value after the patent cliff. Add cash, divide by shares, do it once per drug, show a range."
  ],
  say: [
    "I'd forecast the drug as if it's approved, then adjust for the chance that it isn't.",
    "Revenue is the number of patients, times the share who are diagnosed and treated, times our market share, times the price. I'd take off the trial costs before launch, and running costs and tax after it. Then I'd weight each year's cash by the odds of getting that far. The current phase counts in full, because that money is spent either way.",
    "I'd discount at a normal rate, say 10%. Raising it for the risk of failure as well would count that risk twice. I'd stop when the patent ends, because generics take the price down, so there's usually no terminal value.",
    "Then I'd add cash, subtract debt and divide by the shares. With several drugs, I'd value each one separately, add them up, and show a range."
  ],
  followUps: [
    { ask: "Would you use comparable companies or past deals too?", say: "As a check. There's no profit, so I'd compare enterprise value with peak sales, or with sales expected about five years after launch, for companies in the same trial phase. Two problems: those forecasts are hard to find, and you often can't tell if they were already cut for the chance of failure. So here the DCF carries more weight, which is unusual for a company with no revenue." },
    { ask: "What about the losses it makes during the trials?", say: "They can cut tax later. DrugCo loses 70 million over the three years. If the drug is approved, that saves about 17.5 million of tax at 25%. Weighted at 20% and brought back to today, it's worth about 2.4 million, or 10 cents a share. A full model includes it." },
    { ask: "Do you put the chance on revenue or on the final cash flow?", say: "With one drug it makes no difference, as long as every line after launch gets the same chance. 20% of 400 million of revenue is 80, and 45% of that is the same 36. With several drugs I'd put it on each drug's own lines, because the chances differ." }
  ],
  traps: [
    "Weighting the cash flows by the chance of approval and also raising the discount rate for the same risk.",
    "Multiplying the current phase's cost by a chance. It is being spent whatever happens.",
    "Adding a terminal value that grows for ever to a drug whose patent runs out."
  ],
  terms: [
    { term: "Phase I, II and III", def: "The three rounds of testing a drug on people: is it safe, does it seem to work, and does it really work in a large group. A regulator then decides on approval." },
    { term: "Risk-adjusted DCF", def: "A DCF where each year's cash is multiplied by the chance the project gets that far, then discounted at a normal rate." },
    { term: "Peak sales", def: "The highest yearly revenue a drug is expected to reach, usually some years after launch." },
    { term: "Patent", def: "A legal right to be the only seller of an invention for a limited time: 20 years from the day it was filed." },
    { term: "Generic", def: "A copy of a drug, sold by other companies once the patent has ended, at a much lower price." },
    { term: "Patent cliff", def: "The sudden drop in a drug's revenue when its patent ends and generics arrive." },
    { term: "Burn", def: "How much cash a company uses up in a period, when it spends more than it brings in." }
  ],
  checks: [
    { label: "Diagnosed", expr: "1000000*0.2", expect: 200000 },
    { label: "Peak patients", expr: "200000*0.1", expect: 20000 },
    { label: "Peak revenue (M)", expr: "20000*20000/1000000", expect: 400 },
    { label: "Patients at 50%", expr: "200000*0.5", expect: 100000 },
    { label: "Revenue at 50% (M)", expr: "100000*20000/1000000", expect: 2000 },
    { label: "Half of peak", expr: "400/2", expect: 200 },
    { label: "After the cliff", expr: "400*(1-0.9)", expect: 40 },
    { label: "Running costs", expr: "400*0.4", expect: 160 },
    { label: "Operating profit", expr: "400-160", expect: 240 },
    { label: "Margin %", expr: "240/400*100", expect: 60 },
    { label: "Tax", expr: "240*0.25", expect: 60 },
    { label: "Peak cash", expr: "240-60", expect: 180 },
    { label: "Cash per revenue dollar", expr: "180/400", expect: 0.45 },
    { label: "Year 4 cash", expr: "200*0.45", expect: 90 },
    { label: "Year 8 cash", expr: "40*0.45", expect: 18 },
    { label: "Chance of approval %", expr: "0.4*0.5*100", expect: 20 },
    { label: "Weighted Phase III", expr: "-30*0.4", expect: -12 },
    { label: "Weighted year 4", expr: "90*0.2", expect: 18 },
    { label: "Weighted peak", expr: "180*0.2", expect: 36 },
    { label: "Weighted year 8", expr: "18*0.2", expect: 3.6 },
    { label: "Factor 2", expr: "Math.pow(1.1,2)", expect: 1.21 },
    { label: "Factor 3", expr: "Math.pow(1.1,3)", expect: 1.331 },
    { label: "Factor 4", expr: "Math.pow(1.1,4)", expect: 1.464 },
    { label: "Factor 5", expr: "Math.pow(1.1,5)", expect: 1.611 },
    { label: "Factor 6", expr: "Math.pow(1.1,6)", expect: 1.772 },
    { label: "Factor 7", expr: "Math.pow(1.1,7)", expect: 1.949 },
    { label: "Factor 8", expr: "Math.pow(1.1,8)", expect: 2.144 },
    { label: "PV year 1", expr: "-10/1.1", expect: -9.09 },
    { label: "PV year 2", expr: "-12/Math.pow(1.1,2)", expect: -9.92 },
    { label: "PV year 3", expr: "-12/Math.pow(1.1,3)", expect: -9.02 },
    { label: "PV year 4", expr: "18/Math.pow(1.1,4)", expect: 12.29 },
    { label: "PV year 5", expr: "36/Math.pow(1.1,5)", expect: 22.35 },
    { label: "PV year 6", expr: "36/Math.pow(1.1,6)", expect: 20.32 },
    { label: "PV year 7", expr: "36/Math.pow(1.1,7)", expect: 18.47 },
    { label: "PV year 8", expr: "3.6/Math.pow(1.1,8)", expect: 1.68 },
    { label: "Value of the drug", expr: "-10/1.1-12/Math.pow(1.1,2)-12/Math.pow(1.1,3)+18/Math.pow(1.1,4)+36/Math.pow(1.1,5)+36/Math.pow(1.1,6)+36/Math.pow(1.1,7)+3.6/Math.pow(1.1,8)", expect: 47.1 },
    { label: "Double counting: 20% rate as well", expr: "-10/1.2-12/Math.pow(1.2,2)-12/Math.pow(1.2,3)+18/Math.pow(1.2,4)+36/Math.pow(1.2,5)+36/Math.pow(1.2,6)+36/Math.pow(1.2,7)+3.6/Math.pow(1.2,8)", expect: 22.5, tol: 0.05 },
    { label: "After Phase II works: year 4", expr: "90*0.5", expect: 45 },
    { label: "After Phase II works: peak", expr: "180*0.5", expect: 90 },
    { label: "After Phase II works: year 8", expr: "18*0.5", expect: 9 },
    { label: "Drug after Phase II works", expr: "-30/1.1-30/Math.pow(1.1,2)+45/Math.pow(1.1,3)+90/Math.pow(1.1,4)+90/Math.pow(1.1,5)+90/Math.pow(1.1,6)+9/Math.pow(1.1,7)", expect: 154.5, tol: 0.05 },
    { label: "40% of it", expr: "0.4*154.5", expect: 61.8 },
    { label: "Less year 1", expr: "61.8-10", expect: 51.8 },
    { label: "Back one year", expr: "51.8/1.1", expect: 47.1, tol: 0.05 },
    { label: "Mistaken terminal value", expr: "36/0.10", expect: 360 },
    { label: "Mistaken terminal value today", expr: "360/Math.pow(1.1,7)", expect: 184.7, tol: 0.05 },
    { label: "Times the drug's value", expr: "184.7/47.1", expect: 3.92 },
    { label: "Equity value", expr: "47.1+30", expect: 77.1 },
    { label: "Per share", expr: "77.1/25", expect: 3.08 },
    { label: "Cash per share", expr: "30/25", expect: 1.2 },
    { label: "Cash after year 1", expr: "30-10", expect: 20 },
    { label: "Phase III cost", expr: "30+30", expect: 60 },
    { label: "Shortfall", expr: "60-20", expect: 40 },
    { label: "New shares now", expr: "40/3.08", expect: 13.0, tol: 0.05 },
    { label: "New holders' slice now %", expr: "(40/3.08)/(25+40/3.08)*100", expect: 34, tol: 0.5 },
    { label: "Share price after a good result", expr: "(154.5+20)/25", expect: 6.98 },
    { label: "New shares later", expr: "40/6.98", expect: 5.7, tol: 0.05 },
    { label: "New holders' slice later %", expr: "(40/6.98)/(25+40/6.98)*100", expect: 19, tol: 0.5 },
    { label: "Two drugs", expr: "47.1+20-12", expect: 55.1 },
    { label: "Share 5%", expr: "-10/1.1-12/Math.pow(1.1,2)-12/Math.pow(1.1,3)+0.5*(18/Math.pow(1.1,4)+36/Math.pow(1.1,5)+36/Math.pow(1.1,6)+36/Math.pow(1.1,7)+3.6/Math.pow(1.1,8))", expect: 9.5, tol: 0.05 },
    { label: "Share 5%, per share", expr: "(9.5+30)/25", expect: 1.58 },
    { label: "Share 15%", expr: "-10/1.1-12/Math.pow(1.1,2)-12/Math.pow(1.1,3)+1.5*(18/Math.pow(1.1,4)+36/Math.pow(1.1,5)+36/Math.pow(1.1,6)+36/Math.pow(1.1,7)+3.6/Math.pow(1.1,8))", expect: 84.7, tol: 0.05 },
    { label: "Share 15%, per share", expr: "(84.7+30)/25", expect: 4.59 },
    { label: "Generics a year later", expr: "-10/1.1-12/Math.pow(1.1,2)-12/Math.pow(1.1,3)+18/Math.pow(1.1,4)+36/Math.pow(1.1,5)+36/Math.pow(1.1,6)+36/Math.pow(1.1,7)+36/Math.pow(1.1,8)+3.6/Math.pow(1.1,9)", expect: 63.7, tol: 0.05 },
    { label: "Generics a year later, per share", expr: "(63.7+30)/25", expect: 3.75 },
    { label: "Rate 12%", expr: "-10/1.12-12/Math.pow(1.12,2)-12/Math.pow(1.12,3)+18/Math.pow(1.12,4)+36/Math.pow(1.12,5)+36/Math.pow(1.12,6)+36/Math.pow(1.12,7)+3.6/Math.pow(1.12,8)", expect: 40.8, tol: 0.05 },
    { label: "Rate 12%, per share", expr: "(40.8+30)/25", expect: 2.83 },
    { label: "Quiz: sales", expr: "0.6*200", expect: 120 },
    { label: "Quiz: wrong cost", expr: "0.6*-50", expect: -30 },
    { label: "Trial losses", expr: "10+30+30", expect: 70 },
    { label: "Tax saved", expr: "70*0.25", expect: 17.5 },
    { label: "Tax saved, weighted, today", expr: "17.5*0.2/Math.pow(1.1,4)", expect: 2.4, tol: 0.05 },
    { label: "Tax saved per share", expr: "2.4/25", expect: 0.1 },
    { label: "Weighted revenue", expr: "0.2*400", expect: 80 },
    { label: "Weighted cash from the top", expr: "80*0.45", expect: 36 }
  ]
});
// FILE-COMPLETE
