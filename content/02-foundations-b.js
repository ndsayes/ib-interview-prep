// Foundations, file b (counting a period): fnd-sale, fnd-timing, fnd-lasting, fnd-ladder,
// fnd-where-profit-went. Ideas, not interview questions: tier 0, topic "fnd", never in Mock.
// Every number is BikeCo's first year (docs/FOUNDATIONS.md section 6: C$ thousands, tax 25%), or a new
// small situation in a `try` block, and is mirrored in each lesson's `checks` list.

IBP.q({
  id: "fnd-sale",
  title: "A sale: the business itself changes the owners' claim",
  topic: "fnd",
  tier: 0,
  order: 30,
  ask: "If a shop sells something for 40, did it just make 40? And whose is the gain?",
  alsoAsked: ["Who does a company's profit belong to?", "Why don't dividends appear on the income statement?"],
  testing: "Revenue, expenses and profit are changes in the owners' claim. Until that is concrete, an income statement is a list of names with nothing underneath.",
  prereq: ["fnd-company", "fnd-two-lists", "fnd-two-moves", "fnd-goods-suppliers"],
  learn: [
    { type: "predict",
      q: ["All amounts are in C$ thousands.",
          "BikeCo has bikes on its shelf that cost it 20. It sells them to a customer for 40 cash.",
          "Which lines on its two lists move? Whose is the extra 20?"],
      options: [
        { text: "Cash rises 40, and all 40 is profit, because profit is the money that came in.", right: false,
          because: "Tempting, because in everyday speech \"I made 40 today\" means 40 came in. But BikeCo also gave something up: bikes that cost it 20 left the shelf. It is 40 − 20 = 20 better off, not 40. Cash and profit part ways in the very first sale." },
        { text: "Cash rises 40 and bikes fall 20. The 20 is the owners', since nothing BikeCo owes changed.", right: true,
          because: "Yes. Two lines move on the \"has\" list (cash +40, inventory −20), so assets rise 20. The bank is still owed 40 and the supplier 20. What is left for the owners, equity, must therefore rise 20." },
        { text: "Only cash moves, by 40. The bikes' cost was dealt with when BikeCo bought them.", right: false,
          because: "Tempting, because the bikes were bought earlier. But buying them was a swap: a promise to pay became bikes on the shelf, an asset, and nobody was poorer. The bikes leave the shelf only now, so their cost comes off now, at the same moment the 40 comes in." },
        { text: "Cash rises 40 and bikes fall 20. The 20 is BikeCo's own, so nobody has a claim on it.", right: false,
          because: "Half right: the company is its own person and owns the cash. But everything it has is matched by a claim, a lender's or the owners'. The lenders' claim is fixed, so the extra 20 lands in the owners' claim. That is why the two lists stay equal." }
      ],
      lines: ["bk.e5.cash", "bk.e5.inv", "bk.e5.equip", "bk.e5.pay", "bk.e5.loan", "bk.e5.shcap"] },
    { type: "why", title: "Why is the profit 20 and not 40?", html: "In everyday speech \"revenue\" and \"profit\" both sound like money coming in. In accounts they measure something else: how much better off the owners are because of what the business did. The sale brought in 40 but used up bikes that cost 20, so the owners' claim rose by 20. How much cash came in is a separate question, with its own statement." },
    { type: "table", caption: "BikeCo's two lists, before and after the sale (C$ thousands)", head: ["Line", "Before", "After", "Change"], rows: [
      ["Cash", "40", "80", "+40"],
      ["Inventory (bikes on the shelf)", "80", "60", "−20"],
      ["Equipment", "40", "40", "0"],
      ["<b>Has, total</b>", "<b>160</b>", "<b>180</b>", "<b>+20</b>"],
      ["Payable (owed to the supplier)", "20", "20", "0"],
      ["Loan", "40", "40", "0"],
      ["Share capital (put in by owners)", "100", "100", "0"],
      ["Retained earnings (profit kept)", "0", "20", "+20"],
      ["<b>Claims, total</b>", "<b>160</b>", "<b>180</b>", "<b>+20</b>"]
    ], note: "\"Before\" is the position after events 1 to 5. Stop and explain before reading on: why does only the owners' line on the claims list move?" },
    { type: "steps", title: "Four names for what just happened", steps: [
      { title: "1. Revenue: 40", html: "<b>Revenue</b> (also sales) is the increase in what the owners have that comes from the business's own selling. It always arrives as an asset going up or a liability going down. Here the asset is cash. On a credit sale, it is a customer's promise to pay. A liability goes down when BikeCo services bikes a customer has already paid for: what it owes that customer falls." },
      { title: "2. Expense: 20", html: "An <b>expense</b> is the matching decrease: an asset going down or a liability going up. Usually it is because the business used something up to earn revenue. Here the bikes left the shelf. This expense has its own name, <b>cost of goods sold</b> (also <b>cost of sales</b>): what the goods sold cost BikeCo." },
      { title: "3. Profit: 40 − 20 = 20", html: "<b>Profit</b> is revenue minus expenses: the net increase in the owners' claim from running the business. Once every cost of the period is taken off, interest and tax included, you reach the last line. It is called <b>net income</b> (also net profit). It belongs to the owners, because the lenders are owed a fixed amount whatever the profit." },
      { title: "4. Retained earnings: +20", html: "Equity now has two parts. <b>Share capital</b> is what owners put in by buying shares (100). <b>Retained earnings</b> is profit kept in the business (20 so far). A dividend is paid out of retained earnings. It lowers equity, but it is a payout to owners, not an expense, so profit never sees it.",
        lines: ["bk.e6.shcap", "bk.e6.re"],
        hi: ["bk.e6.re"] }
    ] },
    { type: "why", title: "Why have an income statement at all, then?", html: "Because it explains the change. Equity changes for only two kinds of reason. One is owners putting money in or taking it out (new shares, dividends). The other is the business itself (every sale, every cost). The <b>income statement</b> (IFRS name: statement of profit or loss) lists the second kind for a period. Some items are the exception: they are reported separately, below net income. IFRS calls every increase of this second kind <b>income</b>. Revenue is the income from ordinary selling." },
    { type: "example", title: "BikeCo's equity over the whole year (C$ thousands)", lines: [
      { label: "Start of the year", math: "nothing yet", result: "0" },
      { label: "Owners buy shares (event 1)", math: "0 + 100", result: "100" },
      { label: "Profit for the year", math: "100 + 12", result: "112" },
      { label: "Dividend to owners (event 14)", math: "112 − 5", result: "107" }
    ], note: "Only the middle line comes from the income statement. The other two are dealings with owners. Retained earnings at year-end: 12 − 5 = 7. Share capital stays 100. The profit for the year is built in <b>The profit ladder: what is left at each rung</b>." },
    { type: "try",
      prompt: ["One day, two things happen at BikeCo."],
      factsLabel: "What happens",
      facts: ["BikeCo repairs a customer's bike for 5 cash.",
              "The repair uses spare parts from its shelf that cost it 1.",
              "The owners buy 10 of new shares."],
      asks: ["What are the repair's revenue, expense and profit?",
             "Which lines on the two lists move, and by how much?",
             "How much does equity rise in all?",
             "How much of that rise belongs on the income statement?"],
      hint: "Take the two events one at a time and ask of each: did the business do this, or did the owners?",
      answers: ["Revenue: 5<br>Expense, the spare parts used up: 1<br>Profit: 5 − 1 = 4",
                "Repair: cash +5, spare parts (inventory) −1, retained earnings +4<br>New shares: cash +10, share capital +10",
                "Profit kept: +4<br>New shares: +10<br>Equity: 4 + 10 = 14<br>Check, assets: 5 − 1 + 10 = 14, so the two lists stay equal",
                "Only the 4 of profit<br>The 10 is owners putting money in: it raises equity, but it is not income"],
      answer: "Profit is narrower than \"equity went up\". The income statement shows only what the business itself did, not money the owners put in." }
  ],
  skeleton: [
    "A sale brings in an asset and uses up goods: cash +40, inventory −20.",
    "Revenue 40 minus the expense (cost of goods sold) 20 = profit 20, and it is the owners'.",
    "Profit kept is retained earnings. Share capital is what owners put in. Dividends come out of retained earnings.",
    "The income statement explains why equity changed, apart from owners' money in or out."
  ],
  say: [
    "A sale makes the owners better off, but not by the cash that came in. When BikeCo sells bikes that cost 20 for 40, cash rises 40 and inventory falls 20. So it's 20 better off: revenue 40, cost of goods sold 20, profit 20.",
    "Lenders are owed the same, so the 20 belongs to the owners, in retained earnings. The income statement explains how equity changed, apart from owners putting money in or taking it out."
  ],
  followUps: [
    { ask: "Why don't dividends appear on the income statement?", say: "Because a dividend isn't a cost of running the business. It's the owners taking part of their claim out as cash. Cash and retained earnings both fall, but profit, which measures what the business itself did, doesn't change." }
  ],
  traps: [
    "\"Profit is the cash that came in.\" Cash rose 40, but bikes that cost 20 left the shelf: profit is 20.",
    "\"Revenue means cash received.\" Revenue is what selling adds to the owners' claim. It can arrive as cash, as a customer's promise to pay, or as a fall in what is owed.",
    "\"Retained earnings is money the company is holding.\" It is part of the owners' claim, built from profit kept. The lesson \"Where did the profit go?\" follows the cash."
  ],
  terms: [
    { term: "Revenue", def: "What customers are charged for the goods and services delivered. Also called sales. It arrives as an asset going up (cash, a customer's promise to pay) or a liability going down. It answers: how much did the business's own selling add to what the owners have this period, before any expense is taken off?" },
    { term: "Income", def: "The IFRS word for any increase in assets, or decrease in liabilities, that raises equity. Money put in by owners raises equity too, but it is not income. Revenue is the income from ordinary selling." },
    { term: "Expense", def: "What running the business used up, or cost the owners, this period. Formally, it is a decrease in assets or increase in liabilities that lowers equity. A payout to owners lowers equity too, but it is not an expense." },
    { term: "Cost of goods sold", def: "What the goods sold this period cost the company. Also called cost of sales. It is the expense recorded as goods leave the shelf." },
    { term: "Profit", def: "How much better off the owners are from what the business did this period. It is revenue minus expenses. After every expense, including interest and tax, it is net income." },
    { term: "Retained earnings", def: "The part of equity built from profit kept. Dividends come out of it. It is a claim, not a pile of cash. It answers: how much of all the profit ever made has the company kept rather than paid out?" },
    { term: "Income statement", def: "The statement of why equity changed over the period, apart from owners putting money in or taking it out. It runs from revenue, then expenses, down to net income. IFRS name: statement of profit or loss. Some items are reported separately, below net income." }
  ],
  unlocks: ["acct-three-statements", "acct-links"],
  checks: [
    { label: "Profit on the sale", expr: "40-20", expect: 20 },
    { label: "Cash after the sale", expr: "40+40", expect: 80 },
    { label: "Inventory after the sale", expr: "80-20", expect: 60 },
    { label: "Has, before (cash + inventory + equipment)", expr: "40+80+40", expect: 160 },
    { label: "Claims, before (supplier + loan + share capital)", expr: "20+40+100", expect: 160 },
    { label: "Has, after", expr: "80+60+40", expect: 180 },
    { label: "Claims, after", expr: "20+40+100+20", expect: 180 },
    { label: "Equity after shares and profit", expr: "0+100+12", expect: 112 },
    { label: "Equity at year-end", expr: "112-5", expect: 107 },
    { label: "Retained earnings at year-end", expr: "12-5", expect: 7 },
    { label: "Try: repair profit", expr: "5-1", expect: 4 },
    { label: "Try: assets rise", expr: "5-1+10", expect: 14 },
    { label: "Try: equity rises", expr: "4+10", expect: 14 }
  ]
});

