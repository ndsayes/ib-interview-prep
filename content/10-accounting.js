// Accounting, Tier 1 (must-know): the six questions asked in almost every technical round.
// acct-three-statements, acct-links, acct-accrual-cash, acct-dep-10, acct-working-capital, acct-ebitda.
// Every worked number uses the shared example company Northfield Co. (C$ millions, 2025) or a tiny
// round-number business, tax at 25%, and is mirrored in each question's `checks` list.

IBP.q({
  id: "acct-three-statements",
  topic: "acct",
  tier: 1,
  order: 100,
  ask: "Walk me through the three financial statements.",
  alsoAsked: ["What are the three financial statements and what does each tell you?", "Why do we need a cash flow statement if we have an income statement?"],
  testing: "Whether you know what question each statement answers, why the balance sheet always balances, and why profit is not the same as cash.",
  prereq: ["fnd-company", "fnd-level-flow", "fnd-two-lists", "fnd-two-moves", "fnd-goods-suppliers", "fnd-sale", "fnd-timing", "fnd-lasting", "fnd-ladder", "fnd-where-profit-went"],
  learn: [
    { type: "p", html: "Forget the jargon. Build a company from nothing and keep two lists: <b>what the company has</b>, and <b>who has a claim on it</b>. Those two lists are the <b>balance sheet</b>, and the rest of accounting falls out of them." },
    { type: "steps", title: "A tiny business, five events", steps: [
      { title: "1. The owners put in C$60", html: "The company is its own legal person, so the cash is now the company's. The owners, also called <b>shareholders</b>, hold a claim on it, called <b>equity</b>." },
      { title: "2. It borrows C$50 from a bank", html: "The bank now has a claim too: the company owes it 50. What a company owes is a <b>liability</b>; a loan, or <b>debt</b>, is one kind." },
      { title: "3. It buys equipment for C$40 cash", html: "Cash becomes a machine that cost 40. Things the company has are <b>assets</b>. The claims do not move: the owners are not poorer, their money changed form." },
      { title: "4. It buys goods to resell for C$20 cash", html: "Cash becomes goods on the shelf, called <b>inventory</b>. Another swap; the claims do not move." },
      { title: "5. It sells those goods for C$30 cash", html: "The 30 charged is <b>revenue</b>. The goods leave the shelf, and their 20 becomes an <b>expense</b> (a cost counted against this period's revenue), called cost of goods sold. Revenue minus expenses is <b>profit</b>: 10, ignoring tax. The bank is still owed only 50, so the extra 10 belongs to the owners: equity rises to 70." }
    ] },
    { type: "example", title: "The two lists after each event (C$)", lines: [
      { label: "1. Owners put in 60", math: "has: cash 60 · claims: equity 60", result: "60 = 60" },
      { label: "2. Borrows 50", math: "has: cash 60 + 50 = 110 · claims: debt 50 + equity 60", result: "110 = 110" },
      { label: "3. Buys equipment for 40", math: "has: cash 110 − 40 = 70, equipment 40 · claims: debt 50 + equity 60", result: "110 = 110" },
      { label: "4. Buys goods for 20", math: "has: cash 70 − 20 = 50, inventory 20, equipment 40 · claims: debt 50 + equity 60", result: "110 = 110" },
      { label: "5. Sells the goods for 30", math: "has: cash 50 + 30 = 80, inventory 0, equipment 40 · claims: debt 50 + equity (60 + 10)", result: "120 = 120" }
    ], note: "Every event changes at least two lines, and both lists move by the same amount, so they stay equal." },
    { type: "why", title: "Why does the balance sheet always balance?", html: "Because the right-hand list is the claims on everything on the left: every asset arrived from a lender or supplier, from the owners, or from profit, which belongs to the owners. So \"who has a claim\" and \"where the money came from\" are one list read two ways, equal by definition: <b>assets = liabilities + equity</b>." },
    { type: "p", html: "Now replay event 5 on credit: the customer takes the goods and will pay next quarter. Profit is still 10, because revenue is <b>earned</b> when the goods are delivered, not when cash arrives, and it is <b>recognized</b> (booked) then. Cash stays at 50. Instead of 30 more cash, the company holds the customer's promise to pay, an asset called a <b>receivable</b>. Cash 50 + receivable 30 + equipment 40 = 120 = debt 50 + equity 70." },
    { type: "why", title: "Why count profit before the cash arrives?", html: "Because profit should show what this period achieved, and the goods were delivered now. That is <b>accrual accounting</b>, from \"Earned versus collected, used up versus paid\": revenue counts when earned, costs when used up, not when cash moves. The price: profit and cash drift apart, so a separate statement tracks cash." },
    { type: "table", caption: "So there are three statements, each answering one question", head: ["Statement", "The question it answers"], rows: [
      ["<b>Income statement</b>", "Over a period (a quarter or a year): did we make a profit? Revenue minus every cost, down to <b>net income</b>, the profit left after interest (the lenders' charge for their loans) and tax."],
      ["<b>Balance sheet</b>", "On one day: what do we have, and who has a claim on it?"],
      ["<b>Cash flow statement</b>", "Over the same period: where did the cash go? Net income corrected back to cash, in three groups: <b>operations</b> (running the business), <b>investing</b> (long-lived assets such as equipment) and <b>financing</b> (lenders and owners, including <b>dividends</b>, cash paid out to owners)."]
    ] },
    { type: "table", caption: "Northfield Co., a manufacturer: balance sheet (C$ millions)", head: ["Line", "Start 2025", "End 2025"], rows: [
      ["Cash", "25.25", "40"],
      ["Receivables (customers owe)", "13", "15"],
      ["Inventory", "10", "10"],
      ["Property, plant and equipment (PP&E)", "31", "30"],
      ["Licences (intangibles)", "45", "45"],
      ["<b>Total assets</b>", "<b>124.25</b>", "<b>140</b>"],
      ["Payables (unpaid supplier bills)", "8", "8"],
      ["Debt", "50", "50"],
      ["Equity", "66.25", "82"],
      ["<b>Liabilities + equity</b>", "<b>124.25</b>", "<b>140</b>"]
    ], note: "PP&E: the long-lived physical assets, such as machines and buildings. Licences are intangible: rights the company paid for, with no physical form." },
    { type: "p", html: "The income statement is the profit ladder (\"The profit ladder: what is left at each rung\"). One rung, <b>depreciation</b>, is each year's slice of a machine's cost: a <b>non-cash charge</b>, because the cash left on the day the machine was bought." },
    { type: "example", title: "Northfield Co., income statement 2025 (C$M)", lines: [
      { label: "Gross profit, after what the products cost", math: "100 revenue − 30 cost of goods sold", result: "70" },
      { label: "EBITDA: operating profit before depreciation", math: "70 − 25 selling and admin − 15 research (the operating costs)", result: "30" },
      { label: "EBIT: operating profit", math: "30 − 5 depreciation and amortization", result: "25" },
      { label: "Pre-tax income", math: "25 − 4 interest, the lenders' charge (50 debt × 8%)", result: "21" },
      { label: "Tax at 25%", math: "21 × 25%", result: "5.25" },
      { label: "Net income", math: "21 − 5.25", result: "15.75" }
    ], note: "Amortization is depreciation for intangible assets. Here all 5 is depreciation of PP&E: the licences are assumed to have no set end date, so they are not amortized but checked each year for a loss in value, and stay at 45." },
    { type: "example", title: "Northfield Co., cash flow statement 2025 (C$M)", lines: [
      { label: "Start from net income, add back depreciation (non-cash)", math: "15.75 + 5", result: "20.75" },
      { label: "Less the rise in receivables (13 → 15): sales counted, not yet collected", math: "20.75 − 2", result: "18.75 from operations" },
      { label: "Less capital spending, cash paid for equipment (investing)", math: "18.75 − 4", result: "14.75 change in cash" },
      { label: "Financing", math: "no borrowing, repayment or dividends", result: "0" },
      { label: "Closing cash", math: "25.25 opening + 14.75", result: "40" }
    ], note: "<b>Working capital</b> is the money tied up in day-to-day trading: receivables plus inventory minus payables. Back on the balance sheet: equity 66.25 + 15.75 = 82, because profit belongs to the owners; PP&E 31 + 4 bought − 5 depreciation = 30. The next lesson walks these links." },
    { type: "quiz", q: "In the tiny business, the company spends C$40 on equipment. What happens to equity?", options: ["Nothing: cash became equipment of equal value", "It falls by 40", "It rises by 40"], a: 0, why: "Buying an asset swaps one thing the company owns for another. Nobody is poorer, so the owners' claim does not change. The cost reaches profit later, as depreciation." }
  ],
  skeleton: [
    "Income statement: profit over a period, revenue down to net income.",
    "Balance sheet: one day; assets = liabilities + equity, same money listed twice.",
    "Cash flow statement: starts at net income, corrects to cash; operations, investing, financing.",
    "Need all three because profit is recorded when earned, not when cash moves."
  ],
  say: [
    "There are three, and each answers a different question.",
    "The income statement covers a period and asks: did we make a profit? It runs from revenue, through operating costs, depreciation, interest and tax, down to net income.",
    "The balance sheet is a snapshot on one day: what the company owns, its assets, against what it owes, its liabilities, plus what's left for shareholders, equity. Assets always equal liabilities plus equity, because it's the same money described twice: where it sits and where it came from.",
    "The cash flow statement asks where the cash actually went. It starts from net income, adds back non-cash charges like depreciation, adjusts for working capital, then accounts for investing items like capital spending and financing items like borrowing or dividends, to get the change in cash.",
    "You need all three because profit is booked when it's earned, not when cash moves."
  ],
  followUps: [
    { ask: "Why do we need a cash flow statement if we have an income statement?", say: "Because profit isn't cash. Revenue is booked before customers pay, equipment purchases aren't expensed when they're paid for, and depreciation is expensed with no cash leaving. The cash flow statement shows whether the business actually generates cash, which is what pays lenders and owners." },
    { ask: "Which statement is a snapshot and which cover a period?", say: "The balance sheet is a snapshot on one date. The income statement and cash flow statement both cover a period, usually a quarter or a year, and together they explain how the balance sheet moved from the start of that period to the end." }
  ],
  traps: [
    "Listing line items without saying what question each statement answers or how they connect.",
    "Calling depreciation a cash cost: the cash left when the equipment was bought.",
    "Saying buying equipment reduces profit that year: it is an asset swap; only depreciation hits profit."
  ],
  terms: [
    { term: "Income statement", def: "Answers: did the company make a profit over a period, such as a quarter or a year? It starts from what customers were charged (revenue) and subtracts each group of costs, what lenders charge for their loans, and tax, down to net income." },
    { term: "Balance sheet", def: "Answers: on one date, what does the company have (assets), and who has a claim on it (liabilities, owed to lenders and others; equity, the owners' share)? The two totals are always equal." },
    { term: "Cash flow statement", def: "Answers: where did the cash actually go over the period? Starts from net income and corrects it to cash, in three groups: operations (running the business), investing (long-lived assets) and financing (lenders and owners)." },
    { term: "Assets", def: "What the company has and expects to benefit from: cash, money customers owe it, goods waiting to be sold, equipment, licences." },
    { term: "Liabilities", def: "What the company owes to others: unpaid supplier bills, loans (debt), money from customers who paid in advance." },
    { term: "Equity", def: "The owners' (shareholders') claim: what is left on the books after everything the company owes. It is built from money the owners put in plus profit kept in the business." },
    { term: "Revenue", def: "What customers are charged for the goods or services delivered in the period. It counts when they are delivered, whether or not the customer has paid yet." },
    { term: "Expense", def: "A cost counted against this period's revenue because it was used up to earn it: the goods sold, wages, a year's depreciation." },
    { term: "Recognized (recorded, booked)", def: "Counted in the accounts. Revenue is recognized when it is earned (goods or service delivered); a cost when it is used up. Recognized, recorded, booked and \"counts\" all mean the same." },
    { term: "Accrual accounting", def: "Counting revenue when it is earned and costs when they are used up to earn it, not when cash moves. It shows performance better, at the price of profit differing from cash." },
    { term: "Receivable", def: "Money a customer owes for something already delivered to them. An asset." },
    { term: "Net income", def: "The bottom line of the income statement, also called profit or net profit: what is left for the owners after every cost, after what lenders charge for their loans, and after tax." },
    { term: "Dividend", def: "Cash paid out to the owners. It is not a cost of running the business, so it never touches the income statement; it lowers cash and equity." },
    { term: "Working capital", def: "Answers: how much money is tied up in day-to-day trading? What customers owe (receivables) plus goods on the shelf (inventory) minus unpaid supplier bills (payables)." }
  ],
  checks: [
    { label: "Cash after borrowing", expr: "60+50", expect: 110 },
    { label: "Cash after equipment", expr: "110-40", expect: 70 },
    { label: "Assets after equipment", expr: "70+40", expect: 110 },
    { label: "Cash after cash sale", expr: "70+30-20", expect: 80 },
    { label: "Assets after cash sale", expr: "80+40", expect: 120 },
    { label: "Equity after sale", expr: "60+10", expect: 70 },
    { label: "L+E after sale", expr: "50+70", expect: 120 },
    { label: "Profit on sale", expr: "30-20", expect: 10 },
    { label: "Cash after credit sale", expr: "70-20", expect: 50 },
    { label: "Assets after credit sale", expr: "50+30+40", expect: 120 },
    { label: "Gross profit", expr: "100-30", expect: 70 },
    { label: "EBITDA", expr: "70-25-15", expect: 30 },
    { label: "EBIT", expr: "30-5", expect: 25 },
    { label: "Interest", expr: "50*0.08", expect: 4 },
    { label: "Pre-tax income", expr: "25-4", expect: 21 },
    { label: "Tax", expr: "21*0.25", expect: 5.25 },
    { label: "Net income", expr: "21-5.25", expect: 15.75 },
    { label: "NI + D&A", expr: "15.75+5", expect: 20.75 },
    { label: "Rise in receivables", expr: "15-13", expect: 2 },
    { label: "Cash from operations", expr: "20.75-2", expect: 18.75 },
    { label: "Change in cash", expr: "18.75-4", expect: 14.75 },
    { label: "Closing cash", expr: "25.25+14.75", expect: 40 },
    { label: "Opening total assets", expr: "25.25+13+10+31+45", expect: 124.25 },
    { label: "Opening L+E", expr: "8+50+66.25", expect: 124.25 },
    { label: "Closing total assets", expr: "40+15+10+30+45", expect: 140 },
    { label: "Closing L+E", expr: "8+50+82", expect: 140 },
    { label: "Closing equity", expr: "66.25+15.75", expect: 82 },
    { label: "Closing PP&E", expr: "31+4-5", expect: 30 },
    { label: "Event 1: assets = claims", expr: "60-60", expect: 0 },
    { label: "Event 2: L+E after borrowing", expr: "50+60", expect: 110 },
    { label: "Event 4: cash after buying goods", expr: "70-20", expect: 50 },
    { label: "Event 4: assets after buying goods", expr: "50+20+40", expect: 110 },
    { label: "Event 4: L+E after buying goods", expr: "50+60", expect: 110 },
    { label: "Event 5: cash after selling the goods", expr: "50+30", expect: 80 },
    { label: "Event 5: inventory after the sale", expr: "20-20", expect: 0 },
    { label: "Event 5: assets after the sale", expr: "80+0+40", expect: 120 },
    { label: "Event 5: L+E after the sale", expr: "50+(60+10)", expect: 120 },
    { label: "Credit sale: L+E", expr: "50+70", expect: 120 },
    { label: "Northfield intangibles unchanged", expr: "45+0", expect: 45 }
  ]
});

