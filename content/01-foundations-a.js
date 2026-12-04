// Foundations, file a: the two lists (tier 0, topic "fnd"; see docs/FOUNDATIONS.md).
// fnd-company, fnd-level-flow, fnd-two-lists, fnd-two-moves, fnd-goods-suppliers.
// Ideas, not interview questions: each lesson runs predict -> correction -> small worked example -> try.
// Worked numbers use the fictional BikeCo (C$ thousands), events 1 to 5 of its first year, with events
// 14 (dividend) and 15 (loan repayment) shown as "what if" moves. Every computed number is in `checks`.

IBP.q({
  id: "fnd-company",
  title: "The company is its own person, funded two ways",
  topic: "fnd",
  tier: 0,
  order: 5,
  ask: "When owners put money into a company, whose money is it, and how is a lender's deal different from an owner's?",
  testing: "Every later lesson is written from the company's side and splits its funders into lenders and owners, so the company has to exist as its own person first.",
  prereq: [],
  learn: [
    { type: "predict",
      q: "BikeCo, a new company that sells and services bicycles, starts its first year when its owners pay C$100 thousand for new shares (all BikeCo amounts are in thousands, so from here: C$100). The money lands in BikeCo's bank account. Whose money is it now?",
      options: [
        { text: "Still the owners': BikeCo is just their business, so they can take the cash back whenever they like", right: false,
          because: "Tempting, because in everyday talk 'my business' and 'my money' blur together. But a company is a separate person in law. The cash is now BikeCo's. The owners can get money out only in ways the company decides, such as a dividend, or by selling their shares to someone else." },
        { text: "BikeCo's: the company owns the cash, and the owners now hold shares, a claim on whatever is left after everyone BikeCo owes", right: true,
          because: "Right. Paying for shares swapped the owners' cash for a claim on the company. The cash, and anything bought with it, now belongs to BikeCo, and BikeCo's accounts describe BikeCo, not its owners." },
        { text: "BikeCo's, but BikeCo now owes the owners C$100, just as it would owe a bank that lent it C$100", right: false,
          because: "Half right: the cash is BikeCo's. But owners are not lenders. A bank is promised interest and its money back on set dates. Owners are promised nothing fixed: they get whatever is left, which may be far more than C$100, or nothing." }
      ] },
    { type: "why", title: "Why treat the company as a separate person?", html: "In everyday speech 'the company' often means the people who own or run it. In law and in accounts it is a separate person: it owns things, owes money, signs contracts and holds a bank account in its own name, apart from its owners' affairs. So accounts are always written <b>from the company's side</b>. 'Cash' means BikeCo's cash (money in its bank account as well as notes and coins); 'owes' means what BikeCo owes. The owners' own bank accounts appear nowhere." },
    { type: "steps", title: "Two ways to fund BikeCo, two different promises", steps: [
      { title: "Event 1: owners buy shares for C$100", html: "The owners' stake is cut into equal units called <b>shares</b>; the people who hold them are <b>shareholders</b> (this app also just says owners). What they paid is recorded as <b>share capital</b>. What BikeCo has: cash 100. Who has a claim on it: the owners, 100." },
      { title: "Event 2: the bank lends C$40 at 10% a year", html: "The bank is a <b>lender</b>, and its deal is fixed: <b>interest</b>, the price of borrowing, of 40 × 10% = 4 a year, and the <b>principal</b>, the 40 itself, paid back on agreed dates. What BikeCo has: cash 140. Who has a claim on it: the bank 40, the owners 100." },
      { title: "Fixed and first, or whatever is left and last", html: "The lender is promised a fixed amount, and if money runs short, everyone BikeCo owes must be paid before the owners get anything. The owners are promised nothing fixed: they get what is left, last. Cash the company chooses to pay out to all its shareholders, in proportion to their shares, is a <b>dividend</b>; it is not promised in advance, and nothing is owed until the company decides to pay one." }
    ] },
    { type: "p", html: "To see what 'first' and 'last' mean, picture BikeCo years later, closing down. It owes only the bank, 40 (ignore any interest due), and everything it has is sold for cash." },
    { type: "example", title: "Who gets what when BikeCo closes", lines: [
      { label: "Everything fetches 300", math: "300 − 40 to the bank", result: "owners get 260" },
      { label: "Everything fetches 50", math: "50 − 40 to the bank", result: "owners get 10" },
      { label: "Everything fetches 30", math: "all 30 to the bank: 30 − 40", result: "bank short by 10; owners get 0" }
    ], note: "However well BikeCo does, the bank gets its 40 plus interest and no more. The owners take everything above that, and they are first to lose when things go badly." },
    { type: "why", title: "Why can the owners lose only what they paid?", html: "Because the debts are BikeCo's, not theirs. In the last case the bank can take what BikeCo has, but not the owners' homes or savings (unless an owner has personally guaranteed the loan): the owners lose what they paid for their shares and no more. That is <b>limited liability</b>. Watch the word: here 'liability' has its everyday legal sense, being answerable for a debt. In a company's accounts, as \"What the company has, and who has a claim on it\" will show, a liability means something the company must hand over." },
    { type: "try",
      prompt: "A friend lends BikeCo C$10 for two years at 5% a year. Another friend pays C$10 for new BikeCo shares. Whose is each C$10 now? What has each friend been promised? Which of them is better off if BikeCo does very well, and which if it does badly?",
      hint: "Two promises: fixed and first, or whatever is left and last.",
      answer: "Both C$10s are now BikeCo's cash; each friend holds a claim on BikeCo instead. The lender was promised a fixed deal: interest of 10 × 5% = 0.5 a year and the 10 back after two years, however BikeCo does, and ranks ahead of the owners if money runs short. The shareholder was promised nothing: any dividend is BikeCo's choice, and the claim is on whatever is left after everyone BikeCo owes. If BikeCo does very well, the shareholder is better off: the lender still gets only 0.5 a year and its 10, while what is left for owners grows. If it does badly, the lender is better off, because it is paid first; the shareholder can lose the whole 10, but thanks to limited liability no more." }
  ],
  skeleton: [
    "The company is its own person: the cash is BikeCo's, and its accounts are written from its side.",
    "Lenders: a fixed promise, interest plus the principal back on set dates, and they rank first.",
    "Owners (shareholders): promised nothing fixed; they get what is left, last, sometimes as dividends.",
    "Limited liability: owners can lose what they paid for their shares, no more."
  ],
  say: [
    "A company is a separate person: it owns, owes and banks in its own name, so its accounts are written from its side.",
    "It's funded two ways. Lenders get a fixed promise, interest plus the principal back on set dates, and they rank first. Owners, the shareholders, are promised nothing fixed: they get whatever is left, last, sometimes paid out as dividends.",
    "Because the debts are the company's, owners can lose only what they put in."
  ],
  followUps: [
    { ask: "Is a sole trader's business its own person too?", say: "Not in law. A sole trader and the business are the same legal person, so the owner is personally answerable for its debts. Its records are still kept apart from the owner's own. A company adds the legal separation, and with it limited liability." }
  ],
  traps: [
    "Treating the company's cash as the owners' money: once paid for shares, the cash is the company's, and the owners hold a claim on it.",
    "Thinking owners are owed their money back like a lender: owners are promised nothing fixed; they get what is left, last.",
    "Reading the 'liability' in limited liability as the accounting word: here it is the legal sense, answerable for debts."
  ],
  terms: [
    { term: "Company", def: "Answers: who owns the cash and owes the debts? A separate person in law that owns, owes and banks in its own name, apart from its owners. Its accounts are written from its side." },
    { term: "Shares", def: "Equal units of ownership in a company. Their holders, the shareholders (or owners), are promised nothing fixed: they share whatever is left after everyone the company owes, and may receive dividends." },
    { term: "Share capital", def: "Answers: how much did owners pay the company for its shares? Part of the owners' claim on the company." },
    { term: "Interest", def: "The price of borrowing: a charge set by the loan agreement and paid to the lender on set dates, on top of repaying the principal. BikeCo's loan of 40 at 10% carries interest of 4 a year." },
    { term: "Principal", def: "The amount borrowed, which must be paid back on agreed dates. Repaying it lowers cash and the loan by the same amount." },
    { term: "Dividend", def: "Cash a company chooses to pay out to its shareholders. Unlike interest, it is not promised in advance: nothing is owed until the company decides to pay one. It is a payout to owners, not a cost of running the business." },
    { term: "Limited liability", def: "Owners of a company can lose what they paid for their shares, but no more, because the company's debts are its own. 'Liability' here is the legal sense: being answerable for a debt." }
  ],
  unlocks: ["acct-three-statements", "acct-accrual-cash", "ev-vs-equity"],
  checks: [
    { label: "Interest a year on the bank loan", expr: "40*0.10", expect: 4 },
    { label: "Cash after event 2", expr: "100+40", expect: 140 },
    { label: "Claims after event 2", expr: "40+100", expect: 140 },
    { label: "Owners' share if everything fetches 300", expr: "300-40", expect: 260 },
    { label: "Owners' share if everything fetches 50", expr: "50-40", expect: 10 },
    { label: "Bank shortfall if everything fetches 30", expr: "30-40", expect: -10 },
    { label: "Try: interest a year on the friend's loan", expr: "10*0.05", expect: 0.5 }
  ]
});

