// Accounting, Tier 2 (likely): eight questions that build on the Tier 1 pages.
// acct-inventory-100, acct-debt-ppe, acct-deferred-revenue, acct-capex-opex, acct-writedown, acct-sbc,
// acct-one-statement, acct-deferred-tax. Tax is 25% unless a page says otherwise; the classic "$100"
// questions keep a bare $ as interviewers say them. Every computed number is mirrored in `checks`.

IBP.q({
  id: "acct-inventory-100",
  topic: "acct",
  tier: 2,
  order: 160,
  ask: "You buy $100 of inventory with cash, then sell it for $150. Walk me through both steps.",
  alsoAsked: ["Walk me through buying inventory and then selling it.", "What if the inventory were bought on credit?"],
  testing: "Whether you know inventory is expensed only when sold, and can keep the balance sheet balanced across two steps.",
  prereq: ["acct-dep-10", "acct-working-capital"],
  learn: [
    { type: "p", html: "<b>Inventory</b> is goods bought to resell. Buying it is a swap: cash becomes goods on the shelf, and nobody is poorer yet. Its cost becomes an expense, <b>cost of goods sold</b>, only in the period it is sold, next to the revenue it earns." },
    { type: "why", title: "Why not expense inventory when you buy it?", html: "Because profit is meant to match each sale with what that sale cost. Expensing inventory on purchase would show a loss in the month you stock up and an inflated profit in the month you sell. The cash, though, really does leave on purchase, so the cash flow statement records it then." },
    { type: "example", title: "Step 1: buy $100 of inventory with cash", lines: [
      { label: "Income statement", math: "nothing sold yet", result: "0" },
      { label: "Cash flow: increase in inventory (operations)", math: "asset up, cash down", result: "−100" },
      { label: "Balance sheet: cash, inventory", math: "−100 and +100", result: "assets 0" },
      { label: "Liabilities + equity", math: "no change", result: "0: balances" }
    ] },
    { type: "example", title: "Step 2: sell it all for $150 cash", lines: [
      { label: "Revenue less cost of goods sold", math: "150 − 100", result: "pre-tax +50" },
      { label: "Tax at 25%", math: "50 × 25%", result: "12.50" },
      { label: "Net income", math: "50 − 12.50", result: "+37.50" },
      { label: "Cash flow: net income + decrease in inventory", math: "37.50 + 100", result: "+137.50" },
      { label: "Balance sheet assets: cash, inventory", math: "137.50 − 100", result: "+37.50" },
      { label: "Equity (retained earnings)", math: "net income", result: "+37.50: balances" }
    ] },
    { type: "why", title: "Why is the inventory decrease a +100 on the cash flow?", html: "Net income already subtracted the 100 of cost of goods sold, but that cash left back in Step 1. Adding the inventory decrease back undoes the double count, leaving the 150 collected less 12.50 tax = 137.50." },
    { type: "example", title: "Both steps together", lines: [
      { label: "Cash", math: "−100 + 137.50", result: "+37.50" },
      { label: "Retained earnings", math: "", result: "+37.50" }
    ], note: "Over the whole cycle, cash and profit match: the gap was only timing." },
    { type: "tool", id: "sim", preset: "sell_cash", caption: "Northfield sells C$10 of inventory for C$15: the same shape at one-tenth scale (presets inv_cash and sell_cash)." },
    { type: "quiz", q: "If Step 1 were paid for with $100 of new debt, the change in cash would be:", options: ["0", "−100", "+100"], a: 0, why: "Operations shows −100 for the inventory, financing shows +100 for the debt. Inventory +100 and debt +100 keep the balance sheet even." }
  ],
  skeleton: [
    "Buy: no income statement; cash −100 in operations; inventory +100.",
    "Sell: revenue 150, cost 100, pre-tax 50, net income +37.50.",
    "Cash flow: 37.50 + 100 inventory decrease = +137.50.",
    "Balance sheet: cash +137.50, inventory −100; retained earnings +37.50."
  ],
  say: [
    "Assuming 25% tax. When you buy the inventory, nothing hits the income statement, because it isn't sold yet. On the cash flow statement, the increase in inventory is a 100 outflow in operations. On the balance sheet, cash is down 100 and inventory up 100, so it balances.",
    "When you sell it for 150, revenue is 150 and cost of goods sold 100, so pre-tax income is up 50 and net income up 37.50. On the cash flow statement, net income is up 37.50 and the decrease in inventory adds back 100, so cash is up 137.50. On the balance sheet, cash is up 137.50, inventory down 100, so assets are up 37.50, matching retained earnings up 37.50."
  ],
  followUps: [
    { ask: "What if you bought it on credit from the supplier?", say: "At purchase, inventory and payables both rise 100. On the cash flow statement the inventory increase is minus 100 and the payables increase plus 100, so cash doesn't change. The cash leaves later, when the supplier is paid." },
    { ask: "What if the customer pays later?", say: "Net income is still up 37.50, but receivables rise 150. Assuming the tax is paid in cash now, cash from operations is 37.50 plus 100 for inventory minus 150 for receivables, so cash is down 12.50 at the sale: the tax goes out before the customer pays. Assets up 37.50, equity up 37.50. If the tax is only owed for now, a tax payable of 12.50 offsets it and cash doesn't change." }
  ],
  traps: [
    "Expensing the inventory when it is bought.",
    "Forgetting the inventory add-back at the sale and saying cash rises only 37.50."
  ],
  terms: [
    { term: "Inventory", def: "Goods bought or made to sell. An asset until sold." },
    { term: "Cost of goods sold", def: "Answers: what did the goods we sold this period cost us? Moves inventory's cost onto the income statement at the time of sale." },
    { term: "Payables", def: "Amounts owed to suppliers for goods or services already received." }
  ],
  checks: [
    { label: "Pre-tax income", expr: "150-100", expect: 50 },
    { label: "Tax", expr: "50*0.25", expect: 12.5 },
    { label: "Net income", expr: "50-12.5", expect: 37.5 },
    { label: "Cash from operations at sale", expr: "37.5+100", expect: 137.5 },
    { label: "Assets at sale", expr: "137.5-100", expect: 37.5 },
    { label: "Cumulative cash", expr: "-100+137.5", expect: 37.5 },
    { label: "Debt-funded purchase cash", expr: "-100+100", expect: 0 },
    { label: "Sale on credit: cash", expr: "37.5+100-150", expect: -12.5 },
    { label: "Sale on credit: assets", expr: "-12.5-100+150", expect: 37.5 },
    { label: "Sale on credit, tax still owed: cash", expr: "37.5+100-150+12.5", expect: 0 }
  ]
});