IBP.q({
  id: "fnd-timing",
  title: "Earned versus collected, used up versus paid",
  topic: "fnd",
  tier: 0,
  order: 35,
  ask: "If the customer hasn't paid yet, has the sale happened? And if I've paid a bill, is it this year's cost?",
  alsoAsked: ["What's the difference between a cost, an expense and a payment?", "What's the difference between a receivable and deferred revenue?"],
  testing: "Profit counts what was earned and used up, not what was collected and paid. Without that, receivables, deferred revenue and every gap between profit and cash look arbitrary.",
  prereq: ["fnd-sale", "fnd-goods-suppliers", "fnd-level-flow"],
  learn: [
    { type: "predict",
      q: ["BikeCo hands a customer bikes priced at 60.",
          "By year-end the customer has paid 50 and still owes 10.",
          "How much revenue does BikeCo count this year?"],
      options: [
        { text: "50, because revenue is the money that has come in. The other 10 counts when paid.", right: false,
          because: "This is how a household thinks: money in is income. But BikeCo has done everything it promised. What it gained is 60: 50 of cash plus a right to collect 10, an asset as real as the cash. Revenue is that gain, 60. The unpaid 10 is a receivable." },
        { text: "60, because BikeCo has done its part, and the unpaid 10 is a gain: a right to be paid.", right: true,
          because: "Yes. Revenue counts when the business has done what it promised, whatever the cash timing. The 10 sits on the \"has\" list as a receivable. When the customer pays, cash simply replaces it." },
        { text: "Nothing yet, because the sale isn't finished until the customer has paid the full 60.", right: false,
          because: "In daily life \"finished\" often means \"paid\". But if BikeCo waited, this year's profit would leave out work already done, and next year's would include it. Profit is meant to show each period what that period achieved." },
        { text: "60, because the customer agreed to buy at 60, and revenue counts once the deal is agreed.", right: false,
          because: "Right number, wrong reason. An order on its own is not revenue. Suppose the customer had ordered in December for delivery in January. BikeCo would have done nothing yet, and nothing would count this year. The trigger is delivery, not the handshake." }
      ] },
    { type: "why", title: "Why does a sale count before the cash arrives?", html: "Household money runs on a <b>cash basis</b>: income when it lands, spending when it leaves. Company accounts use the <b>accrual basis</b>. Revenue counts when the business has done its part. Doing its part means handing over the goods, or giving the service. A year of service counts month by month, as it is given. A cost counts as an expense when it is used up to earn revenue. \"Counts\", \"is recorded\", \"is booked\" and \"is <b>recognized</b>\" all mean the same: it goes into this period's accounts. The reason is the period itself: owners and lenders want to see what this year achieved, not when cash happened to move." },
    { type: "p", html: "On the spending side, three words that mean the same in daily life mean three things in accounts. The <b>cost</b> of something is what it took to get it. The <b>expense</b> is the part used up in earning this period's revenue. The <b>payment</b> is cash leaving. One batch of BikeCo's bikes shows all three, as three different numbers." },
    { type: "example", title: "BikeCo's bikes: cost, payment and expense (C$ thousands)", lines: [
      { label: "Cost: bikes bought from the supplier (event 4)", math: "on credit", result: "80" },
      { label: "Payment: cash paid to the supplier (event 5)", math: "", result: "60" },
      { label: "Expense: cost of the bikes sold (events 6 and 7)", math: "20 + 30", result: "50" },
      { label: "Bought, not yet used: still on the shelf", math: "80 − 50", result: "30 inventory (asset)" },
      { label: "Received, not yet paid: still owed", math: "80 − 60", result: "20 payable (liability)" }
    ], note: "Stop and explain: why is this year's expense 50 and not the 60 paid? Because the expense follows the bikes that left the shelf, not the cash that left the bank." },
    { type: "table", caption: "The four timing gaps, with BikeCo at year-end", head: ["", "Counts first, cash later", "Cash or bill first, counts later"], rows: [
      ["<b>Selling</b>", "<b>Receivable</b> (asset): earned, not yet collected. The customer's unpaid 10.", "<b>Deferred revenue</b> (liability): collected, not yet earned. The 12 prepaid for next year's service plan."],
      ["<b>Using up</b>", "<b>Accrued bill</b> or payable (liability): used or received, not yet paid. The electricity bill of 2.", "<b>Inventory</b> or a <b>prepayment</b> (asset): paid for or owed, not yet used. Bikes still on the shelf, 30."]
    ], note: "Read each cell as two halves: what has happened, and what has not yet. The prepaid 12 is a liability because BikeCo owes a year of service or the money back. Bikes bought on credit and still on the shelf sit in two cells at once (not yet used, not yet paid). Selling \"on credit\" or \"on 30-day terms\" just means the customer pays later." },
    { type: "sort",
      title: "Which is it?",
      intro: "Twelve items like those in BikeCo's year, mixed. Is each one something BikeCo has, or something it owes? A cost used up this year? Or cash leaving that is no cost at all?",
      bins: [
        { id: "asset", label: "Asset: something it has" },
        { id: "liability", label: "Liability: something it owes" },
        { id: "expense", label: "Expense this year" },
        { id: "notexp", label: "Not an expense: borrowed money handed back, or a payout to owners" }
      ],
      items: [
        { text: "Bikes on the shelf, not yet sold", bin: "asset", why: "Bought to resell and not yet used up: inventory, an asset. Their cost becomes an expense (cost of goods sold) when they are sold." },
        { text: "What BikeCo still owes the power company for this year's electricity", bin: "liability", why: "An obligation to pay for something already received: an accrued bill. The owing is the liability. The power used is the expense." },
        { text: "The electricity BikeCo used this year", bin: "expense", why: "Used up running the shop this year, so it is this year's expense whether or not the bill is paid. Unpaid, the same event also creates a liability." },
        { text: "The 12 a customer paid in advance for next year's service plan", bin: "liability", why: "Cash came in, but the work is not done: BikeCo owes a year of service or the money back. This is deferred revenue. It becomes revenue next year as the service is given." },
        { text: "Wages for this month's work, paid on payday", bin: "expense", why: "The staff's work was used up this month running the business. It is an expense because it was used, not because it was paid." },
        { text: "The workshop equipment BikeCo still has at year-end, with three of its four years of use left", bin: "asset", why: "It will help earn revenue for three more years, so it is an asset. The year already used up is this year's expense. The equipment's cost is used up a slice at a time. The lesson <b>Things that last: depreciation and the cost basis</b> shows how." },
        { text: "Repaying 10 of the bank loan", bin: "notexp", why: "Cash and the loan both fall by 10: BikeCo hands back what it borrowed. Nothing is used up and equity does not move. Only interest is a cost of borrowing." },
        { text: "Interest on the loan for the year", bin: "expense", why: "The price of using the bank's money this year. Unlike repaying the loan, it leaves the owners poorer, so it is an expense." },
        { text: "A 5 dividend paid to the owners", bin: "notexp", why: "A payout to owners: cash and retained earnings fall, but nothing was used up to run the business, so profit is untouched." },
        { text: "The cost of the bikes sold this year", bin: "expense", why: "Cost of goods sold: those bikes left the shelf to earn this year's revenue, so their cost is this year's expense." },
        { text: "Rent paid in December for next year", bin: "asset", why: "Paid for but not yet used: a prepayment. BikeCo holds the right to use the shop next year. The prepayment becomes next year's expense." },
        { text: "Money a customer still owes for bikes already delivered", bin: "asset", why: "Earned but not yet collected: a receivable. A right to be paid is an asset." }
      ] },
    { type: "try",
      prompt: ["BikeCo's year ends on 31 December.", "In early December, it buys insurance and takes a customer's order."],
      factsLabel: "What happens",
      facts: ["Insurance: on 1 December, BikeCo pays 6 for six months, December to May.",
              "Order: a customer orders a bike for January delivery and pays nothing."],
      asks: ["Insurance: what are the cost and the payment?",
             "Insurance: what is this year's expense?",
             "Insurance: what sits on the balance sheet at year-end?",
             "Order: does anything count this year?"],
      hint: "Split the insurance by month. How much of it has been used up by 31 December?",
      answers: ["Cost: 6<br>Payment: 6, on 1 December<br>Lines: cash −6, prepayment (an asset) +6<br>A swap, so equity does not move",
                "Used up by 31 December: one month of six<br>Expense: 6 ÷ 6 = 1",
                "Prepayment: 6 − 1 = 5, still an asset at year-end<br>That 5 becomes next year's expense, month by month",
                "Nothing counts<br>BikeCo has not delivered and no cash has moved, so neither list changes<br>The revenue counts in January, when the bike is handed over"],
      answer: "Cost, payment and expense are three different numbers here: 6, 6 and 1. Revenue waits for delivery, not for the order." }
  ],
  skeleton: [
    "Revenue counts (is recognized) when the business has done its part, not when cash arrives or an order is placed.",
    "A cost becomes an expense when used up to earn revenue. Cost, expense and payment are three different things.",
    "Four gaps: receivable, deferred revenue, inventory or prepayment, payable or accrued bill."
  ],
  say: [
    "Profit is on the accrual basis. A sale counts when the business has done its part, and a cost when it's used up earning revenue, not when cash moves. So BikeCo books 60 of revenue though it has collected 50. The other 10 is a receivable.",
    "There are four gaps: earned but not collected, collected but not earned, paid for but not used, used but not paid. Each sits on the balance sheet until the cash catches up."
  ],
  followUps: [
    { ask: "Why is deferred revenue a liability and not revenue?", say: "Because the company has the cash but hasn't done the work. It owes the customer the service, or the money back, so it's an obligation. As it delivers, the liability shrinks and the same amount becomes revenue." }
  ],
  traps: [
    "\"Revenue is cash received.\" Revenue counts when the business has delivered. The cash may come before that, as deferred revenue. Or it may come after, as a receivable.",
    "\"An expense is cash paid.\" An expense is what was used up this period. A payment can be for something not yet used, such as inventory or a prepayment. Or it can be for something used earlier, such as a bill.",
    "\"A bill owed is an expense.\" The amount owed is a liability. The thing used up is the expense. They often arrive together, but they are different items."
  ],
  terms: [
    { term: "Recognized", def: "Recorded in the accounts. Also \"booked\" or \"counts\". It answers: in which period does this item go into the numbers?" },
    { term: "Accrual basis", def: "Counting what the business earned and used up this period, whenever the cash moved. Revenue counts when the business has done its part. For a service given over time, revenue counts as the service is given. A cost counts as an expense when it is used up to earn revenue." },
    { term: "Cash basis", def: "Counting income when cash arrives and spending when it leaves, as a household does. Company profit is not measured this way. The cash flow statement tracks cash separately." },
    { term: "Cost", def: "What it took to get something. One example is the 80 that BikeCo's bikes cost. A cost becomes an expense only as the thing is used up." },
    { term: "Payment", def: "Cash leaving the company. It can come before, with or after the related expense, or never match one at all (repaying a loan, a dividend)." },
    { term: "Receivable", def: "What customers owe for things already delivered. It is an asset: earned, not yet collected." },
    { term: "Deferred revenue", def: "What customers have paid for things not yet delivered. It is a liability: collected, not yet earned. It becomes revenue as the business delivers." },
    { term: "Prepayment", def: "Something paid for but not yet used. It is an asset that becomes an expense as it is used. Rent paid in advance is one example." },
    { term: "Accrued bill", def: "A liability for something already used but not yet paid. BikeCo's 2 of electricity is one. Strictly, accountants call it an accrual until the supplier's invoice arrives, and a payable once it has. This course calls BikeCo's 2 an accrued bill either way. Both mean used now, paid later." }
  ],
  unlocks: ["acct-three-statements", "acct-accrual-cash", "acct-deferred-revenue"],
  checks: [
    { label: "Receivable: sold minus collected", expr: "60-50", expect: 10 },
    { label: "Revenue on the credit sale: cash plus the right to collect", expr: "50+10", expect: 60 },
    { label: "Expense: cost of the bikes sold", expr: "20+30", expect: 50 },
    { label: "Inventory left", expr: "80-50", expect: 30 },
    { label: "Payable left", expr: "80-60", expect: 20 },
    { label: "Try: insurance used per month", expr: "6/6", expect: 1 },
    { label: "Try: prepayment at year-end", expr: "6-1", expect: 5 }
  ]
});