IBP.q({
  id: "fnd-level-flow",
  title: "A level on a date, a flow over a period",
  topic: "fnd",
  tier: 0,
  order: 10,
  ask: "What is the difference between a balance on a date and an amount over a period, and why do accounts care?",
  testing: "Every report in accounts is either a level on a date or a flow over a period, and every link between them is 'the flows changed the level', so this split has to be solid before any report appears.",
  prereq: ["fnd-company"],
  learn: [
    { type: "predict",
      q: "Over three months, the cash coming into a bank account falls: 50, then 40, then 30. The cash going out is 20 every month. What happened to the balance in the account?",
      options: [
        { text: "It fell: less money came in each month, so the balance went down", right: false,
          because: "This is the trap, and highly educated adults fall into it: assuming the balance moves the way the inflow moves. A slowing inflow makes the balance rise more slowly; it falls only once less comes in than goes out." },
        { text: "It rose every month: each month more came in than went out, and the balance changes by in minus out", right: true,
          because: "Right. The balance moved by +30, +20 and +10: still rising, just more slowly, because the inflow stayed above the outflow of 20." },
        { text: "You can't say without the starting balance: that is what decides whether it rose or fell", right: false,
          because: "The starting balance tells you how high the balance is, not which way it moves. The direction depends only on in minus out each month, and that was positive all three months." }
      ] },
    { type: "why", title: "Why does the balance keep rising when less is coming in?", html: "Two kinds of number are at work. The balance is a <b>level</b>: how much there is at one moment, measured <b>on a date</b>. The money in and the money out are <b>flows</b>: amounts <b>over a period</b>, a month or a year. A flow changes a level; it is not the level. Think of a bath: the water in it is the level, the tap and the drain are flows. Turn the tap down and the water still rises, as long as more pours in than drains out. Where the bath stops working: a bank balance can go below zero (an overdraft); water cannot." },
    { type: "example", title: "Closing = opening + in − out (the account starts at C$100)", lines: [
      { label: "Month 1", math: "100 + 50 − 20", result: "130" },
      { label: "Month 2", math: "130 + 40 − 20", result: "150" },
      { label: "Month 3", math: "150 + 30 − 20", result: "160" },
      { label: "Month 4: inflow drops to 10", math: "160 + 10 − 20", result: "150, the first fall" }
    ], note: "Each month's closing level is the next month's opening level. The level first fell only when the inflow dropped below the outflow. Laid out like this (opening, plus in, minus out, closing), bankers call it a <b>roll-forward</b> or a schedule; you will meet roll-forwards for equipment and loans." },
    { type: "p", html: "BikeCo's cash after event 2, C$140, is a level: what was in its account on that date. The bank's C$40 was a flow into the account. A question that asks 'how much on 31 December?' wants a level; 'how much during the year?' wants a flow. Accounts report both kinds, and you will see which report is which in the next lessons." },
    { type: "why", title: "Why are accounts cut into periods?", html: "Because the people who read them must judge the business long before its life is over. Owners ask how it did this year and whether to keep their shares; lenders ask whether it can keep paying interest and principal; the tax office taxes each year's results. So accounts give levels on the last day of a <b>period</b> and flows over it: usually a quarter (three months) and a <b>fiscal year</b>, the company's chosen twelve months, not always January to December. They follow a published rulebook so that readers can compare companies: Canadian public companies (those whose shares trade on a stock exchange) mostly report under <b>IFRS</b> (some that are also registered with the US securities regulator use US GAAP instead); US companies use <b>US GAAP</b>." },
    { type: "p", html: "<b>A word warning.</b> Economists call a level a 'stock', as in 'stocks and flows'. In business, 'stock' also means goods waiting to be sold, and it means shares, as in 'stock market'. One word, three meanings: this app says <b>level</b> or <b>balance</b> for the first, and you will meet the goods, called inventory, in \"Goods on the shelf, bills not yet paid\"." },
    { type: "try",
      prompt: "A warehouse holds 500 boxes on 1 January. In January 300 boxes arrive and 350 leave; in February 200 arrive and 150 leave. (a) How many boxes are there on 31 January, and on 28 February? (b) Which of the numbers are levels and which are flows? (c) Arrivals fell from 300 to 200, yet the number of boxes rose in February. Why, in one sentence?",
      hint: "Roll it forward month by month: opening + in − out.",
      answer: "(a) 31 January: 500 + 300 − 350 = 450. 28 February: 450 + 200 − 150 = 500. (b) Levels: 500, 450 and 500, each a count on a date. Flows: 300 and 350 in January, 200 and 150 in February, each a count over a month. (c) A level moves by in minus out, not by in alone: in January more left than arrived (−50), in February more arrived than left (+50), so the level rose although arrivals fell." }
  ],
  skeleton: [
    "A level (balance) is how much on a date; a flow is how much over a period.",
    "Closing = opening + in − out, so a level can keep rising while its inflow slows.",
    "Accounts are cut into periods (quarter, fiscal year) for owners, lenders and the tax office, under a rulebook: IFRS for most Canadian public companies, US GAAP in the US.",
    "'Stock' can mean a level, goods for sale or shares."
  ],
  say: [
    "A level, or balance, is how much there is on a date, like cash on 31 December. A flow is an amount over a period, like the cash that came in during the year.",
    "The flows change the level: closing equals opening plus in minus out. So a level can keep rising while its inflow slows, as long as in beats out.",
    "Accounts report both, period by period, because owners, lenders and the tax office judge each period."
  ],
  followUps: [
    { ask: "Is the cash in a company's bank account a level or a flow?", say: "The balance on a date is a level. What came in and went out during the year are flows, and together they explain the change from the opening balance to the closing one." }
  ],
  traps: [
    "Assuming a level moves the way its flow moves: a slowing inflow still raises the level while in exceeds out.",
    "Comparing a level with a flow, such as a year-end balance with a year's inflow, as if they measured the same thing.",
    "Reading 'stock' as always meaning shares: it can mean a level, goods for sale or shares."
  ],
  terms: [
    { term: "Level (balance)", def: "Answers: how much is there on this date? An amount measured at one moment, like cash on 31 December. Economists call it a stock." },
    { term: "Flow", def: "Answers: how much moved during this period? An amount measured over a stretch of time, like cash received during the year. Flows change levels: closing = opening + in − out." },
    { term: "Roll-forward", def: "A level laid out as opening, plus what came in, minus what went out, equals closing. In models it is often called a schedule." },
    { term: "Fiscal year", def: "The twelve months a company chooses for its accounts, not always January to December. Accounts are also cut into quarters of three months." },
    { term: "IFRS", def: "Answers: which rulebook did these accounts follow? International Financial Reporting Standards, published by the IASB (International Accounting Standards Board). Canadian public companies mostly report under them (some also registered with the US securities regulator use US GAAP); US companies use US GAAP." },
    { term: "US GAAP", def: "The accounting rulebook US companies follow (generally accepted accounting principles). The same basic logic as IFRS; some rules differ." }
  ],
  unlocks: ["acct-three-statements", "acct-links"],
  checks: [
    { label: "Change in month 1", expr: "50-20", expect: 30 },
    { label: "Change in month 2", expr: "40-20", expect: 20 },
    { label: "Change in month 3", expr: "30-20", expect: 10 },
    { label: "Balance after month 1", expr: "100+50-20", expect: 130 },
    { label: "Balance after month 2", expr: "130+40-20", expect: 150 },
    { label: "Balance after month 3", expr: "150+30-20", expect: 160 },
    { label: "Balance after month 4", expr: "160+10-20", expect: 150 },
    { label: "BikeCo cash after event 2", expr: "100+40", expect: 140 },
    { label: "Try: boxes on 31 January", expr: "500+300-350", expect: 450 },
    { label: "Try: boxes on 28 February", expr: "450+200-150", expect: 500 },
    { label: "Try: January change", expr: "300-350", expect: -50 },
    { label: "Try: February change", expr: "200-150", expect: 50 }
  ]
});