IBP.q({
  id: "acct-debt-ppe",
  topic: "acct",
  tier: 2,
  order: 165,
  ask: "You raise $100 of debt and buy equipment. What happens at purchase and one year later (10% interest, 10-year life)?",
  alsoAsked: ["A company buys a $100 factory with debt. Walk me through the statements.", "What happens after a year?"],
  testing: "Whether you keep capital spending and loan principal off the income statement, and combine depreciation and interest correctly.",
  prereq: ["acct-dep-10"],
  learn: [
    { type: "p", html: "Two facts carry this question. Buying equipment is <b>capital spending</b>: an investing outflow and a new asset, never an expense on the day. Borrowing is <b>financing</b>: cash in, a liability up. Only <b>interest</b> (the price of borrowing) and <b>depreciation</b> (the equipment wearing out) ever reach the income statement." },
    { type: "example", title: "Day 0: borrow 100, buy equipment for 100", lines: [
      { label: "Income statement", math: "no expense yet", result: "0" },
      { label: "Cash flow: investing, financing", math: "−100 capex, +100 debt", result: "cash 0" },
      { label: "Balance sheet", math: "PP&E +100 = debt +100", result: "balances" }
    ] },
    { type: "example", title: "End of year 1 (25% tax)", lines: [
      { label: "Depreciation", math: "100 ÷ 10 years", result: "10" },
      { label: "Interest", math: "100 × 10%", result: "10" },
      { label: "Pre-tax income", math: "−10 − 10", result: "−20" },
      { label: "Tax", math: "−20 × 25%", result: "−5" },
      { label: "Net income", math: "−20 + 5", result: "−15" },
      { label: "Cash flow: net income + depreciation", math: "−15 + 10", result: "−5" },
      { label: "Balance sheet assets: cash, PP&E", math: "−5 − 10", result: "−15" },
      { label: "Debt unchanged; retained earnings", math: "0 + (−15)", result: "−15: balances" }
    ] },
    { type: "why", title: "Why does cash fall by only 5?", html: "The depreciation cost no cash, so it is added back. Cash that really moved: 10 of interest paid out, and 2.50 + 2.50 of tax saved, because both interest and depreciation are deductible: −10 + 2.50 + 2.50 = −5." },
    { type: "p", html: "Under IFRS, which Canadian public companies use, interest paid may sit in financing (and from years starting in 2027, under IFRS 18, most companies must put it there): operations then shows −15 + 10 + 10 = +5 and financing −10. The total change in cash is still −5." },
    { type: "tool", id: "sim", preset: "capex", caption: "Northfield buys equipment from cash it already has: cash falls and PP&E rises, with nothing on the income statement. Here, new debt supplies the cash instead." },
    { type: "quiz", q: "In year 1 the company also repays $20 of the loan. What changes?", options: ["Cash −20 more and debt −20; net income unchanged", "Net income falls another 20", "Only debt falls"], a: 0, why: "Repaying principal is financing: cash and debt both fall 20. It is not an expense." }
  ],
  skeleton: [
    "Day 0: no income statement; capex −100, debt +100, cash flat.",
    "Day 0 balance sheet: PP&E +100, debt +100.",
    "Year 1: depreciation 10 + interest 10, pre-tax −20, net income −15.",
    "Cash −5; PP&E −10, assets −15; retained earnings −15; debt unchanged."
  ],
  say: [
    "At purchase, nothing hits the income statement. On the cash flow statement, buying the equipment is a 100 outflow in investing and the debt is a 100 inflow in financing, so cash is unchanged. On the balance sheet, PP&E is up 100 and debt up 100.",
    "After a year, with 25% tax: depreciation is 10 and interest is 10, so pre-tax income falls 20 and net income falls 15. On the cash flow statement, net income is down 15, I add back the 10 of depreciation, so cash is down 5. On the balance sheet, cash is down 5 and PP&E down 10, so assets fall 15; debt is unchanged and retained earnings fall 15, so it balances."
  ],
  followUps: [
    { ask: "What if the company also repaid $20 of principal in year 1?", say: "Net income is the same, minus 15, because principal isn't an expense. Financing shows minus 20, so cash is down 25. Balance sheet: cash minus 25, PP&E minus 10, assets down 35; debt down 20 and retained earnings down 15, also 35." },
    { ask: "Where does interest paid sit on the cash flow statement?", say: "Under US rules, in operations. Under IFRS it's currently a choice, operations or financing; for years starting on or after January 1, 2027, IFRS 18 requires financing for most companies, other than ones like banks whose main business is lending or investing. The total change in cash doesn't move, only the subtotals." }
  ],
  traps: [
    "Putting the equipment purchase on the income statement.",
    "Running loan principal repayments through the income statement.",
    "Forgetting the tax saving on interest and depreciation."
  ],
  terms: [
    { term: "Capital spending (capex)", def: "Answers: how much cash went into long-lived assets? An investing outflow that adds to PP&E." },
    { term: "Financing cash flow", def: "Cash to and from lenders and owners: borrowing, repaying, issuing shares, dividends." },
    { term: "Interest", def: "The price of borrowing: a cost charged against profit on the income statement, unlike the repayment of the loan itself." },
    { term: "Straight-line depreciation", def: "Charging the same amount every year: the asset's cost divided by the number of years it is expected to be used." }
  ],
  checks: [
    { label: "Day 0 cash", expr: "-100+100", expect: 0 },
    { label: "Depreciation", expr: "100/10", expect: 10 },
    { label: "Interest", expr: "100*0.10", expect: 10 },
    { label: "Pre-tax income", expr: "-10-10", expect: -20 },
    { label: "Tax", expr: "-20*0.25", expect: -5 },
    { label: "Net income", expr: "-20+5", expect: -15 },
    { label: "Cash change", expr: "-15+10", expect: -5 },
    { label: "Cash via tax saving", expr: "-10+2.5+2.5", expect: -5 },
    { label: "Assets change", expr: "-5-10", expect: -15 },
    { label: "IFRS: operations", expr: "-15+10+10", expect: 5 },
    { label: "IFRS: total", expr: "5-10", expect: -5 },
    { label: "Repay 20: cash", expr: "-5-20", expect: -25 },
    { label: "Repay 20: assets", expr: "-25-10", expect: -35 },
    { label: "Repay 20: L+E", expr: "-20-15", expect: -35 }
  ]
});