IBP.q({
  id: "fnd-lasting",
  title: "Things that last: depreciation and the cost basis",
  topic: "fnd",
  tier: 0,
  order: 40,
  ask: "BikeCo paid for its equipment once. Why does a cost for it show up every year, and is that money leaving?",
  alsoAsked: ["Is depreciation a cash cost?", "Does the balance sheet show what a company's assets are worth?"],
  testing: "Depreciation is the first expense with no cash attached. The add-back, the equipment schedule and the \"depreciation up 10\" walk all assume you know what it is and what it is not.",
  prereq: ["fnd-timing", "fnd-two-moves", "fnd-level-flow"],
  learn: [
    { type: "predict",
      q: ["At the start of the year, BikeCo paid 40 for workshop equipment useful for four years.",
          "At year-end, its accounts show 10 of depreciation.",
          "What is that 10?"],
      options: [
        { text: "How much the equipment's resale price fell this year: a dealer would now pay about 10 less.", right: false,
          because: "This is the everyday meaning of \"depreciate\". It is right for a used car's price, which is exactly why it misleads here. The accounts do not ask a dealer: the 10 would be charged even if used-equipment prices rose this year." },
        { text: "Money BikeCo sets aside each year so that in four years it can afford new equipment.", right: false,
          because: "A sensible habit, but not what depreciation is. No cash moves and no fund appears: BikeCo's bank balance is the same whether the accounts charge 10 or 20. A replacement fund would mean saving cash separately." },
        { text: "A quarter of the 40 it cost, since this year used a quarter of its life. No cash leaves now.", right: true,
          because: "Yes. The 40 left the bank on purchase day, a swap of cash for equipment. Depreciation spreads that cost over the years the equipment helps earn revenue, so each year's profit carries its share." },
        { text: "Cash spent this year on the equipment's wear and tear: oil, repairs and new parts.", right: false,
          because: "Repairs and parts are real costs, but they are separate running costs, paid when they happen. Depreciation is the using-up of the equipment's original cost, and nothing is paid when it is charged." }
      ] },
    { type: "why", title: "Why spread the cost instead of charging 40 in year one?", html: "Because the equipment helps earn revenue in all four years. An expense is what was used up to earn this period's revenue, and this year used up a quarter. Charging all 40 now would make year one look awful and years two to four better than they were. In everyday speech \"depreciate\" means \"lose value\". In accounts, <b>depreciation</b> means spreading a cost over the asset's <b>useful life</b>. The two can be far apart. For an <b>intangible</b> asset (no physical form, such as a licence) the same spreading is called <b>amortization</b>." },
    { type: "example", title: "BikeCo's equipment, year by year (C$ thousands)", lines: [
      { label: "Depreciation each year (nothing left of it at the end)", math: "40 cost ÷ 4 years", result: "10" },
      { label: "Year 1: opening + bought − depreciation", math: "0 + 40 − 10", result: "30 at year-end" },
      { label: "Year 2", math: "30 opening + 0 bought − 10 depreciation", result: "20" },
      { label: "Year 3", math: "20 − 10", result: "10" },
      { label: "Year 4", math: "10 − 10", result: "0: fully used up" },
      { label: "Total charged over the life", math: "4 × 10", result: "40, the cash paid on day one" }
    ], note: "Stop and explain: the equipment line rose by 30 in year one. Why is that two separate flows, not one? The first flow is 40 bought, with cash out on purchase day. The second is 10 depreciated, an expense with no cash." },
    { type: "p", html: "Depreciation is a <b>non-cash charge</b>: it lowers profit, but no cash leaves when it is charged. On the balance sheet, the equipment sits at what it cost less all the depreciation charged so far. The depreciation charged so far is called <b>accumulated depreciation</b>. After year one, that gives 40 − 10 = 30. That leftover is its <b>book value</b>. Equipment, buildings and vehicles are grouped as <b>property, plant and equipment</b> (PP&E). PP&E is one main kind of <b>long-lived</b> asset: useful for more than a year. Long-lived is also called non-current or long-term.",
      lines: ["bk.is.dep", "bk.bs.equip"],
      hi: ["bk.bs.equip"] },
    { type: "why", title: "Why is book value not what the asset would sell for?", html: "Because nobody asked a buyer. A dealer might pay 15 or 35 for BikeCo's equipment. The accounts say 30 either way. Long-lived assets are carried <i>mostly</i> at cost less depreciation. That is because accounts assume the business carries on using them, not selling them off. Two cases differ from this, and later lessons cover both. A few kinds are carried at current value. And an asset that clearly cannot earn back its book value is written down. Book value and sale price part ways for the whole company too. BikeCo's book equity, 107, is the owners' claim on what the books record. It is not what someone would pay for BikeCo.",
      lines: ["bk.bs.equip", "bk.bs.te"],
      hi: ["bk.bs.equip", "bk.bs.te"] },
    { type: "try",
      prompt: ["It is BikeCo's second year, and it adds a second machine to its workshop."],
      facts: ["The first machine cost 40, spread evenly over its four-year life.",
              "Its book value at the start of year two is 30.",
              "On day one of year two, BikeCo buys a second machine for 20 cash.",
              "The second machine's cost is spread evenly over its five-year life.",
              "Each machine's cost is fully used up by the end of its life."],
      asks: ["What is year two's total depreciation?",
             "What is the equipment's book value at the end of year two?",
             "How much cash left BikeCo for equipment in year two?",
             "A friend says the equipment would sell for its book value. What do you tell him?"],
      hint: "Two machines, two slices. Then opening + bought − depreciation = closing.",
      answers: ["Old machine: 40 ÷ 4 = 10<br>New machine: 20 ÷ 5 = 4<br>Total: 10 + 4 = 14",
                "Opening: 30<br>Bought: +20<br>Depreciation: −14<br>Closing: 30 + 20 − 14 = 36",
                "Cash for equipment: 20, the new machine's price, paid on purchase<br>The 14 of depreciation moves no cash",
                "What the machines cost: 40 + 20 = 60<br>Used up so far: 10 + 14 = 24<br>Book value: 60 − 24 = 36<br>Nobody has offered 36. Second-hand they might fetch more or less"],
      answer: "Book value is cost less the part used up so far, not a price anyone has offered. The accounts keep showing cost less depreciation until the machines are sold or written down." }
  ],
  skeleton: [
    "A long-lived asset's cost is spread over its useful life: depreciation (amortization for intangibles).",
    "Depreciation is an expense with no cash. The cash left on purchase day. Not lost market value, not a fund.",
    "Opening + bought − depreciation = closing: 0 + 40 − 10 = 30.",
    "Book value is cost less depreciation so far, not a sale price."
  ],
  say: [
    "Depreciation spreads what a long-lived asset cost over the years it helps earn revenue. BikeCo's 40 of equipment lasting four years gives 10 a year. It's an expense, but no cash leaves when it's charged. The cash left on purchase day.",
    "It isn't the fall in market price and it isn't money set aside. The asset sits at cost less depreciation so far, 30 after year one, so book value isn't what it would sell for."
  ],
  followUps: [
    { ask: "Is depreciation a cash cost?", say: "No. The cash left when the asset was bought. Depreciation just charges each year its share of that cost. The equipment does save tax over its life, through the tax office's own version of the deduction. In Canada that is capital cost allowance, which follows its own schedule. But the depreciation charge itself moves no cash." }
  ],
  traps: [
    "\"Depreciation is the fall in what the asset would sell for.\" It spreads the cost over the useful life. Market prices play no part.",
    "\"Depreciation is cash set aside for a replacement.\" No cash moves when it is charged. The cash left on purchase day.",
    "\"The balance sheet shows what assets are worth.\" It shows them mostly at cost less depreciation so far, which can be far from any sale price."
  ],
  terms: [
    { term: "Depreciation", def: "The cost of a long-lived asset, spread over the asset's useful life. It is an expense with no cash moving when it is charged. It is not a fall in market price, and not a fund. It answers: how much of a long-lived asset's cost did this period use up?" },
    { term: "Useful life", def: "The number of years an asset will help earn revenue. It sets the yearly depreciation. Here, that is cost ÷ useful life." },
    { term: "Amortization", def: "The same spreading of cost as depreciation, for intangible assets such as licences or software." },
    { term: "Intangible asset", def: "An asset with no physical form that the company controls and expects to benefit from. Examples: a licence, a patent, software." },
    { term: "Non-cash charge", def: "An expense that moves no cash when it is charged, such as depreciation or amortization. The cash flow statement adds it back to net income." },
    { term: "Accumulated depreciation", def: "How much of an asset's cost has been charged as depreciation so far. Cost minus accumulated depreciation is its book value." },
    { term: "Book value", def: "The amount at which the accounts carry an item. Also called carrying amount. For long-lived assets, it is mostly cost less accumulated depreciation. A company's book value means its book equity: assets minus liabilities. It is not a market price." },
    { term: "Property, plant and equipment (PP&E)", def: "Long-lived physical assets used to run the business: machines, buildings, vehicles. They are carried mostly at cost less accumulated depreciation." },
    { term: "Long-lived asset", def: "An asset expected to help the business for more than a year. Also called non-current or long-term. Equipment is one. Bikes bought to resell are not." }
  ],
  unlocks: ["acct-accrual-cash", "acct-three-statements", "acct-links", "acct-dep-10", "acct-writedown"],
  checks: [
    { label: "Depreciation per year", expr: "40/4", expect: 10 },
    { label: "Year 1 closing", expr: "0+40-10", expect: 30 },
    { label: "Year 2 closing", expr: "30+0-10", expect: 20 },
    { label: "Year 3 closing", expr: "20-10", expect: 10 },
    { label: "Year 4 closing", expr: "10-10", expect: 0 },
    { label: "Total over the life", expr: "4*10", expect: 40 },
    { label: "Book value after year 1", expr: "40-10", expect: 30 },
    { label: "BikeCo book equity at year-end", expr: "100+12-5", expect: 107 },
    { label: "Try: new machine depreciation", expr: "20/5", expect: 4 },
    { label: "Try: total depreciation year 2", expr: "10+4", expect: 14 },
    { label: "Try: closing book value year 2", expr: "30+20-14", expect: 36 },
    { label: "Try: total cost", expr: "40+20", expect: 60 },
    { label: "Try: accumulated depreciation", expr: "10+14", expect: 24 },
    { label: "Try: cost less accumulated", expr: "60-24", expect: 36 }
  ]
});