IBP.q({
  id: "fnd-two-lists",
  title: "What the company has, and who has a claim on it",
  topic: "fnd",
  tier: 0,
  order: 15,
  ask: "What exactly are assets, liabilities and equity, and why must the two sides of a balance sheet be equal?",
  testing: "Every event in the app moves lines on these two lists, and unless equity is understood as a claim, their equality looks like a trick instead of a definition.",
  prereq: ["fnd-company", "fnd-level-flow"],
  learn: [
    { type: "predict",
      q: "After event 2, BikeCo has cash of C$140 and owes the bank C$40. The owners' claim, called equity, is C$100. The manager says: 'We have C$100 of equity, so C$100 is what we can spend.' Is that right?",
      options: [
        { text: "Yes: equity is the owners' money in the company; the other C$40 belongs to the bank, so it isn't BikeCo's to spend", right: false,
          because: "Tempting, because 'the owners' money' sounds like cash sitting in an account. But equity is not a pile of anything, and the bank's C$40 is not set aside either: BikeCo borrowed it to use. What BikeCo owes is a promise to repay, not a locked box." },
        { text: "No: equity is a claim, not cash. It is what is left after taking what BikeCo owes from what it has (140 − 40). What BikeCo can spend is its cash, all 140", right: true,
          because: "Right. Equity measures the owners' claim; it is not a spending limit. Here cash happens to be more than equity, because some of the cash was borrowed." },
        { text: "No: it can't spend any of it until the loan is repaid, because the lender ranks first", right: false,
          because: "Ranking first matters only if money runs short when debts fall due. Until then BikeCo uses the borrowed cash freely: that is why it borrowed." }
      ] },
    { type: "steps", title: "The two lists, defined", steps: [
      { title: "What it has: assets", html: "In everyday speech an asset is anything valuable. In accounts, an <b>asset</b> is something the company <b>controls</b> now, because of something that has already happened, that can bring it economic benefits: cash, a right to be paid, goods to sell, a machine. 'Controls' rather than 'owns': what matters is that BikeCo can use it and keep its benefits." },
      { title: "What it must hand over: liabilities", html: "In everyday speech a liability is a burden or a risk. In accounts, a <b>liability</b> is something the company must hand over, usually cash, sometimes goods or a service, because of something that has already happened: a bank loan, a bill for work already done, a customer's advance payment for a service not yet given. A loan is <b>debt</b>, one kind of liability among several. A signed order for bikes to arrive next month is normally not yet shown as a liability: nothing has been delivered, so nothing has happened yet that BikeCo must pay for." },
      { title: "What is left: equity", html: "<b>Equity</b> is what is left of the assets after deducting all the liabilities: the owners' claim on what is left <b>on the books</b>. It is a claim measured in dollars, not a pile of dollars." }
    ] },
    { type: "why", title: "Why must the two sides be equal?", html: "Because equity is <b>defined</b> as assets minus liabilities. Move liabilities to the other side and you get <b>assets = liabilities + equity</b>, true by definition: what is left, added back to what is owed, gives the whole. Nobody forces it. List the assets on one side and the claims on them on the other: both sides describe one total, once by where it sits and once by who has a claim on it. This two-sided list on a date is the <b>balance sheet</b> (IFRS name: statement of financial position). The first interview lesson also calls the right-hand side 'where the money came from'; it is the same total, and 'who has a claim on it' is the reading that always works." },
    { type: "table", caption: "BikeCo's balance sheet (C$ thousands)", head: ["Line", "After event 1", "After event 2"], rows: [
      ["Cash (asset)", "100", "140"],
      ["<b>Assets, total</b>", "<b>100</b>", "<b>140</b>"],
      ["Bank loan (liability)", "0", "40"],
      ["Share capital (equity)", "100", "100"],
      ["<b>Liabilities + equity</b>", "<b>100</b>", "<b>140</b>"]
    ], note: "Equity after event 2: 140 − 40 = 100. It did not move when BikeCo borrowed: the new cash came with an equal new debt." },
    { type: "p", html: "After event 1 equity equals cash only because cash is all BikeCo has and it owes nothing; after event 2 they already differ, 140 against 100. By event 5, in \"Goods on the shelf, bills not yet paid\", cash will be 40 while equity is still 100: cash will have gone on equipment and on paying for bikes. The first interview lesson builds this same picture with its own tiny business; here you only need the three definitions." },
    { type: "try",
      prompt: "A courier company has cash of C$30 and a delivery van recorded at C$50. It owes a bank C$60 and owes a garage C$5 for repairs already done. (a) List its assets, liabilities and equity. (b) Do the two sides match by luck or by definition? (c) The owner says, 'Equity is 15, so there's 15 of cash that's mine.' What is wrong with that?",
      hint: "Equity is never counted directly: it is what is left.",
      answer: "(a) Assets: cash 30 + van 50 = 80. Liabilities: bank loan 60 + garage bill 5 = 65; only the loan is debt, but the garage bill is a liability too. Equity: 80 − 65 = 15. (b) By definition: equity is whatever is left of the assets after the liabilities, so 80 = 65 + 15 has to hold. (c) Equity is a claim on what is left on the books, not cash. The 30 of cash belongs to the company, not the owner, and is not earmarked for anyone. What the owner would actually get depends on what the van would fetch, and on the debts being paid first." }
  ],
  skeleton: [
    "Assets: what the company controls that can bring it benefits.",
    "Liabilities: what it must hand over because of something already done; debt is one kind.",
    "Equity = assets − liabilities: the owners' claim on what is left, not cash.",
    "So assets = liabilities + equity by definition: that list is the balance sheet."
  ],
  say: [
    "Assets are what the company controls that can bring it benefits, like cash, goods or machines. Liabilities are what it must hand over because of something that's already happened, like a loan or an unpaid bill.",
    "Equity is what's left: assets minus liabilities, the owners' claim on what's left on the books, not a pile of cash.",
    "Because equity is defined that way, assets always equal liabilities plus equity. That two-sided list is the balance sheet."
  ],
  followUps: [
    { ask: "Why does the balance sheet always balance?", say: "Because equity is defined as assets minus liabilities. Rearranged, that's assets equals liabilities plus equity, so it holds by definition; nobody forces it." }
  ],
  traps: [
    "Treating equity as cash the company can spend: it is a claim, and the cash may already have become goods or machines.",
    "Saying liabilities are just debt: unpaid bills and customers' advance payments are liabilities too.",
    "Thinking the balance sheet balances because accountants make it: it balances because equity is defined as what is left."
  ],
  terms: [
    { term: "Assets", def: "Answers: what does the company have? Things it controls now, because of past events, that can bring it economic benefits: cash, money owed to it, goods to sell, machines." },
    { term: "Liabilities", def: "Answers: what must the company hand over? Obligations, arising from past events, to transfer cash or other resources: loans, unpaid bills, customers' advance payments. Debt is one kind." },
    { term: "Debt", def: "Money borrowed that must be repaid with interest: one kind of liability, held by lenders, whose claim ranks ahead of the owners'." },
    { term: "Equity", def: "Answers: what is left for the owners? Assets minus liabilities: the owners' claim on what is left on the books. A claim, not a pile of cash." },
    { term: "Balance sheet", def: "Answers: on one date, what does the company have and who has a claim on it? Assets on one side, liabilities plus equity on the other, equal by definition. IFRS name: statement of financial position." }
  ],
  unlocks: ["acct-three-statements"],
  checks: [
    { label: "Equity after event 2", expr: "140-40", expect: 100 },
    { label: "Liabilities + equity after event 2", expr: "40+100", expect: 140 },
    { label: "Cash by event 5 (140, less 40 equipment, less 60 to the supplier)", expr: "140-40-60", expect: 40 },
    { label: "Try: assets", expr: "30+50", expect: 80 },
    { label: "Try: liabilities", expr: "60+5", expect: 65 },
    { label: "Try: equity", expr: "80-65", expect: 15 },
    { label: "Try: liabilities + equity", expr: "65+15", expect: 80 }
  ]
});