IBP.q({
  id: "acct-deferred-revenue",
  topic: "acct",
  tier: 2,
  order: 170,
  ask: "What is deferred revenue and why is it a liability?",
  alsoAsked: ["What's the difference between deferred revenue and accounts receivable?", "A customer prepays for a year. Walk me through the statements."],
  testing: "Whether you understand revenue is recorded when earned, not when cash arrives, and why unearned cash is owed.",
  prereq: ["acct-working-capital", "fnd-timing"],
  learn: [
    { type: "p", html: "A customer pays $120 today for a 12-month software subscription. The cash is in the bank, but the company has not delivered anything yet. Until it does, it owes the customer the service, or a refund. That obligation is <b>deferred revenue</b>: cash collected for work not yet done." },
    { type: "why", title: "Why is it a liability and not revenue?", html: "Revenue counts when it is earned. On day one nothing is earned, and if the company shut down tomorrow it would owe the money back. Something the company owes is a liability. Each month of service turns one-twelfth of it into revenue." },
    { type: "example", title: "Day 0: customer prepays $120", lines: [
      { label: "Income statement", math: "nothing earned", result: "0" },
      { label: "Cash flow: increase in deferred revenue (operations)", math: "liability up, cash up", result: "+120" },
      { label: "Balance sheet", math: "cash +120 = deferred revenue +120", result: "balances" }
    ] },
    { type: "example", title: "Month 1: one month delivered (25% tax paid in cash, costs ignored)", lines: [
      { label: "Revenue", math: "120 ÷ 12", result: "10" },
      { label: "Net income", math: "10 × (1 − 25%)", result: "7.50" },
      { label: "Cash flow: net income − decrease in deferred revenue", math: "7.50 − 10", result: "−2.50 (the tax)" },
      { label: "Balance sheet: deferred revenue, retained earnings", math: "−10 + 7.50", result: "L+E −2.50 = cash −2.50" }
    ], note: "The cash came in on day 0, so the cash flow statement removes the 10 of revenue that brought no new cash this month." },
    { type: "tool", id: "sim", preset: "prepay", caption: "A Northfield customer prepays C$10: cash and a liability rise together; profit waits." },
    { type: "quiz", q: "Receivables versus deferred revenue: which is which?", options: ["Receivables: earned, not collected (asset). Deferred revenue: collected, not earned (liability).", "Both are assets", "Receivables are a liability"], a: 0, why: "They are mirror images. One is a claim on a customer; the other is an obligation to a customer." }
  ],
  skeleton: [
    "Cash collected before the product or service is delivered.",
    "A liability: the company owes the service or a refund.",
    "Becomes revenue as it is delivered; no income statement effect on receipt.",
    "Opposite of receivables; good for cash, common in subscriptions."
  ],
  say: [
    "Deferred revenue is cash a company has collected for products or services it hasn't delivered yet, like an annual subscription paid up front.",
    "It's a liability because the company hasn't earned it: it owes the customer the service, or a refund if it can't deliver. As the service is delivered, the liability shrinks and the same amount is recognized as revenue.",
    "So if a customer prepays 120 for a year, on day one cash and deferred revenue both rise 120 with nothing on the income statement. Each month, 10 moves into revenue.",
    "It's the mirror image of receivables, which is revenue earned but not yet collected. Deferred revenue is good for cash, because customers are funding the business in advance."
  ],
  followUps: [
    { ask: "Is a big deferred revenue balance good or bad?", say: "Usually good: customers are paying in advance, which funds growth and makes future revenue visible. The risk is that the company still has to deliver, and if growth in new prepayments slows, cash flow drops faster than revenue." }
  ],
  traps: [
    "Calling deferred revenue an asset.",
    "Recording the whole prepayment as revenue on the day it is received."
  ],
  terms: [
    { term: "Deferred revenue", def: "Answers: how much have customers paid us for things we haven't delivered yet? A liability that turns into revenue as the company delivers." },
    { term: "Receivables", def: "Revenue earned but not yet collected. An asset; the mirror image of deferred revenue." },
    { term: "Liability", def: "Something the company owes: money, or goods and services already paid for." }
  ],
  checks: [
    { label: "Monthly revenue", expr: "120/12", expect: 10 },
    { label: "Net income month 1", expr: "10*(1-0.25)", expect: 7.5 },
    { label: "Cash month 1", expr: "7.5-10", expect: -2.5 },
    { label: "L+E month 1", expr: "-10+7.5", expect: -2.5 }
  ]
});