IBP.q({
  id: "acct-links",
  topic: "acct",
  tier: 1,
  order: 110,
  ask: "How do the three statements link together?",
  alsoAsked: ["Walk me through how net income flows through the statements.", "What connects the income statement to the balance sheet?"],
  testing: "Whether you can name the links and, more importantly, say why each one has to exist.",
  prereq: ["acct-three-statements", "fnd-level-flow", "fnd-two-moves", "fnd-goods-suppliers", "fnd-sale", "fnd-lasting", "fnd-where-profit-went"],
  learn: [
    { type: "p", html: "Start with one line. Northfield's customers owed it 13 at the start of 2025 and 15 at the end. Those 2 of extra sales are inside net income, but no cash came in for them, so the cash flow statement subtracts 2. A balance sheet line rose 2; a cash flow line shows −2. That is a <b>link</b>.", lines: ["nf.bs0.rec", "nf.bs.rec", "nf.cf.rec"], hi: ["nf.bs.rec", "nf.cf.rec"] },
    { type: "why", title: "Why does an asset going up mean cash went down?", html: "Because the two lists must stay equal. If every other line stays where it is, an asset can grow only by taking money out of cash; likewise a liability or equity going up (a loan, an unpaid supplier, profit kept) brings cash in. The cash flow statement gives each change its own line, so each line can be read this way: the 2 of sales already sit in net income at the top, and the receivables line takes them back out, because a customer's promise stands where the payment would be. The condition matters for a single event: goods bought on credit for 10 raise inventory and payables by 10 each, so the two lines, −10 and +10, cancel and cash does not move. As a formula, from assets = liabilities + equity: <b>change in cash = change in liabilities + change in equity − change in other assets</b>.", lines: ["nf.cf.ni", "nf.cf.rec"], hi: ["nf.cf.rec"] },
    { type: "p", html: "Equity has two main parts: <b>share capital</b>, the money owners put in by buying new shares, and <b>retained earnings</b>, all the profit ever made minus <b>dividends</b> (cash paid out to owners). A dividend lowers cash and retained earnings and never touches the income statement. Northfield issued no shares and paid no dividends in 2025." },
    { type: "steps", title: "The five links, each with its reason (Northfield 2025, C$M)", steps: [
      { title: "1. Net income → top of the cash flow statement, and → retained earnings", html: "Net income of 15.75 opens the cash flow statement, because that statement corrects profit into cash. It also adds to retained earnings, because profit belongs to the owners: equity 66.25 + 15.75 = 82.", lines: ["nf.is.ni", "nf.cf.ni", "nf.bs0.eq", "nf.bs.eq"], hi: ["nf.is.ni", "nf.cf.ni", "nf.bs.eq"] },
      { title: "2. Depreciation → added back, and → lower PP&E", html: "Depreciation of 5 is a non-cash charge: it lowered net income, but the cash left when the equipment was bought. So the cash flow statement adds it back, and property, plant and equipment (PP&E) falls by 5, the slice of its cost used up (with the 4 of capital spending in link 4, PP&E ends at 30).", lines: ["nf.is.da", "nf.cf.da", "nf.cf.capex", "nf.bs0.ppe", "nf.bs.ppe"], hi: ["nf.is.da", "nf.cf.da", "nf.bs.ppe"] },
      { title: "3. Working capital → operations, and → those balance sheet lines", html: "Receivables rose 2, so operations shows −2. Inventory and payables work the same way; with receivables they are <b>working capital</b>, the money tied up in day-to-day trading.", lines: ["nf.bs0.rec", "nf.bs.rec", "nf.cf.rec"], hi: ["nf.bs.rec", "nf.cf.rec"] },
      { title: "4. Capital spending → investing, and → higher PP&E", html: "Spending 4 on equipment is an investing outflow and raises PP&E by 4. So PP&E's one change, 31 → 30, a fall of 1 (4 bought, 5 depreciated), shows on the cash flow statement as two lines: +5 added back and −4 of capital spending.", lines: ["nf.cf.da", "nf.cf.capex", "nf.bs0.ppe", "nf.bs.ppe"], hi: ["nf.cf.capex", "nf.bs.ppe"] },
      { title: "5. Financing → debt and equity; ending cash → the balance sheet", html: "Borrowing, repaying, issuing shares or paying dividends move debt and equity (Northfield: none in 2025). The cash flow statement's last number, 25.25 + 14.75 = 40, is the balance sheet's cash: the same bank account, as movements and as a balance.", lines: ["nf.cf.cff", "nf.cf.change", "nf.cf.open", "nf.cf.close", "nf.bs.cash"], hi: ["nf.cf.close", "nf.bs.cash"] }
    ] },
    { type: "why", title: "Why does the cash flow statement have to tie out exactly?", html: "Because its lines together explain every balance sheet change other than cash. Most changes are one line; some split (PP&E's fall of 1 shows as +5 and −4; equity's +15.75 as net income at the top). Their total is the change in cash, by the formula above. So walk any event <b>income statement, then cash flow statement, then balance sheet</b>, each starting from the one before; if the balance sheet does not balance, a line was missed or counted twice.", lines: ["nf.cf.ni", "nf.cf.da", "nf.cf.capex", "nf.bs0.ppe", "nf.bs0.eq", "nf.bs.ppe", "nf.bs.eq"], hi: ["nf.cf.ni", "nf.cf.da", "nf.cf.capex"] },
    { type: "tool", id: "links", caption: "Tap a row to see the matching rows light up in the other two statements." },
    { type: "example", title: "Northfield: the links in numbers (C$M)", lines: [
      { label: "Equity", math: "66.25 + 15.75 net income", result: "82" },
      { label: "PP&E", math: "31 + 4 capex − 5 depreciation", result: "30" },
      { label: "PP&E change, shown as +5 added back and −4 capex", math: "30 − 31 = 4 − 5", result: "−1" },
      { label: "Receivables line", math: "13 → 15, a rise of 2", result: "−2 cash" },
      { label: "Interest, a smaller link", math: "50 debt × 8%", result: "4 on the income statement" },
      { label: "Cash", math: "25.25 opening + 14.75 change", result: "40" },
      { label: "Balance check", math: "40 cash + 15 receivables + 10 inventory + 30 PP&E + 45 licences vs 8 payables + 50 debt + 82 equity", result: "140 = 140" }
    ], note: "Interest is set by the debt on the balance sheet and charged on the income statement. Where interest paid sits in the cash flow statement depends on the rulebook: see the follow-up." },
    { type: "quiz", q: "Northfield's payables rise by 3 next year. On the cash flow statement that is:", options: ["A 3 inflow in operations", "A 3 outflow in operations", "A 3 inflow in financing"], a: 0, why: "Payables are a liability. A rising liability means cash stayed in the account: the goods were received but not yet paid for." }
  ],
  skeleton: [
    "Net income: top of the cash flow statement and into retained earnings.",
    "Depreciation: added back on cash flow, lowers PP&E.",
    "Working capital and capex: cash flow lines that match balance sheet moves.",
    "Financing moves debt and equity; ending cash becomes balance sheet cash."
  ],
  say: [
    "I'd start with net income. It's the first line of the cash flow statement, because that statement starts from profit and corrects it to cash, and it flows into retained earnings on the balance sheet, because profit belongs to the owners.",
    "Then the non-cash items: depreciation is added back on the cash flow statement and reduces PP&E on the balance sheet.",
    "Changes in working capital, like receivables, inventory and payables, show up in operating cash flow and match those balance sheet lines. Capital spending is an investing outflow that increases PP&E. Borrowing, repayments, share issues and dividends are financing and move debt and equity.",
    "Finally, the ending cash from the cash flow statement becomes cash on the balance sheet, and that's what makes it balance."
  ],
  followUps: [
    { ask: "Where does depreciation show up on each statement?", say: "On the income statement it's an expense that lowers pre-tax income. On the cash flow statement it's added back because no cash moved. On the balance sheet it lowers PP&E, and through lower net income, retained earnings." },
    { ask: "Under IFRS, where does interest paid go on the cash flow statement?", say: "Today it's a policy choice: operating or financing. US rules put it in operating. For years starting on or after January 1, 2027, the new standard, IFRS 18, requires financing for most companies, other than ones like banks whose main business is lending or investing. Either way the total change in cash is the same; only the subtotals shift." }
  ],
  traps: [
    "Listing links without the reason for each one.",
    "Forgetting that dividends reduce retained earnings but never touch the income statement.",
    "Putting capital spending on the income statement: it is investing cash flow and PP&E."
  ],
  terms: [
    { term: "Retained earnings", def: "Answers: how much of all the profit ever made has the company kept rather than paid out to its owners? The part of equity that grows with net income and shrinks with dividends." },
    { term: "Share capital", def: "The part of equity that owners paid in by buying new shares from the company. The other main part is retained earnings." },
    { term: "Dividend", def: "Cash paid out to the owners. It lowers cash and retained earnings and never touches the income statement, because it is not a cost of running the business." },
    { term: "Property, plant and equipment (PP&E)", def: "The long-lived physical assets a company uses to operate: machines, buildings, vehicles. Shown at what they cost minus all the depreciation charged on them so far." },
    { term: "Depreciation", def: "Spreading the cost of a long-lived asset over the years it is used, so each year's profit carries its share. No cash moves when it is charged." },
    { term: "Capital spending (capex)", def: "Cash paid for long-lived assets. It is an investing outflow and adds to PP&E rather than being expensed at once." },
    { term: "Working capital", def: "The money tied up in day-to-day trading: what customers owe (receivables) plus goods on the shelf (inventory) minus unpaid supplier bills (payables)." },
    { term: "IFRS", def: "The accounting rulebook most Canadian public companies (for example, those whose shares trade on a stock exchange) report under; some also listed in the US use US GAAP instead. US companies follow US GAAP; the two differ on a few points, such as where the payments to lenders for the use of their money sit in the cash flow statement." }
  ],
  checks: [
    { label: "Closing equity", expr: "66.25+15.75", expect: 82 },
    { label: "Closing PP&E", expr: "31+4-5", expect: 30 },
    { label: "Rise in receivables", expr: "15-13", expect: 2 },
    { label: "Closing cash", expr: "25.25+14.75", expect: 40 },
    { label: "Closing L+E", expr: "8+50+82", expect: 140 },
    { label: "Closing assets", expr: "40+15+10+30+45", expect: 140 },
    { label: "Interest", expr: "50*0.08", expect: 4 },
    { label: "PP&E change", expr: "30-31", expect: -1 },
    { label: "PP&E change as two flows", expr: "4-5", expect: -1 },
    { label: "Equity change", expr: "82-66.25", expect: 15.75 },
    { label: "Goods on credit: inventory and payables lines cancel", expr: "-10+10", expect: 0 }
  ]
});

