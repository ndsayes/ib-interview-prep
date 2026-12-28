// Accounting, Tier 2 (likely): nine questions that build on the Tier 1 pages.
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
    { type: "p", html: "Picture a shop that orders 10 jackets from a supplier at $10 each, so $100. The supplier wants cash now. The jackets go on the shelf, and the shop hopes to sell them for $15 each, so $150. (The question gives you the 100 and the 150. The 10 jackets are only there to make them easy to see.)", noStrip: "the jacket shop's own figures" },
    { type: "p", html: "At each step, ask one question: <b>has anything been delivered to a customer yet?</b> If yes, the income statement changes. If no, it doesn't, however much cash has moved." },

    { type: "p", html: "<b>Step 1. The shop buys the jackets.</b> Nothing has been delivered to a customer. So there is no sale and no cost. The shop isn't poorer either: it had $100 of cash and now has $100 of jackets. Goods waiting to be sold are called <b>inventory</b>. They are an asset because they should bring in cash later." },
    { type: "example", title: "Step 1: buy the 10 jackets for cash", lines: [
      { label: "Income statement: nothing sold", math: "", result: "0" },
      { label: "Cash flow statement: more inventory, so cash went out to get it", math: "", result: "−100" },
      { label: "Balance sheet: cash down, inventory up", math: "−100 + 100", result: "0" },
      { label: "Liabilities and equity: no change on this side either", math: "", result: "0: balances" }
    ] },
    { type: "why", title: "Why isn't the $100 a cost on the day you pay it?", html: "Because profit should set each sale against what that sale cost. If the shop counted 100 when it bought the jackets, it would show a loss in the month it stocked up and a huge profit in the month it sold them. Neither would be true. So the $100 waits on the balance sheet until the jackets go out of the door." },

    { type: "p", html: "<b>Step 2. The shop sells all 10 for $150 cash.</b> Now something has been delivered, so two things hit the income statement together. The $150 is <b>revenue</b>. The $100 the jackets cost comes off the shelf and becomes a cost, called <b>cost of goods sold</b>.", noStrip: "the jacket shop's own figures" },
    { type: "example", title: "Step 2: sell them all, on its own (25% tax)", lines: [
      { label: "Profit before tax: revenue less cost of goods sold", math: "150 − 100", result: "+50" },
      { label: "Tax at 25%, paid in cash", math: "50 × 25%", result: "−12.50" },
      { label: "<b>Net income</b>", math: "50 − 12.50", result: "+37.50" },
      { label: "Cash flow statement: the inventory that left the shelf is added back", math: "", result: "+100" },
      { label: "<b>Change in cash</b>", math: "37.50 + 100", result: "+137.50" },
      { label: "Balance sheet: cash up, inventory down", math: "137.50 − 100", result: "+37.50" },
      { label: "Equity: up by net income", math: "", result: "+37.50: balances" }
    ] },
    { type: "why", title: "Why add back 100 when the jackets are sold?", html: "Because net income has just taken off 100 for the jackets, and no cash left for them today. It left in step 1. If you don't put it back, you count the same 100 going out twice.<br><br><b>Another way to see it</b> is to count the notes in the till. In step 2 the shop takes in 150 and pays 12.50 of tax: 150 − 12.50 = 137.50. Same answer." },
    { type: "table", caption: "Both steps together ($)", head: ["Line", "Step 1", "Step 2", "Both"], rows: [
      ["Net income", "0", "+37.50", "<b>+37.50</b>"],
      ["Cash", "−100", "+137.50", "<b>+37.50</b>"],
      ["Inventory", "+100", "−100", "<b>0</b>"],
      ["Equity", "0", "+37.50", "<b>+37.50</b>"]
    ], note: "Look at the last column. Inventory went up and came back down, as if it had never been there. From start to finish the shop made 50, paid 12.50 of tax, and has 37.50 more cash. In an interview, ask first: \"Do you want each step on its own, or the total after both?\"" },

    { type: "p", html: "<b>What if only some of the jackets sell?</b> This is where people get stuck, so go back to the shelf. Inventory isn't a formula. It's a count of what is on the shelf, at what it cost. Jackets come in when you buy them. Jackets go out when you sell them. What you have left is what you started with, plus what came in, minus what went out. Say the shop starts the next year with 4 jackets, buys 10 and sells 8. (Those three are given. The rest we work out.)", noStrip: "the jacket shop's own figures" },
    { type: "example", title: "A year at the shop: follow the shelf ($10 a jacket)", lines: [
      { label: "On the shelf at the start: 4 jackets", math: "4 × 10", result: "40" },
      { label: "Came in: 10 jackets bought from the supplier", math: "10 × 10", result: "+100" },
      { label: "Went out: 8 jackets sold. <b>This is the cost of goods sold</b>", math: "8 × 10", result: "−80" },
      { label: "On the shelf at the end: 6 jackets", math: "40 + 100 − 80", result: "60" },
      { label: "<b>Change in inventory</b>: 2 more jackets than at the start", math: "60 − 40", result: "+20" }
    ], note: "<b>Opening + bought − used = closing.</b> The change is just the last two parts: bought − used, 100 − 80 = +20." },
    { type: "p", html: "So if a question tells you what was bought and gives you cost of goods sold, you already have the change in inventory. Cost of goods sold isn't only a line on the income statement. <b>It is also the amount that left the shelf.</b> Take it away from what was bought and you're done." },
    { type: "why", title: "Why doesn't it matter whether the jackets were bought with cash or on credit?", html: "Because the shelf doesn't know how you paid. Suppose the supplier agreed that the shop pays 70 now and 30 next month. Ten jackets still arrived, so inventory still goes up by 100, not by 70. How you paid is a separate question with its own line: the 30 you still owe is a <b>payable</b>, a liability.<br><br>So keep two questions apart. <b>What is on the shelf?</b> That's inventory. <b>What do I still owe for it?</b> That's payables.", noStrip: "the jacket shop's own figures" },
    { type: "example", title: "The same year on the cash flow statement", lines: [
      { label: "Already inside net income: cost of goods sold", math: "", result: "−80" },
      { label: "Inventory rose by 20: goods bought that no sale has used up yet", math: "", result: "−20" },
      { label: "Payables rose by 30: goods received that the shop hasn't paid for yet", math: "", result: "+30" },
      { label: "Cash that went to the supplier", math: "−80 − 20 + 30", result: "−70" }
    ], note: "And 70 is exactly what the shop paid. That is what these two lines are for: they turn the cost of what was <i>sold</i> into the cash paid for what was <i>bought</i>." },
    { type: "quiz", q: ["A company starts the year with 50 of inventory.", "It buys 120 more: 60 with cash and 60 on credit.", "Its cost of goods sold is 90.", "What is the change in inventory?"], options: ["Up 30", "Down 90", "Down 30", "Up 120"], a: 0, why: "Bought − used: 120 − 90 = +30, so the shelf goes from 50 to 80. (Down 90 counts only what left. Down 30 counts only the 60 paid in cash, but the goods bought on credit are on the shelf too. Up 120 forgets that some were sold.) The 60 on credit shows up as payables +60, unless some of it has been paid.", noStrip: "the question's own figures" },
    { type: "tool", id: "sim", preset: "sell_cash", caption: "Northfield sells C$10 of inventory for C$15: the same shape at one-tenth scale. Choose \"Buy $10 of inventory with cash\" in its list to see step 1.", noStrip: "the tool prints its own figures" }
  ],
  skeleton: [
    "Buy: nothing on the income statement. Cash −100, inventory +100.",
    "Sell: revenue 150, cost of goods sold 100, pre-tax 50, net income +37.50.",
    "Cash flow: 37.50 plus 100 of inventory added back = +137.50.",
    "Balance sheet: cash +137.50, inventory −100, equity +37.50.",
    "Both steps: cash and equity +37.50, inventory back where it began."
  ],
  say: [
    "I'll take each step on its own and assume 25% tax.",
    "When you buy the inventory, nothing hits the income statement, because nothing has been delivered to a customer. Cash is down 100, inventory is up 100, and it balances.",
    "When you sell it, revenue is 150 and cost of goods sold is 100, so pre-tax income is 50 and net income is 37.50. On the cash flow statement I start with 37.50 and add back the 100 decrease in inventory, because that cash left when we bought it. Cash is up 137.50. On the balance sheet, cash is up 137.50, inventory is down 100, and equity is up 37.50.",
    "Over both steps, cash and equity are each up 37.50. It's as if we just made a 50 profit and paid the tax."
  ],
  followUps: [
    { ask: "What if you bought it on credit from the supplier?", say: "At purchase, inventory and payables both rise 100. On the cash flow statement that's minus 100 and plus 100, so cash doesn't change. When the supplier is paid, payables and cash both fall 100. The income statement is the same as before, because it only cares about the sale." },
    { ask: "What if the customer pays later?", say: "Net income is still up 37.50, but receivables rise 150. If the tax is paid in cash now, cash from operations is 37.50 plus 100 for inventory minus 150 for receivables, so cash is down 12.50 at the sale. The tax goes out before the customer pays. When the customer does pay, cash rises 150." },
    { ask: "You know opening and closing inventory and cost of goods sold. How much did the company buy?", say: "Turn the shelf around: bought equals closing plus used minus opening. If inventory goes from 40 to 60 and cost of goods sold is 80, it bought 60 plus 80 minus 40, which is 100. That isn't always the cash paid, because some of it may still be owed to suppliers." }
  ],
  traps: [
    "Expensing the inventory when it is bought.",
    "Forgetting the inventory add-back at the sale and saying cash rises only 37.50.",
    "Counting only the goods paid for in cash when working out the change in inventory. Goods on credit are on the shelf too."
  ],
  terms: [
    { term: "Inventory", def: "Goods bought or made to sell. An asset until sold. Opening + bought − used = closing." },
    { term: "Cost of goods sold", def: "Answers: what did the goods we sold this period cost us? Moves inventory's cost onto the income statement at the time of sale." },
    { term: "Payables", def: "Amounts owed to suppliers for goods or services already received." }
  ],
  checks: [
    { label: "Jackets bought", expr: "10*10", expect: 100 },
    { label: "Jackets sold for", expr: "10*15", expect: 150 },
    { label: "Pre-tax income", expr: "150-100", expect: 50 },
    { label: "Tax", expr: "50*0.25", expect: 12.5 },
    { label: "Net income", expr: "50-12.5", expect: 37.5 },
    { label: "Cash at sale", expr: "37.5+100", expect: 137.5 },
    { label: "Cash at sale, counted directly", expr: "150-12.5", expect: 137.5 },
    { label: "Assets at sale", expr: "137.5-100", expect: 37.5 },
    { label: "Both steps: cash", expr: "-100+137.5", expect: 37.5 },
    { label: "Shelf: opening", expr: "4*10", expect: 40 },
    { label: "Shelf: went out", expr: "8*10", expect: 80 },
    { label: "Shelf: jackets left", expr: "4+10-8", expect: 6 },
    { label: "Shelf: closing", expr: "40+100-80", expect: 60 },
    { label: "Shelf: change", expr: "60-40", expect: 20 },
    { label: "Shelf: change as bought less used", expr: "100-80", expect: 20 },
    { label: "Still owed to the supplier", expr: "100-70", expect: 30 },
    { label: "Cash to the supplier", expr: "-80-20+30", expect: -70 },
    { label: "Quiz: change", expr: "120-90", expect: 30 },
    { label: "Quiz: closing", expr: "50+120-90", expect: 80 },
    { label: "Quiz: cash purchases only", expr: "60-90", expect: -30 },
    { label: "Quiz: bought in total", expr: "60+60", expect: 120 },
    { label: "On credit: cash at purchase", expr: "-100+100", expect: 0 },
    { label: "Customer pays later: cash at the sale", expr: "37.5+100-150", expect: -12.5 },
    { label: "Bought, worked backwards", expr: "60+80-40", expect: 100 }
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
    { type: "p", html: "A small company makes board games. It has an idea for a new one, but designing and printing a game costs money, and nobody knows yet if it will sell. So it announces the game and asks its fans to pay now. It will use their money to make the game and send it out in the autumn. The price is C$40, and 2,000 fans say yes. That's 2,000 × 40 = <span class=\"num\">C$80 thousand</span> in the bank before the game exists. (The price and the number of fans are given. From here on, everything is in C$ thousands.)" },

    { type: "p", html: "<b>Step 1. The cash arrives.</b> Is the 80 revenue? Not yet. Revenue counts when something is delivered to the customer, and the company has nothing to deliver. What it has is 80 in the bank and a promise to keep. That promise is called <b>deferred revenue</b>. \"Deferred\" just means put off until later." },
    { type: "why", title: "Why is it a liability, when getting paid early is a good thing?", html: "It is a good thing, and that's the point: the good part has already happened. The cash is in. This game will never bring in another dollar from those 2,000 fans. All that's left is the hard part. The company has to make the game, pay for the printing and the shipping, and deliver.<br><br><b>Another way to see it.</b> If the company gave up tomorrow, it would owe the fans their money back. Something you owe, whether it's money or a product, is a <b>liability</b>." },
    { type: "example", title: "Step 1: the fans pay up front (C$ thousands)", lines: [
      { label: "Income statement: nothing delivered, so no revenue. (We assume the tax comes when the revenue does)", math: "", result: "0" },
      { label: "Cash flow statement: start from net income", math: "", result: "0" },
      { label: "Deferred revenue went up, so <b>add</b> it", math: "", result: "+80" },
      { label: "Change in cash", math: "0 + 80", result: "+80" },
      { label: "Balance sheet: cash +80 on one side, deferred revenue +80 on the other", math: "", result: "balances" }
    ] },
    { type: "why", title: "Why do you add it, if it isn't revenue yet?", html: "This is the step people get backwards. The thinking goes: \"it's not earned yet, so I should take it out.\" But take it out of what? The cash flow statement starts from net income, and <b>the 80 was never in there</b>. There is nothing to take out.<br><br>So ask one question: <b>did cash move without net income knowing about it?</b> Here, 80 came into the bank and net income shows nothing. Net income is missing 80 of real cash. So you add it." },

    { type: "p", html: "<b>Step 2. The game is delivered.</b> Autumn comes and all 2,000 copies go out. The promise is kept, so the liability disappears, and the 80 finally counts as revenue. No cash comes in from the fans this time. They already paid." },
    { type: "example", title: "Step 2: delivery, on its own (C$ thousands)", lines: [
      { label: "Revenue: the games delivered", math: "", result: "+80" },
      { label: "Tax at 25%, paid in cash", math: "80 × 25%", result: "−20" },
      { label: "Net income", math: "80 − 20", result: "+60" },
      { label: "Cash flow statement: deferred revenue went down, so <b>subtract</b> it", math: "", result: "−80" },
      { label: "Change in cash: only the tax went out", math: "60 − 80", result: "−20" },
      { label: "Balance sheet: cash", math: "", result: "−20" },
      { label: "Balance sheet: deferred revenue down 80, equity up 60", math: "−80 + 60", result: "−20: balances" }
    ], note: "We've left out what it cost to make the games, so you can watch one thing at a time. In real life that cost would reach the income statement on delivery too." },
    { type: "why", title: "Why subtract it on the way down?", html: "Same question, opposite answer. Now net income includes 80 of revenue, but no fan paid anything this time. Net income is claiming 80 of cash that came in earlier. You already counted it in step 1. So you take it off." },
    { type: "table", caption: "Up, then back down (C$ thousands)", head: ["Line", "Fans pay", "Delivered", "Both"], rows: [
      ["Net income", "0", "+60", "<b>+60</b>"],
      ["Deferred revenue line", "+80", "−80", "<b>0</b>"],
      ["Change in cash", "+80", "−20", "<b>+60</b>"]
    ], note: "The gap between profit and cash is a <b>temporary difference</b>. It opens when the fans pay and reverses when the game ships. From start to finish it's an ordinary sale of 80 with 20 of tax: profit and cash both end up 60." },

    { type: "p", html: "<b>In a real company, it never gets back to zero.</b> Some customers are paying in advance while older orders are being delivered. So think of deferred revenue as a pile of promises. New payments add to the pile. Deliveries take away from it. Here are two later years at the games company, leaving tax and costs out. (The payments and deliveries are given. The rest we work out.)" },
    { type: "table", caption: "Two later years (C$ thousands)", head: ["The pile of promises", "It grows", "It shrinks"], rows: [
      ["Owed to customers at the start", "20", "50"],
      ["New money paid in advance", "+80", "+40"],
      ["Delivered, so it becomes revenue", "−50", "−70"],
      ["Owed to customers at the end", "50", "20"],
      ["<b>Change in deferred revenue</b>", "<b>+30</b>", "<b>−30</b>"],
      ["Revenue, plus or minus that change", "50 + 30 = 80", "70 − 30 = 40"]
    ], note: "Compare the last row with the second one. Revenue plus the change gives exactly the cash that came in: 80, then 40. That's the proof of the sign. <b>Deferred revenue up: add. Deferred revenue down: subtract.</b>" },

    { type: "p", html: "<b>You've been on the other side of this.</b> You buy a plane ticket in March and fly in July. Until you fly, the airline has your cash and owes you a seat. Or you pay C$120 for a year of software because it's cheaper than paying by the month. Each month the company delivers one month of it, so 120 ÷ 12 = 10 becomes revenue. After three months, 30 has been earned and 90 is still deferred revenue.", noStrip: "the subscription's own figures" },
    { type: "table", caption: "Deferred revenue is the mirror image of receivables", head: ["", "Receivable", "Deferred revenue"], rows: [
      ["What has happened", "Delivered", "Paid"],
      ["What hasn't", "Not paid yet", "Not delivered yet"],
      ["Who owes whom", "The customer owes you: an asset", "You owe the customer: a liability"],
      ["When it goes up", "Subtract: revenue without cash", "Add: cash without revenue"]
    ] },
    { type: "tool", id: "sim", preset: "prepay", caption: "A Northfield customer prepays C$10: cash and a liability rise together, and profit waits." },
    { type: "quiz", q: ["A software company's net income is 20.", "Its deferred revenue rose from 30 to 45 over the year.", "Nothing else differs between profit and cash.", "What is its cash from operations?"], options: ["35", "5", "20"], a: 0, why: "Deferred revenue rose by 15. Customers paid 15 that net income doesn't know about, so add it: 20 + 15 = 35. (5 subtracts the 15 because it \"isn't earned yet\", but it was never in the 20, so there is nothing to take out. 20 ignores the extra cash.)", noStrip: "the question's own figures" }
  ],
  skeleton: [
    "Cash collected before the product or service is delivered.",
    "A liability: the cash is already in, and the company still has to deliver or refund.",
    "Goes up: cash up, nothing on the income statement, so add it on the cash flow statement.",
    "Goes down on delivery: revenue up, no new cash, so subtract it.",
    "The mirror image of receivables. Common in pre-sales, tickets and subscriptions."
  ],
  say: [
    "Deferred revenue is cash a company has collected for something it hasn't delivered yet, like a pre-order or a year's subscription paid up front.",
    "It's a liability because the good part has already happened. The cash is in, and what's left is the obligation to deliver, or to refund the customer.",
    "Say customers prepay 100. On day one nothing hits the income statement. Cash is up 100 and deferred revenue is up 100. On the cash flow statement I add the increase, because cash came in that net income doesn't show.",
    "When the company delivers, the 100 becomes revenue. Take off 25% tax and net income rises 75. I subtract the 100 decrease, because that cash came in earlier. Over both steps, cash and equity are up 75.",
    "It's the mirror image of receivables, where you've delivered but haven't been paid."
  ],
  followUps: [
    { ask: "Is a big deferred revenue balance good or bad?", say: "Usually good. Customers are paying in advance, which helps fund growth and makes future revenue easier to see. But the company still has to deliver. And if new prepayments slow down, cash flow drops before revenue does, so I'd watch the trend." },
    { ask: "What if the company can't deliver and gives the money back?", say: "If nothing was delivered, it was never revenue, so nothing hits the income statement. Cash goes down and deferred revenue goes down by the same amount." }
  ],
  traps: [
    "Calling deferred revenue an asset because the company has the cash. The cash is the asset. The deferred revenue is the promise.",
    "Recording the whole prepayment as revenue on the day it is received.",
    "Subtracting an increase on the cash flow statement because it isn't earned yet. It was never in net income, so add it."
  ],
  terms: [
    { term: "Deferred revenue", def: "Answers: how much have customers paid us for things we haven't delivered yet? A liability that turns into revenue as the company delivers. Canadian companies' reports often call it a contract liability." },
    { term: "Temporary difference", def: "Here: a gap between profit and cash that opens at one step and reverses at a later one, because the cash and the delivery happen at different times." },
    { term: "Receivables", def: "Revenue earned but not yet collected. An asset; the mirror image of deferred revenue." },
    { term: "Liability", def: "Something the company owes: money, or goods and services already paid for." }
  ],
  checks: [
    { label: "Pre-sale cash, C$ thousands", expr: "2000*40/1000", expect: 80 },
    { label: "Tax on delivery", expr: "80*0.25", expect: 20 },
    { label: "Net income on delivery", expr: "80-20", expect: 60 },
    { label: "Cash on delivery", expr: "60-80", expect: -20 },
    { label: "Claims on delivery", expr: "-80+60", expect: -20 },
    { label: "Both steps: cash", expr: "80-20", expect: 60 },
    { label: "Both steps: deferred revenue", expr: "80-80", expect: 0 },
    { label: "Growing year: closing", expr: "20+80-50", expect: 50 },
    { label: "Growing year: change", expr: "50-20", expect: 30 },
    { label: "Growing year: cash collected", expr: "50+30", expect: 80 },
    { label: "Shrinking year: closing", expr: "50+40-70", expect: 20 },
    { label: "Shrinking year: change", expr: "20-50", expect: -30 },
    { label: "Shrinking year: cash collected", expr: "70-30", expect: 40 },
    { label: "Subscription: a month", expr: "120/12", expect: 10 },
    { label: "Subscription: earned after three months", expr: "3*10", expect: 30 },
    { label: "Subscription: still deferred", expr: "120-3*10", expect: 90 },
    { label: "Quiz: rise", expr: "45-30", expect: 15 },
    { label: "Quiz: cash from operations", expr: "20+15", expect: 35 },
    { label: "Quiz: subtracting instead", expr: "20-15", expect: 5 },
    { label: "Say: net income on 100", expr: "100*(1-0.25)", expect: 75 }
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

IBP.q({
  id: "acct-ratios",
  topic: "acct",
  tier: 2,
  order: 192,
  ask: "Which ratios tell you whether a company is healthy?",
  alsoAsked: ["Which financial ratios would you look at first?", "How would a lender judge whether a company can carry its debt?"],
  testing: "Whether you can start from what you want to know, pick the ratio that answers it, and say what a good or bad number means.",
  prereq: ["acct-links", "acct-working-capital", "acct-ebitda"],
  learn: [
    { type: "p", html: "Northfield owes its lenders C$50 million. Is that a lot? You can't tell. For a company that earns 5 a year it's a crushing amount. For one that earns 500 it's nothing. A <b>ratio</b> fixes that. It sets one number against another, so size drops out and you can compare.", lines: ["nf.bs.debt"] },
    { type: "p", html: "There are hundreds of ratios, and most of them you'll never need. Don't start from the list. <b>Start from what you want to know</b>, and each question brings its own ratio. There are five questions worth asking. We'll put each one to Northfield, using its 2025 statements (C$ millions)." },

    { type: "p", html: "<b>Question 1. Is it growing, and how much of each sale does it keep?</b> <b>Growth</b> is this year's revenue against last year's. We only have one year of Northfield's revenue, 100. Its plan for 2026, which we take as given, is 106. So the planned growth is 106 ÷ 100 − 1 = 6%. A <b>margin</b> is what is left out of every 100 of sales after some of the costs. Which costs you've taken off gives the margin its name.", lines: ["nf.is.rev", "nf.fc.rev1"] },
    { type: "example", title: "What Northfield keeps out of each 100 of sales", lines: [
      { label: "<b>Gross margin</b>: after what the products cost to make", math: "70 ÷ 100", result: "70%" },
      { label: "<b>EBITDA margin</b>: after the costs of running the business too", math: "30 ÷ 100", result: "30%" },
      { label: "<b>Net margin</b>: after everything, tax included", math: "15.75 ÷ 100", result: "15.75%" }
    ], note: "The gross margin tells you what each extra sale brings in to cover rent, office staff and everything else that doesn't rise with each unit sold. <b>EBITDA</b> is operating profit before depreciation, interest and tax: a rough stand-in for the cash the operations throw off.", refs: ["nf.is.rev", "nf.is.gp", "nf.is.ebitda", "nf.is.ni"] },

    { type: "p", html: "<b>Question 2. How heavy is the debt?</b> Set what the company owes against what it earns before paying lenders: debt ÷ EBITDA = 50 ÷ 30 = <span class=\"num\">1.67x</span>. This is the <b>leverage ratio</b>. Read it as years: if every dollar of EBITDA went to the lenders, the loans would be gone in about 1.67 years. Lower is safer.", lines: ["nf.is.ebitda", "nf.bs.debt"] },
    { type: "p", html: "<b>Question 3. Could it still pay the interest in a bad year?</b> Set what it earns against the interest bill: EBITDA ÷ interest = 30 ÷ 4 = <span class=\"num\">7.5x</span>. This is <b>interest coverage</b>. Northfield earns its interest seven and a half times over. Here higher is safer, because the extra is your cushion.", lines: ["nf.is.ebitda", "nf.is.int"] },
    { type: "p", html: "To see what the numbers feel like, load more debt onto the same Northfield. Keep its EBITDA at 30 and its interest rate at 8%. Then imagine a terrible year that cuts EBITDA in half, to 15.", lines: ["nf.is.ebitda", "nf.is.int", "nf.bs.debt"] },
    { type: "table", caption: "Same business, three amounts of debt (C$ millions)", head: ["", "Debt 50", "Debt 150", "Debt 300"], rows: [
      ["Interest at 8%", "4", "12", "24"],
      ["Debt ÷ EBITDA", "1.67x", "5x", "10x"],
      ["Interest coverage", "7.5x", "2.5x", "1.25x"],
      ["Coverage if EBITDA halves", "3.75x", "1.25x", "0.63x"]
    ], note: "Only the first column is the real Northfield. With 50 of debt it shrugs off the bad year. With 150 it scrapes through. With 300 it earns 15 and owes 24 of interest, so it can't pay. <b>Nothing about the business changed, only how much it borrowed.</b>" },

    { type: "p", html: "<b>Question 4. Is it making good use of the money people put in?</b> Think like an owner first. Over 2025 the owners had about 74 tied up in Northfield, and it earned them 15.75. That's about 21 cents a year on each dollar. This is <b>return on equity</b> (ROE). Now include the lenders' money as well: together they had about 124 tied up, and the business earned 18.75 for all of them. That's about 15 cents on each dollar, and it's <b>return on invested capital</b> (ROIC).", lines: ["nf.is.ebit", "nf.is.ni", "nf.bs0.debt", "nf.bs0.eq", "nf.bs.debt", "nf.bs.eq"] },
    { type: "example", title: "Northfield's returns, step by step (C$ millions)", lines: [
      { label: "Owners' money, halfway between the start and the end of the year", math: "(66.25 + 82) ÷ 2", result: "74.125" },
      { label: "<b>ROE</b>: net income on that money", math: "15.75 ÷ 74.125", result: "21.2%" },
      { label: "Owners' and lenders' money together (<b>invested capital</b>), averaged the same way", math: "(116.25 + 132) ÷ 2", result: "124.125" },
      { label: "What the business earned for all of them: EBIT of 25, less 25% tax", math: "25 × (1 − 25%)", result: "18.75" },
      { label: "<b>ROIC</b>: that profit on all the money", math: "18.75 ÷ 124.125", result: "15.1%" }
    ], note: "116.25 is 66.25 of equity + 50 of debt at the start. 132 is 82 + 50 at the end. EBIT is operating profit before interest and tax. EBIT less tax is called <b>NOPAT</b>, net operating profit after tax.", refs: ["nf.is.ebit", "nf.is.ni", "nf.bs0.debt", "nf.bs0.eq", "nf.bs.debt", "nf.bs.eq"] },
    { type: "why", title: "Why use the average, and why a different profit for each?", html: "<b>The average</b>, because profit builds up over a whole year, while the balance sheet is a photo of one day. The middle of the two photos is a fairer match.<br><br><b>The profit</b>, because it has to belong to the same people as the money under it. Net income is what's left for the owners after interest is paid, so it goes over the owners' money. ROIC counts the lenders' money too, so it needs a profit from before the lenders are paid." },
    { type: "why", title: "Why is ROE higher than ROIC here?", html: "Because of the debt. Suppose owners had put in all 124.125 themselves. There'd be no interest, so they'd earn the full 18.75: the same 15.1%. Instead Northfield borrowed part of the money at 8%, which costs 6% after tax, and earned about 15% on it. The owners keep the difference.<br><br>So a high ROE can mean a very good business, or just a lot of borrowing. ROIC tells you which. A useful test for ROIC: is it above what the money costs? Northfield's 15.1% is well above its <b>WACC</b> of 9.51%, the average return its owners and lenders ask for.", lines: ["nf.mk.rd", "nf.mk.rdat", "nf.mk.wacc"] },

    { type: "p", html: "<b>Question 5. How quickly does it turn its work into cash?</b> Follow the cash around. Northfield buys materials, and the goods sit in inventory. It sells them, and the customers take a while to pay. Meanwhile it takes a while to pay its own suppliers. Count each wait in days." },
    { type: "example", title: "Northfield's cash cycle, with year-end balances", lines: [
      { label: "Days the goods sit in inventory: inventory ÷ cost of goods sold", math: "10 ÷ 30 × 365", result: "121.67" },
      { label: "<b>Days to collect</b> from customers: receivables ÷ revenue", math: "15 ÷ 100 × 365", result: "54.75" },
      { label: "Days it takes to pay suppliers: payables ÷ cost of goods sold", math: "8 ÷ 30 × 365", result: "97.33" },
      { label: "<b>Cash conversion cycle</b>: the days its own cash is tied up", math: "121.67 + 54.75 − 97.33", result: "about 79" }
    ], note: "Shorter is better. Customers owe revenue, so receivables go over revenue. Inventory and supplier bills are recorded at cost, so they go over cost of goods sold.", refs: ["nf.is.rev", "nf.is.cogs", "nf.bs.rec", "nf.bs.inv", "nf.bs.pay"] },

    { type: "table", caption: "The five questions, and Northfield's answers", head: ["What you want to know", "Ratio", "Northfield", "Healthier"], rows: [
      ["Growing? Keeping enough?", "Growth, margins", "6% planned, 30% EBITDA", "Higher"],
      ["How heavy is the debt?", "Debt ÷ EBITDA", "1.67x", "Lower"],
      ["Safe in a bad year?", "EBITDA ÷ interest", "7.5x", "Higher"],
      ["Using the money well?", "ROIC, ROE", "15.1%, 21.2%", "Higher"],
      ["Quick to turn into cash?", "Cash cycle", "79 days", "Shorter"]
    ] },
    { type: "why", title: "Why can't you stop at the number?", html: "Because a ratio on its own says very little. Is 79 days good? Put it next to two things: <b>the same company in earlier years</b>, and <b>similar companies today</b>. A grocer is paid at the till, and a manufacturer waits for invoices, so comparing those two tells you nothing.<br><br>Then ask <b>why it moved</b>. ROE can jump because the tax rate fell, with the business no better than before. It can drop because the company paid off debt, which makes it safer, not weaker. The ratio tells you where to look. It doesn't tell you what you'll find." },
    { type: "quiz", q: ["Two similar companies, A and B.", "A: debt ÷ EBITDA 2x, interest coverage 10x, ROE 15%.", "B: debt ÷ EBITDA 6x, interest coverage 2x, ROE 25%.", "Which reading is right?"], options: ["B's higher ROE may just come from its debt, so compare ROIC first", "B is healthier, because it earns more on its owners' money", "A is under more strain, because its coverage number is higher"], a: 0, why: "B carries three times the debt for its size, and borrowing pushes ROE up. ROIC counts the lenders' money too, so it shows which business is really better. (The second reading skips the risk: B covers its interest only twice, so a bad year could sink it. The third has coverage backwards: 10x means A earns its interest ten times over.)", noStrip: "the two invented companies' own figures" }
  ],
  skeleton: [
    "Start from the question, not the list. Compare with its own past and with similar companies.",
    "Growth and margins: is it growing, and what does it keep of each sale?",
    "Debt ÷ EBITDA and interest coverage: how heavy is the debt, and is it safe in a bad year?",
    "ROIC and ROE: is it using the money well? Debt can flatter ROE.",
    "Days to collect and the cash cycle: how fast does it turn into cash?"
  ],
  say: [
    "I'd start with what I want to know, and I'd look at five things.",
    "First, growth and margins: is it growing, and how much of each sale does it keep? Second, leverage, which is debt to EBITDA. Third, interest coverage, EBITDA over interest, because it tells me how far profit could fall before the company struggles to pay its lenders.",
    "Fourth, returns. I'd look at return on invested capital as well as return on equity, because borrowing can push up return on equity without the business being any better. And fifth, how quickly it turns sales into cash: days to collect from customers, and the cash conversion cycle.",
    "None of these means much alone. I'd compare them with the company's own past and with similar companies, then ask why they moved."
  ],
  followUps: [
    { ask: "What's a safe level of debt to EBITDA?", say: "There's no single number. It depends on how steady the profits are. A business with long contracts can carry more than one whose sales swing with the economy. So I'd compare it with similar companies, and then run a bad year: if EBITDA fell by a third or a half, could it still cover its interest?" },
    { ask: "Can the cash conversion cycle be negative?", say: "Yes, and it's usually a good sign. A big grocer sells its stock in days, gets paid at the till, and pays suppliers weeks later. Its suppliers are funding the business. It's a worry only if the company is paying late because it can't pay on time." },
    { ask: "What's the difference between ROE and ROIC?", say: "ROE is net income over the owners' money only. ROIC is operating profit after tax over the owners' and lenders' money together. Debt can lift ROE, so if ROE is high and ROIC is ordinary, the borrowing is doing the work." }
  ],
  traps: [
    "Reciting a list of ratios without saying what each one tells you.",
    "Mixing up the directions: lower is safer for debt to EBITDA, higher is safer for interest coverage.",
    "Calling a high ROE good without checking how much debt is behind it."
  ],
  terms: [
    { term: "Margin", def: "What is left out of every 100 of sales after some of the costs. Gross margin is after what the products cost, EBITDA margin after running costs too, net margin after everything." },
    { term: "Leverage ratio", def: "Debt ÷ EBITDA. Answers: how heavy is the debt compared with what the business earns? Roughly, how many years of EBITDA it would take to repay it." },
    { term: "Interest coverage", def: "EBITDA divided by interest: how many times over profit covers interest." },
    { term: "Return on equity (ROE)", def: "Net income ÷ the owners' money in the company (book equity, usually averaged over the year). Answers: what does each dollar the owners have tied up earn in a year?" },
    { term: "Return on invested capital (ROIC)", def: "Operating profit after tax ÷ the owners' and lenders' money together. Answers: how good is the business at using money, whoever put it in?" },
    { term: "NOPAT", def: "Net operating profit after tax: EBIT minus the tax the company would pay if it had no debt." },
    { term: "Days to collect", def: "Receivables ÷ revenue × 365: how long customers take to pay, on average. Also called days sales outstanding." },
    { term: "Cash conversion cycle", def: "Days goods sit in inventory + days customers take to pay − days the company takes to pay its suppliers. Answers: how long is the company's own cash tied up?" }
  ],
  checks: [
    { label: "Planned growth, %", expr: "(106/100-1)*100", expect: 6 },
    { label: "Gross margin, %", expr: "70/100*100", expect: 70 },
    { label: "EBITDA margin, %", expr: "30/100*100", expect: 30 },
    { label: "Net margin, %", expr: "15.75/100*100", expect: 15.75 },
    { label: "Debt to EBITDA", expr: "50/30", expect: 1.67 },
    { label: "Interest coverage", expr: "30/4", expect: 7.5 },
    { label: "Interest on 50", expr: "50*0.08", expect: 4 },
    { label: "Interest on 150", expr: "150*0.08", expect: 12 },
    { label: "Interest on 300", expr: "300*0.08", expect: 24 },
    { label: "Leverage with 150", expr: "150/30", expect: 5 },
    { label: "Leverage with 300", expr: "300/30", expect: 10 },
    { label: "Coverage with 150", expr: "30/12", expect: 2.5 },
    { label: "Coverage with 300", expr: "30/24", expect: 1.25 },
    { label: "EBITDA halved", expr: "30/2", expect: 15 },
    { label: "Bad year, debt 50", expr: "15/4", expect: 3.75 },
    { label: "Bad year, debt 150", expr: "15/12", expect: 1.25 },
    { label: "Bad year, debt 300", expr: "15/24", expect: 0.63 },
    { label: "Average equity", expr: "(66.25+82)/2", expect: 74.125 },
    { label: "ROE, %", expr: "15.75/74.125*100", expect: 21.2, tol: 0.06 },
    { label: "Opening invested capital", expr: "66.25+50", expect: 116.25 },
    { label: "Closing invested capital", expr: "82+50", expect: 132 },
    { label: "Average invested capital", expr: "(116.25+132)/2", expect: 124.125 },
    { label: "NOPAT", expr: "25*(1-0.25)", expect: 18.75 },
    { label: "ROIC, %", expr: "18.75/124.125*100", expect: 15.1, tol: 0.06 },
    { label: "After-tax cost of debt, %", expr: "8*(1-0.25)", expect: 6 },
    { label: "Days in inventory", expr: "10/30*365", expect: 121.67 },
    { label: "Days to collect", expr: "15/100*365", expect: 54.75 },
    { label: "Days to pay suppliers", expr: "8/30*365", expect: 97.33 },
    { label: "Cash conversion cycle, days", expr: "10/30*365+15/100*365-8/30*365", expect: 79, tol: 0.5 },
    { label: "Quiz: B's debt load against A's", expr: "6/2", expect: 3 }
  ]
});
// FILE-COMPLETE
