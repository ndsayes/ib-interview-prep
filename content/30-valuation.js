// Valuation methods, Tier 1 (must-know): val-methods, val-comps, val-precedents, val-highest, val-unprofitable.
// Uses the shared example company Northfield Co. (SPEC section 5). Peer companies and deals are fictional.
// Loaded in the browser after app.js and under Node by test.js: only IBP.q() calls, no DOM access.

IBP.q({
  id: "val-methods",
  topic: "val",
  tier: 1,
  order: 300,
  ask: "What are the main ways to value a company?",
  alsoAsked: [
    "How do you value a company?",
    "A client sends you five years of projections. How would you value the business?"
  ],
  testing: "Whether you can name the three standard methods, say what question each one answers, and show that you would present a range from several methods rather than one number.",
  prereq: ["ev-vs-equity", "fnd-risk-return"],
  learn: [
    { type: "p", html: "Start with something you already know how to price: a house. If a friend asked what the house next door is worth, you would not invent a number. You would check it from a few angles and see where the answers meet." },
    { type: "steps", title: "Four ways to price a house", steps: [
      { title: "What are similar houses listed for?", html: "Houses like it, on the same kind of street, are for sale today at about C$500 a square foot. Multiply by this house's size. In banking this is <b>comparable companies</b> (comps): what investors pay today for shares of similar listed companies." },
      { title: "What did similar houses actually sell for?", html: "Look at completed sales: the whole house changed hands, keys and all, often after a bidding war. In banking this is <b>precedent transactions</b>: what buyers paid to take over similar companies outright. Buyers of a whole company usually pay more than the stock market price of a small stake. That extra is the <b>control premium</b>: owning it all lets them run it their way." },
      { title: "What is the rent worth today?", html: "Add up the rent the house will earn over the years, counting money that arrives later as worth less than money today. In banking this is the <b>discounted cash flow</b> (DCF): forecast the cash the business will produce and work out what that stream is worth now." },
      { title: "What could a landlord who borrows most of the price afford?", html: "An investor who funds the purchase mostly with a mortgage can only pay what the rent can carry while still earning a good return. In banking this is an <b>LBO analysis</b>, and it usually marks a floor." }
    ] },
    { type: "p", html: "Two words do most of the work in the first two methods. A <b>multiple</b> answers: how many dollars do buyers pay for each dollar of profit? A business earning C$10 that sells for C$100 trades at <span class=\"num\">10x</span>. <b>Enterprise value</b> answers: what does it cost to buy the whole business, meaning the shares plus the debt you take on, minus the cash you get? And <b>EBITDA</b> answers: how much cash-like profit do the operations throw off before lenders, the tax office and accounting write-offs take their share? Bankers divide enterprise value by EBITDA because it compares businesses fairly however much each has borrowed." },
    { type: "table", caption: "The three main methods", head: ["Method", "Question it answers", "Kind"], rows: [
      ["Comparable companies", "What do investors pay today for similar listed companies?", "Relative"],
      ["Precedent transactions", "What have buyers paid to take over similar companies?", "Relative"],
      ["DCF", "What is the cash this business will produce worth today?", "Intrinsic"]
    ], note: "Relative methods price the company off other companies. The intrinsic method prices it off its own cash flows." },
    { type: "why", title: "Why use more than one method?", html: "Each method rests on something nobody knows for sure. Comps assume the market is pricing the peers sensibly today. Precedents depend on the market mood when each deal was done. A DCF is only as good as your forecast and the return you assume investors want. Where the methods agree, you can be more confident. That is why bankers draw each method as a bar of values side by side, a chart called a <b>football field</b>, and look at where the bars overlap." },
    { type: "why", title: "Why is an LBO analysis a floor?", html: "LBO stands for leveraged buyout: a <b>private equity firm</b>, a fund that buys companies with mostly borrowed money and sells them a few years later, buys the company. Its price is capped by how much debt the company's cash can repay and by the return its own investors demand. It has no other business to combine with, so it cannot pay for cost savings the way a rival company could. That usually makes it the lowest bidder, so its price tells a seller roughly how low offers should go." },
    { type: "example", title: "Northfield three ways (C$, per share)", lines: [
      { label: "Comps: median peer multiple 12.25x", math: "(12.25 × 30 EBITDA − 10 net debt) ÷ 20M shares", result: "C$17.88" },
      { label: "Precedents: median deal multiple 15.0x", math: "(15.0 × 30 − 10) ÷ 20", result: "C$22.00" },
      { label: "DCF base case", math: "(enterprise value 288.23 − 10) ÷ 20", result: "C$13.91" },
      { label: "Share price today", math: "market", result: "C$15.00" }
    ], note: "Three methods, three answers. The next pages build each one. Net debt is debt 50 minus cash 40; subtracting it turns the value of the whole business into the value of the shares." },
    { type: "p", html: "Adapt the toolkit to the company. Many of a small dealer's clients are early-stage and have no profit yet, so there is no EBITDA to multiply. For them you lean on revenue multiples, recent financing prices and peers at the same stage, with the DCF as a cross-check (see the question on valuing unprofitable companies)." },
    { type: "quiz", q: "Which method answers: what have buyers paid to take over similar companies?", options: ["Comparable companies", "Precedent transactions", "DCF", "LBO analysis"], a: 1, why: "Precedents use prices paid for whole companies in past deals. Comps use today's share prices of similar listed companies." }
  ],
  skeleton: [
    "Three main methods: two relative, one intrinsic.",
    "Comps: multiples similar listed companies trade at, like EV/EBITDA.",
    "Precedents: multiples buyers paid for similar companies, which include a control premium.",
    "DCF: forecast cash flows, discount them to today.",
    "LBO as a floor; show all as ranges on a football field and fit the methods to the company."
  ],
  say: [
    "There are three main methods. Two are relative: they price the company off what the market pays for similar businesses. Comparable companies takes the multiples similar listed companies trade at today, say enterprise value to EBITDA, and applies them to our company. Precedent transactions does the same with what buyers paid to acquire similar companies, so it includes a premium for control.",
    "The third is intrinsic: a DCF forecasts the cash the business will produce and discounts it back to today. I'd often add an LBO analysis as a floor, what a private equity buyer could afford to pay.",
    "Each method rests on different assumptions, so I'd show them as ranges side by side on a football field. And for an early-stage company with no profit, I'd lean on revenue multiples and recent financing prices, with the DCF as a cross-check."
  ],
  followUps: [
    { ask: "Which one would you rely on most?", say: "It depends on the company and the question. For a stable, profitable business with good peers, I'd weight comps and the DCF. If we're advising on a sale, precedents matter most because they show what buyers actually pay. For an early-stage company, revenue multiples and recent financing prices anchor it." },
    { ask: "What other methods are there?", say: "Sum-of-the-parts, for a company with very different divisions, each valued on its own multiple. Net asset value for resource companies, which values the deposits and subtracts net debt. And liquidation value, what the assets would fetch if sold off, for a company in distress." }
  ],
  traps: [
    "Naming one method, or listing three without saying what question each answers.",
    "Giving a single number instead of a range.",
    "Proposing a profit multiple, like EV/EBITDA, for a company that has no profit."
  ],
  terms: [
    { term: "Multiple", def: "Price divided by a measure of profit or size. It answers: how many dollars do buyers pay for each dollar of profit (or revenue)?" },
    { term: "Enterprise value", def: "What the whole operating business is worth to everyone who funds it, lenders and shareholders together: roughly what it costs to buy it, the shares plus the debt you take on, minus the cash you get." },
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." },
    { term: "Comparable companies (comps)", def: "Valuing a company from the multiples that similar listed companies trade at today." },
    { term: "Precedent transactions", def: "Valuing a company from the multiples buyers paid in past takeovers of similar companies." },
    { term: "DCF (discounted cash flow)", def: "Valuing a company by forecasting the cash it will produce and converting that stream into today's dollars." },
    { term: "LBO analysis", def: "What a private equity buyer (a fund that buys whole companies, mostly with borrowed money, to sell them a few years later) could pay and still earn the yearly return it aims for. Usually a floor on value." },
    { term: "Football field", def: "A chart with one horizontal bar per valuation method, each showing a range of value, so you can see where they overlap." }
  ],
  checks: [
    { label: "Comps value per share", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "Precedents value per share", expr: "(15*30-10)/20", expect: 22.00 },
    { label: "DCF per share from enterprise value", expr: "(288.23-10)/20", expect: 13.91 },
    { label: "DCF per share, full recompute", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.02/(0.095-0.02)/Math.pow(1.095,5)-10)/20", expect: 13.91 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Simple multiple: C$100 price on C$10 profit", expr: "100/10", expect: 10 }
  ]
});