IBP.q({
  id: "acct-accrual-cash",
  topic: "acct",
  tier: 1,
  order: 120,
  ask: "A company is profitable but runs out of cash. How?",
  alsoAsked: ["What's the difference between net income and cash flow?", "Why can a growing company go bankrupt?"],
  testing: "Whether you understand accrual accounting and can name the specific items that separate profit from cash.",
  prereq: ["acct-three-statements", "fnd-two-moves", "fnd-goods-suppliers", "fnd-timing", "fnd-lasting", "fnd-where-profit-went"],
  learn: [
    { type: "p", html: "Profit is measured with <b>accrual accounting</b>: revenue counts (is recognized, or booked) when the goods are delivered, and a cost counts as an <b>expense</b> when it is used up to earn that revenue. Cash counts only when money changes hands. So anything that moves cash without touching profit, or profit without touching cash, opens a gap between the two." },
    { type: "why", title: "Why not just measure profit in cash?", html: "Because cash timing is noisy. A company that buys a C$40 machine would show a huge loss the year it pays and fat profits for years after. Accrual accounting instead charges each year a slice of the machine's cost as it is used up, called <b>depreciation</b>; no cash leaves when that slice is charged. So each year's profit shows how the business actually performed. Cash tells you whether it can pay its bills. You need both." },
    { type: "steps", title: "Where profit and cash part ways", steps: [
      { title: "1. Customers pay late", html: "A sale on credit is profit today, cash later. Rising <b>receivables</b> (what customers owe for goods already delivered) eat cash." },
      { title: "2. Inventory piles up", html: "Goods bought for sale, called <b>inventory</b>, are paid for now but become an expense only when sold. Rising inventory eats cash." },
      { title: "3. Heavy capital spending", html: "Buying equipment (<b>capital spending</b>, or capex) is a large cash outflow but reaches profit only slowly, through depreciation." },
      { title: "4. Paying back loans", html: "Repaying the <b>principal</b> of a loan (the amount borrowed) uses cash but is not an expense: only the interest, the lender's charge for lending, is. The repayment never touches profit." },
      { title: "5. Dividends and buybacks", html: "Cash paid to owners, as <b>dividends</b> or by buying back the company's own shares (a <b>buyback</b>), is not a cost of running the business: it hands owners part of what is already theirs. It leaves cash without touching profit." }
    ] },
    { type: "example", title: "A fast-growing distributor: its bank balance through the year (C$M)", lines: [
      { label: "Cash at the start of the year", math: "", result: "60" },
      { label: "Brought in by trading: net income 20, plus depreciation 10 added back (charged, no cash left)", math: "20 + 10", result: "30" },
      { label: "Receivables up 50 (customers pay 90 days after delivery)", math: "60 + 30 − 50", result: "40 left" },
      { label: "Inventory up 30 (buying more goods to sell)", math: "40 − 30", result: "10 left" },
      { label: "Capital spending 25 (new warehouse racks)", math: "10 − 25", result: "−15: it needs 15 it does not have" },
      { label: "On its cash flow statement: operations", math: "20 net income + 10 depreciation − 50 receivables − 30 inventory", result: "−50" },
      { label: "Change in cash, after −25 of investing", math: "−50 − 25", result: "−75" },
      { label: "Closing cash", math: "60 − 75", result: "−15" }
    ], note: "Every item here is a sign of success: more sales, more goods on hand, more capacity. Growth is the classic way a profitable company runs out of cash." },
    { type: "why", title: "Why does growth in particular drain cash?", html: "Because the company pays for growth before it is paid for it. It buys goods and equipment, and gives new customers time to pay, today; the cash comes back months later. The faster it grows, the bigger that gap gets, until it borrows, sells new shares or slows down. That is why bankers look past net income to <b>free cash flow</b>, in its simplest form cash from operations minus capital spending: the cash left after running the business and investing in it. The distributor's is −50 − 25 = −75. (The DCF lessons use a version measured before interest, unlevered free cash flow.)" },
    { type: "example", title: "Proof with Northfield: count the cash directly (C$M)", lines: [
      { label: "Cash collected from customers", math: "100 revenue − 2 rise in receivables", result: "98" },
      { label: "Paid for goods: inventory and payables did not change, so this equals cost of goods sold", math: "30 cost of goods sold", result: "30" },
      { label: "Paid for operating costs", math: "25 selling and admin + 15 research", result: "40" },
      { label: "Total paid out, with interest and tax (all paid within the year)", math: "30 + 40 + 4 interest + 5.25 tax", result: "79.25" },
      { label: "Cash from operations", math: "98 − 79.25", result: "18.75" },
      { label: "Net income, for comparison", math: "from the income statement", result: "15.75" }
    ], note: "Same 18.75 as the cash flow statement gets by starting from net income: 15.75 + 5 depreciation − 2 receivables. Cash beats profit here because the 5 of depreciation lowered profit but moved no cash this year.", refs: ["nf.bs0.inv", "nf.bs0.pay", "nf.bs.inv", "nf.bs.pay"] },
    { type: "quiz", q: "Which of these lowers cash but never touches net income?", options: ["Repaying C$10 of loan principal", "Paying C$10 of salaries", "Paying C$10 of interest"], a: 0, why: "Principal repayment just returns borrowed money: cash and debt both fall. Salaries and interest are expenses, so they reduce net income too." }
  ],
  skeleton: [
    "Profit is accrual: booked when earned or used up, not when cash moves.",
    "Gaps: rising receivables and inventory, heavy capex.",
    "Also debt principal repayments and dividends: cash out, no expense.",
    "Classic case: fast growth funded before customers pay."
  ],
  say: [
    "Because profit and cash are measured differently. Net income uses accrual accounting: revenue counts when it's earned and costs when they're used up, not when cash moves.",
    "So a profitable company can run dry in a few ways. Customers pay slowly, so receivables build up. It piles up inventory before selling it. It spends heavily on equipment, which only hits profit gradually through depreciation. Or it has to repay debt principal or pays dividends, which use cash but aren't expenses at all.",
    "The classic case is a fast-growing company: it pays for inventory, equipment and customer credit today and gets the cash months later. That's why you look at cash from operations and free cash flow, not just net income."
  ],
  followUps: [
    { ask: "Can it go the other way: cash-rich but unprofitable?", say: "Yes. A subscription company that collects a year up front has cash before it earns the revenue, and a company can sell assets or raise money. Cash can look healthy while the business itself loses money, so you need both statements." },
    { ask: "What would warn you on the cash flow statement?", say: "Net income growing while cash from operations shrinks, usually because receivables or inventory are ballooning. Or a company that only stays afloat by borrowing or issuing shares year after year." }
  ],
  traps: [
    "Saying only 'depreciation is non-cash': that actually makes cash higher than profit, not lower.",
    "Forgetting debt principal repayments, which are cash out but never an expense."
  ],
  terms: [
    { term: "Accrual accounting", def: "Answers: what did the business earn and use up this period, whatever the date cash moved? Revenue counts when goods or services are delivered; a cost counts when it is used up to earn revenue." },
    { term: "Expense", def: "A cost counted against this period's revenue because it was used up to earn it. Paying cash and having an expense are different events." },
    { term: "Receivables", def: "Money customers owe for goods already delivered. A rise means sales were counted in profit but not yet collected." },
    { term: "Inventory", def: "Goods bought or made to sell, not yet sold. Paid for when bought; counted as a cost (cost of goods sold) only when sold." },
    { term: "Cash from operations", def: "Answers: how much cash did running the business actually bring in? Net income, plus charges that moved no cash such as depreciation, corrected for the timing gaps in receivables, inventory and payables." },
    { term: "Principal", def: "The amount borrowed, which must be paid back. Repaying it uses cash but is not an expense; only the interest, the lender's charge for lending, reduces profit." },
    { term: "Buyback", def: "The company buying its own shares back from its owners. Like a dividend, it hands cash to owners and is not a cost of the business." },
    { term: "Free cash flow", def: "In its simplest form, cash from operations minus capital spending: the cash left after running the business and investing in it. The DCF lessons use unlevered free cash flow, measured before interest is paid." }
  ],
  checks: [
    { label: "NI + depreciation", expr: "20+10", expect: 30 },
    { label: "Cash from operations", expr: "20+10-50-30", expect: -50 },
    { label: "Change in cash", expr: "-50-25", expect: -75 },
    { label: "Closing cash", expr: "60-75", expect: -15 },
    { label: "Collected from customers", expr: "100-2", expect: 98 },
    { label: "Cash paid out", expr: "30+40+4+5.25", expect: 79.25 },
    { label: "Direct-method CFO", expr: "98-79.25", expect: 18.75 },
    { label: "Selling, admin and research", expr: "25+15", expect: 40 },
    { label: "Bank balance after receivables", expr: "60+30-50", expect: 40 },
    { label: "Bank balance after inventory", expr: "40-30", expect: 10 },
    { label: "Bank balance after capital spending", expr: "10-25", expect: -15 },
    { label: "Bank balance path ends at closing cash", expr: "60+20+10-50-30-25", expect: -15 },
    { label: "Distributor free cash flow", expr: "-50-25", expect: -75 },
    { label: "Northfield CFO from net income", expr: "15.75+5-2", expect: 18.75 }
  ]
});

