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
    "A company borrows and buys a factory. What changes?"
  ],
  testing: "Whether you can say, for any event, if the owners' claim changed, if the business changed, and by how much, and back it up with the bridge.",
  prereq: ["ev-bridge"],
  learn: [
    { type: "p", html: "Start with what Northfield looks like today, in C$ millions. The market prices one share at C$15 and there are 20 million shares, so all the shares together cost 15 × 20 = <span class=\"num\">300</span>. That is <b>equity value</b>: what the owners' part is worth. Northfield also owes its lenders 50. So owners and lenders together have a claim worth 300 + 50 = <span class=\"num\">350</span>.<br><br>A claim on what? Northfield has 40 in the bank. The other 350 − 40 = <span class=\"num\">310</span> has to be the business itself. That is <b>enterprise value</b>.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.debt", "nf.mk.cash"], hi: ["nf.mk.debt", "nf.mk.cash"] },
    { type: "bars", caption: "Northfield today: two ways to split the same 350", rows: [
      { label: "What there is", parts: [{ name: "The business", value: 310, show: "310" }, { name: "Cash", value: 40, show: "40" }] },
      { label: "Who has a claim on it", parts: [{ name: "Owners", value: 300, show: "300" }, { name: "Lenders", value: 50, show: "50" }] }
    ], note: "The <b>bridge</b> is this picture written as a sum: 300 + 50 − 40 = 310. Add up everyone's claim, take out the cash, and the business is what's left." },

    { type: "p", html: "Now something happens: the company borrows, sells shares, pays a dividend, buys a machine. Which of the two values moves, and by how much? People try to memorize ten cases. You need <b>two questions, not ten cases</b>." },
    { type: "p", html: "<b>Question 1. Did the owners' claim change?</b> The owners' claim is what the company has, minus what it owes. If it changed, <b>equity value</b> moves by that amount." },
    { type: "p", html: "<b>Question 2. Did the business itself change?</b> The business is what the company uses to operate: machines, inventory, unpaid customer bills, less what it owes suppliers. Cash and loans don't count. They only pay for the business. If the business changed, <b>enterprise value</b> moves by that amount." },
    { type: "why", title: "Why isn't cash part of the business?", html: "Ask what would happen if it were gone tomorrow. Take away a machine and Northfield makes fewer products. Take away the 40 sitting in the bank and it makes and delivers exactly as many as before. So spare cash sits <i>beside</i> the business, not inside it. Someone who buys the whole company gets that cash and can spend it on day one.<br><br>The same goes for <b>financial investments</b>, such as government bonds a company buys to park its cash. (Strictly, a company needs a little cash to run day to day. Interviewers ignore that, so treat all of it as spare.)" },
    { type: "why", title: "Why can we work this out at all, if the market sets the share price?", html: "Because of an assumption nobody says out loud: <b>the share price doesn't react to the news</b>. In real life investors might hear about a big loan, get nervous and sell. Interview questions leave that out. A loan or a share sale leaves the price at C$15, and a machine is worth what it cost. Say so in your answer." },

    { type: "p", html: "<b>Event 1. Northfield borrows 100 and keeps the cash.</b><br><b>Owners' claim?</b> The company has 100 more in the bank, and it owes 100 more. The two cancel. No change.<br><b>The business?</b> Same machines, same inventory, same customers. No change.<br><br>So both values stay put. The usual mistake is to stop halfway: \"debt is added in the bridge, so enterprise value goes up 100\". But the borrowed money didn't vanish. It's in the bank, and cash is subtracted." },
    { type: "example", title: "Event 1 checked with the bridge", lines: [
      { label: "Equity value: same price, same number of shares", math: "15 × 20", result: "300" },
      { label: "Plus debt: the old 50 and the new 100", math: "50 + 100", result: "150" },
      { label: "Less cash: the old 40 and the borrowed 100", math: "40 + 100", result: "140" },
      { label: "Enterprise value", math: "300 + 150 − 140", result: "310, no change" }
    ] },

    { type: "p", html: "<b>Event 2. Instead of borrowing, Northfield sells 100 of new shares.</b> At C$15 each, that means creating 100 ÷ 15 = 6.67 million new shares.<br><b>Owners' claim?</b> The company has 100 more in the bank and owes nobody anything extra for it. Up 100.<br><b>The business?</b> Same machines, same customers. No change." , lines: ["nf.mk.price", "nf.mk.eqv", "nf.mk.ev"], hi: ["nf.mk.eqv"] },
    { type: "example", title: "Event 2 checked with the bridge", lines: [
      { label: "Shares now: the old 20M and the new 6.67M", math: "20 + 6.67", result: "26.67M" },
      { label: "Equity value: more shares at the same price", math: "15 × 26.67", result: "400" },
      { label: "Plus debt: untouched", math: "", result: "50" },
      { label: "Less cash: the old 40 and the 100 raised", math: "40 + 100", result: "140" },
      { label: "Enterprise value", math: "400 + 50 − 140", result: "310, no change" }
    ] },
    { type: "why", title: "Why does equity value go up if no owner got richer?", html: "Because there are more owners. The new ones paid 100 and hold shares worth 100. The old ones still hold 20 million shares at C$15, worth 300. Equity value counts all of them together: 300 + 100 = <span class=\"num\">400</span>.", noStrip: "restates its figures" },
    { type: "p", html: "<b>Another way to see it.</b> Look at what the bridge did both times. When a company raises money, two numbers move together: somebody's claim goes up (debt or equity, which are added) and the cash goes up (which is subtracted). The cash cancels the claim, whoever the money came from. That's why raising money never moves enterprise value by itself." },

    { type: "p", html: "<b>Events 3 and 4 need 100 to spend</b>, and Northfield has only 40. So start both from where event 1 left it: debt 150, cash 140, equity value 300, enterprise value 310.", noStrip: "restates its figures" },
    { type: "p", html: "<b>Event 3. It pays a 100 dividend.</b> A <b>dividend</b> is cash the company hands to its owners.<br><b>Owners' claim?</b> The company has 100 less and still owes the same. Down 100.<br><b>The business?</b> No change.<br><br>Check: 200 + 150 − 40 = <span class=\"num\">310</span>. Here the share price does move: 200 ÷ 20 million shares is C$10, down from C$15. The missing C$5 a share is in the owners' pockets, so they aren't poorer. It just isn't in the company any more.", noStrip: "starts from event 1, restated just above" },
    { type: "p", html: "<b>Event 4. It spends the 100 on a machine instead.</b><br><b>Owners' claim?</b> 100 less cash, 100 more machine. No change.<br><b>The business?</b> It has a machine it didn't have before. Up 100.<br><br>Check: 300 + 150 − 40 = <span class=\"num\">410</span>. Nobody made a profit here. The 100 moved out of the pile that doesn't count as the business and into the pile that does.", noStrip: "starts from event 1, restated just above" },
    { type: "table", caption: "The four events, from the two questions", head: ["Event", "Equity value", "Enterprise value", "What happened"], rows: [
      ["Borrow 100, keep the cash", "0", "0", "Has 100 more, owes 100 more"],
      ["Sell 100 of new shares", "+100", "0", "Has 100 more, owes nothing more"],
      ["Pay a 100 dividend", "−100", "0", "Cash went to the owners"],
      ["Buy a 100 machine with cash", "0", "+100", "Cash became part of the business"]
    ], note: "They run backwards too. Repaying 100 of debt is 0 and 0. Buying back 100 of its own shares is −100 and 0, the same as a dividend." },

    { type: "p", html: "<b>Another way to see it: a house.</b> A house costs C$800,000. You can pay for it with any mix of your own money and a mortgage. Your own money in the house is like equity value. The house itself is like enterprise value." },
    { type: "table", caption: "One house, three ways to pay for it", head: ["", "Your money", "Mortgage", "The house"], rows: [
      ["Big mortgage", "C$200,000", "C$600,000", "C$800,000"],
      ["Half and half", "C$400,000", "C$400,000", "C$800,000"],
      ["No mortgage", "C$800,000", "0", "C$800,000"]
    ], note: "To you, the number keeps changing. To anyone who wants to buy the house from you, it's C$800,000 every time." },

    { type: "p", html: "<b>Now a harder one: two things at once.</b> Go back to Northfield as it is today. It borrows 60, spends 40 of it on a machine and keeps 20 in the bank.<br><b>Owners' claim?</b> It has a machine worth 40 and 20 of cash, so 60 more. It owes 60 more. No change: equity value stays at 300.<br><b>The business?</b> Only the machine counts. Up 40: enterprise value goes from 310 to <span class=\"num\">350</span>.", lines: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.cash", "nf.mk.ev"], hi: ["nf.mk.ev"] },
    { type: "example", title: "The harder one checked with the bridge", lines: [
      { label: "Equity value: same price, same shares", math: "15 × 20", result: "300" },
      { label: "Plus debt: the old 50 and the new 60", math: "50 + 60", result: "110" },
      { label: "Less cash: the old 40 and the 20 it kept", math: "40 + 20", result: "60" },
      { label: "Enterprise value", math: "300 + 110 − 60", result: "350, up 40" }
    ] },
    { type: "p", html: "<b>Some changes undo themselves.</b> Starting again from today, Northfield buys 20 of inventory with cash. The owners' claim hasn't changed, but the business has 20 more in it: enterprise value 330. Then it sells that inventory for 32 in cash. The inventory is gone, so enterprise value drops back to 310. The owners keep the gain: 32 − 20 = 12 of profit, less 3 of tax at 25%, is 9. Equity value 309.<br><br>That makes sense. Buying goods and selling them is an ordinary week, and it doesn't make the business itself worth more. An unpaid customer bill behaves the same way: it's part of the business until the customer pays, then it turns into cash and drops out.", lines: ["nf.mk.eqv", "nf.mk.cash", "nf.mk.ev", "nf.mk.tax"], hi: ["nf.mk.ev"] },

    { type: "quiz", q: ["A company sells 80 of new shares and borrows 50.", "It spends 90 on a warehouse and puts the other 40 into government bonds.", "By how much does each value move?"], options: ["Equity value +130, enterprise value +130", "Equity value +80, enterprise value +130", "Equity value +80, enterprise value +90"], a: 2, why: "Owners' claim: it has 130 more and owes 50 more, so equity value is up 80. The business: only the warehouse counts, so enterprise value is up 90. The bonds are parked cash. (+130 for equity value forgets that the 50 has to be paid back. +130 for enterprise value counts the bonds as part of the business.)", noStrip: "its own made-up company" },
    { type: "tool", id: "evbridge", preset: "borrow", caption: "Try other amounts. Northfield borrows 20 and keeps it: debt and cash rise together, enterprise value stays put. Then tap the share issue." }
  ],
  skeleton: [
    "Two questions. Did the owners' claim change? That moves equity value. Did the business itself change? That moves enterprise value.",
    "Borrow 100 and keep it: has 100 more, owes 100 more. 0 and 0.",
    "Sell 100 of shares: has 100 more, owes nothing more. +100 and 0.",
    "In the bridge, the new cash cancels the new debt or equity.",
    "Enterprise value moves only when the cash goes into the business, such as a machine."
  ],
  say: [
    "Enterprise value doesn't change in either case, as long as the money just sits in the bank. I'd ask two questions.",
    "First, did the owners' claim change? If the company borrows 100, it has 100 more cash but owes 100 more, so equity value doesn't move. If it issues 100 of shares, it has the cash and owes nothing extra, so equity value goes up 100.",
    "Second, did the business itself change? In both cases no: same machines, same customers. So enterprise value is flat. You can see it in the bridge too, because the new cash we subtract cancels the new debt or equity we add.",
    "That assumes the share price doesn't react to the news. Enterprise value would move once the cash is spent on something the business uses. If it buys a factory for 100, enterprise value goes up 100."
  ],
  followUps: [
    { ask: "What if the company issues $100 of preferred shares?", say: "Neither one changes. Preferred shares are paid ahead of the common shareholders, so they aren't part of equity value, which counts common shareholders only. In the bridge, preferred goes up 100 and cash goes up 100, so enterprise value is flat too." },
    { ask: "Do the multiples change when it borrows the $100?", say: "EV to EBITDA doesn't: enterprise value and EBITDA are both the same. P/E usually does. Equity value hasn't moved, but the new interest lowers net income, so the P/E goes up. That's one reason bankers prefer EV to EBITDA for comparing companies with different debt." },
    { ask: "Is it really true that funding never changes enterprise value?", say: "In an interview, yes. In real life it can move a little: interest saves some tax, and too much debt makes a company riskier, so investors may pay less. But it moves far less than equity value does." }
  ],
  traps: [
    "Saying enterprise value rises when the company borrows. The debt is added, but the borrowed cash is subtracted.",
    "Saying equity value falls when the company borrows. The owners owe more, but the company also has the cash.",
    "Counting everything the company buys as part of the business. A machine counts. Government bonds don't."
  ],
  terms: [
    { term: "Owners' claim", def: "What the company has, minus what it owes. When it changes, equity value changes by the same amount." },
    { term: "Share issuance", def: "Selling new shares to raise money. Raises equity value and cash by the same amount." },
    { term: "Share buyback", def: "The company uses its cash to buy its own shares from people who want to sell. Lowers cash and equity value by the same amount, like a dividend." },
    { term: "Dividend", def: "Cash paid out to shareholders. Lowers cash and equity value by the same amount; enterprise value doesn't change." },
    { term: "Financial investments", def: "Bonds or shares a company buys to park its spare cash. Treated like cash: not part of the business, so subtracted in the bridge." }
  ],
  checks: [
    { label: "Northfield equity value", expr: "15*20", expect: 300 },
    { label: "Owners' and lenders' claims", expr: "300+50", expect: 350 },
    { label: "Business = claims less cash", expr: "350-40", expect: 310 },
    { label: "Bridge today", expr: "300+50-40", expect: 310 },
    { label: "Event 1 debt", expr: "50+100", expect: 150 },
    { label: "Event 1 cash", expr: "40+100", expect: 140 },
    { label: "Event 1 enterprise value", expr: "300+150-140", expect: 310 },
    { label: "Event 2 new shares", expr: "100/15", expect: 6.67 },
    { label: "Event 2 shares in all", expr: "20+100/15", expect: 26.67 },
    { label: "Event 2 equity value", expr: "15*(20+100/15)", expect: 400 },
    { label: "Event 2 old owners plus new owners", expr: "20*15+100", expect: 400 },
    { label: "Event 2 enterprise value", expr: "400+50-140", expect: 310 },
    { label: "Event 3 equity value", expr: "300-100", expect: 200 },
    { label: "Event 3 cash", expr: "140-100", expect: 40 },
    { label: "Event 3 enterprise value", expr: "200+150-40", expect: 310 },
    { label: "Event 3 share price", expr: "200/20", expect: 10 },
    { label: "Event 3 dividend per share", expr: "100/20", expect: 5 },
    { label: "Event 4 enterprise value", expr: "300+150-40", expect: 410 },
    { label: "Event 4 change in enterprise value", expr: "(300+150-40)-310", expect: 100 },
    { label: "House: big mortgage", expr: "200000+600000", expect: 800000 },
    { label: "House: half and half", expr: "400000+400000", expect: 800000 },
    { label: "Harder one: machine and cash kept", expr: "40+20", expect: 60 },
    { label: "Harder one: debt", expr: "50+60", expect: 110 },
    { label: "Harder one: enterprise value", expr: "300+(50+60)-(40+20)", expect: 350 },
    { label: "Harder one: change", expr: "350-310", expect: 40 },
    { label: "Inventory bought: enterprise value", expr: "300+50-(40-20)", expect: 330 },
    { label: "Inventory sold: profit before tax", expr: "32-20", expect: 12 },
    { label: "Inventory sold: tax", expr: "12*0.25", expect: 3 },
    { label: "Inventory sold: gain for the owners", expr: "12-3", expect: 9 },
    { label: "Inventory sold: equity value", expr: "300+9", expect: 309 },
    { label: "Inventory sold: enterprise value", expr: "309+50-(40-20+32-3)", expect: 310 },
    { label: "Quiz: money raised", expr: "80+50", expect: 130 },
    { label: "Quiz: money spent", expr: "90+40", expect: 130 },
    { label: "Quiz: equity value change", expr: "130-50", expect: 80 },
    { label: "Quiz: enterprise value change", expr: "80+50-40", expect: 90 }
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