IBP.q({
  id: "val-comps",
  topic: "val",
  tier: 1,
  order: 310,
  ask: "Walk me through comparable company analysis. How do you pick the comparables?",
  alsoAsked: [
    "How do you select comparable companies?",
    "Walk me through trading comps."
  ],
  testing: "Whether you know the five steps, can turn a peer multiple into a share price line by line, and can defend your choice of peers and your use of the median.",
  prereq: ["val-methods", "ev-bridge"],
  learn: [
    { type: "p", html: "Pricing a house from listings: similar houses on the street ask about C$500 a square foot, this one is 2,000 square feet, so it is worth about C$1 million. Comps is exactly that. The \"per square foot\" is a <b>multiple</b>, which answers: how many dollars do investors pay for each dollar of profit? The \"square feet\" is your company's profit." },
    { type: "p", html: "The profit measure is usually <b>EBITDA</b>, which answers: how much cash-like profit do the operations produce before lenders, the tax office and accounting write-offs take their share? It is paired with <b>enterprise value</b> (EV), which answers: what would it cost to buy the whole business, shares plus debt, minus cash?" },
    { type: "steps", title: "Comps in five steps", steps: [
      { title: "1. Pick the peers", html: "Listed companies that do the same thing for the same kind of customer, at a similar size, growth rate and margin, ideally in the same market. Start broad, then cut." },
      { title: "2. Gather the numbers", html: "For each peer: share price, diluted shares, debt and cash, which give its enterprise value; and its EBITDA, usually both the last twelve months and next year's forecast." },
      { title: "3. Compute the multiples", html: "Each peer's enterprise value ÷ its EBITDA." },
      { title: "4. Take the median and the range", html: "The middle value of the peer multiples, plus the middle half of the range to show uncertainty." },
      { title: "5. Apply to your company", html: "Multiple × your EBITDA = enterprise value. Subtract <b>net debt</b> (debt minus cash) to get <b>equity value</b>, what the shareholders own. Divide by shares for a value per share." }
    ] },
    { type: "why", title: "Why is EV/EBITDA the workhorse?", html: "EBITDA is profit before interest, so it belongs to lenders and shareholders together. Enterprise value is the price of the business to lenders and shareholders together. Top and bottom match. Two companies with identical factories, one funded with debt and one with shares, get the same EV/EBITDA, so you compare the businesses, not the financing. It is also before depreciation, so different accounting choices about write-offs matter less. A price-to-earnings ratio (P/E) is distorted by how much each company borrowed." },
    { type: "why", title: "Why do size, growth and margins matter when picking peers?", html: "Investors pay more per dollar of today's profit for profit that will grow faster or is safer. A peer growing 20% a year deserves a higher multiple than one growing 2%, and a large company is usually seen as safer and easier to trade than a small one. Mixing them blends different prices for different things. Picking peers by industry label alone is the classic mistake." },
    { type: "table", caption: "Northfield's peers (fictional manufacturers)", head: ["Peer", "EV / EBITDA", "Note"], rows: [
      ["Aldercrest Industrial", "9.5x", ""],
      ["Birchmont Manufacturing", "11.0x", ""],
      ["Copperline Fabrication", "12.0x", ""],
      ["Dunmore Components", "12.5x", ""],
      ["Eastvale Machinery", "14.0x", ""],
      ["Foxridge Industries", "24.0x", "Rumoured takeover target"]
    ], note: "Foxridge's share price is inflated by takeover talk, not by its business." },
    { type: "example", title: "Northfield from the peer median (C$ millions)", lines: [
      { label: "Sort the six multiples", math: "9.5, 11.0, 12.0, 12.5, 14.0, 24.0", result: "" },
      { label: "Median: average of the middle two", math: "(12.0 + 12.5) ÷ 2", result: "12.25x" },
      { label: "Enterprise value", math: "12.25 × EBITDA 30", result: "367.5" },
      { label: "Less net debt", math: "367.5 − (debt 50 − cash 40)", result: "357.5" },
      { label: "Value per share", math: "357.5 ÷ 20M shares", result: "C$17.88" },
      { label: "Middle half of peers (25th to 75th percentile)", math: "11.25x to 13.63x (worked below), same steps", result: "C$16.38 to C$19.94" }
    ], note: "Northfield trades at C$15, a multiple of 310 ÷ 30 = 10.33x, below its peers. That might mean it is cheap, or that it grows more slowly or carries more risk. Your job is to say which. The percentiles use the standard (inclusive) spreadsheet PERCENTILE function over all six peers, which interpolates between neighbouring peers. We divide by the 20M basic shares to keep the arithmetic clean; a real model divides by diluted shares.", refs: ["nf.mk.price", "nf.mk.ev", "nf.mk.ebitda", "nf.mk.evebitda"], hi: ["nf.mk.price", "nf.mk.evebitda"] },
    { type: "example", title: "The middle half, step by step (inclusive spreadsheet percentile)", lines: [
      { label: "Rank the six from 0 (lowest) to 5 (highest)", math: "9.5 → 0, 11.0 → 1, 12.0 → 2, 12.5 → 3, 14.0 → 4, 24.0 → 5", result: "" },
      { label: "25th percentile: position", math: "(6 − 1) × 25%", result: "1.25" },
      { label: "A quarter of the way from rank 1 to rank 2", math: "11.0 + 0.25 × (12.0 − 11.0)", result: "11.25x" },
      { label: "75th percentile: position", math: "(6 − 1) × 75%", result: "3.75" },
      { label: "Three quarters of the way from rank 3 to rank 4", math: "12.5 + 0.75 × (14.0 − 12.5)", result: "13.625x ≈ 13.63x" },
      { label: "Low end per share", math: "(11.25 × 30 − 10) ÷ 20 = 327.5 ÷ 20", result: "C$16.38" },
      { label: "High end per share", math: "(13.625 × 30 − 10) ÷ 20 = 398.75 ÷ 20", result: "C$19.94" }
    ], note: "The position counts how many steps up the sorted list the cut-off sits; a fraction means it lies part of the way between two neighbouring peers. Other percentile methods can give slightly different cut-offs.", refs: ["nf.mk.shares", "nf.mk.nd", "nf.mk.ebitda"], hi: ["nf.mk.ebitda"] },
    { type: "why", title: "Why the median, not the mean?", html: "The mean (simple average) of the six is 83 ÷ 6 = <span class=\"num\">13.83x</span>, dragged up by Foxridge alone. Applied to Northfield it gives C$20.25 a share instead of C$17.88. The median only cares about the order of the values, not how extreme the top one is, so one odd peer cannot move it much. Better still, ask whether Foxridge belongs at all: drop it and the median of the five is <span class=\"num\">12.0x</span>, or C$17.50 a share.", lines: ["nf.mk.shares", "nf.mk.nd", "nf.mk.ebitda"], hi: ["nf.mk.ebitda"] },
    { type: "tool", id: "comps", caption: "Untick a peer to drop it. Watch the mean jump when Foxridge is in and the median barely move." },
    { type: "quiz", q: "Peers trade at 8x, 9x, 10x, 11x and 30x EBITDA. Which multiple would you apply?", options: ["13.6x, the mean", "10x, the median", "30x, the highest", "8x, to be safe"], a: 1, why: "The median is 10x. The 30x peer drags the mean up to 68 ÷ 5 = 13.6x, which would overvalue your company. Also ask why that peer is at 30x and whether it belongs." }
  ],
  skeleton: [
    "Pick peers: same business, similar size, growth, margins and geography.",
    "Gather each peer's enterprise value and EBITDA; compute EV/EBITDA.",
    "Take the median and the middle of the range, not the mean.",
    "Multiply by our EBITDA, subtract net debt, divide by diluted shares.",
    "Position the company in the range by how it compares on growth and margins."
  ],
  say: [
    "Comps values a company off what investors pay today for similar listed businesses. First, I'd pick peers: same kind of business, similar size, growth and margins, ideally the same market. Second, I'd pull each one's enterprise value and EBITDA and work out EV to EBITDA. Third, I'd take the median and the middle of the range rather than the average, so one odd peer doesn't skew it.",
    "Then I'd apply it. Say the median is 12.25 times and our EBITDA is 30 million: that's 367.5 million of enterprise value. Subtract net debt of 10 and divide by 20 million shares, and you get about C$17.88 a share.",
    "Finally, I'd place the company higher or lower in the range depending on whether it grows faster or has better margins than the peers."
  ],
  followUps: [
    { ask: "Why not use P/E?", say: "P/E uses earnings after interest, so two identical businesses with different amounts of debt get different P/Es. EV to EBITDA compares the operations regardless of financing. P/E is fine when the peers have similar debt, and it's the standard for banks." },
    { ask: "What if there are hardly any real peers, like a small company on the TSX Venture Exchange?", say: "I'd widen the net, to other countries or a wider size band, and flag the differences. I'd use more than one multiple, be careful with peers whose shares barely trade, and lean more on precedents and a DCF." },
    { ask: "Northfield trades at 10.33 times and peers at 12.25. Is it cheap?", say: "Maybe, but I'd first check whether it grows more slowly, has lower margins or more risk than the peers. A discount is only a bargain if the business is as good as theirs." }
  ],
  traps: [
    "Using the mean when one peer is an outlier.",
    "Applying an EV multiple and forgetting to subtract net debt before dividing by shares.",
    "Choosing peers by industry label alone, ignoring size and growth."
  ],
  terms: [
    { term: "Comparable companies (comps)", def: "Valuing a company from the multiples similar listed companies trade at today." },
    { term: "Median", def: "The middle value once you sort the numbers (the average of the middle two if there is an even count). One extreme value barely moves it." },
    { term: "Net debt", def: "Borrowings minus cash: what the company owes lenders, less the cash it could pay them with. Subtracted from enterprise value to get the value that belongs to shareholders." },
    { term: "Equity value", def: "What the shareholders' slice of the company is worth: enterprise value minus net debt (and any other claims ahead of shareholders). For a listed company it also equals share price × diluted shares. Divide by shares for a value per share." },
    { term: "25th to 75th percentile", def: "The middle half of a set of values: drop the bottom quarter and the top quarter." }
  ],
  checks: [
    { label: "Peer median", expr: "(12.0+12.5)/2", expect: 12.25 },
    { label: "Enterprise value", expr: "12.25*30", expect: 367.5 },
    { label: "Equity value", expr: "12.25*30-(50-40)", expect: 357.5 },
    { label: "Value per share", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "25th percentile multiple", expr: "11+0.25*(12-11)", expect: 11.25 },
    { label: "75th percentile multiple", expr: "12.5+0.75*(14-12.5)", expect: 13.63 },
    { label: "Low end per share", expr: "(11.25*30-10)/20", expect: 16.38 },
    { label: "High end per share", expr: "(13.625*30-10)/20", expect: 19.94 },
    { label: "Northfield current multiple", expr: "310/30", expect: 10.33 },
    { label: "Sum of six multiples", expr: "9.5+11+12+12.5+14+24", expect: 83 },
    { label: "Mean multiple", expr: "83/6", expect: 13.83 },
    { label: "Per share at the mean", expr: "(83/6*30-10)/20", expect: 20.25 },
    { label: "Median without outlier", expr: "12", expect: 12.0 },
    { label: "Per share without outlier", expr: "(12*30-10)/20", expect: 17.50 },
    { label: "Quiz mean", expr: "(8+9+10+11+30)/5", expect: 13.6 },
    { label: "Quiz sum", expr: "8+9+10+11+30", expect: 68 },
    { label: "House value: C$500 a sq ft x 2,000 sq ft", expr: "500*2000", expect: 1000000 },
    { label: "25th percentile position", expr: "(6-1)*0.25", expect: 1.25 },
    { label: "75th percentile position", expr: "(6-1)*0.75", expect: 3.75 },
    { label: "75th percentile multiple, unrounded", expr: "12.5+0.75*(14-12.5)", expect: 13.625 },
    { label: "Low end equity value", expr: "11.25*30-10", expect: 327.5 },
    { label: "High end equity value", expr: "13.625*30-10", expect: 398.75 }
  ]
});