IBP.q({
  id: "fnd-ladder",
  title: "The profit ladder: what is left at each rung",
  topic: "fnd",
  tier: 0,
  order: 45,
  ask: "Between revenue at the top and net income at the bottom there are several \"profits\". What is each one telling me?",
  alsoAsked: ["Walk me down the income statement from revenue to net income.", "Why does a $10 expense lower net income by only $7.50?"],
  testing: "The interview lessons open with a six-rung income statement. Each rung is just what is left after one more group of costs. The split between running and funding the business drives EBITDA, enterprise value and every after-tax figure.",
  prereq: ["fnd-sale", "fnd-lasting", "fnd-company"],
  learn: [
    { type: "predict",
      q: ["BikeCo's revenue was 100 and its net income 12.",
          "In between, its income statement shows gross profit, operating profit and profit before tax.",
          "Why show several profits?"],
      options: [
        { text: "Each is what is left after paying the next in line: suppliers, the equipment, the lenders, the tax office.", right: false,
          because: "Close, and very common, but one rung breaks it: nobody is paid for depreciation. The equipment's cash left on purchase day. This year's 10 is the share used up. The rungs take off groups of expenses, not payments. Some were paid, some not yet, and depreciation never will be." },
        { text: "Each is what is left after taking off one more group of costs, from the products down to tax.", right: true,
          because: "Yes. Each rung answers a different question, and different readers watch different rungs. A lender looks at what is left before interest, an owner at the bottom line." },
        { text: "The upper rungs show cash that came in, and the lower ones show accounting profit.", right: false,
          because: "None of the rungs is cash. Every rung is built from revenue and expenses on the accrual basis. So even the top ones include sales not yet collected and bills not yet paid. Cash has its own statement." }
      ] },
    { type: "example", title: "BikeCo's profit ladder for the year (C$ thousands)", lines: [
      { label: "Revenue", math: "40 cash sale + 60 credit sale", result: "100" },
      { label: "Gross profit: after what the bikes cost", math: "100 − 50 cost of goods sold", result: "50" },
      { label: "Operating profit (EBIT): after running costs and depreciation", math: "50 − 20 wages, rent, electricity − 10 depreciation", result: "20" },
      { label: "Profit before tax: after the lenders' interest", math: "20 − 4 (40 × 10%)", result: "16" },
      { label: "Net income: after tax, left for the owners", math: "16 − 4 (16 × 25%)", result: "12" }
    ], note: "Running costs: 18 of wages and rent plus 2 of electricity = 20. Bigger companies split this group into selling, general and administrative costs and research. The rung works the same way. EBIT means earnings before interest and tax. Stop and explain: why does the 10 of depreciation sit above interest, not below it?" },
    { type: "why", title: "Why does interest sit below operating profit?", html: "Because it is about how BikeCo is <b>funded</b>, not how it is <b>run</b>. Picture two identical shops. One is funded partly by a bank loan, the other by its owners alone. They have the same bikes, the same staff and the same operating profit. They differ only from the interest rung down. Everything above interest is <b>operating</b> (running the business). Interest is <b>financing</b>, the price of the lenders' money. Depreciation sits above, because using up equipment is part of running the shop, even though nobody is paid for it." },
    { type: "p", html: "Tax is charged on profit after the costs the tax office accepts. These are called <b>deductible</b> costs. Most business costs are deductible, and interest generally is. So an extra deductible cost is shared. It lowers profit before tax by its full amount, and tax by 25% of it." },
    { type: "example", title: "An extra deductible cost of 10 (tax 25%)", lines: [
      { label: "Profit before tax", math: "16 − 10", result: "6" },
      { label: "Tax", math: "6 × 25%", result: "1.50 (was 4: 2.50 less)" },
      { label: "Net income", math: "6 − 1.50", result: "4.50 (was 12)" },
      { label: "Cost to the owners", math: "12 − 4.50 = 10 × (1 − 25%)", result: "7.50" }
    ], note: "So \"times one minus the tax rate\" is shorthand. A deductible cost of x costs the owners x minus the tax it saves: x − 25% of x. Here, as in most interview questions, the tax office's profit is taken to equal the accounts' profit. A later lesson covers when they differ." },
    { type: "p", html: "One more name you will meet at once: <b>EBITDA</b> is operating profit before depreciation and amortization, 20 + 10 = 30 for BikeCo. It is a rough stand-in for the cash the operations produce, not cash flow. The EBITDA lesson builds it and explains why bankers use it.",
      lines: ["bk.is.dep", "bk.is.ebit"],
      hi: ["bk.is.dep", "bk.is.ebit"] },
    { type: "try",
      prompt: ["It is BikeCo's second year. Two of its costs go up."],
      facts: ["Last year: gross profit 50, operating profit 20, interest 4.",
              "Last year: profit before tax 16, tax 4, net income 12.",
              "Tax is 25% of profit before tax.",
              "This year, BikeCo pays 8 more rent.",
              "This year, a bigger loan means 4 more interest.",
              "Both extra costs are deductible."],
      same: "Revenue, cost of goods sold, depreciation and the other running costs repeat last year's numbers.",
      asks: ["Which rung does each extra cost change first?",
             "What are operating profit, profit before tax, tax and net income?",
             "How much does each extra cost take from the owners?"],
      hint: "Rent is part of running the shop. Interest is the price of funding it. Then tax is 25% of what is left.",
      answers: ["Rent: a running cost, so it first changes operating profit<br>Interest: a funding cost, so it first changes profit before tax and nothing above it",
                "Operating profit: 20 − 8 = 12<br>Interest: 4 + 4 = 8<br>Profit before tax: 12 − 8 = 4<br>Tax: 4 × 25% = 1<br>Net income: 4 − 1 = 3",
                "Each costs its amount × (1 − 25%), because tax falls too<br>Rent: 8 × 75% = 6<br>Interest: 4 × 75% = 3<br>Together: 6 + 3 = 9, exactly the fall in net income from 12 to 3"],
      answer: "Start from last year's rungs and take off only what changed. The repeated numbers get no line of their own, because only a cost that changed moves a rung. Gross profit, 50, does not move at all. Each extra cost is deductible, so the tax office carries a quarter of it." }
  ],
  skeleton: [
    "Revenue − cost of goods sold = gross profit (100 − 50 = 50).",
    "− running costs and depreciation = operating profit, EBIT (20): running the business.",
    "− interest = profit before tax (16). Interest is the cost of funding. − tax = net income (12), the owners'.",
    "Tax is on profit, so a deductible cost of x costs owners x × (1 − 25%)."
  ],
  say: [
    "Each rung is what's left after one more group of costs. BikeCo: revenue 100, less cost of goods sold 50, gives gross profit of 50. Less running costs and depreciation gives operating profit of 20: what running the business earns.",
    "Less 4 of interest, the cost of funding, gives profit before tax of 16. Less 25% tax gives net income of 12, the owners'. Because tax is on profit, a deductible 10 costs owners 7.50."
  ],
  followUps: [
    { ask: "Is EBITDA the same as cash?", say: "No. It's operating profit before depreciation and amortization, so it skips one non-cash charge. But it still counts sales not yet collected, and it ignores what's spent on equipment, interest and tax. It's a rough stand-in for operating cash, useful for comparing companies, not cash flow." }
  ],
  traps: [
    "\"Depreciation is a payment to someone.\" Nobody is paid at that rung: it is this year's share of the equipment's cost, paid on purchase day.",
    "\"Interest is a running cost.\" It is the price of how the business is funded, so it sits below operating profit.",
    "\"A cost of 10 lowers net income by 10.\" If it is deductible, tax falls 2.50, so net income falls 10 × (1 − 25%) = 7.50."
  ],
  terms: [
    { term: "Gross profit", def: "What is left from sales after what the products themselves cost. It is revenue minus cost of goods sold." },
    { term: "Operating profit (EBIT)", def: "What running the business earns, before how it is funded and before tax. It is gross profit minus running costs and depreciation and amortization. EBIT: earnings before interest and tax." },
    { term: "Operating", def: "Running the business: buying, selling, paying staff and rent, using equipment. The opposite of financing, which is how the business is funded by lenders and owners." },
    { term: "Profit before tax", def: "What is left before the tax office's share. It is operating profit minus interest. Also pre-tax income." },
    { term: "Net income", def: "What is left for the owners. It is the last rung: profit after every expense, interest and tax included. Also net profit or the bottom line." },
    { term: "Deductible", def: "A cost the tax office lets the company subtract before working out taxable profit. A deductible cost of x lowers tax by x times the tax rate." },
    { term: "EBITDA", def: "What the operations earn before depreciation and amortization, interest and tax. It is operating profit plus depreciation and amortization. It is a rough stand-in for the cash the operations produce, used to compare companies however they are financed. It is not cash flow." }
  ],
  unlocks: ["acct-three-statements", "acct-ebitda", "acct-dep-10", "ev-multiples-match", "dcf-ufcf"],
  checks: [
    { label: "Revenue", expr: "40+60", expect: 100 },
    { label: "Cost of goods sold", expr: "20+30", expect: 50 },
    { label: "Gross profit", expr: "100-50", expect: 50 },
    { label: "Running costs", expr: "18+2", expect: 20 },
    { label: "Operating profit (EBIT)", expr: "50-20-10", expect: 20 },
    { label: "Interest", expr: "40*0.10", expect: 4 },
    { label: "Profit before tax", expr: "20-4", expect: 16 },
    { label: "Tax", expr: "16*0.25", expect: 4 },
    { label: "Net income", expr: "16-4", expect: 12 },
    { label: "EBITDA", expr: "20+10", expect: 30 },
    { label: "Extra cost: profit before tax", expr: "16-10", expect: 6 },
    { label: "Extra cost: tax", expr: "6*0.25", expect: 1.5 },
    { label: "Extra cost: tax saved", expr: "4-1.5", expect: 2.5 },
    { label: "Extra cost: net income", expr: "6-1.5", expect: 4.5 },
    { label: "Extra cost: fall in net income", expr: "12-4.5", expect: 7.5 },
    { label: "Extra cost: 10 x (1 - 25%)", expr: "10*(1-0.25)", expect: 7.5 },
    { label: "Try: operating profit", expr: "20-8", expect: 12 },
    { label: "Try: interest", expr: "4+4", expect: 8 },
    { label: "Try: profit before tax", expr: "12-8", expect: 4 },
    { label: "Try: tax", expr: "4*0.25", expect: 1 },
    { label: "Try: net income", expr: "4-1", expect: 3 },
    { label: "Try: rent cost to owners", expr: "8*(1-0.25)", expect: 6 },
    { label: "Try: interest cost to owners", expr: "4*(1-0.25)", expect: 3 },
    { label: "Try: together", expr: "6+3", expect: 9 },
    { label: "Try: fall in net income", expr: "12-3", expect: 9 }
  ]
});