IBP.q({
  id: "fnd-two-moves",
  title: "Every event moves two things",
  topic: "fnd",
  tier: 0,
  order: 20,
  ask: "Why does every event change at least two things, and is every cash payment a loss to the owners?",
  testing: "Every 'walk me through' question traces which lines an event moves, and if spending always feels like a loss, equipment purchases, loan repayments and dividends all come out wrong.",
  prereq: ["fnd-company", "fnd-level-flow", "fnd-two-lists"],
  learn: [
    { type: "predict",
      q: "BikeCo repays C$10 of its C$40 bank loan. Are the owners poorer by C$10?",
      options: [
        { text: "Yes: C$10 of cash left the company for good, and money going out is a cost", right: false,
          because: "Tempting, because in everyday life money paid out feels like money lost. But check what is left for the owners: assets fell 10 (cash) and liabilities fell 10 (the loan), so assets minus liabilities did not move." },
        { text: "No: cash fell 10 and the loan fell 10, so what is left for the owners, assets minus liabilities, is unchanged", right: true,
          because: "Right. Repaying principal trades cash for a smaller debt. The owners' claim is the same before and after." },
        { text: "No, they are richer by 10: the company owes 10 less", right: false,
          because: "Half the picture. The debt did fall 10, but the cash that paid it fell 10 too. Look at both moves, never one." }
      ] },
    { type: "why", title: "Why must every event move at least two lines?", html: "Because the two sides are equal by definition, an event cannot change just one line: the equality would break. So every event changes at least two lines, and each side's total changes by the same amount; that amount is zero when value only moves within one side. That is all <b>double entry</b> means: each event is written down by every line it changed, and the two sides stay equal." },
    { type: "table", caption: "What changed (C$ thousands): + up, − down", head: ["Event", "What it has", "Claims on it", "Each side"], rows: [
      ["1. Owners buy shares", "cash +100", "share capital +100", "+100"],
      ["2. Bank lends", "cash +40", "loan +40", "+40"],
      ["3. Equipment bought for cash", "cash −40<br>equipment +40", "no change", "0"]
    ], note: "Read a change table by adding each side: the two always change by the same total. In row 3 the total is zero: one asset turned into another." },
    { type: "table", caption: "The two lists after each event (C$ thousands)", head: ["Line", "After 1", "After 2", "After 3"], rows: [
      ["Cash", "100", "140", "100"],
      ["Equipment", "0", "0", "40"],
      ["<b>Has, total</b>", "<b>100</b>", "<b>140</b>", "<b>140</b>"],
      ["Loan", "0", "40", "40"],
      ["Share capital", "100", "100", "100"],
      ["<b>Claims, total</b>", "<b>100</b>", "<b>140</b>", "<b>140</b>"]
    ], note: "Cash after 3: 140 − 40 = 100. Has: 100 + 40 = 140. Claims: 40 + 100 = 140." },
    { type: "why", title: "Why is buying equipment not a loss to the owners?", html: "In everyday speech the equipment 'cost' 40 and the money is 'spent', and both are true. But the test that matters is whether the owners' claim shrank, and it did not: BikeCo gave up 40 of cash and got equipment, recorded at what it cost (mostly; later lessons cover the exceptions), that it will use for four years. Buying something that lasts is a <b>swap</b>. Recording it as an asset, rather than as something used up, is called <b>capitalizing</b> it. The equipment lowers the owners' claim only gradually, as it is used up; \"Things that last: depreciation and the cost basis\" shows how." },
    { type: "steps", title: "Two moves that cut cash but are not costs of running the business", steps: [
      { title: "Repaying principal (event 15)", html: "Cash −10, loan −10: both sides fall by 10, and the owners' claim is unchanged. BikeCo simply owes less. Only <b>interest</b>, the price of having borrowed, makes the owners poorer; you will meet it again in \"Earned versus collected, used up versus paid\"." },
      { title: "Paying a dividend (event 14)", html: "Cash −5, equity −5: both sides fall by 5. Here the owners' claim on the company does fall, but the owners now hold the 5 themselves. Money moved from the company to its owners; nothing was used up running the business. So a dividend is a payout to owners, not a cost. Company law limits dividends so that owners cannot strip out what lenders rely on, and they are normally paid out of profit the company has kept, not out of what owners paid for their shares. That is why BikeCo pays its dividend at year-end, out of the year's profit; \"A sale: the business itself changes the owners' claim\" builds profit kept." }
    ] },
    { type: "example", title: "What repaying 10 of the loan would do to the lists after event 3 (in BikeCo's year it comes at year-end)", lines: [
      { label: "Has", math: "cash 100 − 10 = 90; 90 + equipment 40", result: "130" },
      { label: "Claims", math: "loan 40 − 10 = 30; 30 + share capital 100", result: "130" }
    ], note: "This only shows the move; BikeCo's real year-end lists differ, because much else happens first. Both sides fell by 10. The dividend is not drawn on these lists: after event 3 BikeCo has made no profit yet to pay it from, so only its change (cash −5, equity −5) is shown above." },
    { type: "try",
      prompt: "A café buys a delivery van for C$30. It pays C$10 in cash and borrows the other C$20 from its bank. Which lines change, and by how much? Do both sides still match? Are the café's owners poorer on the day it buys the van?",
      hint: "Three lines move this time. Add up each side.",
      answer: "Three lines change: on the 'has' side cash −10 and van +30, a net +20; on the 'claims' side the bank loan +20. Both sides rise by 20, so they still match. The owners are not poorer: the café swapped 10 of cash and a new promise to repay 20 for a van recorded at its cost of 30, so assets minus liabilities is unchanged. The van is capitalized; it reaches the owners' claim only gradually, as it is used up. Repaying the 20 later will not cost the owners anything either; only the interest on it will." }
  ],
  skeleton: [
    "Every event changes at least two lines and the two sides stay equal: that's all double entry means.",
    "Buying something that lasts is a swap (capitalized), not a loss to the owners.",
    "Repaying principal and paying a dividend cut cash and a claim; neither is a cost of running the business.",
    "Read a change table by adding each side: both change by the same total."
  ],
  say: [
    "Because assets equal liabilities plus equity by definition, no event can move just one line. Every event changes at least two, and the sides stay equal; that's all double entry means.",
    "Buying equipment swaps cash for an asset, so the owners aren't poorer; it's capitalized. Repaying principal cuts cash and the loan together. A dividend cuts cash and equity, but it's money handed to the owners, not a cost of running the business."
  ],
  followUps: [
    { ask: "Is paying a dividend a cost to the company?", say: "No. It lowers cash and equity by the same amount, but it's money handed to the owners, not something used up to run the business. The owners hold the cash instead of a claim on it." }
  ],
  traps: [
    "Calling equipment bought for cash a loss on the day: it is a swap of assets, capitalized and used up over time.",
    "Treating a loan repayment as a cost: cash and the debt fall together; only the interest costs the owners.",
    "Calling a dividend a cost of the business: it is a payout to the owners, lowering cash and equity together."
  ],
  terms: [
    { term: "Double entry", def: "Answers: why does every event touch at least two lines? Because assets = liabilities + equity by definition, each event is recorded on every line it changed, and the two sides stay equal." },
    { term: "Capitalize", def: "Answers: does this purchase make the owners poorer today? Record something that lasts as an asset, not as something used up; its cost lowers the owners' claim only gradually, as it is used up." },
    { term: "Change table", def: "A table whose rows show changes (+ up, − down) rather than levels. Each side's changes add up to the same total." }
  ],
  unlocks: ["acct-three-statements", "acct-links", "acct-accrual-cash", "acct-dep-10", "acct-inventory-100", "acct-debt-ppe", "ev-raise-debt"],
  checks: [
    { label: "Cash after event 2", expr: "100+40", expect: 140 },
    { label: "Cash after event 3", expr: "140-40", expect: 100 },
    { label: "Has after event 3", expr: "100+40", expect: 140 },
    { label: "Claims after event 3", expr: "40+100", expect: 140 },
    { label: "Event 3 net change on the has side", expr: "-40+40", expect: 0 },
    { label: "Cash after repayment", expr: "100-10", expect: 90 },
    { label: "Has after repayment", expr: "90+40", expect: 130 },
    { label: "Loan after repayment", expr: "40-10", expect: 30 },
    { label: "Claims after repayment", expr: "30+100", expect: 130 },
    { label: "Try: has side net change", expr: "-10+30", expect: 20 },
    { label: "Try: claims side change (new loan)", expr: "20", expect: 20 },
    { label: "Try: owners' claim unchanged", expr: "(-10+30)-20", expect: 0 }
  ]
});