IBP.q({
  id: "val-precedents",
  topic: "val",
  tier: 1,
  order: 320,
  ask: "Walk me through precedent transactions. Why are they usually higher than comps?",
  alsoAsked: [
    "What is a control premium?",
    "What are the weaknesses of precedent transactions?"
  ],
  testing: "Whether you know the mechanics are the same as comps but use takeover prices, and can explain the control premium and synergies behind the higher multiples.",
  prereq: ["val-comps", "fnd-number-check"],
  learn: [
    { type: "p", html: "Listings tell you what sellers hope for; completed sales tell you what buyers actually paid for the whole house, keys and all. Precedent transactions answers: <b>what have buyers paid to take over companies like this one?</b> The answer is a <b>multiple</b>, dollars paid per dollar of the target's profit." },
    { type: "steps", title: "Precedents in five steps", steps: [
      { title: "1. Find the deals", html: "Takeovers of similar companies: same business, similar size, usually from the last few years so market conditions are not too different." },
      { title: "2. Get the price paid", html: "The <b>enterprise value</b> the buyer paid: the price for all the shares plus the target's debt, minus its cash. In plain words, the cost of the whole business." },
      { title: "3. Divide by the target's profit", html: "Usually the target's <b>EBITDA</b> (cash-like profit from operations before interest, tax and write-offs) for the twelve months before the deal was announced." },
      { title: "4. Take the median", html: "The middle value, so one unusual deal does not drive the answer." },
      { title: "5. Apply and bridge", html: "Median × your company's EBITDA = enterprise value; minus net debt (debt minus cash) = equity value, what the shareholders own; ÷ shares = value per share." }
    ] },
    { type: "table", caption: "Past deals for similar manufacturers (fictional)", head: ["Target", "Buyer", "Year", "EV / EBITDA"], rows: [
      ["Glenhaven Tooling", "Rival maker", "2021", "13.0x"],
      ["Hollins Castings", "Private equity", "2022", "14.5x"],
      ["Ironwood Plastics", "Rival maker", "2023", "15.0x"],
      ["Juniper Controls", "Merged with peer", "2024", "16.0x"],
      ["Kingsmere Metals", "Auction", "2025", "17.0x"]
    ], note: "" },
    { type: "example", title: "Northfield from the deal median (C$ millions)", lines: [
      { label: "Median of five deals (the third)", math: "13.0, 14.5, 15.0, 16.0, 17.0", result: "15.0x" },
      { label: "Enterprise value", math: "15.0 × EBITDA 30", result: "450" },
      { label: "Less net debt", math: "450 − 10", result: "440" },
      { label: "Value per share", math: "440 ÷ 20M shares", result: "C$22.00" },
      { label: "Versus the comps median", math: "15.0 ÷ 12.25 − 1", result: "about 22% higher" }
    ], note: "Same company, same EBITDA. The deal multiples are higher, so the value is higher: C$22.00 against C$17.88 from comps." },
    { type: "why", title: "Why do buyers pay more than the stock market price?", html: "<b>Control premium.</b> A share on the stock market is a small, passive stake: you live with whatever management decides. A buyer of the whole company gets control: it can change the strategy, cut costs and decide what to do with the cash. That is worth extra. And shareholders will not sell for less than they could get on the market tomorrow, so the buyer has to offer more.<br><br><b>Synergies.</b> These are the extra profits that exist only because two companies combine: closing a duplicate plant, selling the target's products through the buyer's sales force. A buyer expecting them can afford to pay more, and in a competitive sale it often hands part of them to the seller to win." },
    { type: "p", html: "The weaknesses: there are fewer deals than listed peers; they can be stale, priced in a market that no longer exists; terms of private deals are often not disclosed; and each deal has its own story, such as a bidding war or a seller under pressure." },
    { type: "why", title: "Why can precedents come in below comps?", html: "Because the rule \"precedents are higher\" assumes the deals and today's market were priced in similar conditions. If share prices have climbed since the deals were done, today's comps can sit above old deal multiples. A run of distressed sales, where sellers had to sell, can also drag the deal multiples down." },
    { type: "quiz", q: "Why does a takeover offer usually come in above the company's share price?", options: ["Because the buyer's bankers charge fees", "Because the buyer gets control and expects synergies", "Because takeovers are paid in cash", "Because the share price is always wrong"], a: 1, why: "Control lets the buyer run the company its way, and synergies are extra profit only it can capture. Both justify paying above the price of a small passive stake." }
  ],
  skeleton: [
    "Same mechanics as comps, but multiples come from past takeovers.",
    "Screen deals by business, size and date; divide the price paid for the whole company by the target's EBITDA.",
    "Take the median, apply it, bridge to equity value and per share.",
    "Usually higher than comps: control premium plus a share of synergies.",
    "Weaknesses: few deals, stale markets, undisclosed terms."
  ],
  say: [
    "Precedent transactions works like comps, but instead of today's trading prices, I'd use what buyers actually paid to acquire similar companies. I'd screen deals by business, size and date, usually the last few years, and divide each price for the whole company by the target's EBITDA. Then I'd take the median, apply it, subtract net debt and divide by shares. A 15 times median on EBITDA of 30 gives 450 of enterprise value, about C$22 a share.",
    "They usually come out higher than comps for two reasons. The buyer pays a control premium, because owning the whole company lets it run things its way, and it often shares some of the synergies it expects.",
    "The weaknesses are that there are fewer deals, they can be stale, and private deal terms often aren't disclosed."
  ],
  followUps: [
    { ask: "When could precedents be lower than comps?", say: "When the deals were done in a weaker market than today, so share prices have since climbed past the old deal multiples, or when several of the targets were sold under pressure." },
    { ask: "What's a typical control premium?", say: "As a rule of thumb, roughly 20 to 40% over the share price before any deal news, and recent Canadian medians have been in the mid-30s. But it varies a lot by market, sector and year, so I'd check recent deals in that sector rather than quote a rule." },
    { ask: "Would you mix private equity deals with deals by rival companies?", say: "Yes, but I'd look at them separately too. A rival can pay for synergies, a private equity buyer usually can't, so the private equity deals tend to sit lower and show what a financial buyer will pay." }
  ],
  traps: [
    "Saying precedents are always higher than comps.",
    "Mixing in deals from a very different market without comment.",
    "Using the combined company's EBITDA instead of the target's EBITDA before the deal."
  ],
  terms: [
    { term: "Precedent transactions", def: "Valuing a company from the multiples buyers paid in past takeovers of similar companies." },
    { term: "Control premium", def: "The extra a buyer pays above the market price of a small stake, to get control of the whole company." },
    { term: "Synergies", def: "Extra profit that exists only because two companies combine, such as closing a duplicate plant or cross-selling products." },
    { term: "Private equity", def: "A fund that buys whole companies, mostly with borrowed money, to sell them a few years later." }
  ],
  checks: [
    { label: "Deal median", expr: "15.0", expect: 15.0 },
    { label: "Enterprise value", expr: "15*30", expect: 450 },
    { label: "Equity value", expr: "15*30-10", expect: 440 },
    { label: "Value per share", expr: "(15*30-10)/20", expect: 22.00 },
    { label: "Premium of deal multiple over comps multiple (%)", expr: "(15/12.25-1)*100", expect: 22, tol: 0.5 },
    { label: "Comps per share", expr: "(12.25*30-10)/20", expect: 17.88 }
  ]
});

