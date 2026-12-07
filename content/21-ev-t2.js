// Enterprise value, Tier 2 (likely): five questions, orders 240 to 260.
// ev-negative, ev-nci-preferred, ev-raise-debt, ev-converts, ev-multiple-differences.
// These pages lean on the Tier 1 pages (ev-vs-equity, ev-bridge, ev-multiples-match, ev-diluted-shares)
// and reuse Northfield Co. (C$ millions): equity value 300, debt 50, cash 40, enterprise value 310, EBITDA 30.
// Every computed number on a page is repeated in that page's `checks`.

IBP.q({
  id: "ev-negative",
  topic: "ev",
  tier: 2,
  order: 240,
  ask: "Can enterprise value be negative? Can equity value?",
  alsoAsked: [
    "What does it mean when a company trades below its cash?",
    "Can shareholders' equity be negative?"
  ],
  testing: "Whether you can run the bridge to a negative number and explain what it means, and whether you separate market equity value from book equity.",
  prereq: ["ev-bridge"],
  learn: [
    { type: "p", html: "Enterprise value = equity value + debt − cash. If the cash is bigger than equity value plus debt, the answer is below zero. You see it in tiny companies sitting on a pile of cash (say, one that just sold its main business), and in distressed ones the market has given up on." },
    { type: "example", title: "A small cash-rich company (C$ millions)", lines: [
      { label: "Equity value", math: "C$0.50 × 100M shares", result: "50" },
      { label: "+ Debt", math: "none", result: "0" },
      { label: "− Cash", math: "50 + 0 − 80", result: "−30" }
    ], note: "Enterprise value is −30. The market is pricing the shares below the cash in the bank." },
    { type: "why", title: "Why would the market value a business below zero?", html: "Because it doesn't believe all of that cash will reach shareholders. It may expect the cash to be burned on losses or spent on a project it doubts. There may be claims that aren't on the balance sheet yet, such as a lawsuit or the cost of shutting operations. Or the cash may be hard to get out, for example held abroad. A negative enterprise value says: the operations are worth less than nothing." },
    { type: "p", html: "<b>Equity value cannot be negative.</b> It is share price × shares, and a share price can't fall below zero, because shareholders have <b>limited liability</b>: they can lose what they paid for the shares, but nobody can make them pay the company's debts." },
    { type: "why", title: "Why can book equity go negative when market equity can't?", html: "Book equity is just assets minus liabilities on the balance sheet, an accounting record. Years of losses, or a big dividend or buyback paid for with borrowed money, can push liabilities above assets: assets 100 and liabilities 120 give book equity of −20. The shares can still trade at a positive price if investors expect future profits. Market value looks forward; book value looks back." },
    { type: "quiz", q: "Equity value 40, debt 10, cash 70. Enterprise value?", options: ["120", "−20", "20"], a: 1, why: "40 + 10 − 70 = −20. Cash is more than the shares and the debt together." }
  ],
  skeleton: [
    "EV can be negative: when cash is more than equity value plus debt.",
    "Example: shares worth 50, no debt, 80 of cash: EV of −30.",
    "Seen in tiny cash-rich or distressed companies; the market expects the cash to be burned or doubts it reaches shareholders.",
    "Market equity value can't be negative: limited liability, the price floor is zero.",
    "Book equity can be negative: liabilities above assets."
  ],
  say: [
    "Enterprise value can be negative, yes. It happens when a company's cash is more than its market value plus its debt. Say the shares are worth C$50 million, there's no debt and there's C$80 million in the bank: enterprise value is minus 30. You see it in tiny cash-rich companies or distressed ones, where the market expects the cash to be burned or doubts it will ever reach shareholders. It's effectively valuing the operations below zero.",
    "Equity value, meaning market cap, can't be negative: a share price can't go below zero, because shareholders can't lose more than they put in. Book equity on the balance sheet can be negative, though, if liabilities exceed assets, for example after years of losses or a big debt-funded payout."
  ],
  followUps: [
    { ask: "What multiple would you use if enterprise value is negative?", say: "EV multiples stop meaning anything, so I'd call them not meaningful. I'd look at equity value against cash per share and at how fast the company is burning cash, and value the remaining business separately if there is one." },
    { ask: "Is a company trading below its cash a bargain?", say: "Not automatically. It depends on how fast the cash is being spent, whether there are claims I can't see, and whether management will ever return it. If the burn is slow and the cash can realistically be paid out to shareholders, it can be." }
  ],
  traps: [
    "Saying equity value can be negative: market equity value can't; only book equity can.",
    "Calling a negative enterprise value an error: it is a real market signal."
  ],
  terms: [
    { term: "Negative enterprise value", def: "When cash is larger than equity value plus debt. The market is valuing the operations below zero, usually because it expects the cash to be spent or not returned." },
    { term: "Limited liability", def: "Shareholders can lose what they paid for their shares, but no more. It is why a share price can't go below zero." },
    { term: "Book equity", def: "The equity line on the balance sheet: assets minus liabilities, which equals what owners put in plus profits kept. Can be negative after losses or debt-funded payouts." }
  ],
  checks: [
    { label: "Equity value", expr: "0.5*100", expect: 50 },
    { label: "Negative EV", expr: "50+0-80", expect: -30 },
    { label: "Negative book equity", expr: "100-120", expect: -20 },
    { label: "Quiz EV", expr: "40+10-70", expect: -20 }
  ]
});