IBP.q({
  id: "fnd-goods-suppliers",
  title: "Goods on the shelf, bills not yet paid",
  topic: "fnd",
  tier: 0,
  order: 25,
  ask: "When a shop buys goods to sell and pays its supplier later, what changes, and does that make the owners poorer?",
  testing: "Goods on the shelf and bills owed to suppliers sit in every balance sheet and every working-capital line, and without them 'an asset rose, so cash fell' becomes a rule that is often wrong.",
  prereq: ["fnd-two-lists", "fnd-two-moves"],
  learn: [
    { type: "predict",
      q: "Event 4: BikeCo's supplier delivers C$80 of bikes for BikeCo to resell, and BikeCo will pay later. Right after delivery, what has happened to the owners' claim (equity)?",
      options: [
        { text: "It fell by 80: the bikes cost 80, and a cost makes the owners poorer", right: false,
          because: "Tempting, because the bikes did cost 80, and in everyday speech a cost is money gone. But BikeCo is no poorer yet: it has 80 more of bikes to sell and owes 80 more. Assets and liabilities both rose 80, so what is left for the owners did not move. The owners' claim is touched only when the bikes are sold and leave the shelf; \"A sale: the business itself changes the owners' claim\" shows how." },
        { text: "Unchanged: BikeCo has 80 more of bikes and owes the supplier 80 more, so assets minus liabilities did not move", right: true,
          because: "Right. Two lines moved, one on each side, by the same 80." },
        { text: "Unchanged for now, but it will fall by whatever BikeCo pays the supplier, when it pays", right: false,
          because: "This is cash-in-hand thinking. When BikeCo pays, cash falls and the amount it owes falls by the same amount: two moves, and equity is untouched again. Paying a bill settles a claim; it does not make the owners poorer." }
      ] },
    { type: "why", title: "Why are bikes on the shelf an asset?", html: "Goods you have bought feel like money spent. But bikes held to resell are something BikeCo controls that should bring it benefits: cash from customers. So they are an asset, called <b>inventory</b>: goods bought (or made) to sell, an asset until they are sold. Inventory is recorded at what it cost BikeCo, 80, not at the price customers will pay. That holds mostly: if the bikes could only be sold for less than they cost, the record is cut, which you will meet later." },
    { type: "why", title: "Why is owing the supplier a liability, not a loss?", html: "<b>On credit</b> here means 'pay later', on terms agreed with the supplier, often 30 or 60 days. It is not praise, not a bank adding money to an account, and not the bookkeeping word, which has its own page at the end of this section, \"Translation key: debit and credit\". Because the bikes have been delivered, BikeCo must now hand over cash for something that has already happened: a liability, called a <b>payable</b> (also accounts payable or trade payables). It is a promise to pay, the mirror of the bikes received, not something used up." },
    { type: "table", caption: "BikeCo's two lists (C$ thousands)", head: ["Line", "After 3", "After 4", "After 5"], rows: [
      ["Cash", "100", "100", "40"],
      ["Inventory", "0", "80", "80"],
      ["Equipment", "40", "40", "40"],
      ["<b>Has, total</b>", "<b>140</b>", "<b>220</b>", "<b>160</b>"],
      ["Payable", "0", "80", "20"],
      ["Loan", "40", "40", "40"],
      ["Share capital", "100", "100", "100"],
      ["<b>Claims, total</b>", "<b>140</b>", "<b>220</b>", "<b>160</b>"]
    ], note: "Event 4: inventory +80, payable +80; both sides 100 + 80 + 40 = 80 + 40 + 100 = 220. Event 5, BikeCo pays the supplier 60: cash 100 − 60 = 40, payable 80 − 60 = 20 still owed; both sides 160. Share capital never moved." },
    { type: "quiz", q: "In event 5, inventory did not change, yet cash fell by 60. What did the 60 do?", options: ["Paid off 60 of what BikeCo owed the supplier: a liability fell by 60", "Became a cost of the bikes, so the owners' claim fell by 60", "Moved into inventory, which will rise when the bikes are counted"], a: 0, why: "The bikes went onto the list in event 4, when they arrived. Paying for them later settles the promise: cash and the payable fall together, and equity does not move." },
    { type: "why", title: "Why doesn't 'an asset went up, so cash went down' always hold?", html: "It is a handy rule: if an asset other than cash goes up, cash went down. But it holds <b>only if nothing else changed</b>, that is, if cash and that one asset were the only lines to move, as with the equipment in event 3. In event 4 inventory rose 80 and cash did not move at all, because a liability rose instead. Event 5 is the reverse: cash fell 60 with no asset rising, because a liability fell. The reliable check is the whole event: after every other line has moved, cash moves by whatever keeps the two sides equal." },
    { type: "try",
      prompt: "A bookshop receives C$50 of books from a publisher. It pays C$20 in cash now and will pay the other C$30 next month. (a) Which lines change, and by how much? (b) Inventory rose by 50: why did cash fall by only 20? (c) Next month it pays the 30. Which lines move then, and are the owners poorer at either step?",
      hint: "List every line that moves, then add up each side.",
      answer: "(a) On the 'has' side inventory +50 and cash −20, a net +30; on the 'claims' side payable +30. Both sides rise by 30. (b) Because something else changed in the same event: a liability rose by 30. 'Asset up, cash down' holds only when cash and that asset are the only lines to move. (c) Cash −30 and payable −30; inventory does not move, because the books arrived last month. The owners are no poorer at either step: equity is unchanged both times. The books touch the owners' claim only when they are sold." }
  ],
  skeleton: [
    "Inventory: goods bought to resell, an asset until sold, recorded mostly at cost.",
    "Payable: owed to a supplier for goods already delivered; 'on credit' means pay later.",
    "Buying on credit and paying the supplier each move two lines; equity does not move.",
    "Asset up means cash down only if nothing else changed."
  ],
  say: [
    "Goods a shop buys to resell are an asset, inventory, until they're sold, so buying them doesn't make the owners poorer.",
    "Bought on credit, meaning pay later, the shop also owes the supplier: a payable, a liability for something already delivered. Paying the supplier later cuts cash and the payable together.",
    "So an asset going up means cash went down only if nothing else changed: goods bought on credit raise inventory with no cash leaving."
  ],
  followUps: [
    { ask: "A company's inventory rose by 80. Did its cash fall by 80?", say: "Not necessarily; only if nothing else changed. If the goods were bought on credit, a payable rose by 80 instead and cash didn't move at all. Cash falls when the supplier is paid." }
  ],
  traps: [
    "Treating goods bought for resale as a loss to the owners when they are bought: they are inventory, an asset, until sold.",
    "Treating a payable as a loss to the owners: it is a liability, a promise to pay for goods already delivered and now on the shelf.",
    "Using 'asset up, cash down' without its condition: goods bought on credit raise inventory with no cash leaving."
  ],
  terms: [
    { term: "Inventory", def: "Answers: what goods is the company holding to sell? Goods bought or made for sale: an asset until sold, recorded mostly at what they cost, not at their selling price." },
    { term: "Payables", def: "Amounts owed to suppliers for goods or services already delivered: a liability, a promise to pay, not something used up. Also called accounts payable or trade payables." },
    { term: "On credit", def: "Bought now and paid for later, on terms agreed with the supplier (often 30 to 60 days). Not the bookkeeping sense of 'credit', nor a bank adding money to an account." }
  ],
  unlocks: ["acct-three-statements", "acct-links", "acct-working-capital"],
  checks: [
    { label: "Has after event 3", expr: "100+40", expect: 140 },
    { label: "Claims after event 3", expr: "40+100", expect: 140 },
    { label: "Has after event 4", expr: "100+80+40", expect: 220 },
    { label: "Claims after event 4", expr: "80+40+100", expect: 220 },
    { label: "Cash after event 5", expr: "100-60", expect: 40 },
    { label: "Payable after event 5", expr: "80-60", expect: 20 },
    { label: "Has after event 5", expr: "40+80+40", expect: 160 },
    { label: "Claims after event 5", expr: "20+40+100", expect: 160 },
    { label: "Try: has side net change", expr: "50-20", expect: 30 },
    { label: "Try: payable owed after the delivery", expr: "50-20", expect: 30 },
    { label: "Try: owners' claim unchanged on delivery", expr: "(50-20)-30", expect: 0 }
  ]
});

// FILE-COMPLETE
