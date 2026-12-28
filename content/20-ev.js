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
    "Which is the best multiple: EV/EBITDA, EV/EBIT or P/E?"
  ],
  testing: "Whether you can tell which value goes with which profit by asking if interest has been taken off yet, show what breaks when they are mixed, and say when each multiple is useful.",
  prereq: ["ev-vs-equity", "ev-bridge", "acct-ebitda", "fnd-ladder"],
  learn: [
    { type: "p", html: "One house is for sale at C$600,000 and another at C$900,000. Which is the better deal? You can't say, because you don't know what you'd be getting. Now someone tells you the first is 1,000 square feet and the second is 2,250. Divide price by size: the first costs <span class=\"num\">C$600</span> a square foot, the second <span class=\"num\">C$400</span>. The house with the bigger price tag is the cheaper one for what it gives you." },
    { type: "p", html: "A <b>multiple</b> does the same thing for companies. You divide a value by something the company produces, such as sales or profit, in place of square feet. It answers: <i>how many dollars are buyers paying for each dollar of this?</i> Now you can compare a small company with a big one.<br><br>The catch is that a company has two values and several profits. Put the wrong two together and the answer means nothing. This page is about picking the right pair." },

    { type: "p", html: "<b>Step 1. The two values.</b> Northfield again, in C$ millions.<br><br><b>Equity value</b> is the price of all the shares: C$15 a share in the market × 20 million shares = <span class=\"num\">300</span>. It belongs to the shareholders only.<br><br><b>Enterprise value</b> (EV) is the price of the whole business, for everyone who put money into it, lenders included. Northfield owes 50 and has 40 in the bank, so 300 + 50 − 40 = <span class=\"num\">310</span>. The debt is added because whoever buys the business takes it on. The cash comes off because the buyer gets it.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.debt", "nf.mk.cash"] },
    { type: "p", html: "<b>Step 2. The several profits.</b> Start with what customers paid Northfield in 2025 and walk down. At each stop, notice who has been paid so far." },
    { type: "example", title: "Northfield 2025: who has been paid so far? (C$ millions)", lines: [
      { label: "<b>Revenue</b>: sales to customers. Nobody has been paid yet", math: "", result: "100" },
      { label: "Less the costs of running the place: making the products 30, selling and admin 25, research 15", math: "30 + 25 + 15", result: "−70" },
      { label: "<b>EBITDA</b>: what's left after suppliers and staff", math: "100 − 70", result: "30" },
      { label: "Less depreciation and amortization: this year's share of the cost of machines and licences bought earlier", math: "", result: "−5" },
      { label: "<b>EBIT</b>: operating profit", math: "30 − 5", result: "25" },
      { label: "Less interest: the lenders get paid", math: "50 of debt × 8%", result: "−4" },
      { label: "Less tax", math: "(25 − 4) × 25%", result: "−5.25" },
      { label: "<b>Net income</b>: what's left for the shareholders", math: "25 − 4 − 5.25", result: "15.75" }
    ], note: "The names are only a list of what hasn't been taken off yet. EBIT is earnings <i>before</i> interest and taxes. EBITDA is earnings <i>before</i> interest, taxes, depreciation and amortization." },
    { type: "p", html: "<b>Step 3. Ask one question about the profit you picked: has interest been taken off yet?</b><br><br><b>No?</b> Then the lenders are still waiting to be paid out of it. It has to feed lenders and shareholders both. Pair it with the value that belongs to both: <b>enterprise value</b>.<br><br><b>Yes?</b> Then the lenders have had theirs, and what's left is for shareholders only. Pair it with the shareholders' value: <b>equity value</b>." },
    { type: "table", caption: "The question, asked four times", head: ["Number", "Interest taken off?", "Who shares it", "Goes with"], rows: [
      ["Revenue", "No", "Everyone", "EV"],
      ["EBITDA", "No", "Everyone", "EV"],
      ["EBIT", "No", "Everyone", "EV"],
      ["Net income", "Yes", "Shareholders", "Equity value"]
    ], note: "Equity value ÷ net income has its own name: the <b>P/E</b>, or price-to-earnings multiple. \"Price\" is the share price, which is why nobody says \"equity value over net income\"." },
    { type: "p", html: "<b>Another way to see it.</b> Whatever cost you leave out of the bottom, the people it's paid to must be in the top. EBITDA leaves interest out, so the lenders' debt has to be in the value above it. Enterprise value has it, because we added the debt. Net income has already paid the lenders, so their debt stays out of the top too." },
    { type: "example", title: "Northfield's multiples", lines: [
      { label: "EV / EBITDA", math: "310 ÷ 30", result: "10.33x" },
      { label: "EV / EBIT", math: "310 ÷ 25", result: "12.40x" },
      { label: "EV / Revenue", math: "310 ÷ 100", result: "3.10x" },
      { label: "P/E, using the whole company", math: "300 ÷ 15.75", result: "19.05x" },
      { label: "Profit for one share, called <b>EPS</b> (earnings per share)", math: "15.75 ÷ 20M shares", result: "C$0.7875" },
      { label: "P/E, using one share: the same answer", math: "C$15 ÷ C$0.7875", result: "19.05x" }
    ], note: "Read \"10.33x\" as \"10.33 times\": buyers pay C$10.33 for each dollar of EBITDA." },

    { type: "why", title: "Why can't you mix them? Watch what happens", html: "Take two coffee roasters, A and B. Same machines, same customers. Each sells 40 of coffee a year and spends 30 on beans, staff and rent, so each makes 40 − 30 = 10 of EBITDA. To keep it simple, nothing wears out, so there's no depreciation. Suppose buyers would pay 100 for a business like this. (We're making that number up. It has to be the same for both, because the business is the same.)<br><br>There is one difference. A never borrowed. B borrowed 50 at 8% and handed the cash to its owners. Neither has any cash left.", noStrip: "its own made-up companies" },
    { type: "table", caption: "Two identical roasters, one with a loan", head: ["", "A: no debt", "B: owes 50"], rows: [
      ["EBITDA (40 − 30)", "10", "10"],
      ["Interest (8% of the debt)", "0", "−4"],
      ["Tax (25% of what's left)", "−2.5", "−1.5"],
      ["<b>Net income</b>", "<b>7.5</b>", "<b>4.5</b>"],
      ["Enterprise value", "100", "100"],
      ["Less debt", "0", "−50"],
      ["<b>Equity value</b>", "<b>100</b>", "<b>50</b>"]
    ] },
    { type: "table", caption: "Now divide, the right way and the wrong way", head: ["Multiple", "A", "B", "What it tells you"], rows: [
      ["EV / EBITDA", "10.0x", "10.0x", "Same business. Correct"],
      ["EV / Net income", "13.3x", "22.2x", "B looks far dearer. False"],
      ["Equity value / EBITDA", "10.0x", "5.0x", "B looks half price. False"],
      ["P/E", "13.3x", "11.1x", "A fair pair, but the loan shows"]
    ], note: "The two mixed-up multiples moved only because B has a loan. Nothing about its coffee changed." },
    { type: "p", html: "Look at the last row. P/E is a proper pair, and it still isn't the same for A and B. B's shareholders stand behind a lender, so they carry more risk and pay less for each dollar of profit. That's real. But it means a P/E mixes two things: how good the business is, and how it's funded. EV/EBITDA leaves the funding out. That's why bankers reach for it when they compare companies." },

    { type: "p", html: "<b>So which multiple is best?</b> None of them. Bankers look at several, because each one leaves something out. A buyer of a whole company usually starts with EV/EBITDA, since they take on the debt as well." },
    { type: "table", caption: "What each one is good for", head: ["Multiple", "Use it when", "What it hides"], rows: [
      ["EV / EBITDA", "You want to ignore debt and equipment costs. The usual starting point", "Machines wear out and have to be replaced"],
      ["EV / EBIT", "Equipment matters a lot, as in trucking", "New machines may cost more than the depreciation"],
      ["P/E", "You need a quick look, or it's a bank or insurer", "Debt, tax and depreciation are all mixed in"],
      ["EV / Revenue", "There's no profit yet", "Whether the sales make any money"]
    ], note: "EBIT takes off depreciation, which is this year's share of past spending on equipment. So EV/EBIT counts at least part of that cost." },
    { type: "why", title: "Why are banks and insurers different?", html: "For most companies, interest is the cost of funding the business. For a bank, interest <i>is</i> the business: it pays savers for their money and charges borrowers more for it. A profit \"before interest\" would leave out the very thing it sells. So you use net income, and net income goes with equity value." },
    { type: "p", html: "<b>What if the profit is negative?</b> A company losing money has no useful P/E. Bankers write <b>NM</b>, for \"not meaningful\", and look at another multiple." },
    { type: "p", html: "<b>What the answer does and doesn't prove.</b> Suppose companies like Northfield trade at 12x EBITDA, and Northfield is at 10.33x. Is it a bargain? Maybe. Treat a multiple like one witness in a trial: worth hearing, not enough for a verdict. Companies trade at different multiples for good reasons, and the most common one is how fast they're expected to grow.", lines: ["nf.mk.evebitda"] },

    { type: "quiz", q: ["Here's a number this page hasn't paired yet: <b>free cash flow</b>.", "It starts from net income and ends with the cash left after running the company and buying its equipment.", "Which value goes with it?"], options: ["Enterprise value, because it's a cash number, like EBITDA", "Equity value, because the interest has already been paid", "Either value, because cash belongs to everyone"], a: 1, why: "Ask the one question: has interest been taken off? It starts from net income, so yes. The lenders have been paid, so it pairs with equity value. (Being \"about cash\" doesn't matter. EBITDA goes with enterprise value because it comes before interest.)" },
    { type: "quiz", q: ["A company has revenue of 200. EBIT is 10% of revenue. Depreciation and amortization are 5% of revenue.", "It pays 8 of interest a year, at 8%. It earns 1 of interest a year on its cash, at 4%.", "Its equity value is 225.", "What is its EV/EBITDA?"], options: ["7.5x", "10.0x", "15.0x"], a: 1, why: "Work back from the interest. Debt: 8 ÷ 8% = 100. Cash: 1 ÷ 4% = 25. EV: 225 + 100 − 25 = 300. EBIT is 20, and adding back 10 of depreciation and amortization gives EBITDA of 30. So 300 ÷ 30 = 10.0x. (7.5x puts equity value over EBITDA, a mixed-up pair. 15.0x divides by EBIT and forgets to add the 10 back.)", noStrip: "its own made-up company" }
  ],
  skeleton: [
    "A multiple is like price per square foot: value divided by sales or profit.",
    "One question: has interest been taken off yet?",
    "No (revenue, EBITDA, EBIT): shared by everyone, so enterprise value. Yes (net income): shareholders only, so equity value, which is P/E.",
    "Mix them and two identical businesses look different just because one has a loan.",
    "No single best: EV/EBITDA to compare, EV/EBIT if equipment matters, P/E for banks, EV/Revenue with no profit."
  ],
  say: [
    "I ask one question about the number on the bottom: has interest been taken off yet?",
    "With revenue, EBITDA and EBIT, it hasn't. Lenders and shareholders both still have to be paid out of it, so it goes with enterprise value, which belongs to both. With net income, the lenders have already been paid. What's left is for shareholders only, so it goes with equity value, and that's the P/E.",
    "If you mix them, you get nonsense. Two identical businesses, one with a loan and one without, have the same EV to EBITDA, but very different EV to net income, purely because of the loan.",
    "In practice I'd look at more than one. EV to EBITDA is the usual start, EV to EBIT if equipment is a big cost, P/E for banks and insurers, and EV to revenue if there's no profit yet."
  ],
  followUps: [
    { ask: "Two otherwise identical companies: one trades at 15x earnings, the other at 10x. Which is cheaper?", say: "The one at 10x: you pay 10 dollars for each dollar of its earnings instead of 15. But it's only a hint. Before I'd act on it, I'd check they really have similar debt and growth, because both affect the P/E." },
    { ask: "EBITDA, EBIT or P/E: which multiple is best?", say: "There isn't one best. EBITDA ignores both debt and equipment spending, so it's good for comparing companies that differ on those. EBIT takes off depreciation, so it's better where equipment is a big part of the business. P/E is quick, but debt, tax and depreciation are all mixed into it. It matters most for banks and insurers." },
    { ask: "Anything to watch comparing a Canadian company's EV/EBITDA with US peers?", say: "Leases. Canadian public companies report under IFRS, where lease costs sit below EBITDA, as depreciation and interest. Under US GAAP, operating-lease rent is taken off before EBITDA, so the Canadian company's EBITDA looks higher for the same leases. The same rule fixes it: if the bottom leaves out the lease cost, the lease liabilities have to be in enterprise value. I'd put every company on the same basis before comparing." }
  ],
  traps: [
    "Pairing enterprise value with net income or EPS, or equity value with EBITDA.",
    "Quoting a P/E for a company with a loss. A negative multiple is not meaningful, so write NM.",
    "Calling a company cheap because its multiple is lower. It may be growing more slowly, or be riskier."
  ],
  terms: [
    { term: "Multiple", def: "A value divided by a profit or sales figure. It answers: how many dollars are buyers paying for each dollar of it? Like price per square foot for a house, it lets you compare companies of different sizes." },
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." },
    { term: "EBIT", def: "Operating profit after depreciation and amortization but before interest and tax. Still belongs to all funders." },
    { term: "Net income", def: "Profit left for shareholders after every cost, interest and tax." },
    { term: "EPS (earnings per share)", def: "Net income divided by shares. Answers: how much profit does one share earn?" },
    { term: "P/E", def: "Share price divided by EPS (or equity value divided by net income). How many dollars investors pay per dollar of shareholders' profit." },
    { term: "NM (not meaningful)", def: "What bankers write in place of a multiple when the profit is negative, because the division gives a number that tells you nothing." }
  ],
  checks: [
    { label: "First house per square foot", expr: "600000/1000", expect: 600 },
    { label: "Second house per square foot", expr: "900000/2250", expect: 400 },
    { label: "Northfield equity value", expr: "15*20", expect: 300 },
    { label: "Northfield enterprise value", expr: "300+50-40", expect: 310 },
    { label: "Northfield operating costs", expr: "30+25+15", expect: 70 },
    { label: "Northfield EBITDA", expr: "100-70", expect: 30 },
    { label: "Northfield EBIT", expr: "30-5", expect: 25 },
    { label: "Northfield interest", expr: "50*0.08", expect: 4 },
    { label: "Northfield tax", expr: "(25-4)*0.25", expect: 5.25 },
    { label: "Northfield net income", expr: "25-4-5.25", expect: 15.75 },
    { label: "Northfield EV/EBITDA", expr: "310/30", expect: 10.33 },
    { label: "Northfield EV/EBIT", expr: "310/25", expect: 12.4 },
    { label: "Northfield EV/Revenue", expr: "310/100", expect: 3.1 },
    { label: "Northfield P/E", expr: "300/15.75", expect: 19.05 },
    { label: "Northfield EPS", expr: "15.75/20", expect: 0.7875, tol: 0.00001 },
    { label: "Northfield P/E per share", expr: "15/0.7875", expect: 19.05 },
    { label: "Roasters' EBITDA", expr: "40-30", expect: 10 },
    { label: "B interest", expr: "50*0.08", expect: 4 },
    { label: "A tax", expr: "10*0.25", expect: 2.5 },
    { label: "B tax", expr: "(10-4)*0.25", expect: 1.5 },
    { label: "A net income", expr: "10-2.5", expect: 7.5 },
    { label: "B net income", expr: "10-4-1.5", expect: 4.5 },
    { label: "B equity value", expr: "100-50", expect: 50 },
    { label: "EV/EBITDA, both", expr: "100/10", expect: 10 },
    { label: "A EV/Net income", expr: "100/7.5", expect: 13.3, tol: 0.05 },
    { label: "B EV/Net income", expr: "100/4.5", expect: 22.2, tol: 0.05 },
    { label: "A equity value/EBITDA", expr: "100/10", expect: 10 },
    { label: "B equity value/EBITDA", expr: "50/10", expect: 5 },
    { label: "A P/E", expr: "100/7.5", expect: 13.3, tol: 0.05 },
    { label: "B P/E", expr: "50/4.5", expect: 11.1, tol: 0.05 },
    { label: "Quiz debt", expr: "8/0.08", expect: 100 },
    { label: "Quiz cash", expr: "1/0.04", expect: 25 },
    { label: "Quiz enterprise value", expr: "225+100-25", expect: 300 },
    { label: "Quiz EBIT", expr: "200*0.10", expect: 20 },
    { label: "Quiz depreciation and amortization", expr: "200*0.05", expect: 10 },
    { label: "Quiz EBITDA", expr: "20+10", expect: 30 },
    { label: "Quiz EV/EBITDA", expr: "300/30", expect: 10 },
    { label: "Quiz wrong: equity value over EBITDA", expr: "225/30", expect: 7.5 },
    { label: "Quiz wrong: EV over EBIT", expr: "300/20", expect: 15 }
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
    "What share count do you use for equity value?"
  ],
  testing: "Whether you know which shares don't exist yet but could, can follow the cash when an option is used, and can say why the company is assumed to buy shares back.",
  prereq: ["ev-vs-equity"],
  learn: [
    { type: "p", html: "Equity value is share price × number of shares. The price is easy: you look it up. The number of shares is harder, because a company often has shares that <b>don't exist yet but could</b>.<br><br>The shares that exist today are the <b>basic shares</b>. Northfield has 20 million. Add the ones that could turn up and you have the <b>diluted shares</b>.", lines: ["nf.mk.price", "nf.mk.shares"], hi: ["nf.mk.shares"] },
    { type: "why", title: "Why care about shares that don't exist?", html: "Because they make yours worth less. Say you buy 2 million of Northfield's 20 million shares and think you own 10% of it. If new shares turn up later, the company is cut into more pieces, and your 2 million are now less than 10%. So you want to count those shares before you decide what one share is worth.", lines: ["nf.mk.shares"] },

    { type: "p", html: "<b>Step 1. Where would new shares come from?</b> A few years ago Northfield's shares sold for C$10. It wanted to hire good people and keep them, without paying all of it in cash. So part of their pay was a promise: <i>any time in the next several years, you can buy a brand-new share from us for C$10, whatever the price is by then.</i><br><br>That promise is an <b>option</b>. The fixed C$10 is the <b>strike price</b>, also called the exercise price. It's usually set at the share price on the day the option is handed out. In total, Northfield's people hold options on 1 million shares.", lines: ["nf.mk.opts", "nf.mk.strike"] },
    { type: "why", title: "Why would a company pay people this way?", html: "It costs no cash today. And the option is only worth something if the share price rises above C$10, so the people holding it want what the owners want." },

    { type: "p", html: "<b>Step 2. Would they use them?</b> The share price is now C$15. An employee can pay C$10 and get a share worth C$15. That's C$5 ahead on every share, so yes. Using an option is called <b>exercising</b> it. An option that's worth using, because the share price is above the strike, is <b>in the money</b>.", lines: ["nf.mk.price", "nf.mk.strike"] },
    { type: "p", html: "<b>Step 3. Follow the cash.</b> The C$10 comes from the employee. (Many sell a few of the new shares the same day to cover it.) It goes to <b>Northfield</b>, not to another shareholder, because Northfield is the one creating the share.<br><br>If all 1 million options are exercised, two things happen: 1 million new shares exist, and 1 million × C$10 = <span class=\"num\">C$10 million</span> lands in Northfield's bank account.", lines: ["nf.mk.opts", "nf.mk.strike"] },
    { type: "why", title: "Why isn't the answer simply 21 million shares?", html: "Because the new shares weren't free. Northfield is C$10 million richer, and that cash belongs to all its owners. Count the 1 million new shares and forget the C$10 million, and you make things look worse for the owners than they are.<br><br>We need one number that covers both. So pretend Northfield takes the cash and immediately uses it to buy some of its own shares from people in the market. That's a <b>share buyback</b>, and shares the company buys back stop counting. The new shares push the count up, and the buyback pulls it part of the way down.", lines: ["nf.mk.shares", "nf.mk.opts"] },

    { type: "example", title: "Step 4. The sum (shares in millions)", lines: [
      { label: "New shares, if every option is exercised", math: "", result: "1.0" },
      { label: "Cash the employees pay Northfield", math: "1.0 × C$10 strike", result: "C$10M" },
      { label: "Shares that cash buys back at today's price", math: "C$10M ÷ C$15", result: "0.667" },
      { label: "Extra shares left over", math: "1.0 − 0.667", result: "0.333" },
      { label: "Diluted shares: the 20 that exist, plus the extra", math: "20 + 0.333", result: "20.33" }
    ], note: "Two different prices are used. The employees pay the C$10 strike, because that's their deal. Northfield pays C$15, because that's what a seller in the market wants." },
    { type: "p", html: "This is the <b>treasury stock method</b>. \"Treasury stock\" is the American name for shares a company has bought back from the market." },
    { type: "why", title: "Why assume a buyback? Would Northfield really do that?", html: "Probably not. It might buy a machine, or leave the cash in the bank. Nobody is predicting anything. It's a convention: if everyone makes the same assumption for every company, the share counts can be compared.<br><br>A buyback is the handy assumption because it turns cash into shares, and shares are what we're counting." },
    { type: "p", html: "<b>Another way to see it: how much is a gift?</b> The employees pay C$10 for something worth C$15. Two-thirds of each share is paid for, and one-third is a gift. Two-thirds of the new shares come back in the buyback, and one-third stay. In dollars, the gift is 1 million × C$5 = C$5 million, and C$5 million ÷ C$15 is the same <span class=\"num\">0.333 million</span> shares.<br><br>That gives you a way to check yourself in your head. If the strike is half the share price, about half the new shares come back.", lines: ["nf.mk.price", "nf.mk.opts", "nf.mk.strike"] },

    { type: "p", html: "<b>Step 5. What if the share price is different?</b> The options stay the same: 1 million, at a C$10 strike. Only the market price changes.", lines: ["nf.mk.opts", "nf.mk.strike"] },
    { type: "table", caption: "Northfield's 1M options at four share prices", head: ["Share price", "Bought back", "Extra shares", "Diluted"], rows: [
      ["C$8", "Nobody exercises", "0", "20M"],
      ["C$10", "10 ÷ 10 = 1M", "0", "20M"],
      ["C$15", "10 ÷ 15 = 0.667M", "0.333M", "20.33M"],
      ["C$30", "10 ÷ 30 = 0.333M", "0.667M", "20.67M"]
    ], note: "The higher the share price, the bigger the gift, and the more extra shares." },
    { type: "why", title: "Why does nobody exercise at C$8?", html: "Would you pay Northfield C$10 for a share you can buy in the market for C$8? No. These options are <b>out of the money</b>, and you leave them out of the count. They don't disappear, though. If the price climbs back above C$10, they count again.<br><br>So always check the strike against the price first. If you run the sum anyway, C$10 million ÷ C$8 buys back 1.25 million shares, more than the 1 million created. The count would go down, which makes no sense.", lines: ["nf.mk.opts", "nf.mk.strike"] },
    { type: "p", html: "The table also shows why you shouldn't just copy the diluted share count printed in a company's annual report. That one was worked out at an older price. If the price has moved, so has the count. Take the list of options from the report and redo the sum at today's price." },

    { type: "example", title: "Step 6. What it does to Northfield's value", lines: [
      { label: "Basic equity value: only shares that exist", math: "20M × C$15", result: "C$300M" },
      { label: "<b>Diluted equity value</b>: options counted", math: "20.333M × C$15", result: "C$305M" },
      { label: "Your 2 million shares, which looked like 10%", math: "2 ÷ 20.333", result: "9.84%" }
    ], note: "The extra C$5M is the gift to the option holders. Enterprise value starts from equity value, so it goes up by the same C$5M. Other pages use the round C$300M to keep the sums simple." },
    { type: "p", html: "<b>Does the pretend buyback cheat?</b> Check it without one. Take the C$305 million and add the C$10 million of cash the employees paid in: C$315 million. Now spread that over all 21 million shares, with nothing bought back: 315 ÷ 21 = <span class=\"num\">C$15</span> a share. That's the price we started with, so the buyback is only a shortcut.", noStrip: "restates its figures" },

    { type: "table", caption: "Other shares that could turn up", head: ["What", "Who holds it", "How to count it"], rows: [
      ["Options", "Employees", "Treasury stock method"],
      ["Warrants: the same right as an option", "Investors, mostly", "Treasury stock method"],
      ["Restricted share units (RSUs): shares promised to staff who stay long enough", "Employees", "Add them all. Nobody pays a strike, so there's no cash to buy anything back"],
      ["Convertible debt: a loan the lender can swap for shares", "Lenders", "Its own method, on its own page"]
    ], note: "Options and warrants come in batches with different strikes. Test and count each batch by itself." },
    { type: "quiz", q: ["A company has 50 million shares, and the share price is C$16.", "Employees hold 2 million options at a C$12 strike and 1 million at a C$20 strike.", "How many diluted shares are there?"], options: ["50.25 million", "50.5 million", "52 million", "53 million"], a: 1, why: "Test each batch first. The C$20 options are out of the money, so ignore them. The other batch brings in 2 × 12 = C$24 million, which buys back 24 ÷ 16 = 1.5 million shares. That leaves 0.5 million extra, so 50.5 million. (52 forgets the buyback. 53 adds every option there is. 50.25 runs the sum on the C$20 batch too, which wrongly takes 0.25 million off.)", noStrip: "its own made-up company" }
  ],
  skeleton: [
    "Basic shares exist today. Diluted shares add the ones that could turn up, because they shrink everyone's slice.",
    "Only count options with a strike below the share price. Nobody uses the others.",
    "Assume they're exercised: new shares appear, and the company receives the strike price in cash.",
    "Assume that cash buys back shares at today's price. Add only what's left over.",
    "Northfield: 1M at C$10, price C$15. C$10M buys back 0.667M, so add 0.333M: 20.33M."
  ],
  say: [
    "I start with basic shares, the ones that exist today, and add the ones that could turn up, because they'd shrink everyone's slice. For options and warrants I use the treasury stock method.",
    "First I check the strike against the share price. If the strike is higher, nobody would exercise, so I ignore them. If it's lower, I assume they all exercise and pay the company the strike. Then I assume the company uses that cash to buy back shares at today's price, and I add only the difference.",
    "Say there are 20 million shares at 15 dollars, and 1 million options at 10. Exercising brings in 10 million dollars, which buys back about 667,000 shares. So I add about 333,000, and get 20.33 million diluted shares.",
    "The company may never do that buyback. It's just a standard way to count the cash that came in."
  ],
  followUps: [
    { ask: "Why assume the company buys back shares?", say: "Because the option holders pay cash into the company, and that cash belongs to all the shareholders. If I only added the new shares, I'd ignore it. Assuming a buyback turns the cash into shares, so I count only the part that was really given away. It's a convention, not a forecast." },
    { ask: "What about out-of-the-money options?", say: "I leave them out. Nobody pays the company 20 dollars for a share that costs 15 in the market. I'd keep an eye on them, though, because if the share price rises above the strike, they start to count." },
    { ask: "Do warrants work the same way?", say: "Yes, same method, one batch at a time at each strike. The main difference is who holds them: investors, not employees. They matter a lot for smaller Canadian companies, which often raise money by selling a share and a warrant together as a unit, and may give their dealer warrants as part of the fee." }
  ],
  traps: [
    "Forgetting to compare the strike with the share price first. Out-of-the-money options add nothing.",
    "Buying back at the strike in place of today's price. 10 ÷ 10 would bring back every new share and show no dilution at all.",
    "Averaging the strikes of different batches. One million at C$10 and one million at C$20 average C$15, which shows no dilution at a C$15 price. Counted separately, the first batch adds 0.333 million."
  ],
  terms: [
    { term: "Basic shares", def: "The shares that exist today." },
    { term: "Diluted shares", def: "Basic shares plus the extra shares that options, warrants and similar promises would create at today's price. The count to use for equity value." },
    { term: "Option", def: "The right to buy one new share from the company at a fixed price. Usually given to employees as pay." },
    { term: "Strike price", def: "The fixed price an option or warrant holder pays the company for each share. Also called the exercise price." },
    { term: "Exercise", def: "To use an option or warrant: pay the strike price and receive the share." },
    { term: "In the money", def: "When the share price is above the strike, so the option is worth using. Out of the money is the opposite." },
    { term: "Warrant", def: "The right to buy a new share from the company at a fixed price before a set date. Like an option, but usually sold to investors (often in a package with a share, called a unit) or given to dealers as part of their fee." },
    { term: "Restricted share unit (RSU)", def: "A promise to give an employee a share once a condition is met, usually staying for a set time. There's no strike price to pay." },
    { term: "Treasury stock method", def: "Counts the extra shares from options and warrants: assume the ones worth using are exercised, and the cash received buys back shares at today's price. Only the difference is added." }
  ],
  checks: [
    { label: "A 2 million stake on basic shares", expr: "2/20*100", expect: 10 },
    { label: "Gain per option", expr: "15-10", expect: 5 },
    { label: "Count without a buyback", expr: "20+1", expect: 21 },
    { label: "Cash from exercise", expr: "1*10", expect: 10 },
    { label: "Shares bought back", expr: "10/15", expect: 0.667 },
    { label: "Extra shares", expr: "1-10/15", expect: 0.333 },
    { label: "Diluted shares", expr: "20+1-10/15", expect: 20.33 },
    { label: "Diluted shares (3 decimals)", expr: "20+1-10/15", expect: 20.333 },
    { label: "Part of each share paid for", expr: "10/15", expect: 0.667 },
    { label: "Gift in dollars", expr: "1*5", expect: 5 },
    { label: "Gift in shares", expr: "5/15", expect: 0.333 },
    { label: "At C$10: bought back", expr: "10/10", expect: 1 },
    { label: "At C$10: extra shares", expr: "1-10/10", expect: 0 },
    { label: "At C$30: bought back", expr: "10/30", expect: 0.333 },
    { label: "At C$30: extra shares", expr: "1-10/30", expect: 0.667 },
    { label: "At C$30: diluted", expr: "20+1-10/30", expect: 20.67 },
    { label: "At C$8: the nonsense buyback", expr: "10/8", expect: 1.25 },
    { label: "Basic equity value", expr: "20*15", expect: 300 },
    { label: "Diluted equity value", expr: "(20+1-10/15)*15", expect: 305 },
    { label: "Extra equity value", expr: "305-300", expect: 5 },
    { label: "The 2 million stake on diluted shares", expr: "2/(20+1-10/15)*100", expect: 9.84 },
    { label: "No buyback: value with the cash paid in", expr: "305+10", expect: 315 },
    { label: "No buyback: price per share", expr: "315/21", expect: 15 },
    { label: "Spoken: bought back", expr: "10/15*1000000", expect: 667000, tol: 500 },
    { label: "Spoken: extra", expr: "(1-10/15)*1000000", expect: 333000, tol: 500 },
    { label: "Quiz cash", expr: "2*12", expect: 24 },
    { label: "Quiz bought back", expr: "24/16", expect: 1.5 },
    { label: "Quiz extra", expr: "2-1.5", expect: 0.5 },
    { label: "Quiz diluted", expr: "50+0.5", expect: 50.5 },
    { label: "Quiz wrong: no buyback", expr: "50+2", expect: 52 },
    { label: "Quiz wrong: every option", expr: "50+2+1", expect: 53 },
    { label: "Quiz wrong: C$20 batch run through the sum", expr: "1-20/16", expect: -0.25 },
    { label: "Quiz wrong: resulting count", expr: "50+0.5+(1-20/16)", expect: 50.25 },
    { label: "Trap: average strike", expr: "(10+20)/2", expect: 15 },
    { label: "Trap: averaged batches show no dilution", expr: "2-2*15/15", expect: 0 }
  ]
});
// FILE-COMPLETE