IBP.q({
  id: "ev-nci-preferred",
  topic: "ev",
  tier: 2,
  order: 245,
  ask: "Why add non-controlling interest and preferred shares to enterprise value?",
  alsoAsked: [
    "Why do you add minority interest to enterprise value?",
    "What do you do with an investment in a company you don't control?"
  ],
  testing: "Whether you understand the consistency logic (the EBITDA you divide by includes all of a controlled subsidiary) and why preferred shares behave like debt.",
  prereq: ["ev-bridge", "ev-multiples-match"],
  learn: [
    { type: "p", html: "Start with how accounting treats a subsidiary. If a company <b>controls</b> another (usually by owning more than half), it <b>consolidates</b> it: its statements include 100% of the subsidiary's revenue, EBITDA, assets and debt, even if it owns only 80%. The 20% held by outsiders is the <b>non-controlling interest</b> (minority interest). Under IFRS it is shown inside equity, but separately from the parent's shareholders." },
    { type: "example", title: "Suppose Northfield owned 80% of a subsidiary (C$ millions)", lines: [
      { label: "Subsidiary: EBITDA 5, worth 10x", math: "5 × 10", result: "50" },
      { label: "Consolidated EBITDA (all 100% counted)", math: "30 + 5", result: "35" },
      { label: "Northfield equity value (owns 80%)", math: "300 + 0.8 × 50", result: "340" },
      { label: "EV without the outsiders' stake", math: "340 + 50 − 40", result: "350" },
      { label: "EV / EBITDA, wrong", math: "350 ÷ 35", result: "10.0x" },
      { label: "+ Non-controlling interest", math: "0.2 × 50", result: "10" },
      { label: "EV / EBITDA, right", math: "360 ÷ 35", result: "10.29x" }
    ], note: "Check: Northfield's own business (310) plus the whole subsidiary (50) is 360. Without the outsiders' 10 the multiple is understated.", refs: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev", "nf.mk.ebitda"], hi: ["nf.mk.ev", "nf.mk.ebitda"] },
    { type: "why", title: "Why add non-controlling interest?", html: "Consistency. The bottom of EV/EBITDA includes 100% of the subsidiary's profit, but the share price only reflects the 80% the company owns. To match, the top must include the outsiders' 20% too. In practice it is often taken at its balance-sheet value, because the outsiders' stake rarely has a market price." },
    { type: "why", title: "Why add preferred shares?", html: "<b>Preferred shares</b> are paid before ordinary shareholders, usually with a fixed dividend, and are often redeemed at a set amount. That is how debt behaves. Their dividends are paid out of the same profits EBITDA measures, so preferred holders share in it, and a buyer of the whole company has to pay them out. So they are added, like debt." },
    { type: "p", html: "The mirror image: a stake in a company you <b>don't</b> control (an <b>associate</b>, often 20% to 50% owned) is <b>subtracted</b>. It is accounted for with the <b>equity method</b>: you report only your share of its profit, as one line that usually sits below EBITDA. So its value is in your share price, but its EBITDA is not in yours." },
    { type: "quiz", q: "A company owns 70% of a subsidiary and consolidates it. What do you do with the outsiders' 30%?", options: ["Add it to enterprise value", "Subtract it", "Ignore it"], a: 0, why: "Consolidated EBITDA includes 100% of the subsidiary, so enterprise value must include the 30% the company doesn't own." }
  ],
  skeleton: [
    "Consistency: top and bottom of the multiple must cover the same businesses.",
    "Control means consolidating 100% of the subsidiary's EBITDA, even if you own 80%.",
    "The share price reflects only 80%, so add the outsiders' 20%: non-controlling interest.",
    "Preferred shares rank ahead of common with a fixed dividend: debt-like, so added.",
    "Mirror: unconsolidated stakes are subtracted."
  ],
  say: [
    "It's about consistency between the top and bottom of the multiple. If a company controls a subsidiary, say it owns 80%, accounting rules make it report 100% of that subsidiary's revenue and EBITDA. But its share price only reflects the 80% it owns. So if I divide enterprise value by consolidated EBITDA, the bottom includes profit that belongs to outside owners, and the top has to include their 20% as well. That's non-controlling interest, and it's added.",
    "Preferred shares are added because they rank ahead of common shareholders, usually with a fixed dividend, so they behave like debt: a buyer of the whole company has to pay them out, and they're paid from the same profits.",
    "The mirror image is a stake you don't consolidate: you subtract it, because its profit isn't in your EBITDA."
  ],
  followUps: [
    { ask: "Why not subtract non-controlling interest, since it isn't yours?", say: "Because it's a claim on profits that are in my EBITDA, not an asset I own. Like debt, it's someone else's share of the business I'm measuring, so it's added." },
    { ask: "What about a 30% stake you don't consolidate?", say: "Subtract its value. It's in the share price, but none of its EBITDA is in mine, so leaving it in would overstate the multiple." }
  ],
  traps: [
    "Subtracting non-controlling interest.",
    "Forgetting the matching logic and saying \"because it's in equity\": the reason is that consolidated EBITDA includes 100% of the subsidiary."
  ],
  terms: [
    { term: "Consolidation", def: "When a company controls another, it reports 100% of that company's revenue, profit, assets and debts in its own statements, even if it owns less than 100%." },
    { term: "Non-controlling interest", def: "When a company owns more than half of another company (a subsidiary), it reports all of that company's results; non-controlling interest is the slice outside owners hold. Also called minority interest. Added to enterprise value." },
    { term: "Preferred shares", def: "Shares paid before ordinary shareholders, usually with a fixed yearly payout (dividend). Debt-like, so added to enterprise value." },
    { term: "Equity-method investment", def: "A stake in a company you influence but don't control (often 20% to 50%). Only your share of its profit is reported, usually outside EBITDA, so its value is subtracted from enterprise value." }
  ],
  checks: [
    { label: "Subsidiary value", expr: "5*10", expect: 50 },
    { label: "Consolidated EBITDA", expr: "30+5", expect: 35 },
    { label: "Equity value incl. 80% stake", expr: "300+0.8*50", expect: 340 },
    { label: "EV without NCI", expr: "340+50-40", expect: 350 },
    { label: "Wrong multiple", expr: "350/35", expect: 10 },
    { label: "Non-controlling interest", expr: "0.2*50", expect: 10 },
    { label: "EV with NCI", expr: "350+10", expect: 360 },
    { label: "Right multiple", expr: "360/35", expect: 10.29 },
    { label: "Business values add up", expr: "310+50", expect: 360 }
  ]
});

IBP.q({
  id: "ev-raise-debt",
  topic: "ev",
  tier: 2,
  order: 250,
  ask: "A company raises $100 of debt, or issues $100 of shares. What happens to enterprise value?",
  alsoAsked: [
    "Does borrowing money change enterprise value?",
    "What happens to equity value and enterprise value if a company pays a $100 dividend?",
    "What if the company spends the $100 on equipment?"
  ],
  testing: "Whether you can run the bridge through a financing event and explain that enterprise value measures the operations, which idle cash doesn't change.",
  prereq: ["ev-bridge"],
  learn: [
    { type: "example", title: "Case 1: borrow $100 and keep it as cash", lines: [
      { label: "Equity value", math: "shareholders gain 100 cash but owe 100 more", result: "+0" },
      { label: "Debt", math: "added in the bridge", result: "+100" },
      { label: "Cash", math: "subtracted in the bridge", result: "+100" },
      { label: "Enterprise value", math: "0 + 100 − 100", result: "+0" }
    ], note: "Northfield borrowing C$20M: debt 50 + 20 = 70 and cash 40 + 20 = 60, so 300 + 70 − 60 = 310, unchanged.", refs: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev"], hi: ["nf.mk.debt", "nf.mk.cash"] },
    { type: "example", title: "Case 2: sell $100 of new shares at the market price", lines: [
      { label: "Equity value", math: "more shares at the same price", result: "+100" },
      { label: "Debt", math: "unchanged", result: "+0" },
      { label: "Cash", math: "subtracted in the bridge", result: "+100" },
      { label: "Enterprise value", math: "100 + 0 − 100", result: "+0" }
    ], note: "Northfield selling 2M shares at C$15 raises C$30M, so cash goes from 40 to 70: equity value 22 × 15 = 330; 330 + 50 − 70 = 310, unchanged.", refs: ["nf.mk.price", "nf.mk.shares", "nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev"], hi: ["nf.mk.eqv", "nf.mk.cash"] },
    { type: "why", title: "Why doesn't enterprise value move?", html: "Enterprise value measures the operating business: what the operations can earn. Cash sitting in the bank doesn't change that. Raising money only changes <b>who</b> has a claim (lenders or new shareholders) and how much spare cash there is, and the new claim is exactly offset by the new cash. Interviews assume the market price doesn't react; in reality tax savings on interest or extra risk can move it a little." },
    { type: "tool", id: "evbridge", preset: "borrow", caption: "Northfield borrows and keeps the cash: debt and cash rise together, enterprise value stays put." },
    { type: "tool", id: "evbridge", preset: "raise", caption: "Northfield sells new shares: equity value and cash rise together, enterprise value stays put." },
    { type: "steps", title: "The variations interviewers chain on", steps: [
      { title: "Pay a $100 dividend", html: "Cash of 100 leaves the company, so equity value falls 100 and cash falls 100. Enterprise value change: −100 + 0 − (−100) = 0. A share buyback (the company buying its own shares back) works the same way." },
      { title: "Repay $100 of debt with cash", html: "Debt −100 and cash −100: enterprise value unchanged, equity value unchanged." },
      { title: "Spend the $100 on equipment", html: "Cash −100, so enterprise value <b>rises</b> 100: the cash has become part of the operations. Equity value is unchanged at the moment of purchase, because one asset was swapped for another." }
    ] },
    { type: "quiz", q: "Northfield borrows C$20M and keeps it in the bank. What happens to enterprise value?", options: ["Up 20", "Down 20", "No change"], a: 2, why: "Debt +20 is added and cash +20 is subtracted, so they cancel. Funding changed; the business didn't." }
  ],
  skeleton: [
    "Rule: cash that just sits on the balance sheet doesn't change enterprise value.",
    "Debt: debt +100, cash +100, they cancel; equity value unchanged too.",
    "Shares: equity value +100, cash +100, they cancel.",
    "Why: EV measures the operations; raising money only changes who has a claim.",
    "EV moves only when the cash is spent on something operating."
  ],
  say: [
    "In both cases, as long as the money just sits on the balance sheet as cash, enterprise value doesn't change.",
    "If the company borrows $100, debt goes up 100 and cash goes up 100, and since the bridge adds debt and subtracts cash, they cancel. Equity value doesn't change either: shareholders have 100 more cash but owe 100 more. If it issues $100 of shares, equity value goes up 100, because there are more shares at the same price, but cash also goes up 100, so enterprise value is flat again.",
    "The reason underneath is that enterprise value measures the operating business, and putting cash in the bank doesn't change what the operations can earn. It only changes who has a claim on them. Enterprise value would change once the cash is spent on something operating, like equipment."
  ],
  followUps: [
    { ask: "What if it pays a $100 dividend?", say: "Cash falls 100 and goes to shareholders, so equity value falls 100. Enterprise value doesn't change, because the cash that left was subtracted anyway: the business is the same." },
    { ask: "What if it uses the $100 to buy equipment?", say: "Then enterprise value goes up 100, because cash, which is subtracted, has turned into an operating asset. Equity value doesn't change at that moment; it's just one asset swapped for another." }
  ],
  traps: [
    "Saying enterprise value rises when the company borrows: the new cash offsets the new debt.",
    "Saying equity value falls when the company borrows: the shareholders also got the cash."
  ],
  terms: [
    { term: "Share issuance", def: "Selling new shares to raise money. Raises equity value and cash by the same amount." },
    { term: "Dividend", def: "Cash paid out to shareholders. Lowers cash and equity value by the same amount; enterprise value doesn't change." }
  ],
  checks: [
    { label: "Case 1 EV change", expr: "0+100-100", expect: 0 },
    { label: "Case 2 EV change", expr: "100+0-100", expect: 0 },
    { label: "Northfield after borrowing 20: debt", expr: "50+20", expect: 70 },
    { label: "Northfield after borrowing 20: cash", expr: "40+20", expect: 60 },
    { label: "Northfield after borrowing 20: EV", expr: "300+70-60", expect: 310 },
    { label: "New shares for C$30M at C$15", expr: "30/15", expect: 2 },
    { label: "Equity value after raise", expr: "(20+2)*15", expect: 330 },
    { label: "Cash after raise", expr: "40+30", expect: 70 },
    { label: "EV after raise", expr: "330+50-70", expect: 310 },
    { label: "Dividend EV change", expr: "-100+0-(-100)", expect: 0 },
    { label: "Repay debt with cash: EV change", expr: "0+(-100)-(-100)", expect: 0 },
    { label: "Buy equipment with cash: EV change", expr: "0+0-(-100)", expect: 100 }
  ]
});

IBP.q({
  id: "ev-converts",
  topic: "ev",
  tier: 2,
  order: 255,
  ask: "How do convertible debentures and warrants enter the diluted share count?",
  alsoAsked: [
    "Is a convertible debt or equity in the enterprise value bridge?",
    "What is the if-converted method?"
  ],
  testing: "Whether you know warrants use the treasury stock method and convertibles the if-converted method, why they differ, and how a convertible moves between debt and shares in the bridge.",
  prereq: ["ev-diluted-shares", "ev-bridge"],
  learn: [
    { type: "p", html: "A <b>warrant</b> is the right to buy a new share at a fixed price, like an option; small Canadian companies often sell them in units with shares. A <b>convertible debenture</b> is a loan that pays interest, which the holder can swap for shares at a fixed <b>conversion price</b>. (A <b>debenture</b> is a company bond; in Canada convertible debentures are usually unsecured, meaning no specific assets back them, so holders are repaid after secured lenders.)" },
    { type: "why", title: "Why two different methods?", html: "Follow the cash. A warrant holder <b>pays</b> the strike price to get the share, so cash comes in and the treasury stock method nets it off with an assumed buyback. A convertible holder pays nothing: they hand back the loan instead. There is no cash to buy anything back with, so you count <b>all</b> the shares and the debt disappears. That is the <b>if-converted method</b>." },
    { type: "example", title: "Warrants: treasury stock method (millions)", lines: [
      { label: "10M warrants, strike C$0.60, price C$0.80", math: "10 × 0.60", result: "C$6.0M in" },
      { label: "Shares bought back", math: "6.0 ÷ 0.80", result: "7.5" },
      { label: "Net new shares", math: "10 − 7.5", result: "2.5" }
    ] },
    { type: "example", title: "Convertible: if-converted method (millions)", lines: [
      { label: "C$5M face, conversion price C$0.50", math: "5 ÷ 0.50", result: "10 shares" },
      { label: "Price C$0.80, above C$0.50: in the money", math: "add all 10, remove C$5M from debt", result: "+10" },
      { label: "Price C$0.40, below C$0.50: out of the money", math: "no shares, keep C$5M as debt", result: "+0" }
    ] },
    { type: "example", title: "Put together: 50M basic shares at C$0.80", lines: [
      { label: "Diluted shares", math: "50 + 2.5 + 10", result: "62.5" },
      { label: "Diluted equity value", math: "62.5 × 0.80", result: "C$50.0M" }
    ], note: "The C$5M convertible is now counted as shares, so it is left out of debt in the bridge." },
    { type: "why", title: "Why take the convertible out of debt when it's in the money?", html: "Otherwise you count the same claim twice: once as shares inside equity value and again as debt. It is either a loan or shares, never both." },
    { type: "quiz", q: "C$10M convertible, conversion price C$2.00, share price C$3.00. What do you do?", options: ["Add 5M shares and remove C$10M from debt", "Add 1.67M net shares using a buyback", "Add 5M shares and keep the C$10M debt"], a: 0, why: "In the money: 10 ÷ 2 = 5M shares under the if-converted method, and the debt goes away. No cash comes in, so there is no buyback." }
  ],
  skeleton: [
    "Warrants: treasury stock method, because the holder pays cash in.",
    "Example: 10M at C$0.60, price C$0.80: C$6M buys back 7.5M, net 2.5M.",
    "Convertibles: if-converted, because no cash comes in; the loan is swapped.",
    "In the money: add face ÷ conversion price in shares, remove it from debt; out of the money: keep as debt.",
    "Example: C$5M at C$0.50 is 10M shares."
  ],
  say: [
    "Warrants use the treasury stock method, just like options. If they're in the money, you assume they're exercised, the company receives the exercise price and buys back shares at today's price, and you add only the net new shares. So 10 million warrants at 60 cents with the stock at 80 cents bring in C$6 million, which buys back 7.5 million shares, so 2.5 million net.",
    "Convertible debentures use the if-converted method, because no cash comes in: the holder swaps the loan for shares. If the share price is above the conversion price, you add all the shares, face value divided by conversion price, and take the debenture out of debt so it isn't counted twice. C$5 million converting at 50 cents is 10 million shares. If it's out of the money, it stays in debt."
  ],
  followUps: [
    { ask: "What happens to diluted earnings per share with a convertible?", say: "If it converts, the company stops paying its interest, so you add back the after-tax interest to net income as well as adding the shares. Then you only count it if it actually lowers earnings per share." },
    { ask: "How is a convertible shown on the balance sheet under IFRS?", say: "Usually split in two: a liability for the loan part and an equity piece for the conversion option. If the conversion terms aren't fixed, say the share count can change, the option is instead treated as a derivative liability. For the enterprise value bridge I'd still think about it as a whole: debt at the full face amount owed if it's out of the money, not the smaller liability figure on the balance sheet, and shares if it's in." }
  ],
  traps: [
    "Using the treasury stock method for a convertible: no cash comes in, so there's nothing to buy back.",
    "Counting an in-the-money convertible as both shares and debt."
  ],
  terms: [
    { term: "Convertible debenture", def: "A loan paying interest that the lender can swap for shares at a fixed conversion price. Common for smaller Canadian companies." },
    { term: "Conversion price", def: "The share price at which a convertible swaps into shares. Shares received = face value ÷ conversion price." },
    { term: "If-converted method", def: "For in-the-money convertibles: add all the shares they would become and remove the loan from debt. No buyback, because no cash comes in." },
    { term: "Unit", def: "A package sold in a financing, usually one share plus a warrant or part of one." }
  ],
  checks: [
    { label: "Warrant proceeds", expr: "10*0.60", expect: 6 },
    { label: "Warrant buyback", expr: "6/0.80", expect: 7.5 },
    { label: "Warrant net new", expr: "10-6/0.80", expect: 2.5 },
    { label: "Convertible shares", expr: "5/0.50", expect: 10 },
    { label: "Diluted shares", expr: "50+2.5+10", expect: 62.5 },
    { label: "Diluted equity value", expr: "62.5*0.80", expect: 50 },
    { label: "Quiz convertible shares", expr: "10/2", expect: 5 },
    { label: "Quiz wrong buyback answer", expr: "5-10/3", expect: 1.67 }
  ]
});

IBP.q({
  id: "ev-multiple-differences",
  topic: "ev",
  tier: 2,
  order: 260,
  ask: "Two companies have the same EBITDA but different multiples. Why?",
  alsoAsked: [
    "Why does one company trade at 8x EBITDA and its competitor at 12x?",
    "What drives a company's valuation multiple?"
  ],
  testing: "Whether you see a multiple as shorthand for future cash flows and can name the drivers: growth, margins and quality, risk, capital intensity, size and liquidity.",
  prereq: ["ev-multiples-match"],
  learn: [
    { type: "p", html: "A multiple is a shortcut for a bigger question: what are all the company's <b>future</b> cash flows worth today? If C$1 a year arrives forever and investors want a 10% return a year (their <b>required return</b>: higher when the risk is higher), it is worth 1 ÷ 0.10 = C$10, a 10x multiple. If it grows a little every year, it is worth 1 ÷ (required return − growth). Same EBITDA today, different future: different multiple." },
    { type: "example", title: "Value of C$1 of EBITDA under different futures", lines: [
      { label: "No growth, 10% return wanted", math: "1 ÷ 0.10", result: "10.0x" },
      { label: "Growing 2.5% a year", math: "1 ÷ (0.10 − 0.025)", result: "13.33x" },
      { label: "Riskier: 12% return wanted", math: "1 ÷ (0.12 − 0.025)", result: "10.53x" },
      { label: "Only 75 cents becomes free cash", math: "0.75 ÷ (0.10 − 0.025)", result: "10.0x" },
      { label: "Only 60 cents (heavy equipment)", math: "0.60 ÷ (0.10 − 0.025)", result: "8.0x" }
    ], note: "Line 2 adds growth to line 1; lines 3 to 5 each change one thing from line 2. Growth raises the multiple; risk and reinvestment needs lower it." },
    { type: "table", caption: "What earns a higher multiple", head: ["Driver", "Higher multiple when", "Why"], rows: [
      ["Growth", "Faster expected growth", "More cash in later years"],
      ["Margins, quality", "High margins, recurring sales", "Profit more likely to last"],
      ["Risk", "Stable, less debt, many customers", "Lower required return"],
      ["Capital intensity", "Little spending on equipment", "More EBITDA becomes free cash"],
      ["Size, liquidity", "Large, heavily traded", "Easy to buy and sell; more followed"]
    ] },
    { type: "why", title: "Why do small, thinly traded companies trade at a discount?", html: "Investors want to be paid for the risk of not being able to sell quickly, for having less information (fewer analysts follow them) and for depending on a few products or customers. A higher required return means a lower multiple. That is a big part of why small Canadian companies on junior exchanges tend to trade below larger peers." },
    { type: "p", html: "Before you explain a gap, check the EBITDA is <b>comparable</b>: one-off items, or lease costs above EBITDA for a US peer but below it under IFRS, can make the same business look different." },
    { type: "quiz", q: "Same EBITDA. A must spend 40% of its EBITDA on equipment every year; B spends 10%. All else equal, which deserves the higher EV/EBITDA?", options: ["A", "B", "Same"], a: 1, why: "More of B's EBITDA turns into cash the owners can actually take out, so each dollar of its EBITDA is worth more." }
  ],
  skeleton: [
    "A multiple is shorthand for the value of all future cash flows.",
    "Growth: faster growth, higher multiple.",
    "Margins and quality, and risk: durable profit and lower risk mean a lower required return.",
    "Capital intensity: less reinvestment means more EBITDA becomes free cash.",
    "Size and liquidity; and check the EBITDA is comparable."
  ],
  say: [
    "A multiple is really shorthand for the value of all future cash flows, so if two companies earn the same EBITDA today but trade at different multiples, the market expects different futures or sees different risk.",
    "The main reasons: first, growth, because faster growth means more cash later. Second, margins and quality: high margins and recurring sales usually mean the profit is more likely to last. Third, risk: a business whose sales swing with the economy, or with more debt or a few big customers, needs a higher return, so it gets a lower multiple. Fourth, capital intensity: if one company has to spend far more on equipment, less of its EBITDA turns into free cash. And fifth, size and liquidity: small, thinly traded companies usually trade at a discount.",
    "I'd also check the EBITDA is comparable, for one-offs or lease accounting."
  ],
  followUps: [
    { ask: "A trades at 8x and B at 12x. Which would you buy?", say: "Not automatically A. A lower multiple is often deserved: slower growth, more risk, heavier reinvestment. I'd only call A cheap if I couldn't explain the gap with those drivers." },
    { ask: "How would you put a number on growth versus risk?", say: "With a DCF. A multiple compresses the same inputs, growth, required return and cash conversion, into one number; the DCF lays them out year by year so you can see which one explains the gap." }
  ],
  traps: [
    "Saying the lower multiple is simply \"cheaper\" without asking why.",
    "Naming only growth: interviewers want risk and capital intensity too."
  ],
  terms: [
    { term: "Required return", def: "The yearly return investors demand to hold an investment. Higher when the risk is higher; a higher required return means a lower value and multiple." },
    { term: "Capital intensity", def: "How much a business must spend on equipment and facilities to keep going and grow. High capital intensity means less of EBITDA becomes free cash." },
    { term: "Liquidity", def: "How easily shares can be bought or sold without moving the price. Shares that rarely change hands usually trade at a discount." }
  ],
  checks: [
    { label: "No growth", expr: "1/0.10", expect: 10 },
    { label: "With 2.5% growth", expr: "1/(0.10-0.025)", expect: 13.33 },
    { label: "Riskier, 12%", expr: "1/(0.12-0.025)", expect: 10.53 },
    { label: "75% cash conversion", expr: "0.75/(0.10-0.025)", expect: 10 },
    { label: "60% cash conversion", expr: "0.60/(0.10-0.025)", expect: 8 }
  ]
});
// FILE-COMPLETE