IBP.q({
  id: "acct-dep-10",
  topic: "acct",
  tier: 1,
  order: 130,
  ask: "If depreciation goes up by $10, what happens to the three statements?",
  alsoAsked: ["Walk me through a $10 increase in depreciation.", "Depreciation is non-cash, so why does it change cash?"],
  testing: "Whether you can trace one event through all three statements, remember the tax effect, and keep the balance sheet balanced.",
  prereq: ["acct-three-statements", "acct-links", "fnd-lasting", "fnd-ladder"],
  learn: [
    { type: "p", html: "<b>Depreciation</b> answers: how much of our equipment's cost did we use up this year? A C$100 machine that lasts 10 years costs 10 a year in depreciation. The cash left on the day the machine was bought; depreciation just charges each year its share. Always walk an event in the same order: <b>income statement, then cash flow, then balance sheet</b>, because each is built from the one before. Assume 25% tax and say so." },
    { type: "example", title: "Income statement", lines: [
      { label: "Depreciation expense", math: "up 10", result: "+10" },
      { label: "Operating income (EBIT) and pre-tax income", math: "down 10", result: "−10" },
      { label: "Tax", math: "−10 × 25%", result: "−2.50" },
      { label: "Net income", math: "−10 + 2.50", result: "−7.50" }
    ] },
    { type: "why", title: "Why does tax fall?", html: "Depreciation is a deductible expense: the tax office taxes profit after it. Ten less profit before tax means 25% of 10 = 2.50 less tax. That saving is called the <b>tax shield</b>, and it is the only real cash effect of the whole event." },
    { type: "example", title: "Cash flow statement", lines: [
      { label: "Net income", math: "from above", result: "−7.50" },
      { label: "Add back depreciation", math: "non-cash", result: "+10" },
      { label: "Cash from operations", math: "−7.50 + 10", result: "+2.50" },
      { label: "Investing and financing", math: "unchanged", result: "0" },
      { label: "Change in cash", math: "", result: "+2.50" }
    ] },
    { type: "why", title: "Why add depreciation back, and why does cash go UP?", html: "The cash flow statement starts from net income, which already had the 10 subtracted. But no cash left this year for that 10, so we put it back. What remains is the tax: the company pays 2.50 less to the tax office, so it ends the year with 2.50 more cash. Depreciation does not create cash; lower tax does." },
    { type: "example", title: "Balance sheet", lines: [
      { label: "Cash", math: "from the cash flow statement", result: "+2.50" },
      { label: "PP&E", math: "used up faster", result: "−10" },
      { label: "Total assets", math: "2.50 − 10", result: "−7.50" },
      { label: "Liabilities", math: "nothing owed changes", result: "0" },
      { label: "Equity (retained earnings)", math: "net income", result: "−7.50" },
      { label: "Check", math: "assets −7.50 = liabilities 0 + equity −7.50", result: "balances" }
    ] },
    { type: "why", title: "Why does equity fall by 7.50, not 10?", html: "Equity moves with net income, and net income fell by only 7.50 because the tax office absorbed 2.50 of the 10. The other side checks it: assets fell 10 in equipment but gained 2.50 in cash." },
    { type: "tool", id: "sim", preset: "dep10", caption: "Step through the same event on Northfield's statements. Predict the change in cash first." },
    { type: "example", title: "The same event on Northfield 2025 (C$M)", lines: [
      { label: "Pre-tax income", math: "21 − 10", result: "11" },
      { label: "Net income", math: "11 × (1 − 25%)", result: "8.25 (was 15.75)" },
      { label: "Cash from operations", math: "8.25 + 15 depreciation − 2 receivables", result: "21.25 (was 18.75)" },
      { label: "Closing cash", math: "25.25 opening + 21.25 operations − 4 capex", result: "42.50 (was 40)" },
      { label: "Total assets", math: "42.50 cash + 15 receivables + 10 inventory + 20 PP&E + 45 licences", result: "132.50" },
      { label: "Liabilities + equity", math: "8 payables + 50 debt + equity (66.25 + 8.25)", result: "132.50" }
    ], note: "Every change matches the walk: net income −7.50, cash +2.50, PP&E −10, assets and equity −7.50.", refs: ["nf.cf.da", "nf.bs.ppe", "nf.bs0.eq"], hi: ["nf.cf.da", "nf.bs.ppe"] },
    { type: "p", html: "Canadian combined corporate tax rates are about 26 to 27%; interviewers usually accept 25%, or whatever rate they give you. Just state your rate before you start." },
    { type: "quiz", q: "At a 40% tax rate, a $10 rise in depreciation changes cash by:", options: ["+4", "−6", "0"], a: 0, why: "Tax falls by 10 × 40% = 4, net income by 6; add back 10, so cash rises 4. Cash always rises by the tax saved." }
  ],
  skeleton: [
    "Income statement: pre-tax −10, tax −2.50, net income −7.50.",
    "Cash flow: −7.50 plus 10 added back = cash +2.50, the tax saved.",
    "Balance sheet: cash +2.50, PP&E −10, assets −7.50.",
    "Retained earnings −7.50, so it balances."
  ],
  say: [
    "I'll assume a 25% tax rate.",
    "On the income statement, operating income and pre-tax income fall by 10. Tax falls by 2.50, so net income falls by 7.50.",
    "On the cash flow statement, net income is down 7.50, but depreciation is non-cash, so I add the 10 back. Cash from operations is up 2.50, which is just the tax saved.",
    "On the balance sheet, cash is up 2.50 and PP&E is down 10, so total assets fall 7.50. On the other side, retained earnings fall by the 7.50 drop in net income, and liabilities don't change, so both sides are down 7.50 and it balances."
  ],
  followUps: [
    { ask: "What if the tax rate were 40%?", say: "Same shape. Tax falls by 4, so net income falls by 6. Add back 10 and cash is up 4. Balance sheet: cash plus 4, PP&E minus 10, assets down 6, retained earnings down 6." },
    { ask: "What if it were $10 of amortization, or a $10 write-down?", say: "Same walk, as long as it's tax-deductible: net income down 7.50, cash up 2.50. The only difference is which asset falls: amortization reduces intangibles like licences; a write-down reduces whatever asset was written down. If the charge isn't deductible, as with most goodwill write-downs, there's no tax saving and cash doesn't change." },
    { ask: "Does cash really go up in practice?", say: "The standard answer assumes the tax deduction rises with the depreciation, so cash is up 2.50. The nuance: in Canada the tax deduction for equipment follows its own schedule, called capital cost allowance, so if only the accounting depreciation changes, cash tax doesn't move, cash is unchanged, and the 2.50 shows up as deferred tax instead." }
  ],
  traps: [
    "Forgetting the tax: net income falls 7.50, not 10.",
    "Saying cash falls: no cash left; cash rises by the tax saved.",
    "Double-counting the 10 on the balance sheet: PP&E falls 10, but equity falls only 7.50 because cash rose 2.50."
  ],
  terms: [
    { term: "Depreciation", def: "Answers: how much of our equipment's cost did we use up this year? It spreads the cost over the asset's life. No cash moves when it is charged." },
    { term: "Tax shield", def: "The tax saved because a cost can be subtracted from profit before tax is worked out: the cost × the tax rate. For $10 of depreciation at 25%, 2.50." },
    { term: "EBIT", def: "Operating income: answers what the business earns from operations before paying lenders and the tax office." },
    { term: "Amortization", def: "The same idea as depreciation, for intangible assets such as licences or patents." },
    { term: "Capital cost allowance", def: "Canada's tax-return version of depreciation. It follows set schedules, so it can differ from the depreciation in the accounts." },
    { term: "PP&E", def: "Property, plant and equipment: the long-lived physical assets a company operates with, shown at cost less depreciation so far." },
    { term: "Retained earnings", def: "The part of equity built from profits kept in the business. It moves with net income, so it carries the 7.50 drop." }
  ],
  checks: [
    { label: "Tax change", expr: "-10*0.25", expect: -2.5 },
    { label: "Net income change", expr: "-10+2.5", expect: -7.5 },
    { label: "Cash from operations change", expr: "-7.5+10", expect: 2.5 },
    { label: "Total assets change", expr: "2.5-10", expect: -7.5 },
    { label: "Northfield pre-tax", expr: "21-10", expect: 11 },
    { label: "Northfield net income", expr: "11*(1-0.25)", expect: 8.25 },
    { label: "Northfield D&A", expr: "5+10", expect: 15 },
    { label: "Northfield CFO", expr: "8.25+15-2", expect: 21.25 },
    { label: "Northfield closing cash", expr: "25.25+21.25-4", expect: 42.5 },
    { label: "Northfield PP&E", expr: "31+4-15", expect: 20 },
    { label: "Northfield assets", expr: "42.5+15+10+20+45", expect: 132.5 },
    { label: "Northfield equity", expr: "66.25+8.25", expect: 74.5 },
    { label: "Northfield L+E", expr: "8+50+74.5", expect: 132.5 },
    { label: "NI change vs base", expr: "8.25-15.75", expect: -7.5 },
    { label: "Cash change vs base", expr: "42.5-40", expect: 2.5 },
    { label: "Assets change vs base", expr: "132.5-140", expect: -7.5 },
    { label: "40%: tax", expr: "10*0.4", expect: 4 },
    { label: "40%: net income", expr: "-10*(1-0.4)", expect: -6 },
    { label: "40%: cash", expr: "-6+10", expect: 4 }
  ]
});