IBP.q({
  id: "fnd-where-profit-went",
  title: "Where did the profit go?",
  topic: "fnd",
  tier: 0,
  order: 50,
  ask: "BikeCo made 12 of profit this year. Where is it now?",
  alsoAsked: ["Is retained earnings the same as cash?", "How do you get from net income to cash from operations?"],
  testing: "The cash flow statement is profit corrected back to cash. The corrections are exactly the gaps already met. Seeing that first makes it a story rather than a list of add-backs.",
  prereq: ["fnd-ladder", "fnd-timing", "fnd-lasting"],
  learn: [
    { type: "predict",
      q: ["BikeCo made 12 of profit, paid a 5 dividend and kept 7, so retained earnings at year-end is 7.",
          "Its cash rose by 101 over the year.",
          "Where is the 7 of retained earnings now?"],
      options: [
        { text: "In the bank: retained earnings is profit kept, so 7 of the 101 of cash is it.", right: false,
          because: "\"Earnings\" and the everyday \"reserves\" sound like money held. But retained earnings sits on the claims list. It says how much of the owners' claim came from profit kept, not which asset holds it. Below you will see the profit's cash did not simply stay in the bank." },
        { text: "Nowhere in particular: it is part of the owners' claim. The profit's cash may now be other assets, or gone.", right: true,
          because: "Yes. Equity is a claim on all the assets together. Profit raised that claim. The cash it brought in then went wherever BikeCo sent it." },
        { text: "The cash rose 101, so the profit was really 101. The 12 is just an accounting figure.", right: false,
          because: "Most of the 101 never had anything to do with profit: 100 came from owners buying shares and 40 from the bank. Borrowing or selling shares brings cash in but makes nobody better off, because a claim rises with it." }
      ] },
    { type: "why", title: "Why isn't retained earnings cash?", html: "Because the two lists answer different questions. The \"has\" list says what BikeCo holds at year-end: cash 101, receivable 10, bikes 30, equipment 30, total 171. The claims list says whose it is. Others are owed 64: the bank 30, the supplier 20, the power company 2 and the prepaying customer 12. The owners' claim is 107, of which 7 is profit kept. No line on the claims list is a pile of cash. The owners' 107 is a claim on everything BikeCo has, after what it owes.",
      lines: ["bk.bs.cash", "bk.bs.rec", "bk.bs.inv", "bk.bs.equip", "bk.bs.ta", "bk.bs.tl", "bk.bs.re", "bk.bs.te"],
      hi: ["bk.bs.cash", "bk.bs.re"] },
    { type: "example", title: "From profit to cash from running the business (C$ thousands)", lines: [
      { label: "Net income", math: "from the ladder", result: "12" },
      { label: "Put back depreciation: charged, no cash left this year", math: "", result: "+10" },
      { label: "Less the rise in receivables: revenue not yet collected", math: "0 to 10", result: "−10" },
      { label: "Less the rise in inventory: bikes bought, not yet expensed", math: "0 to 30", result: "−30" },
      { label: "Plus the rise in payables: bikes received, not yet paid", math: "0 to 20", result: "+20" },
      { label: "Plus the accrued bill: electricity used, not yet paid", math: "0 to 2", result: "+2" },
      { label: "Plus deferred revenue: cash in, not yet earned", math: "0 to 12", result: "+12" },
      { label: "Cash from running the business", math: "12 + 10 − 10 − 30 + 20 + 2 + 12", result: "16" }
    ], note: "Counted directly, customers paid 40 + 50 + 12 = 102. BikeCo paid out 60 to the supplier, 18 of wages and rent, 4 of interest and 4 of tax: 86 in all. That leaves 102 − 86 = 16. Same answer." },
    { type: "why", title: "Why does each correction have that sign?", html: "Start from profit and ask of each line: did cash move by the same amount? Depreciation lowered profit but moved no cash, so it goes back. Receivables are revenue not yet collected, so they come off. Bikes on the shelf took cash or credit without touching profit, so they come off. The part still owed to the supplier was not paid, so it goes back on. The electricity was expensed but not paid, and the prepaid 12 came in before it was revenue. Both go on.<br>Here is the rule, and it holds only if nothing else changed. <b>An asset rising used cash. A liability rising kept or brought cash in.</b>",
      lines: ["bk.cf.ni", "bk.cf.dep", "bk.cf.rec", "bk.cf.inv", "bk.cf.pay", "bk.cf.accr", "bk.cf.defrev"] },
    { type: "table", caption: "Every cash movement of the year, in three groups", head: ["Group", "What is in it", "BikeCo"], rows: [
      ["Running the business (operating)", "Profit corrected as above", "+16"],
      ["Long-lived assets (investing)", "Equipment bought", "−40"],
      ["Lenders and owners (financing)", "Shares 100, loan 40, repaid −10, dividend −5", "+125"],
      ["<b>Change in cash</b>", "From 0 at the start to 101", "<b>+101</b>"]
    ], note: "This table is the <b>cash flow statement</b> (IFRS name: statement of cash flows). The total change in cash is the same whether interest paid sits in operating or financing cash. BikeCo counts its 4 of interest paid in operating cash, as US rules require and IFRS has so far allowed. That differs from the ladder, which put interest under funding. For years starting on or after 1 January 2027, IFRS 18 moves interest paid to financing for most companies. The lesson \"How do the three statements link together?\" covers where interest paid goes." },
    { type: "sort",
      title: "Which group?",
      intro: "Events from BikeCo's year. Pick the cash flow group, or \"no cash moved\".",
      bins: [
        { id: "operating", label: "Running the business (operating)" },
        { id: "investing", label: "Long-lived assets (investing)" },
        { id: "financing", label: "Lenders and owners (financing)" },
        { id: "nocash", label: "No cash moved" }
      ],
      items: [
        { text: "Customers pay 50 for bikes already delivered", bin: "operating", why: "Collecting for bikes sold is running the business." },
        { text: "Workshop equipment bought for 40 cash", bin: "investing", why: "Cash spent on a long-lived asset. It reaches profit only later, as depreciation." },
        { text: "10 of the bank loan repaid", bin: "financing", why: "Handing back the lenders' money: neither a cost nor part of running the shop." },
        { text: "Depreciation of 10 on the equipment", bin: "nocash", why: "An expense with no cash. On the cash flow statement it appears only as the amount put back to net income." },
        { text: "A customer prepays 12 for next year's service plan", bin: "operating", why: "Cash from a customer for BikeCo's service is running the business, even before it is earned." },
        { text: "A 5 dividend paid to the owners", bin: "financing", why: "Cash to owners: financing. It is not an expense, so it never touched profit either." },
        { text: "Bikes bought from the supplier on credit for 80", bin: "nocash", why: "Inventory and the payable both rose. No cash moved until the supplier was paid." },
        { text: "The supplier is paid 60", bin: "operating", why: "Paying for goods to sell is running the business. A supplier who lets BikeCo pay later is not a lender." }
      ] },
    { type: "p", html: "The balance sheet is the two lists on one date. The income statement shows why equity changed. The cash flow statement shows where the cash went. That is everything the lesson \"Walk me through the three financial statements\" needs. Take it next." },
    { type: "try",
      prompt: ["It is BikeCo's second year, and cash starts it at 101.", "Profit repeats: net income is 12 again, and depreciation is 10 again."],
      factsLabel: "What changes",
      facts: ["Customers owe 25 at year-end, up from 10.",
              "BikeCo repays another 10 of its loan."],
      same: "Inventory, payables, the accrued bill and deferred revenue do not change, and no new balance appears. BikeCo buys no equipment, borrows nothing new, pays no dividend and sells no shares.",
      asks: ["What is cash from running the business?",
             "What is the change in cash?",
             "Where does cash end the year?",
             "Retained earnings rises from 7 to 19. Does BikeCo have 19 of cash from its profits?"],
      hint: "Start at net income, put back what moved no cash, then correct only for balances that changed.",
      answers: ["Net income: 12<br>Depreciation put back: +10<br>Receivables up 15, from 10 to 25: −15<br>Cash from running the business: 12 + 10 − 15 = 7",
                "Running the business: +7<br>Long-lived assets: 0<br>Loan repaid: −10<br>Change in cash: 7 + 0 − 10 = −3",
                "Cash at year-end: 101 − 3 = 98",
                "No. Retained earnings is part of the owners' claim: 7 + 12 = 19<br>The owners' claim grew by 12 while cash fell by 3"],
      answer: "Only a balance that changed separates profit from cash. Inventory, payables, the accrued bill and deferred revenue did not move, so they get no line. Cash from running the business, 7, fell short of profit, 12. That is because customers owe 15 more, which outweighs the 10 of depreciation put back. Retained earnings says the owners' claim grew. The cash flow statement says where the cash went." }
  ],
  skeleton: [
    "Profit kept raises retained earnings, a claim. Its cash may sit in receivables, inventory or equipment, or have gone to lenders and owners.",
    "Profit to cash: net income, put back non-cash charges, correct for timing gaps. 12 + 10 − 10 − 30 + 20 + 2 + 12 = 16.",
    "Three groups: running the business 16, long-lived assets −40, lenders and owners +125. Change in cash +101."
  ],
  say: [
    "Profit raises retained earnings, but that's part of the owners' claim, not a pile of cash. BikeCo made 12 and kept 7, yet customers still owe 10 and 30 sits in bikes on the shelf.",
    "To get to cash, start at net income, add back depreciation and correct for the timing gaps: 16 from running the business. Then 40 went on equipment and lenders and owners added a net 125, so cash rose 101."
  ],
  followUps: [
    { ask: "Is retained earnings cash?", say: "No. It's the part of the owners' claim that came from profit kept. The cash that profit brought in may be sitting in receivables or inventory, may have bought equipment, or may have gone to lenders and owners. To see where cash went, read the cash flow statement." }
  ],
  traps: [
    "\"Retained earnings is money in the bank.\" It is part of the owners' claim. The cash may sit in other assets or be gone.",
    "\"Cash rose 101, so the business earned 101.\" 125 came from lenders and owners, and 40 went on equipment. Running the business brought in 16.",
    "\"Depreciation is added back because it creates cash.\" It is put back because it lowered profit without any cash leaving."
  ],
  terms: [
    { term: "Cash flow statement", def: "The statement of where the cash came from and went over the period. It has three groups: operating, investing and financing. IFRS name: statement of cash flows." },
    { term: "Cash from operations", def: "How much cash running the business brought in. Also operating cash flow. It is net income, plus non-cash charges, corrected for the timing gaps (receivables, inventory, payables and the like)." },
    { term: "Investing cash flow", def: "Cash spent on long-lived assets such as equipment, or received from selling them." },
    { term: "Financing cash flow", def: "Cash from and to lenders and owners: borrowing, repaying principal, issuing shares, paying dividends." },
    { term: "Add back", def: "Putting a non-cash charge back into net income on the way to cash. Depreciation is one such charge. It goes back because it lowered profit without cash leaving. It does not create cash." }
  ],
  unlocks: ["acct-three-statements", "acct-links", "acct-accrual-cash"],
  checks: [
    { label: "Retained earnings", expr: "12-5", expect: 7 },
    { label: "Total assets at year-end", expr: "101+10+30+30", expect: 171 },
    { label: "Loan at year-end", expr: "40-10", expect: 30 },
    { label: "Owed to others", expr: "30+20+2+12", expect: 64 },
    { label: "Owners' claim", expr: "100+7", expect: 107 },
    { label: "Claims total", expr: "64+107", expect: 171 },
    { label: "Cash from running the business", expr: "12+10-10-30+20+2+12", expect: 16 },
    { label: "Collected from customers", expr: "40+50+12", expect: 102 },
    { label: "Paid out", expr: "60+18+4+4", expect: 86 },
    { label: "Direct check", expr: "102-86", expect: 16 },
    { label: "Lenders and owners", expr: "100+40-10-5", expect: 125 },
    { label: "Change in cash", expr: "16-40+125", expect: 101 },
    { label: "Try: rise in receivables", expr: "25-10", expect: 15 },
    { label: "Try: cash from running the business", expr: "12+10-15", expect: 7 },
    { label: "Try: change in cash", expr: "7+0-10", expect: -3 },
    { label: "Try: closing cash", expr: "101-3", expect: 98 },
    { label: "Try: retained earnings", expr: "7+12", expect: 19 }
  ]
});
// FILE-COMPLETE
