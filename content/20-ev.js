// Enterprise value, Tier 1 (must-know): four questions, orders 200 to 230.
// ev-vs-equity, ev-bridge, ev-multiples-match, ev-diluted-shares.
// Every page builds from the house-with-a-mortgage picture and Northfield Co. (C$ millions, 2025):
// share price C$15, 20M shares, equity value 300, debt 50, cash 40, enterprise value 310,
// EBITDA 30, revenue 100, net income 15.75, options 1M at a C$10 strike.
// Every computed number on a page is repeated in that page's `checks`.

IBP.q({
  id: "ev-vs-equity",
  topic: "ev",
  tier: 1,
  order: 200,
  ask: "What is the difference between enterprise value and equity value?",
  alsoAsked: [
    "Why do we need both enterprise value and equity value?",
    "What is a company worth: its market cap or its enterprise value?"
  ],
  testing: "Whether you know the two numbers answer different questions for different people (shareholders only versus everyone who funds the business), and can get from one to the other.",
  prereq: ["fnd-company", "fnd-book-market-value"],
  learn: [
    { type: "p", html: "\"What is this company worth?\" has two answers, depending on who is asking. A shareholder wants to know what <b>their slice</b> is worth. Someone looking at the <b>whole business</b> wants to know what it is worth to everyone who paid for it, lenders included. A house makes this obvious." },
    { type: "steps", title: "From a house to a company", steps: [
      { title: "The house", html: "You buy a C$500k house with C$200k of your own money and a C$300k mortgage. The house is the thing; your money and the bank's money are the two ways it was paid for." },
      { title: "Your slice: equity value", html: "If you sold the house and paid off the bank, you would walk away with 500 − 300 = <span class=\"num\">200</span>. That is <b>equity value</b>. It answers: what is the owner's slice worth, after everyone with a prior claim is paid?" },
      { title: "The whole house: enterprise value", html: "The house itself is worth <span class=\"num\">500</span>, however it was paid for. That is <b>enterprise value</b>. It answers: what is the whole thing worth to everyone who funded it, owner and lender together?" },
      { title: "The owner's slice swings more", html: "If the house rises 10% to 550, the mortgage is still 300, so your slice goes from 200 to 250: up <span class=\"num\">25%</span>. The owner is last in line, so every change in the house's value lands on them. Shareholders are in exactly this position." }
    ] },
    { type: "why", title: "Why do bankers need both numbers?", html: "Because two different people are paying. Someone buying a few shares on the stock market pays only for the owners' slice: equity value. A company buying the <b>whole</b> business cannot take it without dealing with the lenders too, so it cares about enterprise value. And the profit the operations earn is shared by both groups, so to judge the operations you need the value that belongs to both groups." },
    { type: "p", html: "Now a company. A <b>share</b> is one small, equal slice of ownership. For a listed company the stock market prices one slice every day, so equity value is simply <b>share price × number of shares</b>. This is also called <b>market capitalization</b> (\"market cap\"): the market's price for all of the owners' slices together. (Strictly you count <b>diluted</b> shares, which adds shares that option holders could still create; that has its own page.)" },
    { type: "example", title: "Northfield Co., C$ millions", lines: [
      { label: "Equity value", math: "C$15 per share × 20M shares", result: "300" },
      { label: "+ Debt (owed to lenders)", math: "300 + 50", result: "350" },
      { label: "− Cash in the bank", math: "350 − 40", result: "310" },
      { label: "= Enterprise value", math: "300 + 50 − 40", result: "310" }
    ], note: "Debt minus cash, 50 − 40 = 10, is called net debt. It is the whole gap between the two numbers: 300 + 10 = 310." },
    { type: "p", html: "The full bridge adds two more claims that Northfield doesn't have: <b>preferred shares</b> (shares that get paid before ordinary shareholders, a bit like a loan) and <b>non-controlling interest</b>, also called <b>minority interest</b> (outside owners of part of a subsidiary the company controls). Both are claims on the business, so both are added, like debt." },
    { type: "why", title: "Why is cash taken off?", html: "Whoever takes over the whole company also gets its bank account, and can use that cash straight away to pay down the price or the debt. In the house picture: if the seller leaves C$20k in a safe, the house really costs the buyer 500 − 20 = 480. The next page gives each sign in the formula its full reason." },
    { type: "table", caption: "The two numbers side by side (Northfield)", head: ["", "Equity value", "Enterprise value"], rows: [
      ["Answers", "What is the owners' slice worth?", "What is the whole business worth?"],
      ["Belongs to", "Shareholders only", "Shareholders and lenders"],
      ["Northfield", "C$300M", "C$310M"],
      ["Pairs with", "Net income (P/E)", "EBITDA, revenue"]
    ], note: "EBITDA is the operations' profit before lenders and the tax office are paid, so it is shared by everyone; net income is what is left for shareholders after interest and tax. A value and a profit figure must belong to the same people; that rule has its own page." },
    { type: "why", title: "Why isn't equity value the C$82M of equity on the balance sheet?", html: "The balance sheet's equity (book equity) is an accounting record of the past: what owners put in plus profits kept, C$82M at the end of 2025. Equity value is the market's price today for the owners' share of all <b>future</b> profits, C$300M. Interviewers listen for whether you mix them up.", lines: ["nf.bs.eq", "nf.mk.eqv"], hi: ["nf.bs.eq", "nf.mk.eqv"] },
    { type: "quiz", q: "Northfield's share price rises from C$15 to C$16. Debt (50) and cash (40) don't change. What are equity value and enterprise value now?", options: ["320 and 330", "320 and 310", "300 and 330"], a: 0, why: "Equity value = 16 × 20 = 320. Enterprise value = 320 + 50 − 40 = 330. Both rise by 20, because debt and cash didn't move.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.debt", "nf.mk.cash"], hi: ["nf.mk.price"] }
  ],
  skeleton: [
    "Equity value: what the shareholders' slice is worth (share price × diluted shares).",
    "Enterprise value: what the whole operating business is worth to everyone who funds it, lenders included.",
    "Bridge: equity value + debt (+ preferred, minority interest) − cash.",
    "Northfield: 15 × 20 = 300; + 50 debt − 40 cash = 310.",
    "So EV pairs with EBITDA and revenue; equity value with net income."
  ],
  say: [
    "They answer two different questions. Equity value is what the shareholders' slice is worth: for a listed company, share price times diluted shares. Enterprise value is what the whole operating business is worth to everyone who funds it, so lenders as well as shareholders.",
    "Think of a house worth 500 with a 300 mortgage: the owner's equity is 200, but the house is worth 500.",
    "To get from one to the other, you take equity value, add debt and other claims like preferred shares and minority interest, and subtract cash, because whoever takes over the business inherits the debt but also gets the cash. So at C$15 a share and 20 million shares, equity value is 300; add 50 of debt, take off 40 of cash, and enterprise value is 310. That's also why EV goes with EBITDA and equity value with net income."
  ],
  followUps: [
    { ask: "So is enterprise value what an acquirer pays?", say: "Roughly, it's the real cost of the business. The buyer pays the shareholders equity value, usually plus a premium over the market price to win control, then has to repay or carry the debt, and gets the cash. Net of all that, it has paid for the enterprise value. The cheque to shareholders alone is the equity value." },
    { ask: "Can equity value be bigger than enterprise value?", say: "Yes, whenever cash is bigger than debt. If Northfield had 60 of cash and 50 of debt, enterprise value would be 300 + 50 − 60 = 290, below the 300 equity value. The company has net cash, so the business is worth less than the shares." }
  ],
  traps: [
    "Using book equity from the balance sheet (C$82M) instead of market equity value (C$300M).",
    "Saying enterprise value is \"what the buyer pays the shareholders\": that cheque is equity value; enterprise value is the whole cost after debt and cash.",
    "Using basic instead of diluted shares for equity value."
  ],
  terms: [
    { term: "Equity value", def: "What the shareholders' slice of the company is worth. For a listed company: share price × diluted shares (the shares that exist plus those that options and similar rights would add). Working back from enterprise value: enterprise value minus net debt and any other claims ahead of shareholders." },
    { term: "Enterprise value", def: "What the whole operating business is worth to everyone who funds it, lenders and shareholders together: equity value plus borrowings and the other claims on the business (such as preferred shares and outsiders' stakes in its subsidiaries), minus cash." },
    { term: "Market capitalization", def: "The stock market's price for all of a company's shares: share price × shares. Another name for equity value of a listed company." },
    { term: "Book equity", def: "The equity line on the balance sheet: assets minus liabilities, which equals what owners put in plus profits kept. A record of the past, not the market's price today." },
    { term: "Net debt", def: "Borrowings minus cash: what the company owes lenders, less the cash it could pay them with. The gap between equity value and enterprise value when there are no other claims." },
    { term: "Minority interest", def: "Also called non-controlling interest. When a company owns more than half of another company (a subsidiary), it reports all of that company's results; minority interest is the slice outsiders own. Added in the bridge, like debt." }
  ],
  checks: [
    { label: "House value", expr: "200+300", expect: 500 },
    { label: "Owner's slice", expr: "500-300", expect: 200 },
    { label: "Slice after house rises 10%", expr: "500*1.1-300", expect: 250 },
    { label: "Slice change %", expr: "(250/200-1)*100", expect: 25 },
    { label: "House net of safe cash", expr: "500-20", expect: 480 },
    { label: "Northfield equity value", expr: "15*20", expect: 300 },
    { label: "Equity value + debt", expr: "300+50", expect: 350 },
    { label: "Northfield enterprise value", expr: "300+50-40", expect: 310 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Equity value + net debt", expr: "300+10", expect: 310 },
    { label: "Book equity end-2025", expr: "66.25+15.75", expect: 82 },
    { label: "Quiz equity value at C$16", expr: "16*20", expect: 320 },
    { label: "Quiz enterprise value at C$16", expr: "16*20+50-40", expect: 330 },
    { label: "Follow-up: EV with 60 cash", expr: "300+50-60", expect: 290 }
  ]
});

