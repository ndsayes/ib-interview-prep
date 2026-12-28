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
  testing: "Whether you can choose sensible peers and say why each one belongs, turn their multiples into a share price line by line, and judge whether a gap is deserved.",
  prereq: ["val-methods", "ev-bridge"],
  learn: [
    { type: "p", html: "Two houses are for sale. One costs C$400,000, the other C$900,000. Which one is expensive? You can't say yet. Now add the sizes: the first has 1,000 square feet, the second has 3,000. That's <b>C$400 a square foot</b> against <b>C$300</b>. The bigger price tag is the better deal: each dollar buys more space." },
    { type: "p", html: "Companies work the same way, with profit in place of square feet. Price divided by profit is called a <b>multiple</b>. <b>Comparable company analysis</b> (comps, or trading comps) asks: what multiple do investors pay today for listed companies like this one, and what would ours be worth at that multiple? We'll do it for <b>Northfield</b>, a made-up Canadian manufacturer whose shares trade on the stock market." },
    { type: "example", title: "Northfield's own multiple today (C$ millions)", lines: [
      { label: "Price of one share (given: it's what the market pays)", math: "", result: "C$15.00" },
      { label: "All its shares at that price, the <b>equity value</b>", math: "15 × 20M shares", result: "300" },
      { label: "What it owes lenders minus the cash it holds, its <b>net debt</b> (given)", math: "50 − 40", result: "10" },
      { label: "Price of the whole business, whoever funded it: the <b>enterprise value</b> (EV)", math: "300 + 10", result: "310" },
      { label: "Its yearly profit before interest, tax and write-offs for wear, called <b>EBITDA</b> (given)", math: "", result: "30" },
      { label: "Its multiple, EV/EBITDA", math: "310 ÷ 30", result: "10.33x" }
    ], note: "Investors pay C$10.33 for each dollar of Northfield's yearly profit. Is that a lot? By itself the number can't tell you, just like the C$900,000." },
    { type: "p", html: "So you look down the street. If your house costs C$300 a square foot and the middle price nearby is C$360, you may be getting a deal. <i>May.</i> Think of it as one witness in a trial. It points somewhere, but you don't decide the case on that witness alone. Houses are priced differently for good reasons, and so are companies." },

    { type: "why", title: "Why do similar companies trade at different multiples?", html: "Start with a simpler question. A business pays you C$10 a year, forever. You could earn 10% a year elsewhere at the same risk. What would you pay for it? <span class=\"num\">C$100</span>, because 10% of 100 is 10. That's 10 times its yearly cash. Now change one thing at a time.", noStrip: "The 10 and 100 are a made-up business, not Northfield." },
    { type: "example", title: "What moves the multiple", lines: [
      { label: "The cash never grows, and you want 10% a year", math: "10 ÷ 10% = 100", result: "10.0x" },
      { label: "Same, but the cash grows 2% every year", math: "10 ÷ (10% − 2%) = 125", result: "12.5x" },
      { label: "No growth, and it's riskier, so you want 12% a year", math: "10 ÷ 12% = 83.3", result: "8.3x" }
    ], note: "The multiple is the price divided by the C$10 of yearly cash. You can pay more up front for growth because the bigger payments later make up for it. So a multiple is shorthand: cash flow, growth and risk squeezed into one number." },
    { type: "p", html: "That tells you what a good peer is. If the companies are alike in business, size and risk, then most of the difference left between their multiples should come from growth. Only roughly, but that's the idea. Let in a company that is nothing like the others and the gap could mean anything." },

    { type: "p", html: "<b>Step 1. Screen.</b> Filter all listed companies three ways: same <b>industry</b>, same <b>part of the world</b>, similar <b>size</b>. For size, use yearly sales and stay in the same order of magnitude. Northfield sells C$100 million, so C$10 million to C$1 billion could pass. Too many names? Tighten it, say to C$30 million to C$300 million. Aim for five to ten companies. Canada is a small market, so you'll often have to let U.S. companies in. Private companies are out: they have no share price to work from.", lines: ["nf.is.rev"] },
    { type: "why", title: "Why not screen on the multiple itself?", html: "Because you'd be picking the answer before asking the question. Keep only companies trading at 8x to 12x and the middle will land near 10x, whatever investors really think. Screen on what the companies <i>are</i>, then see which multiples come out." },
    { type: "p", html: "<b>Step 2. Read what each company really does.</b> A database only knows labels. Say the screen gives nine names. Three have to go:" },
    { type: "table", caption: "Cut from the list", head: ["Company", "Reason"], rows: [
      ["A distributor of metal parts", "It resells what others make. Different business."],
      ["The Canadian arm of a foreign group", "It has no shares of its own on the market."],
      ["A parts maker that was bought last year", "Its shares stopped trading."]
    ], note: "Write the reason beside every cut, because someone will ask. Going by the industry label alone is the usual mistake." },
    { type: "quiz", q: ["You are valuing a listed packaging maker with C$100 million of yearly sales.", "Which of these belongs in the peer set?"], options: ["A listed packaging maker with sales of C$180 million", "A listed packaging distributor with sales of C$110 million", "A private packaging maker with sales of C$100 million", "A listed packaging maker with sales of C$20 billion"], a: 0, why: "Same business, listed, and the same order of magnitude in size. The distributor is a different business: it resells packaging. The private company has no share price, so it has no multiple to read. The giant is 200 times bigger, and investors see its risk and growth very differently.", noStrip: "The quiz has its own company." },

    { type: "p", html: "<b>Step 3. Work out each peer's multiple.</b> Same sums as for Northfield. Here is Copperline, one of the six that are left. Its inputs are given." },
    { type: "example", title: "Copperline's multiple (C$ millions)", lines: [
      { label: "Share price C$22.00 × 20M diluted shares (every share that could exist, staff options included)", math: "22 × 20", result: "440" },
      { label: "Enterprise value: add its debt of 60, take off its cash of 20", math: "440 + 60 − 20", result: "480" },
      { label: "Divided by EBITDA of 40 over the last twelve months", math: "480 ÷ 40", result: "12.0x" },
      { label: "Divided by next year's EBITDA, which analysts expect to be 44", math: "480 ÷ 44", result: "10.9x" }
    ], note: "Look at both. The past year is real, but a one-time event can distort it. Next year is cleaner, but it's only a forecast." },
    { type: "why", title: "Why is the enterprise value 480 in both rows?", html: "Because today's share price already includes what investors expect from next year. You can forecast the profit. Forecasting the enterprise value would mean guessing what people next year will expect about the years after that." },
    { type: "why", title: "Why use EV/EBITDA?", html: "EBITDA is counted before interest, so two identical factories get the same multiple even if one was built with a loan. Most sets also show a sales multiple, EV/Revenue, and the <b>P/E</b> (price-to-earnings: equity value over the profit left after interest and tax)." },

    { type: "p", html: "<b>Step 4. Line them up and find the middle.</b>" },
    { type: "table", caption: "Northfield's six peers (all made up)", head: ["Company", "EV/EBITDA", "Sales growth expected"], rows: [
      ["Aldercrest", "9.5x", "3%"],
      ["Birchmont", "11.0x", "5%"],
      ["Copperline", "12.0x", "6%"],
      ["Dunmore", "12.5x", "7%"],
      ["Eastvale", "14.0x", "9%"],
      ["Foxridge", "24.0x", "5%"],
      ["<b>Median of the six</b>", "<b>12.25x</b>", "<b>5.5%</b>"],
      ["<b>Northfield</b>", "<b>10.33x</b>", "<b>6%</b>"]
    ], note: "The <b>median</b> is the middle value once you sort the list. With six peers it sits halfway between the third and the fourth: (12.0 + 12.5) ÷ 2 = 12.25x, and (5% + 6%) ÷ 2 = 5.5%." },
    { type: "why", title: "Why the median and not the average?", html: "There's a rumour that someone will buy Foxridge, so its share price jumped. That's talk, not a better business. The average of the six is 83 ÷ 6 = <span class=\"num\">13.83x</span>, pulled up by one company. The median barely notices: drop Foxridge and it only moves to <span class=\"num\">12.0x</span>." },

    { type: "p", html: "<b>Step 5. Put Northfield at its peers' multiple</b>, then walk from the whole business down to one share." },
    { type: "example", title: "What Northfield would be worth at its peers' multiples (C$ millions)", lines: [
      { label: "Peers' median × Northfield's EBITDA = enterprise value", math: "12.25 × 30", result: "367.5" },
      { label: "Take off net debt, because lenders are paid before shareholders", math: "367.5 − 10", result: "357.5" },
      { label: "Divide by the number of shares", math: "357.5 ÷ 20M", result: "C$17.88" },
      { label: "Low end, the 25th percentile: a quarter of the way from the 2nd-lowest peer to the 3rd", math: "11.0 + 0.25 × 1.0", result: "11.25x" },
      { label: "One share at that multiple", math: "(11.25 × 30 − 10) ÷ 20M", result: "C$16.38" },
      { label: "High end, the 75th percentile: three quarters of the way from the 4th-lowest peer to the 5th", math: "12.5 + 0.75 × 1.5", result: "13.63x" },
      { label: "One share at that multiple", math: "(13.625 × 30 − 10) ÷ 20M", result: "C$19.94" }
    ], note: "The two percentiles mark the middle half of the peers. Give that range, not one number. (A real model divides by diluted shares. The 20M basic shares keep the sums simple.)" },

    { type: "p", html: "<b>Step 6. Ask whether the gap is deserved.</b> Compare growth first: it usually explains more of a gap than <b>margins</b> do (how much profit comes out of each dollar of sales)." },
    { type: "table", caption: "Three companies against the same peers (middle: 12.25x, growing 5.5%)", head: ["Company", "Multiple", "Growth", "What it suggests"], rows: [
      ["A fast grower", "20x", "25%", "The higher price makes sense"],
      ["A look-alike", "18x", "5%", "Looks expensive"],
      ["Northfield", "10.33x", "6%", "Looks cheap"]
    ], note: "The first two are invented to show the ends. If your company deserves more than the middle, as the fast grower does, use the top of the range and not the median." },
    { type: "p", html: "So comps hint that Northfield is undervalued. It grows like its peers, yet it trades at C$15.00 against C$17.88. Before you say that out loud, look for what the table doesn't show: one customer that buys half the output, weaker margins, or peers that aren't so alike after all.<br><br>And remember the witness. Comps are a shortcut: they assume investors are pricing the whole group sensibly today. So set them beside a <b>discounted cash flow</b> (DCF), which values the company from its own future cash. If the two disagree, find out why.", lines: ["nf.mk.price", "nf.mk.evebitda"] },
    { type: "tool", id: "comps", caption: "Untick a peer to drop it. The average jumps around when Foxridge goes in and out. The median barely moves." }
  ],
  skeleton: [
    "Screen listed companies by industry, geography and size; aim for five to ten, then cut the ones whose business is different.",
    "Work out each peer's EV/EBITDA, past year and next year, and take the median and the middle of the range.",
    "Multiply by our EBITDA, subtract net debt, divide by shares.",
    "Judge the gap: does growth, then margins, explain it?",
    "It's a hint, not proof: cross-check with a DCF."
  ],
  say: [
    "Comps values a company off what investors pay today for similar listed companies. I'd screen by industry, geography and size, usually on revenue, aiming for five to ten names. Then I'd read what each one does and cut the ones with a different business.",
    "Next I'd work out each peer's enterprise value to EBITDA and take the median, so one odd peer doesn't skew it. Say that's 12.25 times and our EBITDA is 30 million. That's 367.5 million. Subtract 10 of net debt, divide by 20 million shares, and it's about $17.88 a share.",
    "Then I'd ask whether any gap is deserved. If our company grows faster than the peers, it should trade higher. If it grows the same and trades lower, it may be undervalued. That's a hint, not proof, so I'd check it against a DCF."
  ],
  followUps: [
    { ask: "Why not use P/E?", say: "P/E uses profit after interest, so two identical businesses with different amounts of debt get different P/Es. EV to EBITDA compares the operations whatever the financing. P/E is fine when the peers carry similar debt, and it's the standard for banks." },
    { ask: "What if there are hardly any real peers, like for a small company on the TSX Venture Exchange?", say: "I'd widen the net to other countries or a wider size band and flag the differences. I'd be careful with peers whose shares barely trade, and lean more on precedents and a DCF." },
    { ask: "Northfield trades at 10.33 times and its peers at 12.25. Is it cheap?", say: "It looks that way, because its growth is about the same as theirs. But I'd check margins, customers and risk first. A discount is only a bargain if the business is as good as the others." }
  ],
  traps: [
    "Choosing peers by industry label alone. Read what each company does, and check its size and growth.",
    "Applying an EV multiple and forgetting to subtract net debt before dividing by shares.",
    "Calling a company cheap because its multiple is low, without checking whether it grows more slowly."
  ],
  terms: [
    { term: "Comparable companies (comps)", def: "Valuing a company from the multiples that similar listed companies trade at today." },
    { term: "Multiple", def: "Price divided by a measure of profit or sales. It lets you compare companies of different sizes, the way price per square foot lets you compare houses." },
    { term: "Median", def: "The middle value once you sort the numbers (halfway between the middle two if there is an even count). One extreme value barely moves it." },
    { term: "Net debt", def: "What the company owes lenders, minus the cash it could pay them with. Taken off enterprise value to get what belongs to shareholders." },
    { term: "Equity value", def: "What all the shares together are worth: share price × shares, or enterprise value minus net debt." },
    { term: "25th to 75th percentile", def: "The middle half of a set of values: leave out the bottom quarter and the top quarter." }
  ],
  checks: [
    { label: "First house per square foot", expr: "400000/1000", expect: 400 },
    { label: "Second house per square foot", expr: "900000/3000", expect: 300 },
    { label: "Northfield equity value", expr: "15*20", expect: 300 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Northfield enterprise value", expr: "15*20+50-40", expect: 310 },
    { label: "Northfield multiple", expr: "310/30", expect: 10.33 },
    { label: "No growth, 10%", expr: "10/0.10", expect: 100 },
    { label: "No growth, 10%, as a multiple", expr: "10/0.10/10", expect: 10 },
    { label: "Growth of 2%", expr: "10/(0.10-0.02)", expect: 125 },
    { label: "Growth of 2%, as a multiple", expr: "10/(0.10-0.02)/10", expect: 12.5 },
    { label: "Riskier, 12%", expr: "10/0.12", expect: 83.3, tol: 0.05 },
    { label: "Riskier, 12%, as a multiple", expr: "10/0.12/10", expect: 8.3, tol: 0.05 },
    { label: "Peers left after the cuts", expr: "9-3", expect: 6 },
    { label: "Quiz: how many times bigger the giant is", expr: "20000/100", expect: 200 },
    { label: "Copperline equity value", expr: "22*20", expect: 440 },
    { label: "Copperline enterprise value", expr: "22*20+60-20", expect: 480 },
    { label: "Copperline past multiple", expr: "480/40", expect: 12 },
    { label: "Copperline forward multiple", expr: "480/44", expect: 10.9, tol: 0.05 },
    { label: "Peer median multiple", expr: "(12.0+12.5)/2", expect: 12.25 },
    { label: "Peer median growth (%)", expr: "(5+6)/2", expect: 5.5 },
    { label: "Sum of the six multiples", expr: "9.5+11+12+12.5+14+24", expect: 83 },
    { label: "Average multiple", expr: "83/6", expect: 13.83 },
    { label: "Median without Foxridge (third of five)", expr: "12.0", expect: 12 },
    { label: "Implied enterprise value", expr: "12.25*30", expect: 367.5 },
    { label: "Implied equity value", expr: "12.25*30-10", expect: 357.5 },
    { label: "Implied value per share", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "25th percentile multiple", expr: "11+0.25*(12-11)", expect: 11.25 },
    { label: "Low end per share", expr: "(11.25*30-10)/20", expect: 16.38 },
    { label: "75th percentile multiple", expr: "12.5+0.75*(14-12.5)", expect: 13.63 },
    { label: "75th percentile multiple, unrounded", expr: "12.5+0.75*(14-12.5)", expect: 13.625 },
    { label: "High end per share", expr: "(13.625*30-10)/20", expect: 19.94 }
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
  testing: "Whether you know it is the comps method run on prices paid for whole companies, can explain the control premium behind the higher multiples, and know how far to trust the result.",
  prereq: ["val-comps", "fnd-number-check"],
  learn: [
    { type: "p", html: "Comps ask what investors pay today for <i>one share</i> of a similar company. <b>Precedent transactions</b> ask something else: what has somebody really paid, in the past, to buy a similar company <i>whole</i>? The sums are nearly the same. The prices aren't. To see why, watch one deal." },

    { type: "example", title: "Hollins Castings, a made-up listed company: the facts we're given", lines: [
      { label: "Price of one share on the stock market", math: "", result: "C$24.00" },
      { label: "Number of shares", math: "", result: "8M" },
      { label: "<b>Net debt</b>: what it owes lenders minus its cash", math: "", result: "C$50M" },
      { label: "<b>EBITDA</b>: last year's profit before interest, tax and write-offs for wear", math: "", result: "C$20M" }
    ] },
    { type: "p", html: "A fund wants to buy all of Hollins, and offers C$26.00 a share. The board says no. Any shareholder can already get C$24.00 on the market this afternoon, and for two extra dollars they'd give up everything Hollins might become. The fund wants to pay as little as it can, because each extra dollar comes out of its own return. After some weeks they agree on <b>C$30.00</b>. The extra, 30 ÷ 24 − 1 = <b>25%</b>, is called the <b>control premium</b>.", noStrip: "These are Hollins figures, not Northfield." },
    { type: "table", caption: "Hollins the day before the deal and the day it is signed (C$ millions)", head: ["", "On the market", "In the deal"], rows: [
      ["Price of one share", "C$24.00", "C$30.00"],
      ["All 8M shares", "192", "240"],
      ["Plus net debt", "50", "50"],
      ["Price of the whole business (<b>enterprise value</b>, EV)", "242", "290"],
      ["EV ÷ EBITDA of 20", "<b>12.1x</b>", "<b>14.5x</b>"]
    ], note: "Price divided by profit is a <b>multiple</b>. Nothing about the business changed overnight: same profit, same debt. Comps would use 12.1x. Precedents use 14.5x, because that is what was paid." },
    { type: "why", title: "Why would anyone pay C$30.00 for a C$24.00 share?", html: "Because they aren't buying the same thing. Anyone with enough money can buy 1% of Hollins at C$24.00. That person gets no say, so there's nothing extra to pay for. Buy all of it and you choose the managers, the strategy and what happens to the cash. That's <b>control</b>, and it costs more.<br><br><b>Another way to see it</b>, from the seller's chair: at C$24.00, no shareholder has a reason to sell. Without a premium there is no deal." },
    { type: "p", html: "Some buyers can afford to pay even more. Suppose a rival bought Hollins, closed a duplicate plant and saved money every year. Savings and extra sales that exist only because two companies combine are called <b>synergies</b>. When several rivals are bidding, the winner usually hands part of its synergies to the seller in the price. The fund in our story is a <b>private equity</b> fund: it buys companies mostly with borrowed money and sells them some years later. It usually has no second company to combine, so deals by funds tend to sit lower." },

    { type: "p", html: "<b>Now the method.</b> It's comps with two changes: the <b>date</b> of each deal matters, and the price is <b>what the buyer paid</b>. We'll value <b>Northfield</b>, a made-up manufacturer." },
    { type: "p", html: "<b>Step 1. Find the deals.</b> Screen by industry, part of the world and size, as for comps. Then add a time limit, and keep only deals where the buyer took more than half of the company. Say eight deals come up. Three go:" },
    { type: "table", caption: "Cut from the list", head: ["Deal", "Reason"], rows: [
      ["The buyer took a 15% stake", "No control, so no premium"],
      ["The price was never published", "Nothing to divide"],
      ["It was done in 2009", "One old price from a very different market"]
    ] },
    { type: "why", title: "Why not use only the last two years?", html: "You can, if there were ten or fifteen deals in them. Often there weren't. People argue about the right window: two years, five, ten. It depends on how many deals you can find and on the industry. If profits swing with the economy, as they do for metals or lumber, go back far enough to catch good years and bad ones." },
    { type: "p", html: "<b>Step 2. Work out each multiple.</b> On top goes the enterprise value at the price paid: 290 for Hollins, not 242. Underneath goes the target's EBITDA for the twelve months before the deal was <i>announced</i>, not the twelve months before today. You nearly always use past profit here, because forecasts for a company that was swallowed years ago are very hard to find." },
    { type: "p", html: "Where do the numbers come from? Mostly a paid database of deals. Without one, take a recent deal in the industry and look for its <b>fairness opinion</b>, a bank's letter telling the board whether the price is fair. The detailed ones list earlier deals with their multiples." },
    { type: "table", caption: "The five deals that are left (made up)", head: ["Company bought", "Buyer", "Year", "EV/EBITDA"], rows: [
      ["Glenhaven Tooling", "Rival maker", "2021", "13.0x"],
      ["Hollins Castings", "Private equity", "2022", "14.5x"],
      ["Ironwood Plastics", "Rival maker", "2023", "15.0x"],
      ["Juniper Controls", "Merged with peer", "2024", "16.0x"],
      ["Kingsmere Metals", "Auction", "2025", "17.0x"]
    ], note: "The <b>median</b>, the middle one of the five, is 15.0x." },
    { type: "p", html: "<b>Step 3. Apply the median to Northfield</b> and walk down to one share." },
    { type: "example", title: "Northfield at the price buyers have paid (C$ millions)", lines: [
      { label: "Median deal multiple × Northfield's EBITDA of 30 (given) = enterprise value", math: "15.0 × 30", result: "450" },
      { label: "Take off its net debt: debt of 50 less cash of 40", math: "450 − 10", result: "440" },
      { label: "Divide by its 20M shares", math: "440 ÷ 20M", result: "C$22.00" },
      { label: "The same sums with the comps multiple of 12.25x", math: "(12.25 × 30 − 10) ÷ 20M", result: "C$17.88" },
      { label: "How much higher the deal multiple is", math: "15.0 ÷ 12.25 − 1", result: "22%" }
    ], note: "Read C$22.00 as roughly what a buyer might pay for all of Northfield, not where its shares should trade tomorrow. The control premium is already inside the 15.0x, so don't add another one on top." },

    { type: "why", title: "Why \"usually\" higher, and not always?", html: "A deal price is frozen on the day it was signed. If share prices have climbed since then, today's comps can pass the old deal multiples. A few sellers who were forced to sell will drag the set down. And the yardsticks can disagree: the same deals can sit above comps on EBITDA and below them on sales. The premium is a sound idea that shows up most of the time." },
    { type: "why", title: "Why do bankers treat precedents as supporting evidence?", html: "The set is small and each deal has its own story, such as a bidding war or a seller in trouble. So the multiples scatter widely, and you rarely have the growth and margins that would explain why one went for 13x and another for 17x.<br><br>Precedents move to the front in two cases. One is when the client is being sold, because what buyers really pay is the whole question. The other is when nothing better exists: no good listed peers, or a young company whose cash is too hard to forecast." },
    { type: "quiz", q: ["A listed company's shares trade at C$20.00. A buyer pays C$26.00 a share for all 10 million of them.", "The company's net debt is C$40 million and its EBITDA is C$30 million.", "Which multiple goes into your table of precedents?"], options: ["10.0x", "8.0x", "8.7x"], a: 0, why: "Precedents use the price paid: 26 × 10 = 260, plus net debt of 40, is an enterprise value of 300, and 300 ÷ 30 = 10.0x. 8.0x uses the C$20.00 market price from before the deal, which leaves out the control premium. 8.7x is 260 ÷ 30: it forgets that the buyer takes on the debt too.", noStrip: "The quiz has its own company." }
  ],
  skeleton: [
    "Same sums as comps, but the prices come from past purchases of whole companies.",
    "Screen by industry, geography, size and date; keep only deals for control.",
    "Price paid for the whole business ÷ the target's EBITDA before the announcement; take the median; apply it; subtract net debt; divide by shares.",
    "Usually higher than comps: a control premium, plus a share of synergies.",
    "Weak spots: few deals, stale prices, thin data."
  ],
  say: [
    "Precedent transactions works like comps, but instead of today's share prices I'd use what buyers actually paid for similar companies. I'd screen by industry, geography, size and date, and keep only deals where the buyer got control. For each one I'd divide the price for the whole business by the target's EBITDA over the year before the announcement, then take the median. At 15 times, our 30 million of EBITDA gives 450. Take off 10 of net debt, divide by 20 million shares, and it's $22 a share.",
    "They usually come out higher because the buyer pays a control premium. It gets to run the company, and shareholders won't sell at the market price. A rival may also share some of its synergies.",
    "The weak spots are that deals are few, they go stale, and terms often aren't disclosed."
  ],
  followUps: [
    { ask: "When could precedents be lower than comps?", say: "When the deals were done in a weaker market than today's, so share prices have since climbed past the old deal multiples, or when several of the targets were sold under pressure." },
    { ask: "What's a typical control premium?", say: "As a rule of thumb, roughly 20 to 40% over the share price before any deal news, and recent Canadian medians have been in the mid-30s. But it varies a lot by market, sector and year, so I'd check recent deals in that sector rather than quote a rule." },
    { ask: "Would you mix private equity deals with deals by rival companies?", say: "Yes, but I'd look at them separately too. A rival can pay for synergies and a private equity buyer usually can't, so the private equity deals tend to sit lower and show what a financial buyer will pay." }
  ],
  traps: [
    "Using the target's market price from before the deal. The multiple must use the price the buyer paid.",
    "Saying precedents are always higher than comps.",
    "Using the combined company's EBITDA instead of the target's own EBITDA before the deal."
  ],
  terms: [
    { term: "Precedent transactions", def: "Valuing a company from the multiples buyers paid in past takeovers of similar companies." },
    { term: "Control premium", def: "The extra a buyer pays above the market price of the shares to get control of the whole company." },
    { term: "Synergies", def: "Extra profit that exists only because two companies combine, such as closing a duplicate plant or selling to each other's customers." },
    { term: "Private equity", def: "A fund that buys whole companies, mostly with borrowed money, and sells them some years later." },
    { term: "Fairness opinion", def: "A bank's letter to a company's board saying whether the price in a deal is fair to shareholders from a financial point of view." }
  ],
  checks: [
    { label: "Hollins control premium (%)", expr: "(30/24-1)*100", expect: 25 },
    { label: "Hollins shares at the market price", expr: "24*8", expect: 192 },
    { label: "Hollins shares at the deal price", expr: "30*8", expect: 240 },
    { label: "Hollins enterprise value on the market", expr: "24*8+50", expect: 242 },
    { label: "Hollins enterprise value in the deal", expr: "30*8+50", expect: 290 },
    { label: "Hollins multiple on the market", expr: "242/20", expect: 12.1 },
    { label: "Hollins multiple in the deal", expr: "290/20", expect: 14.5 },
    { label: "Deals left after the cuts", expr: "8-3", expect: 5 },
    { label: "Northfield net debt", expr: "50-40", expect: 10 },
    { label: "Enterprise value at the deal median", expr: "15*30", expect: 450 },
    { label: "Equity value at the deal median", expr: "15*30-10", expect: 440 },
    { label: "Per share at the deal median", expr: "(15*30-10)/20", expect: 22 },
    { label: "Per share at the comps median", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "Deal multiple over comps multiple (%)", expr: "(15/12.25-1)*100", expect: 22, tol: 0.5 },
    { label: "Quiz: price for the shares", expr: "26*10", expect: 260 },
    { label: "Quiz: enterprise value paid", expr: "26*10+40", expect: 300 },
    { label: "Quiz: right multiple", expr: "(26*10+40)/30", expect: 10 },
    { label: "Quiz: multiple at the old market price", expr: "(20*10+40)/30", expect: 8 },
    { label: "Quiz: multiple without the debt", expr: "26*10/30", expect: 8.7, tol: 0.05 }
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
    "Does a DCF usually give a higher value than comps?"
  ],
  testing: "Whether you know why precedents usually beat comps, why a DCF has no fixed place in the ranking, and that all of this is a tendency and not a law.",
  prereq: ["val-comps", "val-precedents"],
  learn: [
    { type: "p", html: "The short answer: <b>precedent transactions usually come out above comparable companies, an LBO analysis usually comes out lowest, and a DCF has no fixed place.</b> Each one is explained below as we get to it. If your instinct says the DCF is highest, hold on to it. We'll test it on <b>Northfield</b>, a made-up manufacturer." },
    { type: "p", html: "One method gives you a multiple, another gives a total. You can't rank those. So first turn every answer into the same thing: a price for one share." },
    { type: "example", title: "Northfield, one share, by each method (C$ millions)", lines: [
      { label: "<b>Comps</b>: what investors pay today for small stakes in similar listed companies. The middle one trades at 12.25 times its yearly profit", math: "(12.25 × 30 − 10) ÷ 20M", result: "C$17.88" },
      { label: "<b>Precedents</b>: what buyers paid to own similar companies whole. The middle deal was at 15.0 times", math: "(15.0 × 30 − 10) ÷ 20M", result: "C$22.00" },
      { label: "<b>Discounted cash flow</b> (DCF): what our own forecast of Northfield's cash is worth today. It gives 288.23 for the whole business", math: "(288.23 − 10) ÷ 20M", result: "C$13.91" },
      { label: "What a share costs on the market today", math: "", result: "C$15.00" }
    ], note: "Given for Northfield: 30 is its EBITDA (yearly profit before interest, tax and write-offs for wear). 10 is its net debt (what it owes minus its cash), which comes off because lenders are paid before shareholders. It has 20M shares. The 12.25x, 15.0x and 288.23 come from the comps, precedents and DCF lessons." },

    { type: "p", html: "<b>Precedents against comps.</b> Look at the first two rows. Same profit, same debt, same shares. Only the multiple is different. The deal multiple is higher because a buyer of the whole company gets to run it, and the owners won't let go at the market price. That extra is the <b>control premium</b>. Comps have none, because a share price is the price of a small stake with no say." },
    { type: "p", html: "You can check that. Suppose the buyers in those deals paid 30% over the share price on average (given, for this example). Take the premium back out: 22.00 ÷ 1.30 = <b>C$16.92</b>. That lands right among the comps, whose middle half runs from C$16.38 to C$19.94. So a higher answer from precedents shouldn't surprise you, and it doesn't prove that Northfield is cheap. It's roughly comps plus a premium." },
    { type: "why", title: "Why \"usually\" and not \"always\"?", html: "A deal price is frozen on the day it was signed. Comps move every day. Say investors turn cheerful and the peers' multiple climbs 40%: 12.25 × 1.4 = <span class=\"num\">17.15x</span>. The old deals are still at 15.0x, so now comps give the higher answer. A few forced sales in the deal set can do the same thing from the other side." },

    { type: "p", html: "<b>Now the DCF.</b> It forecasts the cash the company will produce for years ahead, then works out what that cash is worth today. How much it shrinks on the way back depends on the <b>discount rate</b>, the yearly return investors want." },
    { type: "why", title: "Why isn't the DCF highest, if it counts every future year?", html: "Because comps count the future too. An investor who pays 12.25 times this year's profit is paying for all the years after it. A multiple is shorthand for the same three things a DCF spells out: cash flow, growth and risk.<br><br>So the question isn't <i>whether</i> the future is counted. It's <i>whose</i> forecast is used. In comps and precedents, other people set the price and you look it up. In a DCF, you choose every input yourself." },
    { type: "p", html: "And small choices matter a lot. At its simplest, value = next year's cash ÷ (discount rate − growth rate). Take a business about to produce C$20 million a year:" },
    { type: "example", title: "Same C$20 million of cash, two opinions (C$ millions)", lines: [
      { label: "You want 9.5% a year, and think the cash grows 2% a year", math: "20 ÷ (9.5% − 2%) = 20 ÷ 7.5%", result: "266.7" },
      { label: "You'd accept 8% a year, and think it grows 3%", math: "20 ÷ (8% − 3%) = 20 ÷ 5%", result: "400.0" }
    ], note: "50% more value from the same business. You're dividing by a small gap, and a small gap changes a lot when either side moves." },
    { type: "p", html: "Now do it to Northfield. Three people fill in the same DCF on the same afternoon. The totals come from the full model; only the inputs named here change." },
    { type: "example", title: "Northfield's DCF, one share", lines: [
      { label: "A careful analyst: sales grow 3% a year for five years, and investors want 10%", math: "(243.57 − 10) ÷ 20M", result: "C$11.68" },
      { label: "Our base case: sales grow 6%, investors want 9.5%, and the cash grows 2% a year after year five", math: "(288.23 − 10) ÷ 20M", result: "C$13.91" },
      { label: "Northfield's managers: sales grow 10%, not 6%", math: "(330.03 − 10) ÷ 20M", result: "C$16.00" },
      { label: "They also say investors would accept 8%, not 9.5%", math: "(415.85 − 10) ÷ 20M", result: "C$20.29" },
      { label: "And that the cash grows 3% a year after year five, not 2%", math: "(484.46 − 10) ÷ 20M", result: "C$23.72" }
    ], note: "Against comps at C$17.88 and precedents at C$22.00, the DCF starts below both, passes comps, then passes precedents. The method never changed. The opinions did." },
    { type: "why", title: "Why do so many people say the DCF is highest?", html: "Because many of the DCFs people see were built to support a price. A company that is selling itself or raising money starts from its managers' hopeful forecast, and a hopeful forecast gives a high number. That's a habit of sellers, not a property of the method. Hand the same model to the careful analyst and it gives the lowest number on the page." },
    { type: "p", html: "<b>Another way to see it.</b> Comps lean on last year's profit and the next two or three. A DCF runs far beyond that. If a company's best years are a long way off, and you believe in them, its DCF can land above comps. If investors are paying up today for growth you don't believe in, it lands below. The gap between the two shows you where you and the market disagree." },

    { type: "p", html: "<b>The usual floor: an LBO analysis.</b> In a <b>leveraged buyout</b>, a private equity fund buys a company mostly with borrowed money and sells it some years later. The analysis asks: what is the most the fund could pay and still earn its return, often 20% a year or more? Wanting more means paying less. C$100 five years from now is worth 100 ÷ 1.095<sup>5</sup> = <span class=\"num\">C$63.52</span> to someone happy with 9.5% a year, and 100 ÷ 1.20<sup>5</sup> = <span class=\"num\">C$40.19</span> to someone who wants 20%. Cheap debt closes part of that gap, but usually not all of it.", noStrip: "The C$100 is a general sum, not Northfield." },
    { type: "table", caption: "The ranking, and what upsets it", head: ["Method", "Usual place", "What moves it"], rows: [
      ["Precedents", "Above comps", "Share prices have climbed since the deals, or sellers were forced"],
      ["Comps", "Below precedents", "A hot or a gloomy stock market"],
      ["DCF", "<b>Anywhere</b>", "Your growth and discount rate"],
      ["LBO", "Lowest", "Plenty of cheap debt lifts it"]
    ] },
    { type: "tool", id: "football", caption: "Each bar is one method's range for one share. The DCF bar looks tame because it only nudges the discount rate (9% to 10%) and long-run growth (1.5% to 2.5%). Remember how far it went above." },
    { type: "quiz", q: ["You value a company three ways, per share: comps C$30, precedents C$36, and your DCF C$48.", "What is the best reading?"], options: ["That's normal: a DCF comes out highest because it counts the whole future", "Check the DCF's growth and discount rate: your forecast is far more hopeful than what investors and buyers are paying for", "The precedents must be stale, because a DCF is the more exact method"], a: 1, why: "A DCF has no usual place in the ranking, so a high one tells you about its inputs. Find the assumption that makes the difference and ask if you can defend it. Calling it normal forgets that market prices count the future too. Blaming the precedents trusts the DCF's decimals, but a DCF is only as exact as the forecast you typed in." },
    { type: "quiz", q: "The peers' multiples have risen 40% since most of your precedent deals were signed. What is most likely?", options: ["Precedents still sit far above comps, because of the control premium", "Comps are now close to precedents, or above them", "The deal multiples have risen 40% too, so the gap is unchanged"], a: 1, why: "Comps move with today's market. Deal multiples stay where they were on the day of the deal. A rise that big can wipe out the gap a control premium usually makes." }
  ],
  skeleton: [
    "Precedents usually above comps: buyers of whole companies pay a control premium.",
    "Not a law: if share prices have climbed since the deals, comps can win.",
    "DCF: no fixed place. You choose growth and the discount rate, so it can land lowest or highest.",
    "LBO usually lowest: a fund needs a high return, so it can pay less.",
    "So show ranges side by side and explain the gaps."
  ],
  say: [
    "Between the two market methods, precedents usually come out above comps, because a buyer of the whole company pays a control premium, and a share price has none in it. That's a tendency, not a law. If share prices have climbed since those deals were signed, comps can be higher.",
    "The DCF has no fixed place. In comps and precedents the market sets the price, but in a DCF I choose the growth and the discount rate, and small changes move it a lot. The same company can come out lowest on careful assumptions and highest on hopeful ones.",
    "An LBO analysis is usually the lowest, because a private equity fund needs a high return, often 20% or more, and that caps what it can pay.",
    "So I'd show the ranges side by side, and if one stands out, I'd explain which assumption is driving it."
  ],
  followUps: [
    { ask: "Your DCF comes out well above comps. What do you do?", say: "I'd look at what's driving it, usually growth, the discount rate or the terminal value. Then I'd ask what would have to be true for the market to be wrong. If I can't defend that, I'd bring the assumptions down." },
    { ask: "When would you trust the DCF over the market methods?", say: "When the company's cash is steady enough to forecast and there are no good peers, or when I think the whole sector is mispriced. Comps can't show that, because they copy whatever the market is paying." },
    { ask: "Could liquidation value ever be the highest?", say: "Yes, for a struggling business that owns valuable assets, like land or equipment worth more sold off than the business can earn with them. Then breaking it up beats running it." }
  ],
  traps: [
    "Saying the DCF is highest, or lowest, as a rule. It goes where its assumptions send it.",
    "Saying \"precedents, always\" with no caveat.",
    "Reading a high precedents value as proof that a company is cheap. Part of it is just the control premium."
  ],
  terms: [
    { term: "Control premium", def: "The extra a buyer pays above the market price of the shares to get control of the whole company." },
    { term: "Minority stake", def: "A holding too small to control the company. Share prices on the stock market are prices for minority stakes." },
    { term: "Discount rate", def: "The yearly return investors want for waiting and taking risk. The higher it is, the less future cash is worth today." },
    { term: "LBO analysis", def: "The most a private equity fund (which buys whole companies, mostly with borrowed money, to sell them some years later) could pay and still earn the return it wants. Usually a floor on value." }
  ],
  checks: [
    { label: "Comps per share", expr: "(12.25*30-10)/20", expect: 17.88 },
    { label: "Precedents per share", expr: "(15*30-10)/20", expect: 22 },
    { label: "DCF base per share from its enterprise value", expr: "(288.23-10)/20", expect: 13.91 },
    { label: "Precedents without a 30% premium", expr: "22/1.3", expect: 16.92 },
    { label: "Comps range, low", expr: "(11.25*30-10)/20", expect: 16.38 },
    { label: "Comps range, high", expr: "(13.625*30-10)/20", expect: 19.94 },
    { label: "Comps multiple after a 40% climb", expr: "12.25*1.4", expect: 17.15 },
    { label: "C$20M at 9.5% and 2%", expr: "20/(0.095-0.02)", expect: 266.7, tol: 0.05 },
    { label: "C$20M at 8% and 3%", expr: "20/(0.08-0.03)", expect: 400 },
    { label: "Difference (%)", expr: "((20/0.05)/(20/0.075)-1)*100", expect: 50 },
    { label: "Careful DCF, enterprise value (3%, 10%, 2%)", expr: "100*Math.pow(1.03,1)*(0.1875-0.15*0.03/1.03)/Math.pow(1.1,1)+100*Math.pow(1.03,2)*(0.1875-0.15*0.03/1.03)/Math.pow(1.1,2)+100*Math.pow(1.03,3)*(0.1875-0.15*0.03/1.03)/Math.pow(1.1,3)+100*Math.pow(1.03,4)*(0.1875-0.15*0.03/1.03)/Math.pow(1.1,4)+100*Math.pow(1.03,5)*(0.1875-0.15*0.03/1.03)/Math.pow(1.1,5)+100*Math.pow(1.03,5)*(0.1875-0.15*0.03/1.03)*1.02/(0.1-0.02)/Math.pow(1.1,5)", expect: 243.57 },
    { label: "Careful DCF per share", expr: "(243.57-10)/20", expect: 11.68 },
    { label: "Base DCF, enterprise value (6%, 9.5%, 2%)", expr: "100*Math.pow(1.06,1)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,1)+100*Math.pow(1.06,2)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,2)+100*Math.pow(1.06,3)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,3)+100*Math.pow(1.06,4)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,4)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)/Math.pow(1.095,5)+100*Math.pow(1.06,5)*(0.1875-0.15*0.06/1.06)*1.02/(0.095-0.02)/Math.pow(1.095,5)", expect: 288.23 },
    { label: "DCF at 10% growth, enterprise value (10%, 9.5%, 2%)", expr: "100*Math.pow(1.1,1)*(0.1875-0.15*0.1/1.1)/Math.pow(1.095,1)+100*Math.pow(1.1,2)*(0.1875-0.15*0.1/1.1)/Math.pow(1.095,2)+100*Math.pow(1.1,3)*(0.1875-0.15*0.1/1.1)/Math.pow(1.095,3)+100*Math.pow(1.1,4)*(0.1875-0.15*0.1/1.1)/Math.pow(1.095,4)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)/Math.pow(1.095,5)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)*1.02/(0.095-0.02)/Math.pow(1.095,5)", expect: 330.03 },
    { label: "DCF at 10% growth, per share", expr: "(330.03-10)/20", expect: 16 },
    { label: "Also an 8% rate, enterprise value (10%, 8%, 2%)", expr: "100*Math.pow(1.1,1)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,1)+100*Math.pow(1.1,2)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,2)+100*Math.pow(1.1,3)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,3)+100*Math.pow(1.1,4)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,4)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,5)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)*1.02/(0.08-0.02)/Math.pow(1.08,5)", expect: 415.85 },
    { label: "Also an 8% rate, per share", expr: "(415.85-10)/20", expect: 20.29 },
    { label: "Also 3% after year five, enterprise value (10%, 8%, 3%)", expr: "100*Math.pow(1.1,1)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,1)+100*Math.pow(1.1,2)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,2)+100*Math.pow(1.1,3)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,3)+100*Math.pow(1.1,4)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,4)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)/Math.pow(1.08,5)+100*Math.pow(1.1,5)*(0.1875-0.15*0.1/1.1)*1.03/(0.08-0.03)/Math.pow(1.08,5)", expect: 484.46 },
    { label: "Also 3% after year five, per share", expr: "(484.46-10)/20", expect: 23.72 },
    { label: "C$100 in five years at 9.5%", expr: "100/Math.pow(1.095,5)", expect: 63.52 },
    { label: "C$100 in five years at 20%", expr: "100/Math.pow(1.2,5)", expect: 40.19 }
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
  testing: "Whether you can find what stands in for profit when there isn't any, and can put a value on a company whose cash is years away without fooling yourself.",
  prereq: ["val-methods", "val-comps", "fnd-risk-return", "fnd-number-check"],
  learn: [
    { type: "p", html: "Why would anyone pay for a company that loses money? Because a price is paid for the cash still to come, not for last year. If a business will hand you C$10 a year forever and you want 10% a year on your money, it's worth 10 ÷ 10% = <b>C$100</b> to you. A young company breaks that sum, because the cash on top is still negative. The value may be there. It's just further away." },
    { type: "p", html: "So you have two ways out. <b>Find something it has today</b> that points to the cash later, such as sales or users, and see what investors pay for that. Or <b>go forward in time</b> to when it makes money, and bring that value back to today. Good answers use one to check the other." },
    { type: "why", title: "Why can't you use the usual profit multiple?", html: "A <b>multiple</b> is price divided by profit. The usual one is <b>EV/EBITDA</b>: the price of the whole business (enterprise value) over its yearly profit before interest, tax and write-offs for wear. Take a business priced at C$100 million that loses C$5 million: 100 ÷ −5 = <span class=\"num\">−20x</span>. That says nothing, so bankers write <b>NM</b>, not meaningful. A tiny profit is no better. With C$0.5 million it's <span class=\"num\">200x</span>, which only tells you the profit is tiny." },

    { type: "p", html: "<b>Case 1. It has sales, but loses money.</b> <b>TableCo</b> is a made-up private company that sells booking software to restaurants. It loses money because it spends heavily to win customers. Profit is no use, so climb up the income statement to a line that is positive. The usual choice is the very top one: sales. The multiple becomes <b>EV/Revenue</b>, what investors pay for each dollar of yearly sales." },
    { type: "example", title: "TableCo on a sales multiple (C$ millions)", lines: [
      { label: "Sales over the last twelve months (given)", math: "", result: "8" },
      { label: "Sales over the next twelve months, if they grow 50% as its managers expect", math: "8 × 1.5", result: "12" },
      { label: "What investors pay for similar listed companies growing about as fast: the peers' median EV ÷ next year's sales (given)", math: "", result: "4.0x" },
      { label: "TableCo's enterprise value at that multiple", math: "4.0 × 12", result: "48" },
      { label: "Add its cash of 6. It has no debt, so that cash belongs to shareholders", math: "48 + 6", result: "54" },
      { label: "Divide by its 30M shares", math: "54 ÷ 30M", result: "C$1.80" }
    ], note: "Its last investors paid C$1.50 a share, so this is 1.80 ÷ 1.50 − 1 = 20% more. Ask what has improved since then. If the answer is nothing, be suspicious." },
    { type: "why", title: "Why should sales say anything about value?", html: "They show that customers want the product, and a dollar of sales today can become profit once the heavy spending slows. But only if the sales are the same kind. A dollar that costs 20 cents to deliver is worth far more than one that costs 80 cents. So compare TableCo with companies that grow as fast and keep a similar share of each sale. If they don't, use <b>gross profit</b> instead: sales minus the direct cost of what was sold." },
    { type: "why", title: "Why next year's sales and not last year's?", html: "TableCo is growing 50% a year, so last year's 8 describes a company that no longer exists. Whichever you pick, stay on one side. The 4.0x was measured on the peers' <i>next</i> year. Put it on TableCo's last year and you get 4.0 × 8 = 32, a third too low for no real reason." },
    { type: "p", html: "One more step for a small private company. The peers are listed and bigger, and you can sell their shares any day. You can't do that here, so cut the multiple. Say you take off 30% (your judgment; there is no formula): 4.0 × (1 − 30%) = 2.8x. Then the value is 2.8 × 12 + 6 = 39.6, or <b>C$1.32</b> a share, now below the C$1.50 of the last round. One judgment moved it from 20% above that round to 12% below, which is why you show a range." },
    { type: "p", html: "<b>Another way to see it: run it backwards.</b> Suppose TableCo asks investors to pay as if its shares were worth C$90 million together. Take out the cash: 90 − 6 = 84. At 4.0 times sales, that needs 84 ÷ 4.0 = <b>C$21 million</b> of sales next year, not 12. Now you have a real question to argue about: can sales go from 8 to 21 in a year?" },

    { type: "p", html: "<b>Case 2. Something else measures it better than sales.</b> Count what will turn into cash later, and look at what buyers paid for it in earlier deals. If a buyer paid C$60 million for an app with 2 million users, that's 60 ÷ 2 = C$30 a user. A similar app with 1.5 million users would be worth about 30 × 1.5 = C$45 million." },
    { type: "table", caption: "What to count when profit won't do", head: ["Business", "Count", "Because"], rows: [
      ["App or subscription", "Users or subscribers", "Each one can be charged later"],
      ["Plant", "What it can produce in a year", "Output is what it will sell"],
      ["Mining explorer", "Ounces or pounds in the ground", "That is its future sales"],
      ["Company with signed orders", "<b>Contracted revenue</b>: signed, not yet delivered", "The customers have committed"]
    ] },

    { type: "p", html: "<b>Case 3. No sales at all.</b> Start with prices real people paid. What did investors pay in its <b>last financing round</b>? What did similar companies raise money at <i>when they were at the same stage</i>? Match the stage, not the size. A company with a permit in hand is a different bet from one still applying, even if they have the same staff and the same cash." },
    { type: "p", html: "Then go forward in time. Say a company plans a plant. Once it's running, the plant would be worth C$120 million in today's money after paying to build it (given, from a forecast of its cash). Nobody knows if it will be financed, permitted and built. You judge the chance at 30%, from how often projects like it get finished. So 120 × 30% = <b>C$36 million</b>. This is a <b>risk-adjusted DCF</b>. DCF stands for discounted cash flow: forecast the cash, then shrink it for the years of waiting." },
    { type: "why", title: "Why not use a very high discount rate as well?", html: "The <b>discount rate</b> is the yearly return an investor wants. Around 10% is normal for a big, steady company. For one with no sales yet, people use 40 to 50% or more, because it may well fail. That's a fair way to do it, and the rate comes down as the company finds customers and the risk shrinks.<br><br>But pick <b>one</b>. Either multiply the cash by the chance of success and use a normal rate, or leave the cash alone and use a high rate. Do both and you've charged for the same risk twice." },
    { type: "why", title: "Why don't you lean on the DCF alone?", html: "You can always build one. The trouble is that all the value sits far away, and far-away value is fragile. C$100 million arriving in year 8 is worth 100 ÷ 1.20<sup>8</sup> = <span class=\"num\">C$23.26 million</span> if you want 20% a year, and 100 ÷ 1.25<sup>8</sup> = <span class=\"num\">C$16.78 million</span> if you want 25%. One opinion, 28% less value. So for most young companies, real prices lead and the DCF checks them." },
    { type: "p", html: "In two businesses the DCF leads, because the future can be counted. A <b>drug company before approval</b> has patients you can count, a price you can estimate, and a track record of how often such drugs get approved, so you apply the chance of approval to its cash flows. That case has its own lesson. A <b>mine with an engineering plan</b> can forecast how much it will dig up each year. Its DCF minus <b>net debt</b> (debt less cash) is called <b>net asset value</b>, and it's the standard yardstick for mining companies." },
    { type: "quiz", q: ["A company has no sales yet. If its product works, the business will be worth C$200 million in today's money at a normal 10% discount rate. You think the chance is 25%.", "What is a sensible value today?"], options: ["C$50 million", "Less than C$50 million: also raise the discount rate to 40%, because it's risky", "C$200 million", "Nothing: with no sales it can't be valued"], a: 0, why: "200 × 25% = C$50 million, a risk-adjusted value. Raising the rate as well charges for the same risk twice. C$200 million is only the good outcome and ignores the 75% chance of failure. And no sales doesn't mean no value: the price is for the cash still to come." }
  ],
  skeleton: [
    "Price is for future cash, so no profit doesn't mean no value. It means profit multiples don't work.",
    "Sales but losses: EV to next year's revenue, against peers with similar growth and margins.",
    "Or count what turns into cash later: users, capacity, ounces in the ground, signed contracts.",
    "No sales: last round and same-stage peers first, then a DCF weighted by the chance of success.",
    "Charge for the risk once, and show a range."
  ],
  say: [
    "With no profit, an earnings multiple isn't meaningful, so I'd look for something that stands in for future cash. If there's revenue, I'd use enterprise value to next year's revenue, against peers with similar growth and margins. Say revenue is heading to 12 million and peers trade at 4 times: that's 48 million, and I'd cut it if the company is small and private. In some industries I'd count users, capacity or signed contracts instead.",
    "With no revenue, I'd start from real prices: the last round, and what companies at the same stage raised at. Then I'd check that with a DCF weighted by the chance of success. I'd account for that risk once, in the cash flows or in the discount rate, not in both.",
    "A DCF is possible, but the value is so far out that small changes move it a lot, so I'd show a range."
  ],
  followUps: [
    { ask: "What discount rate would you use in that DCF?", say: "It depends on where I've put the risk. If I've already weighted the cash flows by the chance of success, a normal rate, say around 10%. If I haven't, a much higher one, 40 to 50% or more for a company with no revenue, coming down as it proves itself." },
    { ask: "The last round was at C$1.50. Why not just use that?", say: "It's a real price, so it's a key data point. But it may be months old, the market may have moved, and it may have come with extras like warrants, which make the headline price look higher than it was. I'd use it beside same-stage peers and the revenue multiple." },
    { ask: "How would you value a mining explorer with no mine plan yet?", say: "Value per ounce or pound in the ground, against peers at a similar stage and in similar places, plus recent deals. Once there's a mine plan, net asset value, and the price compared with it against peers." }
  ],
  traps: [
    "Saying a DCF is impossible. It's possible, just fragile.",
    "Putting a multiple measured on next year's sales onto last year's sales, or the reverse.",
    "Cutting the cash flows for the chance of failure and raising the discount rate for the same risk."
  ],
  terms: [
    { term: "EV/Revenue", def: "Enterprise value divided by yearly sales: what investors pay for each dollar of sales. Used when there is no profit yet." },
    { term: "Not meaningful (NM)", def: "What bankers write instead of a multiple when the profit underneath is negative." },
    { term: "Forward revenue", def: "Forecast sales for the next twelve months. It describes a fast-growing company better than last year's sales do." },
    { term: "Risk-adjusted DCF", def: "A DCF where the cash is multiplied by the chance that the project gets that far." },
    { term: "Net asset value (NAV)", def: "For a resource company: what its deposits are worth today, from a DCF of the mine plan, minus net debt (debt less cash)." },
    { term: "Last financing round", def: "The most recent time investors bought new shares in the company, and the price they paid." },
    { term: "Contracted revenue", def: "Sales under signed contracts that haven't been delivered or earned yet." }
  ],
  checks: [
    { label: "C$10 a year forever at 10%", expr: "10/0.10", expect: 100 },
    { label: "Multiple on a loss", expr: "100/-5", expect: -20 },
    { label: "Multiple on a tiny profit", expr: "100/0.5", expect: 200 },
    { label: "TableCo next year's sales", expr: "8*1.5", expect: 12 },
    { label: "TableCo enterprise value", expr: "4*12", expect: 48 },
    { label: "TableCo equity value", expr: "4*12+6", expect: 54 },
    { label: "TableCo per share", expr: "54/30", expect: 1.8 },
    { label: "Above the last round (%)", expr: "(1.8/1.5-1)*100", expect: 20 },
    { label: "Mixed basis", expr: "4*8", expect: 32 },
    { label: "Mixed basis shortfall (a third)", expr: "1-32/48", expect: 0.33, tol: 0.01 },
    { label: "Multiple after a 30% cut", expr: "4*(1-0.3)", expect: 2.8 },
    { label: "Equity value after the cut", expr: "2.8*12+6", expect: 39.6 },
    { label: "Per share after the cut", expr: "39.6/30", expect: 1.32 },
    { label: "Below the last round (%)", expr: "(1-1.32/1.5)*100", expect: 12 },
    { label: "Asking price without the cash", expr: "90-6", expect: 84 },
    { label: "Sales the asking price needs", expr: "84/4", expect: 21 },
    { label: "Price per user", expr: "60/2", expect: 30 },
    { label: "App with 1.5M users", expr: "30*1.5", expect: 45 },
    { label: "Risk-adjusted plant value", expr: "120*0.3", expect: 36 },
    { label: "C$100M in year 8 at 20%", expr: "100/Math.pow(1.2,8)", expect: 23.26 },
    { label: "C$100M in year 8 at 25%", expr: "100/Math.pow(1.25,8)", expect: 16.78 },
    { label: "Fall from 20% to 25% (%)", expr: "(1-Math.pow(1.2,8)/Math.pow(1.25,8))*100", expect: 28, tol: 0.5 },
    { label: "Quiz: risk-adjusted value", expr: "200*0.25", expect: 50 },
    { label: "Quiz: chance of failure (%)", expr: "100-25", expect: 75 }
  ]
});
// FILE-COMPLETE