IBP.q({
  id: "acct-working-capital",
  topic: "acct",
  tier: 1,
  order: 140,
  ask: "What is working capital, and what does an increase in receivables or inventory do to cash flow?",
  alsoAsked: ["If accounts receivable go up by $10, what happens to cash?", "Why does an increase in working capital reduce cash?"],
  testing: "Whether you can define working capital from what it is for, and get the sign of each change right with a reason.",
  prereq: ["acct-three-statements", "acct-links", "fnd-goods-suppliers", "fnd-timing"],
  learn: [
    { type: "p", html: "Start with a real situation. You sell C$10 of goods to a store that will pay in 60 days. The sale is profit today, but the cash is still in the store's bank account. Meanwhile you have product on your shelves you paid for but have not sold, and a supplier who delivered materials you have not paid for yet. Money is tied up in, or freed by, the day-to-day running of the business. That is <b>working capital</b>." },
    { type: "p", html: "Bankers usually mean <b>operating working capital</b>: <b>receivables</b> (customers owe you) + <b>inventory</b> (goods waiting to be sold) − <b>payables</b> (you owe suppliers). The textbook definition is current assets minus current liabilities, but bankers leave out cash and debt, because those are about how the company is financed, not how it operates." },
    { type: "example", title: "Northfield's working capital (C$M)", lines: [
      { label: "Start of 2025", math: "13 receivables + 10 inventory − 8 payables", result: "15" },
      { label: "End of 2025", math: "15 receivables + 10 inventory − 8 payables", result: "17" },
      { label: "Increase", math: "17 − 15", result: "2" },
      { label: "Effect on cash from operations", math: "an increase uses cash", result: "−2" }
    ], note: "This is the −2 on Northfield's cash flow statement: customers owe 2 more at year end than at the start." },
    { type: "steps", title: "The sign of each change", steps: [
      { title: "Receivables up 10 → cash down 10", html: "You booked 10 of sales in net income, but the customer has not paid. The cash flow statement subtracts the 10 so cash reflects only what was collected." },
      { title: "Inventory up 10 → cash down 10", html: "You paid 10 for goods that have not been sold, so their cost is not yet in net income. The cash flow statement subtracts the 10 because the cash did leave." },
      { title: "Payables up 10 → cash up 10", html: "You received 10 of goods or services but have not paid for them yet. Whatever they became (an expense already inside net income, or inventory already counted above), the cash has not left, so the cash flow statement adds the 10. In effect the supplier is lending to you for a while." },
      { title: "And in reverse", html: "Collect receivables, sell down inventory or pay suppliers faster, and the signs flip: shrinking receivables or inventory releases cash; paying down payables uses it." }
    ] },
    { type: "why", title: "Why does an asset going up mean cash going down?", html: "Use the balance sheet equation: cash = liabilities + equity − non-cash assets. Receivables and inventory are non-cash assets, so if they grow, part of your money is sitting in them instead of in the bank. Payables are a liability, so if they grow, someone else is funding you and the cash stays put. <b>Asset up, cash down; liability up, cash up.</b>" },
    { type: "why", title: "Why does this matter in a deal?", html: "A growing company needs more working capital every year, and that cash is not available to owners or lenders. So <b>free cash flow</b> (the cash left after running and reinvesting in the business), and therefore a <b>discounted cash flow valuation</b> (valuing a company from the cash it will produce), subtracts the yearly increase. Buyers also check that a seller has not run down inventory or chased receivables just before closing to pocket extra cash." },
    { type: "quiz", q: "A company's payables fall by 5 and its inventory falls by 5. Effect on cash from operations?", options: ["0", "+10", "−10"], a: 0, why: "Paying down payables uses 5 of cash; selling down inventory releases 5. They cancel." }
  ],
  skeleton: [
    "Working capital: receivables plus inventory minus payables; cash tied up in operations.",
    "Bankers exclude cash and debt: those are financing.",
    "Receivables or inventory up: cash down, money stuck in assets.",
    "Payables up: cash up, suppliers funding you."
  ],
  say: [
    "Working capital is the cash tied up in running the business day to day. Bankers usually define it as receivables plus inventory minus payables, leaving out cash and debt because those are financing.",
    "If receivables go up, the company has booked revenue it hasn't collected, so cash from operations is lower than net income by that amount. If inventory goes up, it's paid for goods it hasn't sold yet, which also uses cash. Going the other way, if payables go up, it's received goods without paying, so it keeps the cash.",
    "The simple rule is: an operating asset going up uses cash, a liability going up provides it. That's why fast-growing companies often need more cash than their profits suggest."
  ],
  followUps: [
    { ask: "Can working capital be negative, and is that bad?", say: "It can, and it's often good. A grocer sells for cash today but pays suppliers in 30 or 60 days; a subscription business collects a year up front. Their suppliers and customers fund the business, so growth generates cash. It's a bad sign when it's negative because the company is stretching suppliers it can't pay on time. So I'd look at the business model and the trend." },
    { ask: "Is a rise in receivables always bad?", say: "No. If sales are growing, receivables grow with them. It's a warning when receivables grow faster than sales, which means customers are taking longer to pay, or the company is booking sales it may never collect." }
  ],
  traps: [
    "Getting the sign backwards: an asset rising is a cash outflow; a liability rising is an inflow.",
    "Including cash and debt in operating working capital.",
    "Saying negative working capital is always bad."
  ],
  terms: [
    { term: "Working capital", def: "Answers: how much cash is tied up in running the business day to day? Receivables plus inventory minus payables." },
    { term: "Receivables", def: "Money customers owe for goods or services already delivered. An asset." },
    { term: "Inventory", def: "Goods bought or made and waiting to be sold. Something the company has (an asset); its cost is subtracted from profit, as cost of goods sold, only when the goods are sold." },
    { term: "Payables", def: "Money owed to suppliers for goods or services already received: something the company owes (a liability)." },
    { term: "Current assets and liabilities", def: "Assets expected to turn into cash, and liabilities due, within a year." }
  ],
  checks: [
    { label: "Opening working capital", expr: "13+10-8", expect: 15 },
    { label: "Closing working capital", expr: "15+10-8", expect: 17 },
    { label: "Increase", expr: "17-15", expect: 2 },
    { label: "Cash effect", expr: "-(17-15)", expect: -2 },
    { label: "Quiz: payables down 5, inventory down 5", expr: "-5+5", expect: 0 }
  ]
});