IBP.q({
  id: "acct-capex-opex",
  topic: "acct",
  tier: 2,
  order: 175,
  ask: "When do you capitalize a cost instead of expensing it, and why does it matter?",
  alsoAsked: ["How does capital spending appear on the three statements?", "What happens if a company capitalizes R&D instead of expensing it?"],
  testing: "Whether you know the rule (benefit beyond a year), and that the choice moves profit and EBITDA but not the cash spent.",
  prereq: ["acct-dep-10", "acct-ebitda", "fnd-lasting"],
  learn: [
    { type: "p", html: "To <b>capitalize</b> a cost is to record it as an asset and expense it over its useful life; to <b>expense</b> it is to charge it all to this year's profit. The rule: if the spending benefits more than one year (a machine, a building, software you will use for years), capitalize it. If it is used up now (salaries, rent, materials sold), expense it." },
    { type: "why", title: "Why spread the cost?", html: "So each year's profit carries the cost of what it used. A machine bought for 100 that lasts 5 years helps earn revenue in all 5; charging it all in year 1 would make year 1 look terrible and years 2 to 5 look too good." },
    { type: "table", caption: "Spend 100 on something that lasts 5 years: year 1", head: ["Line", "Expense it", "Capitalize it"], rows: [
      ["EBITDA", "−100", "0"],
      ["Depreciation", "0", "−20"],
      ["Pre-tax income", "−100", "−20"],
      ["Net income at 25%", "−75", "−15"],
      ["Cash flow section", "operations −100", "investing −100"]
    ], note: "The cash spent is 100 either way. Cash tax follows tax rules, not this accounting choice, so ignore tax timing here." },
    { type: "why", title: "Why does it matter to a banker?", html: "Capitalizing lifts EBITDA (operating earnings before interest, tax and write-offs, the figure valuation multiples use), net income and cash from operations this year without changing the cash that left. So two companies with identical spending can show very different margins. In a valuation the spending still counts: free cash flow (the cash left after running and reinvesting in the business) subtracts it as capital spending, so the value barely changes." },
    { type: "p", html: "Under IFRS, which Canadian public companies use, research costs are always expensed, but development costs must be capitalized once a project meets all of a set of tests: it is technically feasible to finish; the company intends to finish it and is able to use or sell it; it will likely bring in future economic benefits; the money and people to finish it are available; and its cost can be measured reliably. US rules expense almost all R&D (software is the main exception). A Canadian company can therefore show higher EBITDA than a US peer doing the same work." },
    { type: "quiz", q: "A company starts capitalizing 30 of software costs it used to expense. Its EBITDA:", options: ["Rises by 30", "Falls by 30", "Is unchanged"], a: 0, why: "The 30 leaves operating expenses and shows up later as amortization, which sits below EBITDA." }
  ],
  skeleton: [
    "Capitalize if the benefit lasts beyond a year; expense if used up now.",
    "Capitalized: asset now, depreciation or amortization over its life; cash in investing.",
    "It lifts EBITDA and early profit; cash spent is the same.",
    "IFRS capitalizes qualifying development costs; US expenses R&D."
  ],
  say: [
    "You capitalize a cost when it benefits more than one year, like equipment or software you'll use for years, and expense it when it's used up in the period, like salaries or rent.",
    "It matters because it changes how profit looks without changing the cash. If you capitalize, the cost goes on the balance sheet, shows up as investing cash flow, and reaches the income statement gradually through depreciation or amortization. So EBITDA and near-term net income are higher than if you'd expensed it.",
    "That's why you watch for aggressive capitalization when comparing companies. Under IFRS, development costs are capitalized once a project meets certain tests, while US rules expense most R&D, so a Canadian company's EBITDA can look higher than a US peer's."
  ],
  followUps: [
    { ask: "Does capitalizing change the company's value?", say: "Not really. A discounted cash flow valuation counts the spending either way: as an operating cost if expensed, or as capital spending if capitalized. What changes is the multiples: a higher EBITDA can make the company look cheaper on EV/EBITDA, so you'd adjust peers to the same basis." }
  ],
  traps: [
    "Saying capital spending reduces net income in the year it is spent.",
    "Thinking capitalizing creates cash: the cash out is identical."
  ],
  terms: [
    { term: "Capitalize", def: "Answers: should this cost be spread over the years it helps? Record it as an asset, then expense it over its useful life." },
    { term: "Expense", def: "Charge a cost in full to this period's income statement." },
    { term: "Useful life", def: "How many years an asset is expected to help earn revenue; sets the yearly depreciation." },
    { term: "Development costs", def: "Spending to turn research into a product. IFRS requires capitalizing them once all its set tests are met; research costs before that point are always expensed." }
  ],
  checks: [
    { label: "Yearly depreciation", expr: "100/5", expect: 20 },
    { label: "Net income if expensed", expr: "-100*(1-0.25)", expect: -75 },
    { label: "Net income if capitalized", expr: "-20*(1-0.25)", expect: -15 }
  ]
});

