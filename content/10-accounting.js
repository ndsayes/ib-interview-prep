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
    { type: "p", html: "The way to see the links is to start with a business so simple that it hardly needs three statements, then add one complication at a time. After each one, look at what moved and where." },

    { type: "p", html: "<b>Year 1. Everything happens in cash.</b> You put C$200 thousand of your own money into a window-cleaning company. In its first year it charges customers 100 and spends 60 on wages and supplies. (Those three numbers are given, and everything here is in C$ thousands.) Customers pay on the spot, and so do you." },
    { type: "example", title: "Year 1 (C$ thousands)", lines: [
      { label: "Revenue: what customers were charged", math: "", result: "100" },
      { label: "Wages and supplies used up doing the work", math: "", result: "−60" },
      { label: "Tax at 25% of the profit before tax", math: "(100 − 60) × 25%", result: "−10" },
      { label: "<b>Net income</b>: the profit left for the owner", math: "100 − 60 − 10", result: "30" },
      { label: "Cash at the end: what you put in, plus what the year brought in", math: "200 + 30", result: "230" },
      { label: "<b>Equity</b>, the owner's claim: what you put in, plus the profit kept", math: "200 + 30", result: "230" }
    ], note: "The first four rows are the income statement. The last two are the balance sheet: what the company has (cash 230) and who has a claim on it (you, 230)." },
    { type: "p", html: "Two links are already there. <b>Net income adds to equity</b>, because profit belongs to the owner. And <b>net income adds to cash</b>, because in this business every dollar of profit went through the bank. If all companies worked like this, you could stop at an income statement and a bank balance." },
    { type: "why", title: "Why do we need a cash flow statement, then?", html: "Because in a real company the second link breaks, and it breaks in two ways.<br><br><b>Some things count in profit when no cash moved.</b> You did the work, but the customer hasn't paid.<br><b>Some cash moves without counting in profit.</b> You bought a van, took a loan, or paid yourself.<br><br>To get onto the income statement, an item has to pass two tests. It belongs entirely to this period, and it changes how much is left for the owners. The <b>cash flow statement</b> starts from net income and corrects for both kinds of difference, until it lands on the real change in cash." },

    { type: "p", html: "<b>Year 2. The same work, plus four new things.</b> The regular customers pay 100 again and the costs are 60 again, all in cash. For each new thing, ask: which lines does this touch?" },
    { type: "p", html: "<b>Change 1. A customer who pays later.</b> In December an office tower agrees to pay 24 for a big clean. Its condition: send an invoice, and it will pay in 60 days, because it would rather hold on to its cash until then. You say yes, because it's a big customer. You do the work, so 24 goes into revenue. But no cash came, so the cash flow statement takes the 24 back out. What you have instead is the tower's promise to pay, called a <b>receivable</b>: +24 on the balance sheet." },
    { type: "p", html: "<b>Change 2. A van.</b> On the first day of the year you pay 48 cash for a van you expect to use for four years. It fails the first test, because it doesn't belong only to this year. So the 48 isn't a cost on the income statement. It is <b>capital spending</b>: −48 on the cash flow statement, and +48 on the balance sheet in <b>PP&E</b> (property, plant and equipment, the things a company uses for years)." },
    { type: "p", html: "Each year then carries its share of the van: 48 ÷ 4 = 12 of <b>depreciation</b>. That 12 lowers this year's profit. But no cash left for it this year, because you already paid for the van. So the cash flow statement adds the 12 back, and PP&E drops by 12." },
    { type: "p", html: "<b>Change 3. A loan.</b> You want money ready to grow next year, so on the last day of the year the bank agrees to lend you 70. You aren't any richer: you have 70 more and you owe 70 more. So there is nothing on the income statement. The cash flow statement shows +70, and <b>debt</b> on the balance sheet goes up 70. (From next year the loan costs interest. That part is a cost, and it does go on the income statement.)", noStrip: "the window-cleaning company's own figures" },
    { type: "p", html: "<b>Change 4. You take some money home.</b> You pay yourself 9, a <b>dividend</b>. It isn't a cost of cleaning windows. It is the owner being handed part of what is already the owner's, after net income has been worked out. So it never appears on the income statement: −9 on the cash flow statement, −9 in equity. (The part of equity it comes out of is called <b>retained earnings</b>: all the profit ever made, minus what has been paid out.)" },
    { type: "example", title: "Year 2: from revenue to the change in cash (C$ thousands)", lines: [
      { label: "Revenue: the regular customers, plus the tower", math: "100 + 24", result: "124" },
      { label: "Profit before tax: after wages and supplies, and the van's yearly share", math: "124 − 60 − 12", result: "52" },
      { label: "<b>Net income</b>, after tax at 25% (13)", math: "52 − 13", result: "39" },
      { label: "Now the cash flow statement. Start from net income", math: "", result: "39" },
      { label: "Add back depreciation: charged, but no cash left this year", math: "", result: "+12" },
      { label: "Take out the tower's 24: in revenue, but not collected", math: "", result: "−24" },
      { label: "<b>Cash from operations</b>: running the business", math: "39 + 12 − 24", result: "27" },
      { label: "<b>Cash from investing</b>: the van", math: "", result: "−48" },
      { label: "<b>Cash from financing</b>: the loan, less the dividend", math: "70 − 9", result: "+61" },
      { label: "Change in cash", math: "27 − 48 + 61", result: "+40" }
    ] },
    { type: "table", caption: "The balance sheet, and what moved each line (C$ thousands)", head: ["Line", "Start", "End", "What moved it"], rows: [
      ["Cash", "230", "270", "+40 change in cash"],
      ["Receivables", "0", "24", "+24 not collected"],
      ["Van (PP&E)", "0", "36", "+48 bought, −12 used up"],
      ["<b>Has, total</b>", "<b>230</b>", "<b>330</b>", ""],
      ["Debt", "0", "70", "+70 borrowed"],
      ["Equity", "230", "260", "+39 profit, −9 dividend"],
      ["<b>Claims, total</b>", "<b>230</b>", "<b>330</b>", ""]
    ], note: "Read the last column. Every move on the balance sheet comes from a line you have just seen. <b>That is what \"the statements link\" means.</b>" },

    { type: "why", title: "Why is it a minus when an asset goes up?", html: "Ask where the cash is. If you have more on a shelf, cash went out to get it. If customers owe you more, cash that should have come in didn't. So <b>an asset going up pulls cash down</b>. A liability is the other way round: someone gave you cash, or is letting you hold on to it for now. So <b>a liability going up pushes cash up</b>. Read it one line at a time: goods bought on credit raise inventory and payables together, so the two cancel and cash doesn't move.<br><br><b>Another way to see it.</b> What the company has always equals the claims on it. Pull cash out on its own and you get: change in cash = change in debt and other liabilities + change in equity − change in the other assets. For year 2: 70 + 30 − 60 = 40.", noStrip: "the window-cleaning company's own figures" },
    { type: "why", title: "Why does the balance sheet balance at the end?", html: "Because each change on the cash flow statement was carried to the balance sheet <b>once, and only once</b>. If the two sides don't match, you are definitely wrong: you left a change out, counted it twice, or flipped a sign. If they do match, you could still have put a number on the wrong line. So balancing is a check you must pass, not proof that everything is right." },
    { type: "quiz", q: ["In year 3 the tower pays its 24, and the van takes another 12 of depreciation.", "How do those two show up on year 3's cash flow statement?"], options: ["+24 and +12", "Nothing for the tower, because the sale was counted last year, and +12", "+24 and −12, because depreciation is a cost"], a: 0, why: "The receivable falls by 24. The sale was already in last year's net income, so this year's net income doesn't have it, but the cash is here: +24. Last year's −24 has reversed. Depreciation did lower net income by 12 with no cash leaving, so it is added back, not taken off again." },

    { type: "p", html: "<b>A shortcut for the three sections.</b> Operations mostly matches the short-term, day-to-day lines: receivables, inventory (goods waiting to be sold) and payables (unpaid supplier bills). Investing mostly matches long-lived assets such as PP&E. Financing mostly matches debt and equity, including money owners pay in for new shares (<b>share capital</b>). It's a rule of thumb, not a law. Net income moves equity too, and it sits in operations." },
    { type: "table", caption: "The same links at Northfield, 2025 (C$ millions)", head: ["What happened", "Income", "Cash flow", "Balance sheet"], rows: [
      ["Profit", "15.75", "15.75, the first line", "Equity 66.25 → 82"],
      ["Depreciation", "−5", "+5 added back", "PP&E −5"],
      ["Capital spending", "none", "−4 investing", "PP&E +4, so 31 → 30"],
      ["Customers owe more", "in revenue", "−2 operations", "Receivables 13 → 15"],
      ["Loans, dividends", "none", "0 financing", "Debt 50 → 50"],
      ["The total", "", "+14.75", "Cash 25.25 → 40"]
    ], note: "PP&E moved by only 1, but that hides two flows: 4 bought and 5 used up. And one link runs backwards: the debt on the balance sheet sets the interest on the income statement, 50 × 8% = 4." },
    { type: "tool", id: "links", caption: "Tap a row on Northfield's statements to see the matching rows light up in the other two." }
  ],
  skeleton: [
    "Net income: first line of the cash flow statement, and into equity.",
    "Non-cash charges: depreciation is added back, and lowers PP&E.",
    "Working capital: receivables, inventory and payables move, and operations shows the cash effect.",
    "Capital spending raises PP&E. Loans, share issues and dividends move debt and equity.",
    "The change in cash lands on the balance sheet, so it balances."
  ],
  say: [
    "I'd start with net income. It's the first line of the cash flow statement, because that statement corrects profit back to cash. It also goes into equity, through retained earnings, because profit belongs to the owners.",
    "Then the corrections. Depreciation lowered profit but no cash left, so it's added back, and it reduces PP&E. If receivables or inventory go up, that uses cash, and if payables go up, that saves cash. Each one matches its line on the balance sheet.",
    "Next is the cash that never touched profit. Capital spending is an investing outflow that raises PP&E. Borrowing, issuing shares and paying dividends are financing, and they move debt and equity.",
    "Add it all up and you get the change in cash. That becomes cash on the balance sheet, and the two sides match."
  ],
  followUps: [
    { ask: "Where does depreciation show up on each statement?", say: "On the income statement it's an expense that lowers pre-tax income. On the cash flow statement it's added back, because no cash moved. On the balance sheet it lowers PP&E and, through lower net income, retained earnings." },
    { ask: "If the balance sheet balances, is the model right?", say: "Not necessarily. If it doesn't balance, something is definitely wrong. If it does, I could still have the right amount on the wrong line. So I'd also check that ending cash ties to the cash flow statement and that the signs make sense, for example that rising inventory uses cash." },
    { ask: "Under IFRS, where does interest paid go on the cash flow statement?", say: "Today it's a policy choice: operating or financing. US rules put it in operating. For years starting on or after January 1, 2027, the new standard, IFRS 18, requires financing for most companies, other than ones like banks whose main business is lending or investing. Either way the total change in cash is the same. Only the subtotals shift." }
  ],
  traps: [
    "Listing the links without the reason for each one.",
    "Putting capital spending, a loan or a dividend on the income statement. The van reaches it only through depreciation, the loan only through interest, and the dividend never does.",
    "Counting one change twice, or leaving it out. Each cash flow line goes to one place on the balance sheet, once."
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
    { label: "Year 1 tax", expr: "(100-60)*0.25", expect: 10 },
    { label: "Year 1 net income", expr: "100-60-10", expect: 30 },
    { label: "Year 1 closing cash and equity", expr: "200+30", expect: 230 },
    { label: "Van: yearly depreciation", expr: "48/4", expect: 12 },
    { label: "Year 2 revenue", expr: "100+24", expect: 124 },
    { label: "Year 2 pre-tax", expr: "124-60-12", expect: 52 },
    { label: "Year 2 tax", expr: "52*0.25", expect: 13 },
    { label: "Year 2 net income", expr: "52-13", expect: 39 },
    { label: "Year 2 cash from operations", expr: "39+12-24", expect: 27 },
    { label: "Year 2 financing", expr: "70-9", expect: 61 },
    { label: "Year 2 change in cash", expr: "27-48+61", expect: 40 },
    { label: "Year 2 closing cash", expr: "230+40", expect: 270 },
    { label: "Year 2 van", expr: "48-12", expect: 36 },
    { label: "Year 2 total assets", expr: "270+24+36", expect: 330 },
    { label: "Year 2 equity", expr: "230+39-9", expect: 260 },
    { label: "Year 2 claims", expr: "70+260", expect: 330 },
    { label: "Year 2 change in equity", expr: "260-230", expect: 30 },
    { label: "Year 2 change in other assets", expr: "24+36", expect: 60 },
    { label: "Change in cash from the equation", expr: "70+30-60", expect: 40 },
    { label: "Northfield closing equity", expr: "66.25+15.75", expect: 82 },
    { label: "Northfield closing PP&E", expr: "31+4-5", expect: 30 },
    { label: "Northfield PP&E change", expr: "31-30", expect: 1 },
    { label: "Northfield rise in receivables", expr: "15-13", expect: 2 },
    { label: "Northfield change in cash", expr: "15.75+5-2-4+0", expect: 14.75 },
    { label: "Northfield closing cash", expr: "25.25+14.75", expect: 40 },
    { label: "Northfield interest", expr: "50*0.08", expect: 4 }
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
    { type: "p", html: "If a business gets paid the moment it sells, and pays every bill the moment it arrives, profit and cash are the same thing. Most businesses don't work like that. There is a delay somewhere, and that delay is the whole answer to this question. Let's watch it happen to one business." },

    { type: "p", html: "A coffee roaster sells bags of coffee to walk-in customers, who pay at the till. It has C$140 thousand in the bank. (That figure is given, and all numbers here are in C$ thousands.) The walk-in trade just about pays for itself, so we'll leave it out. Then a grocery chain calls." },
    { type: "p", html: "<b>Step 1. The big order.</b> The chain wants a large batch of coffee, and the two sides agree a price of 180. The chain adds a condition: send us an invoice and we'll pay within 90 days. It wants the time so it can sell the coffee before it has to pay for it. The roaster says yes, because it has never had an order this big." },
    { type: "p", html: "To fill the order the roaster needs beans and bags. Its supplier charges 100 and wants cash up front. So the bank balance goes from 140 to 140 − 100 = <span class=\"num\">40</span>. Profit so far is zero. Nothing has been delivered to a customer, so there is no sale yet and no cost yet. There is just 100 of <b>inventory</b>: goods waiting to be sold.", noStrip: "the coffee roaster's own figures" },

    { type: "p", html: "<b>Step 2. The coffee is delivered.</b> Now the sale counts, and so does the cost of the beans that went into it." },
    { type: "example", title: "Delivery day (C$ thousands)", lines: [
      { label: "Revenue: the agreed price of what was delivered", math: "", result: "180" },
      { label: "Cost of the beans and bags used up", math: "", result: "−100" },
      { label: "Tax at 25% of the profit before tax, paid now", math: "(180 − 100) × 25%", result: "−20" },
      { label: "<b>Net income</b>", math: "180 − 100 − 20", result: "60" },
      { label: "Cash received from the chain so far", math: "", result: "0" },
      { label: "<b>Bank balance</b>: what was left after the beans, less the tax", math: "40 − 20", result: "20" }
    ], note: "The unpaid 180 sits on the balance sheet as a <b>receivable</b>: money a customer owes for something already delivered." },
    { type: "p", html: "Put those two numbers side by side. The roaster has made a profit of 60, and its bank balance has dropped from 140 to 20. It has even paid tax on money it hasn't received. <b>That is a profitable company running out of cash.</b>", noStrip: "the coffee roaster's own figures" },
    { type: "why", title: "Why count the sale if no money has come in?", html: "Because profit is meant to answer \"how did the business do this period?\", and the roaster did its part: the coffee was delivered. So revenue counts on delivery, and a cost counts when the thing is used up. Neither waits for cash. This is called <b>accrual accounting</b>.<br><br>The price of doing it this way is that profit can't tell you whether you can pay your bills on Friday. That's a different question, and it needs a different statement: the cash flow statement." },

    { type: "p", html: "<b>Step 3. The chain pays.</b> Ninety days later the 180 arrives. Nothing happens on the income statement that day, because there is no new sale. It's just an old sale being collected. The bank goes to 20 + 180 = <span class=\"num\">200</span>.", noStrip: "the coffee roaster's own figures" },
    { type: "table", caption: "The whole cycle, start to finish (C$ thousands)", head: ["Step", "Profit", "Cash", "Bank"], rows: [
      ["Before the order", "", "", "140"],
      ["Buy the beans", "0", "−100", "40"],
      ["Deliver the coffee", "+60", "−20", "20"],
      ["The chain pays", "0", "+180", "200"],
      ["<b>Total</b>", "<b>+60</b>", "<b>+60</b>", ""]
    ], note: "From start to finish, profit and cash are the same 60. The difference in between was only <b>timing</b>, and it reversed when the customer paid." },
    { type: "why", title: "Why does a company run out, if the gap always closes?", html: "Because a growing company never gets to the end of the cycle. Before the first 180 arrives, the chain orders again, and more: this time the beans cost 150. The roaster has 20. It's profitable, its customer is good for the money, and it still can't pay its supplier. It's 130 short.<br><br>In real life these balances never go back to zero. One customer pays while two others order. A shop chain that keeps growing has to stock each new store before it sells a thing there. So the faster sales grow, the more cash gets stuck in receivables and inventory, and the further cash falls behind profit. <b>Growth is the classic way to go broke while making money.</b>" },

    { type: "p", html: "<b>The second kind of gap has nothing to do with customers.</b> Some cash leaves and is not a cost of this year at all. For any payment, ask two questions. Does it belong entirely to this year? Does it use something up, so the owners are left with less? If either answer is no, the full amount won't be on the income statement, but the cash is still gone." },
    { type: "table", caption: "Three payments the roaster might also make (C$ thousands)", head: ["Payment", "Cash now", "Cost this year", "Why"], rows: [
      ["A roasting machine, good for 10 years", "−50", "5", "One-tenth a year, as <b>depreciation</b>"],
      ["Paying back part of a bank loan", "−30", "0", "It hands back borrowed money"],
      ["A <b>dividend</b> to the owners", "−10", "0", "It hands owners what is already theirs"]
    ], note: "The amounts are made up for the example. Buying long-lived things like the machine is called <b>capital spending</b>. The amount borrowed is the loan's <b>principal</b>. Only the interest on it is a cost. Buying shares back from the owners (a <b>buyback</b>) works like a dividend." },

    { type: "p", html: "So bankers read net income next to two cash figures. Say the roaster's year ended right after delivery, before the chain paid, and it wanted the machine too." },
    { type: "example", title: "From profit to cash (C$ thousands)", lines: [
      { label: "Net income", math: "", result: "60" },
      { label: "Rise in receivables: the sale counted, the money hasn't come", math: "0 to 180", result: "−180" },
      { label: "Change in inventory: 100 of beans came in and the same 100 went out", math: "100 − 100", result: "0" },
      { label: "<b>Cash from operations</b>: what running the business really brought in", math: "60 − 180", result: "−120" },
      { label: "Capital spending: the machine", math: "", result: "−50" },
      { label: "<b>Free cash flow</b>: what is left after running the business and investing in it", math: "−120 − 50", result: "−170" }
    ], note: "Check the −120 against the bank: 140 − 120 = 20, the same balance as after delivery. Paying for the machine would take it to 20 − 50 = −30, so the roaster can't buy it without borrowing. (No depreciation yet, because the machine is brand new.)" },
    { type: "p", html: "<b>It can also go the other way.</b> Northfield earned 15.75, but its operations brought in 18.75. Depreciation took 5 off profit without any cash leaving, and customers owed 2 more at the end of the year: 15.75 + 5 − 2 = 18.75. In the same way, a company that is paid in advance, or that is slow to pay its suppliers, can have plenty of cash in a year when it loses money.", lines: ["nf.is.ni", "nf.cf.da", "nf.cf.rec", "nf.cf.cfo"], hi: ["nf.is.ni", "nf.cf.cfo"] },
    { type: "quiz", q: ["A company's net income is 50, after 10 of depreciation.", "Its receivables rose by 40 and its inventory rose by 30.", "What is its cash from operations?"], options: ["−10", "50", "130"], a: 0, why: "50 + 10 − 40 − 30 = −10. Depreciation goes back on, because no cash left for it. The rises come off, because that money is with customers and on the shelf. (50 treats profit as if it were cash. 130 adds the rises, but more receivables and more inventory mean less cash, not more.)", noStrip: "the question's own figures" },
    { type: "quiz", q: "Which of these lowers cash but never touches net income?", options: ["Repaying C$10 of loan principal", "Paying C$10 of salaries", "Buying a C$10 machine"], a: 0, why: "Repaying principal returns borrowed money: cash and debt both fall, and there is no cost. Salaries are used up this period, so they are a cost now. The machine does reach net income, a slice at a time, through depreciation." }
  ],
  skeleton: [
    "Profit counts a sale on delivery and a cost when used up. Cash moves at other times.",
    "Timing gaps: customers pay late, inventory is bought before it is sold.",
    "Cash that is never this year's full cost: capital spending, loan principal, dividends.",
    "Growth makes it worse: the next order is paid for before the last one is collected.",
    "So look at cash from operations and free cash flow, not only net income."
  ],
  say: [
    "It comes down to timing. Profit counts a sale when you deliver and a cost when you use it up, whether or not any cash has moved.",
    "Say a coffee roaster lands a big grocery chain. It pays for the beans up front, delivers, and books a profit. But the chain pays in 90 days. So the profit is there and the cash isn't, and it may even have paid tax on that sale. When the chain pays, the gap closes. The trouble is growth: the next, bigger order has to be paid for before the first one is collected.",
    "Then there's cash that isn't a cost of the year at all: buying equipment, repaying loan principal, paying dividends.",
    "That's why I'd look at cash from operations and free cash flow next to net income. If profit is rising while operating cash is falling, I'd check receivables and inventory first."
  ],
  followUps: [
    { ask: "Can it go the other way: cash-rich but unprofitable?", say: "Yes. A subscription company that collects a year up front has the cash before it earns the revenue, and a company that's slow to pay its suppliers holds on to cash too. It can also sell assets or raise money. Cash can look healthy while the business itself loses money, so you need both statements." },
    { ask: "What would warn you on the cash flow statement?", say: "Net income growing while cash from operations shrinks, usually because receivables or inventory are ballooning. Or a company that only stays afloat by borrowing or issuing shares year after year." }
  ],
  traps: [
    "Saying only \"depreciation is non-cash\". On its own that makes cash higher than profit, not lower.",
    "Forgetting loan principal, which is cash out but never an expense.",
    "Thinking the gap means the profit is fake. Usually it is timing: the danger is running out before the cash arrives."
  ],
  terms: [
    { term: "Accrual accounting", def: "Answers: what did the business earn and use up this period, whatever the date cash moved? Revenue counts when goods or services are delivered; a cost counts when it is used up to earn revenue." },
    { term: "Expense", def: "A cost counted against this period's revenue because it was used up to earn it. Paying cash and having an expense are different events." },
    { term: "Receivables", def: "Money customers owe for goods already delivered. A rise means sales were counted in profit but not yet collected." },
    { term: "Inventory", def: "Goods bought or made to sell, not yet sold. Paid for when bought; counted as a cost (cost of goods sold) only when sold." },
    { term: "Capital spending", def: "Cash paid for things the company will use for years, such as machines. The cash leaves at once; the cost reaches profit a slice at a time, as depreciation." },
    { term: "Cash from operations", def: "Answers: how much cash did running the business actually bring in? Net income, plus charges that moved no cash such as depreciation, corrected for the timing gaps in receivables, inventory and payables." },
    { term: "Principal", def: "The amount borrowed, which must be paid back. Repaying it uses cash but is not an expense; only the interest, the lender's charge for lending, reduces profit." },
    { term: "Buyback", def: "The company buying its own shares back from its owners. Like a dividend, it hands cash to owners and is not a cost of the business." },
    { term: "Free cash flow", def: "In its simplest form, cash from operations minus capital spending: the cash left after running the business and investing in it. The DCF lessons use unlevered free cash flow, measured before interest is paid." }
  ],
  checks: [
    { label: "Bank after the beans", expr: "140-100", expect: 40 },
    { label: "Tax on the order", expr: "(180-100)*0.25", expect: 20 },
    { label: "Net income on the order", expr: "180-100-20", expect: 60 },
    { label: "Bank after delivery", expr: "40-20", expect: 20 },
    { label: "Bank after the chain pays", expr: "20+180", expect: 200 },
    { label: "Whole cycle: cash", expr: "-100-20+180", expect: 60 },
    { label: "Whole cycle: bank less start", expr: "200-140", expect: 60 },
    { label: "Short on the second order", expr: "150-20", expect: 130 },
    { label: "Machine: yearly depreciation", expr: "50/10", expect: 5 },
    { label: "Inventory in and out", expr: "100-100", expect: 0 },
    { label: "Cash from operations", expr: "60-180", expect: -120 },
    { label: "Bank from cash from operations", expr: "140-120", expect: 20 },
    { label: "Bank if it paid for the machine", expr: "20-50", expect: -30 },
    { label: "Free cash flow", expr: "-120-50", expect: -170 },
    { label: "Northfield cash from operations", expr: "15.75+5-2", expect: 18.75 },
    { label: "Quiz: cash from operations", expr: "50+10-40-30", expect: -10 },
    { label: "Quiz: everything added", expr: "50+10+40+30", expect: 130 }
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
    { type: "p", html: "This is probably the oldest accounting question in interviews, and they still ask it. The answer is four numbers. What trips people up is <i>why</i> cash goes up when nobody paid the company anything. So let's start before the question does, with the day the money really left." },

    { type: "p", html: "<b>Last year: the company buys a machine.</b> On the last day of last year it pays $50 cash for a machine it expects to use for five years. (Both figures are given.) Did last year's profit fall by 50? No. A cost goes on the income statement only if it belongs entirely to that period, and this machine will help for five years. So cash went down 50, and equipment went up 50. The company swapped one thing for another." },
    { type: "p", html: "<b>This year: the machine starts to count.</b> The $50 still has to reach profit somehow, so it is shared out over the years the machine is used: 50 ÷ 5 = <span class=\"num\">$10 a year</span>. That yearly share is <b>depreciation</b>. This is where \"depreciation goes up by $10\" comes from. The cost arrives in profit now. The cash left last year.", noStrip: "the example machine's own figures" },
    { type: "why", title: "Why is that like paying your insurance up front?", html: "Because it's the same idea with a longer clock. Say you pay $24 in January for a year of insurance. Your cash drops 24 that day, but you haven't used any cover yet. Each month you use up $2 of it. That's a real cost of the month, but no money leaves, because you already paid. A machine works the same way, over years instead of months." },

    { type: "p", html: "Now the walk. Always go in the same order: <b>income statement, then cash flow statement, then balance sheet</b>. Each one starts from the one before. And say your tax rate before you start. We'll use 25%." },
    { type: "example", title: "1. Income statement", lines: [
      { label: "Depreciation goes up, and it is a cost", math: "", result: "+10" },
      { label: "So profit before tax goes down", math: "", result: "−10" },
      { label: "Tax is 25% of that profit, so tax goes down too", math: "10 × 25%", result: "−2.50" },
      { label: "<b>Net income</b>: down by the 10, helped by the lower tax", math: "−10 + 2.50", result: "−7.50" }
    ] },
    { type: "example", title: "2. Cash flow statement", lines: [
      { label: "Start from net income", math: "", result: "−7.50" },
      { label: "Add back the depreciation, because no cash left for it this year", math: "", result: "+10" },
      { label: "Cash from operations", math: "−7.50 + 10", result: "+2.50" },
      { label: "Investing and financing: nothing bought, nothing borrowed", math: "", result: "0" },
      { label: "<b>Change in cash</b>", math: "", result: "+2.50" }
    ] },
    { type: "why", title: "Why add the 10 back?", html: "Because net income already took it off, and that would only be right for cash if the company had paid 10 this year. It didn't. It paid for the whole machine last year. So the cash flow statement puts the 10 back." },
    { type: "why", title: "Why does cash go up, if nobody paid us?", html: "It's all about taxes. The company tells the tax office that its profit is 10 lower, so it pays 2.50 less tax. It pays nothing for the depreciation itself. Put those two together and it ends the year with 2.50 more in the bank than it would have had.<br><br>So depreciation doesn't bring money in. It lets the company keep money it would have sent to the tax office. That saving is called the <b>tax shield</b>, and it's the only cash that moves in this question." },
    { type: "example", title: "3. Balance sheet", lines: [
      { label: "Cash, from the cash flow statement", math: "", result: "+2.50" },
      { label: "The machine, part of <b>PP&E</b> (property, plant and equipment): one year of it is used up", math: "", result: "−10" },
      { label: "<b>Total assets</b>", math: "2.50 − 10", result: "−7.50" },
      { label: "Liabilities: the company doesn't owe anyone more or less", math: "", result: "0" },
      { label: "<b>Equity</b>, the owners' claim: it moves with net income", math: "", result: "−7.50" },
      { label: "Check: assets against liabilities plus equity", math: "−7.50 = 0 − 7.50", result: "balances" }
    ], note: "The part of equity that moves is <b>retained earnings</b>: the profits kept in the business. Why 7.50 and not 10? Because the tax office absorbed 2.50 of the hit." },

    { type: "p", html: "<b>Now run it to the end of the machine's life.</b> The same $10 repeats every year for five years, until the machine is on the books at zero. Look at what cash and profit do over the whole stretch." },
    { type: "table", caption: "The machine from start to finish ($)", head: ["Line", "Day it's bought", "Each of 5 years", "In total"], rows: [
      ["Cash", "−50", "+2.50", "−37.50"],
      ["Machine (PP&E)", "+50", "−10", "0"],
      ["Equity", "0", "−7.50", "−37.50"]
    ], note: "In the end cash and profit agree: a $50 machine, less 5 × 2.50 = 12.50 of tax saved, cost the company 37.50. The only difference along the way was timing. Cash took the hit on day one, and profit took it over five years." },

    { type: "p", html: "<b>The same walk works for every non-cash cost.</b> Profit falls. You add the cost back. Cash and equity change. Then exactly one other line on the balance sheet has to move, and the only thing to work out is which one." },
    { type: "table", caption: "Same walk, different last line", head: ["Non-cash cost", "What else moves"], rows: [
      ["Depreciation", "PP&E goes down"],
      ["<b>Amortization</b>: the same idea for things you can't touch, such as a licence", "Intangible assets go down"],
      ["<b>Write-down</b>: an asset has lost value, so the books are cut", "The asset written down goes down"],
      ["Paying staff in shares", "Equity itself goes back up"]
    ], note: "The simple walk assumes each cost lowers this year's tax bill. If one doesn't, cash doesn't move. See the follow-ups." },
    { type: "tool", id: "sim", preset: "dep10", caption: "Step through the same event on Northfield's statements. Predict the change in cash first." },
    { type: "quiz", q: ["Depreciation goes up by $10 and the tax rate is 40%.", "What happens to cash?"], options: ["Up 4", "Down 6", "Up 10", "No change"], a: 0, why: "Cash rises by the tax saved: 10 × 40% = 4. The long way: net income falls by 6, add back 10, and cash is up 4. (Down 6 stops at net income and forgets the add-back. Up 10 forgets that net income fell first. No change forgets the tax: the depreciation itself moves no cash, but the tax bill does.)", noStrip: "the question's own figures" }
  ],
  skeleton: [
    "Say the tax rate: 25%.",
    "Income statement: pre-tax −10, tax −2.50, net income −7.50.",
    "Cash flow: −7.50, add back 10, cash +2.50. That is the tax saved.",
    "Balance sheet: cash +2.50, PP&E −10, so assets −7.50. Equity −7.50. It balances."
  ],
  say: [
    "I'll assume a 25% tax rate.",
    "On the income statement, pre-tax income falls by 10. Tax falls by 2.50, so net income is down 7.50.",
    "On the cash flow statement I start with net income, down 7.50. Depreciation is non-cash, because the equipment was paid for when it was bought, so I add back the 10. Cash is up 2.50.",
    "On the balance sheet, cash is up 2.50 and PP&E is down 10, so assets are down 7.50. On the other side, equity is down 7.50 because net income is, so it balances.",
    "The intuition is the tax saving. The company records an expense it doesn't pay in cash this year, and it pays 2.50 less tax because of it."
  ],
  followUps: [
    { ask: "What if it were $10 of amortization, or a $10 write-down?", say: "Same walk, as long as it's tax-deductible: net income down 7.50, cash up 2.50. The only difference is which asset falls. Amortization reduces intangibles like licences, and a write-down reduces whatever asset was written down. If the charge isn't deductible now, there's no cash saving yet, so cash doesn't change. If it can be deducted later, a deferred tax asset goes up by the 2.50 instead. If it never can, as with most goodwill write-downs, net income falls by the full 10." },
    { ask: "Does cash really go up in practice?", say: "The standard answer assumes the tax deduction rises with the depreciation, so cash is up 2.50. The nuance: in Canada the tax deduction for equipment follows its own schedule, called capital cost allowance. So if only the accounting depreciation changes, cash tax doesn't move, cash is unchanged, and the 2.50 shows up as deferred tax instead." },
    { ask: "Which tax rate should you use?", say: "Whatever they give me. If they don't, I say 25% out loud and carry on. Canadian combined corporate rates are about 26 to 27%, so 25% is close, and it keeps the arithmetic clean." }
  ],
  traps: [
    "Forgetting the tax: net income falls 7.50, not 10.",
    "Saying cash falls, or that depreciation creates cash. The cash left when the machine was bought. This year cash rises only by the tax saved.",
    "Taking 10 off equity as well as PP&E. Equity falls only 7.50, because cash rose 2.50."
  ],
  terms: [
    { term: "Depreciation", def: "Answers: how much of our equipment's cost did we use up this year? It spreads the cost over the asset's life. No cash moves when it is charged." },
    { term: "Tax shield", def: "The tax saved because a cost can be subtracted from profit before tax is worked out: the cost × the tax rate. For $10 of depreciation at 25%, 2.50." },
    { term: "Amortization", def: "The same idea as depreciation, for intangible assets such as licences or patents." },
    { term: "Non-cash cost", def: "A cost that lowers profit in a period when no cash leaves for it. The cash flow statement adds it back." },
    { term: "Capital cost allowance", def: "Canada's tax-return version of depreciation. It follows set schedules, so it can differ from the depreciation in the accounts." },
    { term: "PP&E", def: "Property, plant and equipment: the long-lived physical assets a company operates with, shown at cost less depreciation so far." },
    { term: "Retained earnings", def: "The part of equity built from profits kept in the business. It moves with net income, so it carries the 7.50 drop." }
  ],
  checks: [
    { label: "Yearly depreciation", expr: "50/5", expect: 10 },
    { label: "Insurance: a month's share", expr: "24/12", expect: 2 },
    { label: "Tax change", expr: "-10*0.25", expect: -2.5 },
    { label: "Net income change", expr: "-10+2.5", expect: -7.5 },
    { label: "Cash from operations change", expr: "-7.5+10", expect: 2.5 },
    { label: "Total assets change", expr: "2.5-10", expect: -7.5 },
    { label: "Whole life: tax saved", expr: "5*2.5", expect: 12.5 },
    { label: "Whole life: cash", expr: "-50+5*2.5", expect: -37.5 },
    { label: "Whole life: machine", expr: "50-5*10", expect: 0 },
    { label: "Whole life: equity", expr: "5*-7.5", expect: -37.5 },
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