IBP.q({
  id: "acct-ebitda",
  topic: "acct",
  tier: 1,
  order: 150,
  ask: "What is EBITDA, how do you get to it, and why do bankers use it?",
  alsoAsked: ["What's the difference between EBITDA, EBIT and net income?", "Is EBITDA a good proxy for cash flow?"],
  testing: "Whether you can build EBITDA from revenue, say what it measures, why it pairs with enterprise value, and where it misleads.",
  prereq: ["acct-three-statements", "fnd-ladder"],
  learn: [
    { type: "p", html: "<b>EBITDA</b> answers: how much cash-like profit do the operations throw off, before the lenders (interest), the tax office (tax) and depreciation and amortization (the yearly charges that spread the cost of past purchases) take their share? You get there by walking down the income statement and stopping before those items." },
    { type: "example", title: "Northfield 2025, revenue to net income (C$M)", lines: [
      { label: "Revenue", math: "sales to customers", result: "100" },
      { label: "Gross profit", math: "100 − 30 cost of goods sold", result: "70" },
      { label: "EBITDA", math: "70 − 25 selling and admin − 15 research", result: "30" },
      { label: "EBIT", math: "30 − 5 depreciation and amortization", result: "25" },
      { label: "Pre-tax income", math: "25 − 4 interest", result: "21" },
      { label: "Net income", math: "21 − 5.25 tax at 25%", result: "15.75" },
      { label: "Back up from the bottom", math: "15.75 net income + 5.25 tax + 4 interest + 5 depreciation", result: "30 = EBITDA" },
      { label: "EBITDA margin", math: "30 ÷ 100", result: "30%" }
    ], note: "Cost of goods sold is what the products themselves cost to make. EBIT is operating profit after the wear on equipment, before interest and tax." },
    { type: "why", title: "Why do bankers use EBITDA?", html: "Because it lets them compare two companies no matter how each is financed or taxed, or how fast it depreciates its equipment. Two identical factories, one funded with debt and one with equity, have the same EBITDA but different net income. That makes EBITDA the natural partner for <b>enterprise value</b>, the value of the whole business to lenders and owners together: EV/EBITDA compares like with like. Lenders also size loans off it: Northfield's debt is 50 ÷ 30 = 1.67 times EBITDA.", lines: ["nf.is.ebitda", "nf.bs.debt"], hi: ["nf.is.ebitda", "nf.bs.debt"] },
    { type: "why", title: "Why stop before depreciation, if equipment really does wear out?", html: "Because depreciation is a non-cash estimate that depends on accounting choices: two companies with the same machines can pick different useful lives. Stopping before it gives a figure closer to operating cash. The catch is that the machines still need replacing, which EBITDA ignores." },
    { type: "p", html: "Its weaknesses: EBITDA ignores <b>capital spending</b> (the cash really spent on equipment), changes in <b>working capital</b>, and the interest and tax that really are paid. For Northfield, 30 of EBITDA becomes about 30 − 4 capex − 2 working capital = 24 before tax and interest. Under IFRS 16, the lease rule Canadian public companies follow, most lease costs sit below EBITDA as depreciation and interest. US rules keep an ordinary (operating) lease's cost as one rent-like operating expense, above EBITDA. So an IFRS company's EBITDA looks higher than a US peer's with the same leases.", lines: ["nf.is.ebitda", "nf.cf.rec", "nf.cf.capex"], hi: ["nf.cf.rec", "nf.cf.capex"] },
    { type: "table", caption: "Four profit measures, Northfield 2025 (C$M)", head: ["Measure", "Value", "Answers"], rows: [
      ["EBITDA", "30", "Operating earnings before financing, tax, and depreciation and amortization"],
      ["EBIT", "25", "Operating earnings after the wear on equipment"],
      ["Net income", "15.75", "What is left for shareholders"],
      ["Cash from operations", "18.75", "Cash the business actually brought in"]
    ], note: "EBITDA and EBIT pair with enterprise value; net income pairs with equity value (price-to-earnings)." },
    { type: "quiz", q: "Northfield borrows another C$50 at 8%. What happens to EBITDA?", options: ["Nothing", "Falls by 4", "Falls by 3"], a: 0, why: "Interest sits below EBITDA. Net income falls (by 4 × 75% = 3), but EBITDA is untouched. That is exactly why it is used to compare differently financed companies." }
  ],
  skeleton: [
    "Earnings before interest, tax, depreciation and amortization: operating cash-like profit.",
    "Build: revenue less cost of goods sold and operating costs; or net income plus tax, interest, D&A.",
    "Used because it ignores financing and tax, so it pairs with enterprise value.",
    "Weaknesses: ignores capex, working capital, real interest and tax; IFRS 16 leases."
  ],
  say: [
    "EBITDA is earnings before interest, taxes, depreciation and amortization. It's a measure of how much the core operations earn before financing, taxes and non-cash charges like depreciation and amortization.",
    "You get it from revenue by subtracting cost of goods sold and operating expenses like selling, admin and research. Or from the bottom, by adding tax, interest, depreciation and amortization back to net income.",
    "Bankers use it because it isn't affected by how a company is financed or taxed, so it's comparable across companies and pairs with enterprise value. Lenders also size debt as a multiple of it.",
    "The weakness is that it isn't cash flow: it ignores capital spending, working capital, and the interest and tax that really get paid. And under IFRS 16, lease costs mostly fall below EBITDA, which flatters it."
  ],
  followUps: [
    { ask: "EBITDA versus EBIT: when would you prefer EBIT?", say: "For capital-intensive businesses, where equipment really does need replacing. EBIT charges depreciation as a rough stand-in for that ongoing spending, so it's a fairer comparison between a company with heavy equipment and one with very little." },
    { ask: "What is adjusted EBITDA?", say: "EBITDA with one-off or non-cash items stripped out, such as restructuring costs, write-downs or stock-based pay, to show the recurring earnings. It's useful, but companies choose the adjustments, so I'd check each one makes sense." }
  ],
  traps: [
    "Just expanding the acronym without saying what it measures or why it is used.",
    "Calling EBITDA cash flow without caveats: it ignores capex, working capital, interest and tax.",
    "Pairing EBITDA with equity value (or price per share): it belongs with enterprise value."
  ],
  terms: [
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." },
    { term: "EBIT", def: "Operating profit after depreciation and amortization, before interest and tax." },
    { term: "Depreciation and amortization", def: "The yearly share of what long-lived assets cost (equipment for depreciation, intangibles like licences for amortization), charged as they are used up. No cash moves when it is charged." },
    { term: "Cost of goods sold", def: "What the products sold cost to make or buy." },
    { term: "Enterprise value", def: "Answers: what is the whole business worth, whoever funded it? The value of the whole business to everyone who funded it: equity value plus borrowings and the other claims on the business (such as preferred shares and outsiders' stakes in its subsidiaries), minus cash. Built step by step in the enterprise value lessons." },
    { term: "EBITDA margin", def: "EBITDA divided by revenue: how many cents of operating earnings each dollar of sales produces." },
    { term: "IFRS 16", def: "The IFRS rule for leases (contracts to rent an asset, such as a building, for years): most leases go on the balance sheet, and their cost appears as depreciation and interest (the cost of borrowing), below EBITDA." }
  ],
  checks: [
    { label: "Gross profit", expr: "100-30", expect: 70 },
    { label: "EBITDA", expr: "70-25-15", expect: 30 },
    { label: "EBIT", expr: "30-5", expect: 25 },
    { label: "Pre-tax income", expr: "25-4", expect: 21 },
    { label: "Tax", expr: "21*0.25", expect: 5.25 },
    { label: "Net income", expr: "21-5.25", expect: 15.75 },
    { label: "EBITDA from bottom", expr: "15.75+5.25+4+5", expect: 30 },
    { label: "EBITDA margin %", expr: "30/100*100", expect: 30 },
    { label: "Debt / EBITDA", expr: "50/30", expect: 1.67, tol: 0.01 },
    { label: "EBITDA less capex and working capital", expr: "30-4-2", expect: 24 },
    { label: "Cash from operations", expr: "15.75+5-2", expect: 18.75 },
    { label: "Quiz: new interest", expr: "50*0.08", expect: 4 },
    { label: "Quiz: net income effect", expr: "4*0.75", expect: 3 }
  ]
});
// FILE-COMPLETE