IBP.q({
  id: "acct-writedown",
  topic: "acct",
  tier: 2,
  order: 180,
  ask: "Walk me through a $100 asset write-down.",
  alsoAsked: ["What happens when goodwill is impaired by $100?", "An asset is written down by $100. Effect on the statements?"],
  testing: "Whether you treat a write-down as a non-cash, usually tax-deductible charge and state your tax assumption.",
  prereq: ["acct-dep-10", "fnd-lasting"],
  learn: [
    { type: "p", html: "A <b>write-down</b> (also called an impairment) answers: is this asset still worth what the books say? If a factory, a licence or inventory has lost value, its book value is cut to what it can now earn or fetch, and the loss is charged to profit. No cash moves. The walk has the same shape as depreciation, ten times bigger." },
    { type: "example", title: "$100 write-down, 25% tax, assumed deductible", lines: [
      { label: "Pre-tax income", math: "write-down charge", result: "−100" },
      { label: "Tax", math: "−100 × 25%", result: "−25" },
      { label: "Net income", math: "−100 + 25", result: "−75" },
      { label: "Cash flow: net income + non-cash write-down", math: "−75 + 100", result: "+25" },
      { label: "Balance sheet assets: cash, the asset", math: "+25 − 100", result: "−75" },
      { label: "Retained earnings", math: "net income", result: "−75: balances" }
    ] },
    { type: "why", title: "Why does cash go up?", html: "The write-down itself costs nothing in cash, so it is added back. If the tax office allows the deduction, the company pays 25 less tax, and that saving is the only cash that moves." },
    { type: "p", html: "If the loss is not deductible now, cash does not change. Net income falls 75 with a 25 <b>deferred tax asset</b> (a future tax saving) if the deduction comes later, or the full 100 if it never comes, as is common for goodwill. State your assumption out loud." },
    { type: "p", html: "One IFRS difference: if the asset's value later recovers, IFRS requires the write-down to be reversed (never above what the book value would have been without it), except for goodwill, which can never be written back up. US rules forbid reversals for assets the company keeps using." },
    { type: "tool", id: "sim", preset: "writedown", caption: "Northfield writes off C$10 of its licences: the same shape at one-tenth scale." },
    { type: "quiz", q: "At a 40% tax rate, a deductible $100 write-down changes cash by:", options: ["+40", "−60", "−100"], a: 0, why: "Net income falls 60; adding back the 100 leaves +40, the tax saved." }
  ],
  skeleton: [
    "Income statement: pre-tax −100, tax −25, net income −75 (assuming deductible).",
    "Cash flow: −75 plus 100 added back = cash +25.",
    "Balance sheet: cash +25, asset −100, assets −75; retained earnings −75.",
    "If not deductible: no cash change."
  ],
  say: [
    "I'll assume 25% tax and that the write-down is tax-deductible.",
    "On the income statement, the write-down reduces pre-tax income by 100. Tax falls 25, so net income falls 75.",
    "On the cash flow statement, net income is down 75, but the write-down is non-cash, so I add back 100, and cash is up 25 from the tax saving.",
    "On the balance sheet, cash is up 25 and the asset is down 100, so assets fall 75. Retained earnings fall 75, so it balances.",
    "If it isn't deductible, which is common for goodwill, there's no tax saving, so cash doesn't change."
  ],
  followUps: [
    { ask: "Does a write-down affect EBITDA?", say: "Bankers strip it out. It's a one-off, non-cash charge, so it's excluded from adjusted EBITDA even if the company reports it within operating expenses. One to watch: inventory write-downs usually run through cost of goods sold, so they do reduce reported EBITDA." },
    { ask: "Does it change the company's value?", say: "Not directly: no cash leaves beyond any tax effect. But it's a signal that management overpaid for, or overestimated, that asset, which can say something about future cash flows." }
  ],
  traps: [
    "Saying cash falls by 100.",
    "Not stating the tax-deductibility assumption."
  ],
  terms: [
    { term: "Write-down (impairment)", def: "Answers: is this asset still worth the amount the balance sheet shows for it (its book value)? A one-off non-cash charge cutting that amount to what the asset can now earn or fetch. Unlike depreciation, which spreads a cost on a set schedule, it happens only when value falls." },
    { term: "Goodwill", def: "When one company buys another, the part of the price above what the target's separately identifiable assets, less what it owes, are worth today. Under IFRS it is never amortized, only written down." },
    { term: "Deferred tax asset", def: "A tax saving the company expects to get in future, for example from a loss it can deduct later." }
  ],
  checks: [
    { label: "Tax", expr: "-100*0.25", expect: -25 },
    { label: "Net income", expr: "-100+25", expect: -75 },
    { label: "Cash", expr: "-75+100", expect: 25 },
    { label: "Assets", expr: "25-100", expect: -75 },
    { label: "Quiz 40%: cash", expr: "-100*(1-0.4)+100", expect: 40 },
    { label: "Quiz 40%: net income", expr: "-100*(1-0.4)", expect: -60 }
  ]
});