IBP.q({
  id: "val-highest",
  topic: "val",
  tier: 1,
  order: 330,
  ask: "Which valuation method gives the highest valuation?",
  alsoAsked: [
    "Rank comps, precedents and the DCF from highest to lowest.",
    "When would precedents come in below comps?"
  ],
  testing: "Whether you know the usual ranking and the reasons behind it, and can say honestly that it is a tendency, not a law.",
  prereq: ["val-comps", "val-precedents"],
  learn: [
    { type: "p", html: "Give the consensus first, with a reason for each method, then the honest caveat. The reasons come from what each method is measuring: a sale of the whole company, a small stake on the stock market, your own forecast, or what a debt-funded buyer can afford." },
    { type: "steps", title: "The usual ranking, and why", steps: [
      { title: "Usually highest: precedent transactions", html: "These are prices paid for whole companies. They include a <b>control premium</b>, the extra a buyer pays to run the company its way, and often part of the <b>synergies</b>, extra profits that exist only because two companies combine." },
      { title: "Usually below that: comparable companies", html: "Comps come from today's share prices, which are prices for small, passive stakes with no control (a <b>minority</b> stake). No premium is built in." },
      { title: "Anywhere: the DCF", html: "A DCF values the cash the company will produce in today's dollars. It can land above or below both, because it rests on your assumptions about growth, margins and the <b>discount rate</b>, the yearly return investors demand for waiting and taking risk." },
      { title: "Usually lowest: LBO analysis", html: "What a <b>private equity firm</b>, buying mostly with borrowed money, could pay and still earn its target return. It has no synergies and its price is capped by how much debt the cash flow can carry, so it acts as a floor." }
    ] },
    { type: "example", title: "Northfield's answers (C$ per share)", lines: [
      { label: "Precedents: 15.0x", math: "(15.0 × 30 − 10) ÷ 20", result: "C$22.00" },
      { label: "Comps: 12.25x", math: "(12.25 × 30 − 10) ÷ 20", result: "C$17.88" },
      { label: "DCF base case", math: "discount rate 9.5%, long-run growth 2%", result: "C$13.91" },
      { label: "Share price today", math: "market", result: "C$15.00" }
    ], note: "Here the DCF comes out lowest of the three, even below the market price. Nothing wrong with that: it just says the market expects more than our base case.", refs: ["nf.mk.shares", "nf.mk.nd", "nf.mk.ebitda"], hi: ["nf.mk.ebitda"] },
    { type: "why", title: "Why is the DCF the wildcard?", html: "Most of a DCF's value sits in the far future, so small changes in the discount rate or the growth rate you assume forever after year 5 move it a lot. Northfield's base case, a 9.5% discount rate and 2% growth, gives <span class=\"num\">C$13.91</span>. At 9% and 2.5% it gives <span class=\"num\">C$15.89</span>; at 10% and 1.5% it gives <span class=\"num\">C$12.39</span>. Same company, same forecast for the next five years, a gap of about 28%." },
    { type: "why", title: "Why is it not a law?", html: "If share prices have climbed since the deals were done, today's comps can beat old precedent multiples. A set of deals done by sellers under pressure can drag precedents down. And a DCF with optimistic assumptions can top everything. So the honest answer is \"usually precedents, but it depends on the market and the assumptions\", which is also why bankers show ranges side by side." },
    { type: "tool", id: "football", caption: "Each bar is one method's range of value per share. Compare where precedents and comps sit against today's price." },
    { type: "quiz", q: "Share prices in the sector have risen 40% since most of your precedent deals were done. What is most likely?", options: ["Precedents will still be far above comps", "Comps may now be close to or above precedents", "The DCF must be highest", "The LBO becomes highest"], a: 1, why: "Comps move with today's market; the old deal multiples do not. A big rally can close the gap a control premium usually creates." }
  ],
  skeleton: [
    "Usually precedents highest: control premium and a share of synergies.",
    "Comps below: prices for small stakes, no control.",
    "DCF varies most: it moves with growth and discount-rate assumptions.",
    "LBO usually lowest: a floor set by debt capacity and a target return.",
    "Not a law: it depends on the market and the assumptions, hence ranges."
  ],
  say: [
    "Usually precedent transactions, because those prices include a control premium and often part of the synergies the buyer expects. Comps tend to come in below that, since they reflect small stakes trading on the market with no control.",
    "The DCF is the wildcard: it can land above or below both, because small changes in growth or the discount rate move it a lot. An LBO analysis usually gives the lowest value, because a private equity buyer has no synergies and needs to hit a target return on mostly borrowed money, so it works as a floor.",
    "That said, it isn't a rule. If share prices have climbed since the deals were done, comps can beat precedents. So I'd say precedents usually, but it depends on the market and the assumptions."
  ],
  followUps: [
    { ask: "When could precedents be lower than comps?", say: "When the market has rallied since the deals were done, or when the deals were sales by companies under pressure. Old deal multiples don't move with today's share prices." },
    { ask: "Could liquidation value ever be the highest?", say: "Yes, for a struggling business that owns valuable assets, like land or equipment worth more sold off than the business can earn with them. Then breaking it up beats running it." }
  ],
  traps: [
    "Saying \"precedents, always\" with no caveat.",
    "Calling the DCF the highest or the lowest as a rule.",
    "Forgetting the LBO as a floor."
  ],
  terms: [
    { term: "Minority stake", def: "A small holding with no control over the company. Share prices on the stock market are prices for minority stakes." },
    { term: "Control premium", def: "The extra a buyer pays above the market price of a small stake, to get control of the whole company." },
    { term: "Discount rate", def: "The yearly return investors require for waiting and taking risk. A DCF divides each future amount by one plus this rate once for every year of waiting, which brings it back to today's value." },
    { term: "LBO analysis", def: "What a private equity buyer (a fund that buys whole companies, mostly with borrowed money, to sell them a few years later) could pay and still earn the yearly return it aims for. Usually a floor on value." }
  ],
  checks: [
    { label: "Precedents per share", expr: "(15*30-10)/20", expect: 22.00 },
    { label: "Comps per share", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "DCF base per share", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.02/(0.095-0.02)/Math.pow(1.095,5)-10)/20", expect: 13.91 },
    { label: "DCF high (9%, 2.5%)", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.09,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.025/(0.09-0.025)/Math.pow(1.09,5)-10)/20", expect: 15.89 },
    { label: "DCF low (10%, 1.5%)", expr: "(100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.1,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.015/(0.1-0.015)/Math.pow(1.1,5)-10)/20", expect: 12.39 },
    { label: "DCF gap high vs low (%)", expr: "(15.89/12.39-1)*100", expect: 28, tol: 0.5 }
  ]
});