IBP.q({
  id: "ev-bridge",
  topic: "ev",
  tier: 1,
  order: 210,
  ask: "How do you get from equity value to enterprise value, and why do you subtract cash?",
  alsoAsked: [
    "What is the formula for enterprise value?",
    "Why do you add debt to enterprise value?",
    "Why subtract cash but not other assets?"
  ],
  testing: "Whether you know the bridge and, more importantly, the reason behind each sign, especially why cash comes off.",
  prereq: ["ev-vs-equity"],
  learn: [
    { type: "p", html: "The bridge is one line: <b>enterprise value = equity value + debt + preferred shares + non-controlling interest − cash</b>. Memorizing it is easy. What interviewers test is whether you can say <b>why</b> each piece has its sign. One idea explains all of them: imagine you are buying the <b>whole</b> company, and ask what it really costs you." },
    { type: "steps", title: "Buying all of Northfield, line by line (C$ millions)", steps: [
      { title: "Pay the shareholders: equity value 300", html: "To own the company you must buy every share: C$15 × 20M = <span class=\"num\">300</span>. That is where the bridge starts.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.eqv"], hi: ["nf.mk.eqv"] },
      { title: "+ Debt 50: you inherit the lenders", html: "Northfield owes its lenders 50. Taking over the company does not make that loan go away: you either repay it at closing or keep paying it off. Either way it is part of what the business costs you, so it is <b>added</b>.", lines: ["nf.mk.eqv", "nf.mk.debt"], hi: ["nf.mk.debt"] },
      { title: "− Cash 40: you get the bank account", html: "Northfield has 40 in the bank, and it comes with the company. You could take it out the day you close and use it to pay down the price or the loan. You are not really paying for it, so it comes <b>off</b>.", lines: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash"], hi: ["nf.mk.cash"] },
      { title: "+ Preferred shares and non-controlling interest", html: "Other groups can also have a claim on the same profits: <b>preferred shareholders</b> (who are paid before ordinary shareholders) and <b>non-controlling interest</b> (outside owners of part of a subsidiary). They are added for the same reason as debt. Northfield has none; they get their own page." },
      { title: "= Enterprise value 310", html: "300 + 50 − 40 = <span class=\"num\">310</span>. That is the net cost of Northfield's operating business, the part that actually makes and sells products and earns the profit.", lines: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev"], hi: ["nf.mk.ev"] }
    ] },
    { type: "why", title: "Why subtract cash? (the version to say out loud)", html: "Because the buyer gets it, and it isn't what they are buying. If I pay 300 for Northfield's shares, I can take the 40 out of its bank account straight away, so the shares really cost me 260 of my own money. Add the 50 of debt I took on, and the business cost me 310. And that cash isn't needed to make Northfield's products, so it isn't part of the business that earns the profit. Leave it in and you overstate what the operations are worth.", lines: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev"], hi: ["nf.mk.cash"] },
    { type: "example", title: "Same answer, from the buyer's wallet", lines: [
      { label: "Pay shareholders", math: "15 × 20", result: "300" },
      { label: "Take cash back out", math: "300 − 40", result: "260" },
      { label: "Plus the debt you took on", math: "260 + 50", result: "310" },
      { label: "Via net debt", math: "300 + (50 − 40)", result: "310" }
    ], note: "Debt minus cash (here 10) is net debt, so the short form is enterprise value = equity value + net debt.", refs: ["nf.mk.price", "nf.mk.shares"] },
    { type: "why", title: "Why subtract cash but not inventory or equipment?", html: "Inventory, equipment and receivables are the operations: they are what produce the profit, so their value is already inside enterprise value. Spare cash is not needed to make anything, so a buyer can lift it out without hurting the business. Strictly, only <b>excess</b> cash comes off; cash the business needs day to day is part of the operations. In interviews, subtract all of it unless told otherwise." },
    { type: "tool", id: "evbridge", preset: "today", caption: "Northfield's bridge. Move debt or cash and watch enterprise value; move the share price and watch both values move together." },
    { type: "quiz", q: "A company's equity value is 200, it has 80 of debt and 30 of cash. What is its enterprise value?", options: ["250", "310", "150"], a: 0, why: "200 + 80 − 30 = 250. The buyer inherits the 80 of debt and gets the 30 of cash." }
  ],
  skeleton: [
    "Formula: equity value + debt + preferred + non-controlling interest − cash.",
    "Think like a buyer of the whole company.",
    "Debt and other claims are added: the buyer inherits them.",
    "Cash comes off: the buyer gets it back and it isn't needed to run the business.",
    "Northfield: 300 + 50 − 40 = 310."
  ],
  say: [
    "Enterprise value is equity value plus debt, plus preferred shares and non-controlling interest, minus cash.",
    "The easiest way to see the signs is to think about what a buyer of the whole company really pays. They pay the shareholders the equity value. They also inherit the debt, which they have to repay or carry, so that's added; preferred shares and minority interest are other claims on the same profits, so they're added too.",
    "Cash is subtracted because the buyer gets it. They can use it straight away to pay down the price or the debt, so they aren't really paying for it, and it isn't needed to run the operations. So with equity value of 300, debt of 50 and cash of 40, the business costs 300 plus 50 minus 40: 310."
  ],
  followUps: [
    { ask: "Do you subtract all the cash?", say: "Strictly, only excess cash. Cash the business needs to operate day to day, or cash it can't get at, like cash that is restricted or trapped, is part of the operations and shouldn't come off. In an interview I'd subtract all of it unless told otherwise, and mention that nuance." },
    { ask: "What about leases? Canadian companies report under IFRS.", say: "Under IFRS 16, almost all leases go on the balance sheet as a lease liability, and the rent expense disappears: it's replaced by depreciation of the leased asset and interest on the lease liability, both of which sit below EBITDA. So EBITDA goes up. It's about consistency: if the EBITDA I divide by excludes lease costs, I add lease liabilities to enterprise value like debt. If I use EBITDA after rent, I leave them out." },
    { ask: "Why is non-controlling interest added, not subtracted?", say: "Because it's a claim, not an asset. If the company controls a subsidiary, it consolidates 100% of it, so its revenue and EBITDA include all of that subsidiary's profit even if it only owns, say, 70%. To keep the multiple consistent, enterprise value has to include the outside owners' 30% too, just like debt." }
  ],
  traps: [
    "Saying cash is subtracted \"because it's an asset\": inventory and equipment are assets too, and they aren't subtracted. The reason is that the buyer gets it back and it isn't needed to run the business.",
    "Subtracting non-controlling interest or preferred shares: they are claims, so they are added.",
    "Starting from book equity instead of market equity value."
  ],
  terms: [
    { term: "Enterprise value bridge", def: "The steps from equity value to enterprise value: add every other claim on the business (debt, preferred shares, non-controlling interest), subtract cash." },
    { term: "Debt", def: "Money borrowed from lenders that must be repaid with interest. A claim on the business that ranks ahead of shareholders." },
    { term: "Excess cash", def: "Cash the business does not need to operate. It can be taken out without hurting the operations, which is why it comes off enterprise value." },
    { term: "Preferred shares", def: "Shares paid before ordinary shareholders, usually with a fixed yearly payout (dividend). They behave like debt, so they are added in the bridge." },
    { term: "Non-controlling interest", def: "When a company owns more than half of another company (a subsidiary), it reports all of that company's results; non-controlling interest is the slice outside owners hold. Also called minority interest. Added in the bridge because the parent's revenue and EBITDA include all of that subsidiary's results, not just the parent's share." },
    { term: "Lease liability (IFRS 16)", def: "What a company owes under its leases (contracts to rent an asset, such as a building, for years), shown on the balance sheet like debt under IFRS. Treat it like debt in the bridge if the EBITDA you use excludes lease costs." }
  ],
  checks: [
    { label: "Equity value", expr: "15*20", expect: 300 },
    { label: "Enterprise value", expr: "300+50-40", expect: 310 },
    { label: "Shares net of cash taken out", expr: "300-40", expect: 260 },
    { label: "Plus debt taken on", expr: "260+50", expect: 310 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Via net debt", expr: "300+(50-40)", expect: 310 },
    { label: "Quiz enterprise value", expr: "200+80-30", expect: 250 },
    { label: "Follow-up: outside owners' share of a 70%-owned subsidiary (%)", expr: "100-70", expect: 30 }
  ]
});

IBP.q({
  id: "ev-multiples-match",
  topic: "ev",
  tier: 1,
  order: 220,
  ask: "Why EV/EBITDA but P/E? Which multiples pair with which value?",
  alsoAsked: [
    "When would you use EV/EBITDA versus P/E versus EV/Revenue?",
    "Why not equity value over EBITDA?",
    "Why do bankers use EV/EBITDA more than P/E?"
  ],
  testing: "Whether you know the matching rule (top and bottom must belong to the same people), can show why mixing breaks, and know when each multiple is the right tool.",
  prereq: ["ev-vs-equity", "ev-bridge", "acct-ebitda", "fnd-ladder"],
  learn: [
    { type: "p", html: "A <b>multiple</b> divides a value by a profit or sales figure. It answers: how many dollars is the market paying for each dollar of this profit? That lets you compare a small company with a big one. Northfield's enterprise value is 310 and its EBITDA is 30, so it trades at 310 ÷ 30 = <span class=\"num\">10.33x</span> EBITDA.", lines: ["nf.mk.ev", "nf.mk.ebitda", "nf.mk.evebitda"], hi: ["nf.mk.evebitda"] },
    { type: "p", html: "To pair a value with a profit line, ask who each profit line belongs to. <b>Revenue</b> is sales, before anyone is paid. <b>EBITDA</b> answers: how much cash-like profit do the operations throw off before lenders, the tax office and accounting write-offs take their share? <b>EBIT</b> is the same after depreciation (the yearly cost of wearing out equipment). All three are <b>before interest</b>, so they belong to everyone who funds the business. <b>Net income</b> is what is left after interest and tax: it belongs to shareholders only. <b>EPS</b> (earnings per share) is net income split per share.", lines: ["nf.is.rev", "nf.is.ebitda", "nf.is.da", "nf.is.ebit", "nf.is.int", "nf.is.tax", "nf.is.ni"], hi: ["nf.is.int"] },
    { type: "why", title: "Why must the top and bottom match?", html: "A multiple compares a claim with the profit that claim gets. Enterprise value is everyone's claim, lenders included, and EBITDA is the profit everyone shares, so EV/EBITDA is a fair price-per-dollar. Net income is the profit left for shareholders, and equity value is the shareholders' claim, so price over earnings (P/E) matches too. Mix them and the ratio moves just because of how the company borrowed, not because the business changed." },
    { type: "example", title: "Northfield's multiples (C$ millions)", lines: [
      { label: "EV / EBITDA", math: "310 ÷ 30", result: "10.33x" },
      { label: "EV / Revenue", math: "310 ÷ 100", result: "3.10x" },
      { label: "P / E (whole company)", math: "300 ÷ 15.75", result: "19.05x" },
      { label: "EPS", math: "15.75 ÷ 20M shares", result: "C$0.7875 (≈ C$0.79)" },
      { label: "P / E (per share)", math: "C$15 ÷ C$0.7875", result: "19.05x" }
    ], note: "P/E is the same whether you use the whole company (equity value ÷ net income) or one share (price ÷ EPS). Use the unrounded EPS of C$0.7875 in the division; C$0.79 is just how you would say it." },
    { type: "example", title: "The rule breaking: two identical businesses, one with debt", lines: [
      { label: "Both: EBITDA 10, business worth 100", math: "A: no debt. B: borrowed 50 at 8% and paid it to its owners", result: "" },
      { label: "Equity value", math: "A: 100. B: 100 − 50 debt", result: "100 / 50" },
      { label: "Net income (25% tax)", math: "A: 10 × 0.75. B: (10 − 4 interest) × 0.75", result: "7.50 / 4.50" },
      { label: "EV / EBITDA", math: "A: 100 ÷ 10. B: 100 ÷ 10", result: "10.0x / 10.0x" },
      { label: "P / E", math: "A: 100 ÷ 7.5. B: 50 ÷ 4.5", result: "13.33x / 11.11x" },
      { label: "EV / Net income (mismatch)", math: "A: 100 ÷ 7.5. B: 100 ÷ 4.5", result: "13.33x / 22.22x" },
      { label: "Equity value / EBITDA (mismatch)", math: "A: 100 ÷ 10. B: 50 ÷ 10", result: "10.0x / 5.0x" }
    ], note: "No depreciation, to keep it simple. EV/EBITDA says, correctly, that the businesses are the same. The mismatched ratios make B look about two-thirds more expensive (22.22x against 13.33x), or half price (5.0x against 10.0x), purely because it borrowed. P/E differs too, but that is legitimate: B's shareholders carry more risk because lenders are paid first, and P/E reflects that. It is exactly why EV/EBITDA is the better tool for comparing the operations." },
    { type: "table", caption: "Which pairings work", head: ["Multiple", "Top belongs to", "Bottom belongs to", "OK?"], rows: [
      ["EV / EBITDA", "Everyone", "Everyone", "Yes"],
      ["EV / Revenue", "Everyone", "Everyone", "Yes"],
      ["P / E", "Shareholders", "Shareholders", "Yes"],
      ["EV / Net income", "Everyone", "Shareholders", "No"],
      ["Equity / EBITDA", "Shareholders", "Everyone", "No"]
    ] },
    { type: "steps", title: "When to use which", steps: [
      { title: "EV / EBITDA: the default", html: "For profitable companies. It ignores how each company is financed and how it depreciates its equipment, so it compares the operations themselves. It also fits mergers and acquisitions, because a buyer takes on the debt and so is really buying enterprise value." },
      { title: "EV / EBIT: when equipment wears out fast", html: "For capital-heavy businesses (manufacturers, trucking). Depreciation there stands in for real spending to replace equipment, so leaving it out would flatter the business." },
      { title: "P / E: when debt is part of the business", html: "For banks and insurers, where borrowing and lending <i>is</i> the operation, so interest can't be separated out. Also a quick market shorthand when companies carry similar debt." },
      { title: "EV / Revenue: when there is no profit yet", html: "For early or fast-growing companies with negative or tiny EBITDA, where a profit multiple means nothing. It's the weakest of the four, because it ignores whether sales turn into profit." }
    ] },
    { type: "quiz", q: "Which pairing is wrong?", options: ["EV / EBITDA", "P / E", "EV / Net income"], a: 2, why: "Net income is after interest, so it belongs to shareholders only. Dividing everyone's value by the shareholders' profit mixes two groups." }
  ],
  skeleton: [
    "Rule: the value on top and the profit on the bottom must belong to the same people.",
    "Before interest (revenue, EBITDA, EBIT) belongs to everyone: pair with enterprise value.",
    "After interest (net income, EPS) belongs to shareholders: pair with equity value, so P/E.",
    "Mixing breaks: two identical businesses, one with debt, get different EV/net income.",
    "Use: EV/EBITDA default; P/E for banks or similar debt; EV/Revenue when not yet profitable."
  ],
  say: [
    "The rule is that the top and bottom of a multiple have to belong to the same people. Revenue, EBITDA and EBIT come before lenders are paid interest, so they belong to everyone who funds the business, and they pair with enterprise value. Net income and earnings per share are what's left after interest, so they belong to shareholders only, and they pair with equity value. That's why it's P/E.",
    "If you mix them you get nonsense: two identical businesses, one with debt, would show very different EV-to-net-income multiples purely because of financing.",
    "In practice, EV/EBITDA is the default because it compares the operations no matter how they're funded. P/E works when debt levels are similar, and for banks. And EV/Revenue is for companies that aren't profitable yet."
  ],
  followUps: [
    { ask: "Two otherwise identical companies: A trades at 15x earnings, B at 10x. Which is cheaper?", say: "B. You're paying 10 dollars for each dollar of its earnings instead of 15. Before I'd act on that, I'd check they really have similar debt and growth, because P/E is affected by both." },
    { ask: "Anything to watch comparing a Canadian company's EV/EBITDA with US peers?", say: "Leases. Canadian public companies report under IFRS, where lease costs sit below EBITDA, as depreciation and interest. Under US GAAP, operating-lease rent still sits above EBITDA, so the Canadian company's EBITDA looks higher for the same leases. I'd put them on the same basis before comparing: either take the lease cost back out of the Canadian company's EBITDA and leave lease liabilities out of EV, or treat leases as debt for every company in the set." }
  ],
  traps: [
    "Using P/E for a company with losses: negative earnings make the multiple meaningless.",
    "Pairing enterprise value with net income or EPS, or equity value with EBITDA.",
    "Saying EV/Revenue is \"the same as\" EV/EBITDA: it ignores profitability, so it's a last resort for unprofitable companies."
  ],
  terms: [
    { term: "Multiple", def: "A value divided by a profit or sales figure. It answers: how many dollars is the market paying per dollar of this profit? Lets you compare companies of different sizes." },
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." },
    { term: "EBIT", def: "Operating profit after depreciation and amortization but before interest and tax. Still belongs to all funders." },
    { term: "Net income", def: "Profit left for shareholders after every cost, interest and tax." },
    { term: "EPS (earnings per share)", def: "Net income divided by shares. Answers: how much profit does one share earn?" },
    { term: "P/E", def: "Share price divided by EPS (or equity value divided by net income). How many dollars investors pay per dollar of shareholders' profit." }
  ],
  checks: [
    { label: "Northfield EV/EBITDA", expr: "310/30", expect: 10.33 },
    { label: "Northfield EV/Revenue", expr: "310/100", expect: 3.10 },
    { label: "Northfield P/E", expr: "300/15.75", expect: 19.05 },
    { label: "Northfield EPS (rounded)", expr: "15.75/20", expect: 0.79, tol: 0.01 },
    { label: "Northfield EPS exact", expr: "15.75/20", expect: 0.7875 },
    { label: "Northfield P/E per share", expr: "15/0.7875", expect: 19.05 },
    { label: "B equity value", expr: "100-50", expect: 50 },
    { label: "B interest", expr: "50*0.08", expect: 4 },
    { label: "A net income", expr: "10*0.75", expect: 7.5 },
    { label: "B net income", expr: "(10-4)*0.75", expect: 4.5 },
    { label: "EV/EBITDA both", expr: "100/10", expect: 10 },
    { label: "A P/E", expr: "100/7.5", expect: 13.33 },
    { label: "B P/E", expr: "50/4.5", expect: 11.11 },
    { label: "A EV/Net income", expr: "100/7.5", expect: 13.33 },
    { label: "B EV/Net income", expr: "100/4.5", expect: 22.22 },
    { label: "B Equity value/EBITDA", expr: "50/10", expect: 5 },
    { label: "A Equity value/EBITDA", expr: "100/10", expect: 10 },
    { label: "B EV/NI vs A: about two-thirds more", expr: "(100/4.5)/(100/7.5)-1", expect: 0.667, tol: 0.01 },
    { label: "B equity/EBITDA vs A: half", expr: "(50/10)/(100/10)", expect: 0.5 }
  ]
});

IBP.q({
  id: "ev-diluted-shares",
  topic: "ev",
  tier: 1,
  order: 230,
  ask: "How do you calculate diluted shares? (treasury stock method)",
  alsoAsked: [
    "Walk me through the treasury stock method.",
    "Why use diluted shares rather than basic shares?",
    "What share count do you divide equity value by?"
  ],
  testing: "Whether you know why the basic count understates, can run the treasury stock method with numbers, and can explain why it assumes a buyback.",
  prereq: ["ev-vs-equity"],
  learn: [
    { type: "p", html: "<b>Basic shares</b> are the shares that exist today: Northfield has 20 million. But the company may have promised people the right to <b>new</b> shares. The most common is an <b>option</b>: the right to buy one new share from the company at a fixed price, the <b>strike</b> (or exercise) price. Employees get them as pay. A <b>warrant</b> is the same right, usually sold to investors.", lines: ["nf.mk.shares"], hi: ["nf.mk.shares"] },
    { type: "p", html: "An option is <b>in the money</b> when the share price is above the strike: the holder can buy at C$10 a share worth C$15, so they will. It is <b>out of the money</b> when the strike is above the price: nobody pays C$20 for a share worth C$15, so it is ignored. <b>Diluted shares</b> answers: how many shares would there be if everyone who would sensibly exercise did so?", lines: ["nf.mk.price", "nf.mk.strike"], hi: ["nf.mk.price", "nf.mk.strike"] },
    { type: "why", title: "Why does the basic count understate?", html: "Because in-the-money options are a real claim on the company. When they are exercised, existing shareholders own a smaller slice. A buyer of 100% of the company must also deal with the option holders, who will exercise or be paid out. So the value per share has to be spread over the diluted count, or you overstate what each share is worth." },
    { type: "steps", title: "The treasury stock method, Northfield's options", steps: [
      { title: "1. Keep only in-the-money options", html: "Northfield has 1M options at a C$10 strike; the share price is C$15. In the money, so they count.", lines: ["nf.mk.price", "nf.mk.opts", "nf.mk.strike"], hi: ["nf.mk.price", "nf.mk.strike"] },
      { title: "2. Assume they are exercised", html: "1M new shares are issued to the option holders.", lines: ["nf.mk.opts"], hi: ["nf.mk.opts"] },
      { title: "3. The company collects the strike", html: "1M × C$10 = <span class=\"num\">C$10M</span> of cash comes in.", lines: ["nf.mk.opts", "nf.mk.strike"], hi: ["nf.mk.strike"] },
      { title: "4. Assume that cash buys back shares at today's price", html: "C$10M ÷ C$15 = <span class=\"num\">0.667M</span> shares bought back. Use the current price, not the strike: that is what shares cost in the market.", lines: ["nf.mk.price"], hi: ["nf.mk.price"] },
      { title: "5. Net new shares", html: "1 − 0.667 = <span class=\"num\">0.333M</span>. Diluted shares = 20 + 0.333 = <span class=\"num\">20.33M</span>.", lines: ["nf.mk.shares", "nf.mk.opts", "nf.mk.dil"], hi: ["nf.mk.dil"] }
    ] },
    { type: "why", title: "Why assume the company buys back shares?", html: "It is not a forecast; it is a way to count only the <b>net</b> dilution. Option holders pay C$10M into the company, and that cash belongs to all shareholders. Turning the cash into shares at the market price nets it out: 0.667M of the new shares are paid for at full price, so they cost existing owners nothing. Only 0.333M are a true giveaway. Check: the holders get shares worth C$15 for C$10, a gift of 1M × C$5 = C$5M, which is exactly 0.333M shares × C$15.", lines: ["nf.mk.price", "nf.mk.opts", "nf.mk.strike"], hi: ["nf.mk.price", "nf.mk.strike"] },
    { type: "example", title: "Treasury stock method in numbers (millions)", lines: [
      { label: "Proceeds from exercise", math: "1.0 × C$10", result: "C$10.0M" },
      { label: "Shares bought back", math: "10 ÷ 15", result: "0.667" },
      { label: "Net new shares", math: "1.0 − 0.667", result: "0.333" },
      { label: "Shortcut", math: "1.0 × (1 − 10 ÷ 15)", result: "0.333" },
      { label: "Diluted shares", math: "20 + 0.333", result: "20.33" },
      { label: "Diluted equity value", math: "20.333 × C$15", result: "C$305M" }
    ], note: "Elsewhere this course uses the round C$300M (basic shares) for Northfield. On a diluted basis it is C$305M, and enterprise value C$305M + 50 − 40 = C$315M.", refs: ["nf.mk.price", "nf.mk.shares", "nf.mk.debt", "nf.mk.cash", "nf.mk.opts", "nf.mk.strike"], hi: ["nf.mk.opts", "nf.mk.strike"] },
    { type: "p", html: "<b>Warrants</b> go through exactly the same steps. That matters for small Canadian companies, which often raise money by selling <b>units</b>: one share plus a warrant (or half of one). Each in-the-money tranche is run separately at its own strike. <b>Convertible</b> debt (a loan the lender can swap for shares) brings in no cash when it converts, so it uses a different method, on its own page." },
    { type: "quiz", q: "2M options with a C$12 strike, share price C$16. How many net new shares?", options: ["2.0M", "0.5M", "1.5M"], a: 1, why: "Proceeds 2 × 12 = C$24M; buyback 24 ÷ 16 = 1.5M; net new 2 − 1.5 = 0.5M." }
  ],
  skeleton: [
    "Basic shares understate: in-the-money options and warrants will be exercised.",
    "Treasury stock method: assume exercise, the company collects the strike, buys back shares at today's price.",
    "Only the net new shares count; out-of-the-money options are ignored.",
    "Northfield: 1M at C$10, price C$15: C$10M buys back 0.667M, net 0.333M, 20.33M diluted.",
    "Convertibles are handled separately."
  ],
  say: [
    "Basic shares understate the count, because options and warrants let people buy new shares below today's price, and if they're in the money they will. So I take basic shares and add the net new shares from each in-the-money instrument using the treasury stock method.",
    "You assume they're exercised, the company collects the exercise price, and it uses that cash to buy back shares at the current price. Only the difference is real dilution.",
    "Say there are 1 million options at C$10 and the stock is at C$15. Exercise brings in C$10 million, which buys back about 667,000 shares, so the net is about 333,000 new shares. On 20 million basic shares, that's 20.33 million diluted. Out-of-the-money options are ignored, and convertibles are handled separately."
  ],
  followUps: [
    { ask: "Why assume the company buys back shares?", say: "It's just a way to count net dilution. The option holders pay cash into the company, and that cash belongs to all shareholders. Converting it into shares at the market price nets it out, so you only count the shares that are really given away below value." },
    { ask: "What about out-of-the-money options?", say: "Leave them out of the valuation count; nobody pays more than the market price for a share. But I'd still show them in a fully diluted ownership table, because if the share price rises they come into play." },
    { ask: "Do warrants work the same way?", say: "Yes, same method, tranche by tranche at each strike. That matters a lot for smaller Canadian companies that raise money in units of a share plus a warrant, and that issue warrants to their dealers as part of the fee." }
  ],
  traps: [
    "Counting out-of-the-money options.",
    "Buying back at the strike price instead of the current price: 10 ÷ 10 would give zero dilution.",
    "Using the treasury stock method for convertible debt, which uses the if-converted method."
  ],
  terms: [
    { term: "Basic shares", def: "The shares that exist today." },
    { term: "Diluted shares", def: "Basic shares plus the net new shares that in-the-money options, warrants and convertibles would create. The count to divide equity value by." },
    { term: "Option", def: "The right to buy one new share from the company at a fixed price. Usually given to employees as pay." },
    { term: "Strike price", def: "The fixed price an option or warrant holder pays per share. Also called the exercise price." },
    { term: "In the money", def: "When the share price is above the strike, so exercising is worth it. Out of the money is the opposite." },
    { term: "Warrant", def: "The right to buy a new share from the company at a fixed price before a set date. Like an option, but usually sold to investors (often in a package with a share, called a unit) or given to dealers as part of their fee." },
    { term: "Treasury stock method", def: "Counts net dilution: assume in-the-money options are exercised and the cash received buys back shares at today's price; only the difference is added." }
  ],
  checks: [
    { label: "Proceeds", expr: "1*10", expect: 10 },
    { label: "Shares bought back", expr: "10/15", expect: 0.667 },
    { label: "Net new shares", expr: "1-10/15", expect: 0.333 },
    { label: "Shortcut", expr: "1*(1-10/15)", expect: 0.333 },
    { label: "Diluted shares", expr: "20+1-10/15", expect: 20.33 },
    { label: "Diluted shares (3 dp)", expr: "20+1-10/15", expect: 20.333 },
    { label: "Value given to option holders", expr: "1*(15-10)", expect: 5 },
    { label: "Same value as net shares at C$15", expr: "(1-10/15)*15", expect: 5 },
    { label: "Diluted equity value", expr: "(20+1-10/15)*15", expect: 305 },
    { label: "Diluted enterprise value", expr: "(20+1-10/15)*15+50-40", expect: 315 },
    { label: "Spoken: shares bought back (thousands)", expr: "10/15*1000", expect: 667, tol: 0.5 },
    { label: "Spoken: net new (thousands)", expr: "(1-10/15)*1000", expect: 333, tol: 0.5 },
    { label: "Quiz proceeds", expr: "2*12", expect: 24 },
    { label: "Quiz buyback", expr: "24/16", expect: 1.5 },
    { label: "Quiz net new", expr: "2-24/16", expect: 0.5 }
  ]
});
// FILE-COMPLETE