IBP.q({
  id: "acct-sbc",
  topic: "acct",
  tier: 2,
  order: 185,
  ask: "How does stock-based compensation flow through the statements, and is it a real cost?",
  alsoAsked: ["Walk me through $10 of stock-based compensation.", "Should you add back stock-based compensation to EBITDA?"],
  testing: "Whether you can trace a non-cash expense that lands in equity, and argue that dilution is a real cost.",
  prereq: ["acct-dep-10"],
  learn: [
    { type: "p", html: "<b>Stock-based compensation</b> answers: how much did we pay staff in shares or options rather than cash? The company records the value of what it granted as an expense, like a salary, but no cash leaves; instead, new ownership is created for employees." },
    { type: "example", title: "$10 of stock-based pay, 25% tax, assumed deductible (the standard interview answer)", lines: [
      { label: "Pre-tax income", math: "expense, like a salary", result: "−10" },
      { label: "Tax", math: "−10 × 25%", result: "−2.50" },
      { label: "Net income", math: "−10 + 2.50", result: "−7.50" },
      { label: "Cash flow: net income + non-cash expense", math: "−7.50 + 10", result: "+2.50" },
      { label: "Balance sheet assets: cash", math: "from the cash flow statement", result: "+2.50" },
      { label: "Equity: share capital or contributed surplus, retained earnings", math: "+10 − 7.50", result: "+2.50: balances" }
    ], note: "The 10 of value given to staff is added to equity in full (in Canada usually as contributed surplus, the part of equity that records value received for shares or options, until the shares are issued), while retained earnings fall by the 7.50 drop in net income." },
    { type: "why", title: "Why does equity go up, not down?", html: "Two things hit equity at once. Profit fell, so retained earnings fall 7.50. But the company 'sold' 10 of ownership to its staff in exchange for their work, so equity goes up 10, exactly as if they had bought shares. Net: up 2.50, matching the 2.50 of tax saved in cash." },
    { type: "p", html: "Nuance, only if asked: in Canada, options settled by issuing new shares are generally not deductible for the company (the Income Tax Act deems its income not reduced by the employee's benefit), so tax and cash do not change, net income falls the full 10, and equity is flat (−10 + 10)." },
    { type: "why", title: "Why is it a real cost even though no cash leaves?", html: "Paying staff in shares is the same as selling those shares for cash and paying salaries with it. Either way, existing owners now own a smaller slice of the company: that is <b>dilution</b>. Adding it back to EBITDA and ignoring the extra shares counts the benefit and skips the cost." },
    { type: "quiz", q: "A company adds back stock-based pay in its adjusted EBITDA. What should you check?", options: ["That the new shares are in the diluted share count", "Nothing, it is non-cash", "That it was tax-deductible"], a: 0, why: "Adjusted EBITDA is EBITDA with one-off or non-cash items removed. If the expense is added back there, the cost has to show up somewhere else: in the diluted share count (today's shares plus those that options and grants will create), and so a lower value per share." }
  ],
  skeleton: [
    "Income statement: pre-tax −10, tax −2.50, net income −7.50.",
    "Cash flow: −7.50 plus 10 added back (non-cash) = cash +2.50.",
    "Balance sheet: cash +2.50; equity +10 for the shares, retained earnings −7.50, net +2.50.",
    "Real cost: dilutes existing owners; don't add it back and ignore the shares."
  ],
  say: [
    "Stock-based compensation is paying employees in shares or options instead of cash. Assuming 25% tax and that it's deductible:",
    "On the income statement, pre-tax income falls 10, tax falls 2.50, so net income falls 7.50. On the cash flow statement, I add back the 10 because no cash left, so cash is up 2.50, the tax saved. On the balance sheet, cash is up 2.50. Equity goes up 10 for the shares granted and retained earnings fall 7.50, so equity is up 2.50 and it balances.",
    "Is it a real cost? Yes. It's economically the same as issuing shares for cash and paying salaries, and existing shareholders get diluted. So if you add it back to EBITDA, you need to count the extra shares."
  ],
  followUps: [
    { ask: "Why do companies add it back in adjusted EBITDA?", say: "Because it's non-cash and they argue it makes results comparable. It's common in tech. The more conservative view is to treat it as a real operating cost, or at least make sure the dilution shows up in the share count." },
    { ask: "Is it actually tax-deductible in Canada?", say: "Generally not when options are settled by issuing new shares: the tax rules don't let the company deduct the employee's benefit. Then there's no tax saving, net income falls the full 10, cash doesn't change, and equity is flat. The standard answer assumes it's deductible, so I'd lead with that." }
  ],
  traps: [
    "Calling it free because it is non-cash.",
    "Forgetting that equity goes up 10 for the shares, so equity rises 2.50 instead of falling with net income."
  ],
  terms: [
    { term: "Stock-based compensation", def: "Answers: how much did we pay staff in shares or options? An expense with no cash outflow, paid in ownership." },
    { term: "Dilution", def: "Existing owners' share of the company shrinking because new shares are created." },
    { term: "Contributed surplus", def: "A part of equity, kept separate from the money paid in for shares, that records other value received for shares or options, such as staff work paid for in options." }
  ],
  checks: [
    { label: "Deductible: tax", expr: "-10*0.25", expect: -2.5 },
    { label: "Deductible: net income", expr: "-10+2.5", expect: -7.5 },
    { label: "No deduction: cash", expr: "-10+10", expect: 0 },
    { label: "No deduction: equity", expr: "-10+10", expect: 0 },
    { label: "Deductible: net income (alt)", expr: "-10*(1-0.25)", expect: -7.5 },
    { label: "Deductible: cash", expr: "-7.5+10", expect: 2.5 },
    { label: "Deductible: equity", expr: "-7.5+10", expect: 2.5 }
  ]
});