IBP.q({
  id: "val-unprofitable",
  topic: "val",
  tier: 1,
  order: 340,
  ask: "How do you value a company with no profits, or no revenue?",
  alsoAsked: [
    "How would you value a pre-revenue company?",
    "How do you value a company with negative EBITDA?",
    "Can you do a DCF on a company that loses money?"
  ],
  testing: "Whether you can find what actually drives value when earnings multiples break, and explain why a DCF is possible but fragile for an early-stage company.",
  prereq: ["val-methods", "val-comps", "fnd-risk-return", "fnd-number-check"],
  learn: [
    { type: "p", html: "A <b>multiple</b> answers: how many dollars do buyers pay for each dollar of profit? That only works if there is a profit to divide by. The income statement runs from revenue at the top down to profit at the bottom; when the bottom is negative, you <b>move up the statement</b> until you reach a line that is positive, or step off it to an industry measure. Many of a small dealer's clients are early-revenue or still building, so this is a question to know cold." },
    { type: "why", title: "Why does dividing by a loss not work?", html: "A company worth C$100M with EBITDA (cash-like operating profit) of minus C$5M has an EV/EBITDA of <span class=\"num\">−20x</span>: a meaningless number you cannot compare with a peer at 12x. With a tiny profit of C$0.5M it is <span class=\"num\">200x</span>, just as useless. You need a denominator that is positive and actually tracks value." },
    { type: "steps", title: "Climb until you reach something positive", steps: [
      { title: "1. Profitable: use profit", html: "EV/EBITDA or P/E, as on the comps page." },
      { title: "2. Losing money but with revenue: use revenue", html: "<b>EV/Revenue</b> answers: how many dollars of enterprise value (the price of the whole business) do buyers pay per dollar of sales? Use <b>forward</b> revenue, the next twelve months' forecast, because a fast grower's past year understates it. Use EV/gross profit (revenue minus the direct cost of what was sold) if peers' margins differ a lot." },
      { title: "3. Use the metric that drives value in that industry", html: "Value per subscriber for a subscription business; per tonne or megawatt of <b>production capacity</b> for a plant; per ounce or pound of <b>resources in the ground</b> for a mining explorer; a multiple of <b>contracted revenue</b> (signed contracts not yet delivered) for a company with a backlog." },
      { title: "4. No revenue at all: real prices first, project value as a check", html: "Anchor on the price of the <b>last financing round</b> and what peers at the same stage raised at or trade at. Cross-check by valuing the project once built, weighted by the chance it gets there (a <b>risk-adjusted DCF</b>). For a resource company with a mine plan, the standard yardstick is its <b>net asset value</b>." }
    ] },
    { type: "example", title: "Revenue-stage company (C$ millions)", lines: [
      { label: "Last twelve months' revenue", math: "given", result: "8" },
      { label: "Next twelve months' forecast", math: "8 × 1.5 (growing 50%)", result: "12" },
      { label: "Enterprise value at peers' 4x forward revenue", math: "4 × 12", result: "48" },
      { label: "Plus net cash (cash 6, no debt)", math: "48 + 6", result: "54 equity value" },
      { label: "Per share", math: "54 ÷ 30M shares", result: "C$1.80" },
      { label: "Versus last round at C$1.50", math: "1.80 ÷ 1.50 − 1", result: "20% higher" }
    ], note: "Development-stage companies usually hold cash and little debt, so you add net cash to get to equity value. A 20% step-up from the last round is plausible if the company has hit milestones since; if it hasn't, ask why." },
    { type: "why", title: "Why match forward to forward?", html: "The peers' 4x was computed on their forward revenue. Apply it to this company's trailing 8 and you get 32, a third lower, for no real reason. On trailing revenue the same company is at 48 ÷ 8 = <span class=\"num\">6.0x</span>. Neither number is wrong; mixing bases is. Forward revenue also reflects what an investor is actually buying: the business as it will be, not as it was." },
    { type: "p", html: "To cross-check a company with no revenue, value the thing it is building. Suppose a plant, once built and running, would be worth C$120M in today's dollars after paying for construction, and you judge a 30% chance it gets financed, permitted and built: the risk-adjusted value is 120 × 0.3 = <span class=\"num\">C$36M</span>. (Simplified: a full model weights each year's cash by the chance of reaching it.) For a mining or energy company with a mine plan or engineering study, <b>net asset value</b> (NAV) answers: what are the deposits worth, as a DCF of the mine plan, minus net debt (debt minus cash)? It is the standard yardstick for these companies: they are compared on price to NAV, and developers often trade below their NAV because of the financing and building risk still ahead." },
    { type: "p", html: "The <b>last financing round</b> is the most recent price a real investor paid, which makes it a strong data point. But it can be stale, and it may carry extras, such as warrants (rights to buy more shares later at a set price), that make the headline price look higher than it was. So compare it with <b>stage-matched comparables</b>: what similar companies raised at when they were at the same milestone." },
    { type: "why", title: "Why is a DCF possible but fragile here?", html: "You can forecast years of losses followed by profits, but nearly all the value then sits in distant, uncertain years, and the discount rate (the yearly return investors require) for a risky young company is high. Discounting brings a future amount back to today by dividing it by one plus that rate once for each year of waiting. A single C$100M of cash in year 8 is worth <span class=\"num\">C$23.26M</span> today at a 20% discount rate (100 ÷ 1.20<sup>8</sup>) and <span class=\"num\">C$16.78M</span> at 25%: about 28% less from one judgment call. So multiples and stage-matched comparables anchor the value, and the DCF cross-checks it. The exception is a resource company with a mine plan, where NAV, itself a DCF of the mine, is the standard yardstick. Some guides argue the reverse, that a DCF is the tool to use when multiples fail; the more common practitioner view is the one here." },
    { type: "quiz", q: "A company with no revenue plans to build a processing plant. What is the best anchor for its value?", options: ["P/E against peers", "EV/EBITDA against peers", "The last round and same-stage peers, cross-checked with a risk-adjusted value of the plant", "Its book value"], a: 2, why: "There is no profit to put a P/E or EBITDA multiple on. Anchor on real prices paid for similar-stage companies, and test them against the plant's value weighted by the chance it is built." }
  ],
  skeleton: [
    "Earnings multiples break, so find what drives value.",
    "Revenue but losses: EV to forward revenue (or gross profit) against peers growing at a similar rate.",
    "Industry metric where it fits: subscribers, capacity, resources in the ground, contracted revenue.",
    "No revenue: anchor on the last round and same-stage peers (NAV for a resource company with a mine plan); cross-check with a risk-adjusted project DCF.",
    "DCF is possible but fragile: most value is far out, so it cross-checks rather than anchors."
  ],
  say: [
    "With no profits, earnings multiples stop working, so I'd move up the income statement or find what drives value. With revenue but losses, I'd use enterprise value to forward revenue against peers growing at a similar rate. Say revenue is 8 million, heading to 12, and peers trade at 4 times forward revenue: that's about 48 million of enterprise value. Some industries have a better yardstick: subscribers, capacity, resources in the ground or contracted revenue.",
    "With no revenue, I'd anchor on real prices: the last financing round and what peers at the same stage raised at. For a resource company with a mine plan, net asset value is the standard measure.",
    "Then I'd cross-check with a risk-adjusted DCF of the project: what it's worth once built, weighted by the chance it gets there. A DCF is possible, but almost all the value sits in distant years, so it's a cross-check, not the anchor."
  ],
  followUps: [
    { ask: "What discount rate would you use in that DCF?", say: "A much higher one than for a mature company, because the risk is higher. But if I've already weighted the cash flows by the chance of success, I shouldn't also load all that risk into the rate, or I'd count it twice." },
    { ask: "The last round was at C$1.50. Why not just use that?", say: "It's a real price, so it's a key data point, but it may be months old, the market may have moved, and it may have come with warrants or special rights. I'd use it alongside same-stage peers and the revenue multiple, not on its own." },
    { ask: "How would you value a mining explorer with no mine plan yet?", say: "Value per ounce or pound of resources in the ground, against peers at a similar stage and in similar places, plus recent deals. Once there's a mine plan, a net asset value model and price to NAV against peers." }
  ],
  traps: [
    "Saying a DCF is impossible. It is possible, just fragile.",
    "Applying a forward multiple to trailing revenue, or the reverse.",
    "Treating the last round's price as the answer without checking its date and terms."
  ],
  terms: [
    { term: "EV/Revenue", def: "Enterprise value divided by sales. Answers: how much do buyers pay per dollar of sales? Used when there is no profit yet." },
    { term: "Forward revenue", def: "Forecast revenue for the next twelve months. Better than past revenue for a fast-growing company." },
    { term: "Risk-adjusted DCF", def: "A DCF of a project where each cash flow is weighted by the chance the project gets that far." },
    { term: "Net asset value (NAV)", def: "For a resource company: the value today of its deposits or projects, from a DCF of the mine plan, minus net debt (debt minus cash)." },
    { term: "Last financing round", def: "The most recent price at which investors bought new shares in the company." },
    { term: "Stage-matched comparables", def: "Similar companies valued or financed at the same point of development, such as the same milestone." },
    { term: "Contracted revenue", def: "Revenue under signed contracts that has not yet been delivered or earned." }
  ],
  checks: [
    { label: "Multiple on a loss", expr: "100/-5", expect: -20 },
    { label: "Multiple on a tiny profit", expr: "100/0.5", expect: 200 },
    { label: "Forward revenue", expr: "8*1.5", expect: 12 },
    { label: "Enterprise value", expr: "4*12", expect: 48 },
    { label: "Equity value", expr: "48+6", expect: 54 },
    { label: "Per share", expr: "54/30", expect: 1.80 },
    { label: "Step-up versus last round (%)", expr: "(1.80/1.50-1)*100", expect: 20 },
    { label: "Wrong basis value", expr: "4*8", expect: 32 },
    { label: "Wrong basis shortfall (a third)", expr: "1-32/48", expect: 0.33, tol: 0.01 },
    { label: "Trailing revenue multiple", expr: "48/8", expect: 6.0 },
    { label: "Risk-adjusted plant value", expr: "120*0.3", expect: 36 },
    { label: "PV at 20%", expr: "100/Math.pow(1.2,8)", expect: 23.26 },
    { label: "PV at 25%", expr: "100/Math.pow(1.25,8)", expect: 16.78 },
    { label: "Fall from 20% to 25% (%)", expr: "(1-(100/Math.pow(1.25,8))/(100/Math.pow(1.2,8)))*100", expect: 28, tol: 0.5 }
  ]
});
// FILE-COMPLETE