IBP.q({
  id: "acct-one-statement",
  topic: "acct",
  tier: 2,
  order: 190,
  ask: "If you could only have one statement (or two) to judge a company, which and why?",
  alsoAsked: ["Which statement is most important?", "If you had two statements, which two?"],
  testing: "Whether you can justify a choice, and know that the income statement plus two balance sheets rebuild the cash flow statement.",
  prereq: ["acct-links"],
  learn: [
    { type: "p", html: "One statement: the usual answer is the <b>cash flow statement</b>. It shows whether the business actually generates cash, which is what pays lenders and owners, and it is the hardest to flatter with accounting choices about when revenue and costs count." },
    { type: "p", html: "Two statements: the <b>income statement and the balance sheet</b> (opening and closing). Every cash flow line is a balance sheet change, so you can rebuild the cash flow statement from them. The reverse fails: the cash flow statement and balance sheet do not give you revenue, costs and margins." },
    { type: "example", title: "Rebuild Northfield's 2025 cash flow from the other two (C$M)", lines: [
      { label: "Net income (income statement)", math: "", result: "15.75" },
      { label: "Depreciation (income statement)", math: "", result: "+5" },
      { label: "Receivables 13 → 15", math: "asset up", result: "−2" },
      { label: "Capex from PP&E", math: "30 closing PP&E − 31 opening + 5 depreciation", result: "−4" },
      { label: "Debt 50 → 50; equity rose only by net income", math: "no financing", result: "0" },
      { label: "Change in cash", math: "15.75 net income + 5 depreciation − 2 receivables − 4 capex", result: "14.75 = 40 − 25.25" }
    ], refs: ["nf.bs0.cash", "nf.bs.cash"] },
    { type: "why", title: "Why do you need the income statement for the rebuild?", html: "PP&E fell by 1, but that hides two flows: 4 bought and 5 depreciated. Only the income statement tells you the depreciation, which lets you back out the capital spending.", lines: ["nf.bs0.ppe", "nf.bs.ppe", "nf.is.da"], hi: ["nf.is.da"] },
    { type: "quiz", q: "Why not the cash flow statement plus the balance sheet?", options: ["You cannot rebuild revenue, costs and margins from them", "They don't balance", "The cash flow statement has no net income"], a: 0, why: "The cash flow statement starts from net income but does not show how it was earned." }
  ],
  skeleton: [
    "One: cash flow statement; real cash, hardest to flatter.",
    "Two: income statement plus balance sheet.",
    "Because with opening and closing balance sheets you can rebuild the cash flow.",
    "Context can change it; justify the choice."
  ],
  say: [
    "If I had only one, I'd take the cash flow statement. It shows whether the business actually generates cash, which is what ultimately pays lenders and shareholders, and it's the hardest to flatter with accounting choices.",
    "If I had two, I'd take the income statement and the balance sheet, assuming I get the opening and closing balance sheets. Every line on the cash flow statement is a change in a balance sheet item, and the income statement gives me net income and depreciation, so I can rebuild the cash flow statement.",
    "I wouldn't take the cash flow statement plus the balance sheet, because I couldn't recover revenue, costs and margins."
  ],
  followUps: [
    { ask: "What if it's an early-stage company with no profits?", say: "I'd still lean on the cash flow statement, maybe more so: the question is how long its cash lasts at the current burn, and whether it keeps needing to raise money in financing." }
  ],
  traps: [
    "Choosing the cash flow statement and balance sheet as the two.",
    "Giving a choice without a reason."
  ],
  terms: [
    { term: "Cash flow statement", def: "Answers: where did the cash actually go? Starts from net income and corrects it to cash in operations, investing and financing." },
    { term: "Burn", def: "How much cash a loss-making company uses each period." }
  ],
  checks: [
    { label: "Rise in receivables", expr: "15-13", expect: 2 },
    { label: "Capex rebuilt", expr: "30-31+5", expect: 4 },
    { label: "Change in cash", expr: "15.75+5-2-4", expect: 14.75 },
    { label: "Change in cash from balance sheets", expr: "40-25.25", expect: 14.75 },
    { label: "PP&E fall", expr: "31-30", expect: 1 }
  ]
});

IBP.q({
  id: "acct-deferred-tax",
  topic: "acct",
  tier: 2,
  order: 195,
  ask: "What are deferred tax liabilities and assets?",
  alsoAsked: ["Why does a company's tax expense differ from the tax it pays?", "Where do deferred tax liabilities come from?"],
  testing: "Whether you know a company keeps two sets of books (accounting and tax) and that timing gaps between them create deferred taxes.",
  prereq: ["acct-dep-10"],
  learn: [
    { type: "p", html: "A company keeps two sets of numbers: its accounts, for shareholders, and its tax return, for the tax office. They follow different rules. When the tax return lets you deduct something <i>earlier</i> than the accounts do, you pay less tax now and more later. That tax you owe later is a <b>deferred tax liability</b>." },
    { type: "example", title: "A 100 machine, year 1 (25% tax)", lines: [
      { label: "Accounting depreciation", math: "100 ÷ 10 years", result: "10" },
      { label: "Tax depreciation (illustrative number, not a real rate)", math: "faster than the accounts", result: "30" },
      { label: "Extra deduction on the tax return", math: "30 − 10", result: "20" },
      { label: "Tax expense on the income statement (pre-tax income 50)", math: "50 × 25%", result: "12.50" },
      { label: "Tax actually paid", math: "(50 − 20) × 25%", result: "7.50" },
      { label: "Deferred tax liability created", math: "12.50 − 7.50, or 20 × 25%", result: "5" }
    ], note: "In Canada the tax-return depreciation is called capital cost allowance; its maximum rates are set by the tax rules, not by the company." },
    { type: "why", title: "Why is it a liability?", html: "The machine can only be deducted once in total. Deducting more now means deducting less later, so later tax bills will be higher. The company owes that 5 in the future; on the cash flow statement it is added back now, because the expense was booked but not paid." },
    { type: "p", html: "A <b>deferred tax asset</b> is the reverse: tax saved in future. The commonest source is past losses: a company that lost money can use those losses to reduce tax on future profits. Another is a cost booked now but deductible only later, such as a warranty provision (an estimate of future repair costs, expensed now but deductible only when paid). It is only recorded if future profits look likely." },
    { type: "p", html: "In acquisitions made by buying the target's shares, writing up its assets usually creates a deferred tax liability, because the higher book value is not matched by a higher tax value. The M&A pages build on this." },
    { type: "quiz", q: "A company's tax expense is 12.50 but it paid 7.50 in cash. On the cash flow statement:", options: ["Add back 5 of deferred tax", "Subtract 5", "No adjustment"], a: 0, why: "Net income was reduced by 12.50 of tax, but only 7.50 left the bank. The 5 not yet paid is added back, like any non-cash expense." }
  ],
  skeleton: [
    "Two sets of books: accounts and tax return; different timing.",
    "DTL: deduct earlier for tax (faster tax depreciation); pay less now, more later.",
    "DTA: future tax savings, e.g. loss carryforwards.",
    "Cash flow: add back the deferred part of tax expense."
  ],
  say: [
    "They come from timing differences between the accounts and the tax return.",
    "A deferred tax liability arises when the tax return lets a company deduct something sooner than the accounts do, most often depreciation, which in Canada follows capital cost allowance schedules. The company pays less tax now than its income statement shows, but more later, so it records a liability for the tax it'll owe.",
    "A deferred tax asset is the reverse: a future tax saving, most commonly from past losses that can be used against future profits, or costs booked now that are deductible later.",
    "On the cash flow statement, an increase in the deferred tax liability is added back, because that part of the tax expense wasn't paid in cash."
  ],
  followUps: [
    { ask: "Why do acquisitions create deferred tax liabilities?", say: "When a buyer writes the target's assets up to fair value, future depreciation in the accounts goes up, but if it bought shares the tax values stay the same. So book tax expense will run below what's actually owed, and a deferred tax liability is recorded to reflect that." }
  ],
  traps: [
    "Saying a deferred tax liability is tax owed today: it is owed later.",
    "Forgetting that deferred tax assets need future profits to be worth anything."
  ],
  terms: [
    { term: "Deferred tax liability", def: "Answers: how much tax have we put off paying? Tax owed in future because the tax return deducted something sooner than the accounts." },
    { term: "Deferred tax asset", def: "A tax saving the company expects in future, for example from past losses." },
    { term: "Capital cost allowance", def: "Canada's tax-return depreciation, at maximum rates set by the tax rules." },
    { term: "Loss carryforward", def: "Past tax losses a company can use to reduce tax on future profits." }
  ],
  checks: [
    { label: "Accounting depreciation", expr: "100/10", expect: 10 },
    { label: "Extra tax deduction", expr: "30-10", expect: 20 },
    { label: "Tax expense", expr: "50*0.25", expect: 12.5 },
    { label: "Tax paid", expr: "(50-20)*0.25", expect: 7.5 },
    { label: "DTL", expr: "12.5-7.5", expect: 5 },
    { label: "DTL via deduction", expr: "20*0.25", expect: 5 }
  ]
});
// FILE-COMPLETE
