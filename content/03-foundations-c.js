// Foundations, file c (docs/FOUNDATIONS.md): value, number habits, and the check. Orders 55 to 75.
// fnd-book-market-value, fnd-risk-return, fnd-number-check, fnd-debit-credit, fnd-morning-check.
// The value lessons use Northfield Co. from docs/SPEC.md section 5 (C$ millions: share price C$15,
// 20M shares, equity value 300, book equity 82, net income 15.75, debt 50 at 8%), so they lead straight
// into the enterprise value and valuation chapters. The debit/credit key translates one BikeCo event.
// Market rates on these pages are round illustrative numbers, never today's data.
// Every computed number on a page is repeated in that page's `checks`.

IBP.q({
  id: "fnd-book-market-value",
  title: "Cost, price and value",
  topic: "fnd",
  tier: 0,
  order: 55,
  ask: "The balance sheet shows what the owners have. Isn't that what the company is worth?",
  testing: "The enterprise value and valuation chapters keep three numbers apart: what the books record, what buyers pay and what the future cash is worth. Every answer there goes wrong if the three are taken for one number.",
  prereq: ["fnd-company", "fnd-two-lists", "fnd-lasting", "fnd-ladder"],
  learn: [
    { type: "predict",
      q: ["Northfield is a manufacturer whose 20 million shares trade on a stock exchange at C$15 each.",
          "Its balance sheet shows owners' equity of C$82 million.",
          "What are the owners' shares worth today?"],
      options: [
        { text: "C$82 million: the balance sheet records what the company is worth, and equity is the owners' part", right: false,
          because: "Tempting, because in everyday speech \"equity\" and \"value\" both mean what something is worth. But the balance sheet records what owners put in plus profit kept, with assets mostly at what they cost. It is a record of the past, not a price." },
        { text: "About C$300 million: buyers price the shares on the profit expected in future, which the books do not record", right: true,
          because: "Right. 15 × 20 = 300 is what buyers pay now. The books say 82 because they record past costs and profit kept, not what anyone would pay for the years ahead." },
        { text: "About C$300 million, and Northfield will raise the equity on its balance sheet from 82 to 300 to match", right: false,
          because: "Tempting, because the share price is the company's most visible number. But when investors buy and sell shares among themselves, the company is not part of the trade. No cash comes in or goes out, so nothing in its accounts moves." }
      ] },
    { type: "why", title: "Why are there three different numbers?", html: "In everyday speech <b>cost</b>, <b>price</b> and <b>value</b> blur into one question: what's it worth? In finance they are three measures, each answering its own question.<br><b>Book value</b>: what the accounts record. Every item has one: each asset, each liability, and equity. Assets go on the books <i>mostly</i> at what they cost, less depreciation so far. A few items are carried at current value, and later lessons meet them. Equity is what is left: what owners put in plus profit kept. A <i>company's</i> book value means its book equity: assets minus liabilities. It is never assets plus equity, which would count the same things twice. For Northfield: assets 140 − liabilities 58 = <span class=\"num\">82</span>.<br><b>Market value</b>: what buyers pay now, in a market.<br><b>Intrinsic value</b>: what the cash the thing will produce in future is worth today. Nobody can look it up. It is an estimate.",
      lines: ["nf.bs.ta", "nf.bs.tl", "nf.bs.eq"], hi: ["nf.bs.eq"] },
    { type: "why", title: "Why is Northfield's market value so far above its book value?", html: "Because the books look back and the market looks forward. The books hold Northfield's machines and licences at what they cost. They mostly leave out altogether what Northfield built up itself rather than bought, such as loyal customers or know-how. Some development spending is the exception, and later lessons meet it. Buyers of the shares pay for the profit all of that should earn in future. So the market pays 300 against 82, about <span class=\"num\">3.66</span> times book. A gap is normal, and it can run the other way when buyers expect poor results.",
      lines: ["nf.bs.eq", "nf.mk.price", "nf.mk.shares", "nf.mk.eqv"], hi: ["nf.bs.eq", "nf.mk.eqv"] },
    { type: "table", caption: "Northfield's equity three ways (C$ millions)", head: ["Measure", "Question it answers", "Northfield"], rows: [
      ["Book value (book equity)", "What do the accounts record?", "140 − 58 = 82"],
      ["Market value", "What are buyers paying now?", "15 × 20 = 300"],
      ["Intrinsic value", "What is the future cash worth today?", "One estimate: 278.23 (C$13.91 a share)"]
    ], note: "The intrinsic figure is the base case of the DCF (discounted cash flow) chapter.<br>Start from 288.23 for the whole business.<br>Take off 10 of net debt (debt 50 less cash 40).<br>Divide by 20 million shares.<br>The result sits below the C$15 price. Estimates of value differ from the price and from each other. That gap is what investors argue about." },
    { type: "p", html: "A <b>listed</b> (or <b>public</b>) company's shares trade on a stock exchange. So it has a <b>share price</b> every trading day, set by investors trading with each other. \"Public\" means anyone can buy the shares, not that the government owns it. The market value of its equity is <b>share price × number of shares</b>. A <b>private</b> company's shares do not trade, so it has no daily price. Its value has to be estimated, usually from similar listed companies or from what buyers paid for similar businesses. The enterprise value chapter calls the market value of equity \"equity value\" and refines the share count." },
    { type: "p", html: "Two ideas you will meet straight away, each built fully later.<br>A <b>multiple</b> is the price paid per dollar of a profit measure. Northfield's shares cost 300 for 15.75 of yearly net income. 300 ÷ 15.75 = <span class=\"num\">19.05x</span>, read \"19.05 times\". The lesson <i>Why EV/EBITDA but P/E?</i> builds it.<br>A buyer of the <b>whole</b> company usually pays more than the market share price. That extra is a <b>control premium</b>, paid because owning all of the company lets the buyer run it. C$19.50 a share against C$15 would be a <span class=\"num\">30%</span> premium. The premium page builds it.",
      lines: ["nf.mk.price", "nf.mk.eqv", "nf.mk.ni", "nf.mk.pe"], hi: ["nf.mk.price", "nf.mk.pe"] },
    { type: "try",
      prompt: ["A buyer makes an offer for all the shares of a private company.",
               "A friend of the owner says: \"They're paying three times what it's worth.\""],
      facts: ["Owners' equity on its balance sheet: C$40.",
              "Net income: C$10 a year.",
              "The buyer's offer: C$120 for all the shares."],
      asks: ["Using cost, price and value, what is right in the friend's sentence?",
             "What is wrong in the friend's sentence?",
             "What multiple of net income is the buyer paying?"],
      hint: "Which of the three measures is the C$40, and which is the C$120?",
      answers: ["The C$40: book value, what the owners put in plus profit kept, with assets mostly at cost<br>The C$120: a price, and because the company is private it is the only price there is<br>Offer ÷ book value: 120 ÷ 40 = 3<br>Right: the buyer is paying 3 times book value",
                "Wrong: \"what it's worth\". Book value is a record of the past, not what the company is worth<br>So being above book value does not by itself show over-paying<br>Whether 120 is too much depends on intrinsic value, what the future cash is worth<br>It also depends on what other buyers would pay<br>A buyer of the whole company also expects to pay something for control",
                "Offer ÷ net income: 120 ÷ 10 = 12x net income"],
      answer: "The C$40 is a record and the C$120 is a price, so a gap between them is normal. Whether the price is too high is a question about intrinsic value, which is an estimate." }
  ],
  skeleton: [
    "Book value: what the accounts record for an item. Assets sit mostly at cost. A company's book value means book equity: assets minus liabilities.",
    "Market value: what buyers pay now. For a listed company, share price × shares (Northfield 15 × 20 = 300, book 82).",
    "Intrinsic value: what the future cash is worth today, an estimate. Private companies have no daily price.",
    "Multiple = price per dollar of profit. A buyer of the whole company usually pays a control premium."
  ],
  say: [
    "A company's book value is its book equity: assets minus liabilities, as the accounts record them, mostly at past cost. Market value is what buyers pay now. For a listed company that is share price times shares, so Northfield is 300 against book equity of 82. Intrinsic value is what the future cash is worth today, an estimate. A multiple is the price per dollar of profit, and buying the whole company usually costs a premium."
  ],
  followUps: [
    { ask: "Can market value be below book value?", say: "Yes. If buyers expect the assets to earn poorly, they pay less than the books record. A share price below book value is commonly read as a sign that investors doubt the assets will earn their keep. That is a reading, not a rule." }
  ],
  traps: [
    "Calling book equity the company's value: Northfield's books say 82, buyers pay 300. Book value is a record of the past, not a price.",
    "Thinking the share price sits on the balance sheet: investors trading with each other do not touch the company's accounts.",
    "Reading \"public company\" as government-owned: it means anyone can buy its shares on an exchange."
  ],
  terms: [
    { term: "Book equity", def: "The equity line on the balance sheet: assets minus liabilities, as the books record them. That is the same as what owners put in plus profit kept. Answers: what do the books say the owners have? A record of the past, not a price." },
    { term: "Market value", def: "What buyers pay for something now, in a market. For a listed company's equity: share price × shares. Answers: what would it fetch today?" },
    { term: "Intrinsic value", def: "What the cash something will produce in future is worth today. Answers: what should it be worth? An estimate, not a quote. A DCF is one way to make it." },
    { term: "Listed (public) company", def: "A company whose shares trade on a stock exchange, so it has a share price every trading day. \"Public\" means anyone can buy the shares, not that the government owns it." },
    { term: "Private company", def: "A company whose shares do not trade on an exchange. It has no daily share price, so its value has to be estimated." },
    { term: "Share price", def: "What one share trades for on the exchange now, set by investors trading with each other. It does not appear in the company's own accounts." },
    { term: "Multiple", def: "A price or value divided by a profit (or sales) figure. Answers: how many dollars are paid for each dollar of this profit? Lets you compare companies of different sizes." },
    { term: "Control premium", def: "The extra a buyer pays above the market share price to own the whole company and run it." }
  ],
  unlocks: ["ev-vs-equity", "ev-multiples-match", "val-methods", "val-comps", "val-private", "dcf-wacc", "ma-premium"],
  checks: [
    { label: "Northfield market value of equity", expr: "15*20", expect: 300 },
    { label: "Northfield book equity end-2025", expr: "66.25+15.75", expect: 82 },
    { label: "Book equity = assets − liabilities", expr: "140-58", expect: 82 },
    { label: "Northfield liabilities = payables + debt", expr: "8+50", expect: 58 },
    { label: "Market value ÷ book value", expr: "300/82", expect: 3.66 },
    { label: "DCF enterprise value (PV of cash flows + PV of terminal value)", expr: "81.28+206.95", expect: 288.23 },
    { label: "Northfield net debt (debt 50 − cash 40)", expr: "50-40", expect: 10 },
    { label: "DCF equity value (288.23 − net debt 10)", expr: "288.23-(50-40)", expect: 278.23 },
    { label: "DCF value per share", expr: "278.23/20", expect: 13.91 },
    { label: "P/E: 300 ÷ 15.75", expr: "300/15.75", expect: 19.05 },
    { label: "Premium of C$19.50 over C$15 (%)", expr: "(19.5/15-1)*100", expect: 30 },
    { label: "Try: offer ÷ book value", expr: "120/40", expect: 3 },
    { label: "Try: offer ÷ net income", expr: "120/10", expect: 12 }
  ]
});

IBP.q({
  id: "fnd-risk-return",
  title: "Risk, time and the return investors demand",
  topic: "fnd",
  tier: 0,
  order: 60,
  ask: "Why would anyone pay less than C$100 today for a promise of C$100 next year?",
  testing: "Every discount rate, cost of capital and required return in the valuation chapters rests on two ideas. Money later is worth less than money now. A riskier promise must be bought more cheaply. Both must be in place before any formula uses them.",
  prereq: ["fnd-company", "fnd-book-market-value"],
  learn: [
    { type: "predict",
      q: ["The Government of Canada promises to pay C$100 in one year.",
          "A young company that might struggle makes the same promise.",
          "What should investors pay for each promise today?"],
      options: [
        { text: "C$100 for each: you get C$100 back either way, and a dollar is a dollar", right: false,
          because: "Tempting, because a promise of C$100 sounds like C$100. But C$100 you wait a year for is worth less than C$100 now. Money now could be earning a return meanwhile. Pay the full 100 and you earn nothing for waiting. And the company might not pay at all." },
        { text: "More for the company's: riskier investments earn more, so its promise is worth more", right: false,
          because: "Tempting, because people say \"higher risk, higher return\". But that describes what a risky investment must <i>offer</i> to attract buyers. It offers more by selling for less. The return demanded goes up. The price goes down. Whether buyers actually earn it is exactly what is uncertain." },
        { text: "Less than C$100 for each, and less again for the company's: waiting has a cost, and so does risk", right: true,
          because: "Right. Both are worth less than 100 today because waiting has a cost. The company's is worth less again, because investors take the extra risk only if the price leaves room for a higher return." }
      ] },
    { type: "why", title: "Why is waiting worth something?", html: "In everyday speech a <b>return</b> is something coming back, like a refund. In finance it is what you gain for each dollar you put in, per year: <b>(what you get − what you paid) ÷ what you paid</b>. Pay 100, get 110 a year later: 10 ÷ 100 = <span class=\"num\">10%</span>. It is quoted per year so that investments of different lengths can be compared. Money now can be put to work like this, so money that arrives later has given up that return. The <b>opportunity cost</b> of money is what you give up by using it one way instead of another." },
    { type: "example", title: "Money later is worth less (an illustrative 10% a year)", lines: [
      { label: "C$100 now, invested for a year at 10%", math: "100 × 1.10", result: "C$110" },
      { label: "C$100 arriving in a year, worth today", math: "100 ÷ 1.10", result: "C$90.91" }
    ], note: "The second line runs the first backwards: 90.91 invested today at 10% grows to 100 in a year. <b>Discounting</b> is bringing a future amount back to today. The lesson <i>Walk me through a DCF</i> builds it in full, over many years." },
    { type: "why", title: "Why must a riskier promise be cheaper?", html: "In everyday speech <b>risk</b> means danger. In finance it means the chance that what you get differs from what was promised or expected, either way. What worries investors, though, is getting less. Investors always have alternatives. The safest is lending to their own government. A <b>government bond</b> pays fixed interest and returns the money on a set date. In its own currency it is treated as safe from non-payment, though its price can still move before it is repaid. So its <b>yield</b>, the yearly return it offers at today's price, is the yardstick for everything else. A riskier promise must offer a higher <b>expected</b> return than that, or nobody would carry the extra risk. For the same future cash, a higher demanded return means a lower price today. The lesson <i>How do you calculate the cost of equity?</i> refines which risk counts." },
    { type: "example", title: "The same C$100 in a year, two levels of risk", lines: [
      { label: "Government's promise: investors accept 5%", math: "100 ÷ 1.05", result: "C$95.24" },
      { label: "Young company's promise: investors demand 10%", math: "100 ÷ 1.10", result: "C$90.91" },
      { label: "Check: return on the company's at that price", math: "(100 − 90.91) ÷ 90.91", result: "10%" }
    ], note: "Illustrative rates, not today's market. \"Higher return demanded\" and \"lower price paid\" are one fact seen from two sides. The 10% is what the company's promise offers <i>if it pays</i>, not what every buyer will earn." },
    { type: "p", html: "The same logic sorts a company's own funders. Lenders hold a fixed promise: interest, plus their money back on set dates. They are paid before the owners if money runs short. Owners are promised nothing and get what is left. The lenders' claim is safer, so they accept a lower return. Seen from the company's side, the return its funders demand is what their money <i>costs</i> it. In the owners' case, that cost is not a bill the company pays. Because lenders accept a lower return, the <b>cost of debt</b> is below the <b>cost of equity</b>. Illustratively, Northfield's lenders charge 8% and its shareholders are taken to want about 10.1%. The lesson <i>What is WACC?</i> builds both.",
      lines: ["nf.mk.rd", "nf.mk.re"], hi: ["nf.mk.rd", "nf.mk.re"] },
    { type: "try",
      prompt: ["Two bonds are for sale today: one from the government, one from a company in trouble."],
      facts: ["Each bond promises to pay C$105 in one year.",
              "The government's bond sells for C$100 today."],
      asks: ["Will the company's bond sell for more or less than C$100, and why?",
             "If the company's bond sells for C$95, what return does that price offer?",
             "Will the buyers of the company's bond earn that return?",
             "Should the company's shareholders expect a higher or lower return than its lenders?"],
      hint: "Return = (what you get − what you paid) ÷ what you paid.",
      answers: ["Less<br>Investors can have the government's safe promise for 100<br>They take the riskier one only at a lower price, which leaves room for a higher return",
                "Company's bond: (105 − 95) ÷ 95 = 10.53% for the year<br>Government's bond, to compare: (105 − 100) ÷ 100 = 5%",
                "Only if the company pays in full: 10.53% is the promised return<br>The company might pay late, pay less or not pay<br>So what buyers can expect on average is lower, and any one buyer may lose money<br>The extra return is payment for carrying that chance",
                "Higher<br>Shareholders are paid after the lenders and are promised nothing<br>So their claim is riskier, and they demand a higher expected return<br>The cost of equity is above the cost of debt"],
      answer: "A riskier promise sells for less, and the lower price is what offers the higher return. That return is promised, not certain, and owners, paid last, demand the most." }
  ],
  skeleton: [
    "Return = gain ÷ what you paid, per year. Money now can earn it, so money later is worth less (100 ÷ 1.10 = 90.91).",
    "Investors have alternatives, with government bonds as the safe yardstick. A riskier promise must offer a higher expected return, so the same cash sells for less.",
    "Lenders' fixed, first-ranking claim is safer than the owners', so the cost of debt is below the cost of equity."
  ],
  say: [
    "Money now can earn a return, so money later is worth less: at 10%, C$100 in a year is worth 90.91 today. Investors have alternatives, starting with safe government bonds. So a riskier promise must offer a higher expected return, which means a lower price for the same cash. Lenders' fixed, first-ranking claim is safer than the owners', so debt costs less than equity."
  ],
  followUps: [
    { ask: "If riskier investments offer more, why not always buy the riskiest?", say: "Because the higher return is what they offer on average, not what you are sure to get. Some will pay less or nothing. You are being paid to carry that chance. Whether that is worth it depends on how much loss you can bear." }
  ],
  traps: [
    "Treating a dollar next year as a dollar today: it is worth less by the return you could earn meanwhile.",
    "Reading \"higher risk, higher return\" as \"riskier earns more\": a risky promise must offer more on average, by selling for less. Any one buyer may earn less or lose.",
    "Thinking equity is the cheap money because it has no interest bill: owners are paid last, so they demand the most."
  ],
  terms: [
    { term: "Return", def: "What you gain for each dollar you put in, per year. The formula is (what you get − what you paid) ÷ what you paid. Answers: how hard is this money working?" },
    { term: "Opportunity cost", def: "What you give up by using money one way instead of another. One example is the return it could have earned elsewhere." },
    { term: "Discounting", def: "Bringing a future amount back to today's money by dividing by (1 + rate) once for each year of waiting." },
    { term: "Risk", def: "In finance, the chance that what you get differs from what was promised or expected, either way. Investors worry most about getting less. Answers: how sure is this cash?" },
    { term: "Expected return", def: "The return an investment offers on average across what might happen, allowing for the chance of being paid less. Not a guaranteed result." },
    { term: "Government bond", def: "A loan to the government that investors can buy and sell: fixed interest, and the money back on a set date. In its own currency it is treated as safe from non-payment, so its yield is the yardstick for other investments." },
    { term: "Yield", def: "The yearly return a bond offers at today's price, if it pays in full." },
    { term: "Cost of debt", def: "The yearly return lenders demand: the interest rate the company would pay to borrow today. Below the cost of equity because lenders are paid first. After tax it is lower again. The WACC page shows why." },
    { term: "Cost of equity", def: "The yearly return shareholders demand for holding the shares. Nobody promises it, so it has to be estimated. It is above the cost of debt because owners are paid last." }
  ],
  unlocks: ["ev-vs-equity", "val-methods", "val-highest", "val-unprofitable", "dcf-walk", "dcf-wacc", "dcf-cost-of-equity"],
  checks: [
    { label: "Return on 100 that becomes 110 (%)", expr: "(110-100)/100*100", expect: 10 },
    { label: "C$100 grown one year at 10%", expr: "100*1.10", expect: 110 },
    { label: "C$100 in a year at 10%, today", expr: "100/1.10", expect: 90.91 },
    { label: "Check forward: 90.91 × 1.10", expr: "90.91*1.10", expect: 100, tol: 0.01 },
    { label: "Government's C$100 at 5%, today", expr: "100/1.05", expect: 95.24 },
    { label: "Return on the company's at 90.91 (%)", expr: "(100-90.91)/90.91*100", expect: 10, tol: 0.01 },
    { label: "Try: company bond return at C$95 (%)", expr: "(105-95)/95*100", expect: 10.53 },
    { label: "Try: government bond return at C$100 (%)", expr: "(105-100)/100*100", expect: 5 },
    { label: "Northfield cost of equity (%), from the WACC page", expr: "3.5+1.2*5.5", expect: 10.1 }
  ]
});

IBP.q({
  id: "fnd-number-check",
  title: "Finance arithmetic check",
  topic: "fnd",
  tier: 0,
  order: 65,
  ask: "Are my number habits ready for the valuation chapters?",
  testing: "The valuation, DCF and merger pages move fast through percent changes, growth, multiples, after-tax amounts, bracketed negatives and per-share division. A slip in any of them looks like not understanding the finance, when it is only the arithmetic.",
  prereq: ["fnd-ladder", "fnd-book-market-value", "fnd-risk-return"],
  learn: [
    { type: "predict",
      q: ["A company's profit margin is its profit as a percentage of revenue.",
          "This year the margin falls from 10% to 8%.",
          "How big is the fall?"],
      options: [
        { text: "2%: the margin was 10 and is now 8, and 10 minus 8 is 2", right: false,
          because: "Tempting, because both numbers are percentages, so their difference feels like one. But 10 − 8 = 2 is the gap between two percentages: 2 <b>percentage points</b>. As a share of where it started, the margin fell 2 ÷ 10 = 20%." },
        { text: "2 percentage points, a 20% fall: the gap of 2 divided by the starting 10", right: true,
          because: "Right. Points measure the gap between two percentages. Percent change divides that gap by the starting level. Bankers say \"down 2 points\" (or 200 basis points) so nobody misreads it." },
        { text: "25%: the gap of 2 divided by the new margin of 8", right: false,
          because: "Tempting, because 2 ÷ 8 is a clean quarter. But percent change always divides by the starting level, here 10, not the ending one: 2 ÷ 10 = 20%." }
      ] },
    { type: "p", html: "Six quick items, each standing alone. Answer before looking. If one trips you, read its two-line explanation and move on: it is the habit being checked, not the finance." },
    { type: "quiz", q: ["Revenue is 100 and grows 6% a year.", "What is revenue after two years?"], options: ["112.00: 6% twice is 12%", "112.36: 100 × 1.06 × 1.06", "106.00: 6% is the yearly rate"], a: 1,
      why: "Growing by 6% means multiplying by 1.06. 100 × 1.06 = 106, then 106 × 1.06 = 112.36. That is 100 × 1.06².<br>Growth compounds: the second year's 6% is on 106, not 100, so it adds 6.36, not 6." },
    { type: "quiz", q: ["Earnings per share is net income divided by the number of shares.", "A share trades at 20x its earnings per share.", "How many cents of yearly profit does each C$1 of share price buy?"], options: ["20 cents", "5 cents", "2 cents"], a: 1,
      why: "1 ÷ 20 = 0.05: each C$1 of price buys 5 cents of profit a year, an <b>earnings yield</b> of 5%.<br>A multiple and a yield are one fact turned upside down: 10x is 10%, 25x is 4%." },
    { type: "quiz", q: ["A profitable company takes on a new cost of 10.", "The cost is tax-deductible, and the tax rate is 25%.", "By how much does profit after tax fall?"], options: ["10.00", "7.50", "2.50"], a: 1,
      why: "10 × (1 − 25%) = 10 × 0.75 = 7.50, the same as 10 − 10 × 25% = 10 − 2.50 = 7.50.<br>The 2.50 is tax the company no longer pays, as long as it has profit to be taxed. So a cost of 10 costs the owners only 7.50. In general a cost of x costs owners x × (1 − t), where t is the tax rate." },
    { type: "quiz", q: ["A results table is headed (C$ millions).", "It shows operating profit 12.0 and interest (4.0).", "What is profit before tax?"], options: ["16.0, that is C$16 million", "8.0, that is C$8 million", "8.0, that is C$8,000"], a: 1,
      why: "Brackets around a number mean it is negative: (4.0) = −4.0, so 12.0 − 4.0 = 8.0.<br>The header puts every figure in millions, so 8.0 is C$8 million. Real statements use brackets. This app writes a minus sign." },
    { type: "quiz", q: ["A company's equity value is C$300 million.", "It has 20 million shares.", "What is the value per share?"], options: ["C$15", "C$15 million", "C$1.50"], a: 0,
      why: "300 million ÷ 20 million = 300 ÷ 20 = 15: the millions on top and bottom cancel.<br>So it is C$15 a share. If only one side were in millions, they would not cancel." },
    { type: "quiz", q: ["Owners provide 80 of a company's funding and want 10% a year.", "Lenders provide the other 20 and want 5% a year.", "What return does the whole 100 need?"], options: ["7.5%", "9.0%", "15.0%"], a: 1,
      why: "Weight each rate by its share of the total: 80% × 10% + 20% × 5% = 8% + 1% = 9%.<br>The simple average, 7.5%, treats the two groups as equal in size. They are not. The WACC page uses exactly this." },
    { type: "table", caption: "Notation used in this app", head: ["You see", "Read it as", "Example"], rows: [
      ["x after a number", "\"times\": a multiple", "10.33x EBITDA"],
      ["≈", "approximately equal to", "0.7875 ≈ 0.79"],
      ["points", "the gap between two percentages", "10% to 8% is −2 points"],
      ["basis point", "one hundredth of a point", "0.25% = 25 basis points"],
      ["(4.0)", "minus 4.0 (real statements)", "the app writes −4.0"],
      ["(C$ millions)", "every figure in the table is in millions", "40.0 = C$40 million"],
      ["C$ and bare $", "Canadian dollars. Classic questions keep $", "\"$10 of depreciation\""],
      ["→", "from … to", "13 → 15"]
    ], note: "Pages show two decimals while models carry the unrounded figure, so a sum of rounded lines can be a cent off." },
    { type: "try",
      prompt: ["You read one company's results for the year.", "Work down to net income per share, one step at a time."],
      facts: ["The results table is headed (C$ millions).",
              "Operating profit: 40.0",
              "Interest: (8.0)",
              "Tax rate: 25%",
              "Number of shares: 16 million"],
      asks: ["What is profit before tax?",
             "What is net income?",
             "What is net income per share?",
             "Which habit did each step use?"],
      hint: "Three habits: brackets under a millions header, × (1 − t), and millions cancelling.",
      answers: ["Brackets mean negative: (8.0) = −8.0<br>Profit before tax: 40.0 − 8.0 = 32.0, that is C$32 million",
                "Net income: 32.0 × (1 − 25%) = 32.0 × 0.75 = 24.0<br>Check: 32.0 − 8.0 of tax = 24.0",
                "Per share, the millions cancel: 24 million ÷ 16 million = 24 ÷ 16 = C$1.50 a share",
                "Step 1: brackets and the header<br>Step 2: × (1 − t)<br>Step 3: millions cancelling"],
      answer: "Three habits in a row. Read brackets as negative under the millions header. Take off tax with × (1 − t). Let the millions cancel per share." }
  ],
  skeleton: [
    "Points are the gap between two percentages. Percent change divides the change by the starting level.",
    "Growth multiplies (× 1.06 a year, compounding). A multiple flipped is a yield (20x is 5%).",
    "After tax: x × (1 − t) = x − x·t. (4.0) = −4.0 under a millions header. Millions cancel per share. Weight averages by size."
  ],
  say: [
    "Check the habits, not the finance. Tell percentage points apart from percent change. Grow by times one plus the rate, compounding each year. Flip a multiple into a yield. Take off tax as times one minus the rate. Read brackets as negatives under a millions header. Let millions cancel in per-share figures. Weight averages by size. A miss is a two-line fix, not a lesson."
  ],
  followUps: [
    { ask: "What is a basis point?", say: "One hundredth of a percentage point. A rate going from 5.00% to 5.25% is up 25 basis points. Bankers use them for rates and margins so that \"up 2%\" can't be misread." }
  ],
  traps: [
    "Calling a fall from 10% to 8% \"2%\": it is 2 points, or a 20% fall.",
    "Adding growth rates instead of multiplying: two years at 6% is × 1.1236, not + 12%.",
    "Reading (4.0) as positive, or dropping the millions in a table header."
  ],
  terms: [
    { term: "Percentage point", def: "The gap between two percentages. For example, 10% to 8% is 2 points. Answers: how far apart are two rates? Not the same as percent change." },
    { term: "Basis point", def: "One hundredth of a percentage point. So 0.25% = 25 basis points." },
    { term: "Percent change", def: "(new − old) ÷ old. Answers: how big is the change compared with where it started?" },
    { term: "Growth factor", def: "1 + the growth rate. Growing 6% a year means multiplying by 1.06 once per year." },
    { term: "Earnings yield", def: "How many cents of yearly profit each dollar of price buys. It is earnings ÷ price, or 1 ÷ P/E." },
    { term: "Weighted average", def: "An average in which each item counts in proportion to its size. For example, 80% × 10% + 20% × 5% = 9%." }
  ],
  unlocks: ["acct-dep-10", "ev-vs-equity", "ev-multiples-match", "val-precedents", "dcf-ufcf", "dcf-wacc", "dcf-sensitivity", "ma-accretion-dilution"],
  checks: [
    { label: "Margin gap in points", expr: "10-8", expect: 2 },
    { label: "Margin percent change (%)", expr: "(8-10)/10*100", expect: -20 },
    { label: "Wrong base: 2 ÷ 8 (%)", expr: "2/8*100", expect: 25 },
    { label: "2 points in basis points", expr: "2*100", expect: 200 },
    { label: "Year 1 revenue", expr: "100*1.06", expect: 106 },
    { label: "Year 2 revenue", expr: "106*1.06", expect: 112.36 },
    { label: "Year 2 revenue, one step", expr: "100*Math.pow(1.06,2)", expect: 112.36 },
    { label: "Second year's growth", expr: "106*0.06", expect: 6.36 },
    { label: "Two-year growth factor", expr: "Math.pow(1.06,2)", expect: 1.1236 },
    { label: "Earnings yield at 20x", expr: "1/20", expect: 0.05 },
    { label: "Earnings yield at 10x", expr: "1/10", expect: 0.10 },
    { label: "Earnings yield at 25x", expr: "1/25", expect: 0.04 },
    { label: "After-tax cost", expr: "10*(1-0.25)", expect: 7.5 },
    { label: "Tax saved", expr: "10*0.25", expect: 2.5 },
    { label: "After-tax cost, other way", expr: "10-2.5", expect: 7.5 },
    { label: "Profit before tax with (4.0)", expr: "12+(-4)", expect: 8 },
    { label: "Value per share", expr: "300/20", expect: 15 },
    { label: "Weighted: owners' part (%)", expr: "0.8*10", expect: 8 },
    { label: "Weighted: lenders' part (%)", expr: "0.2*5", expect: 1 },
    { label: "Weighted return (%)", expr: "0.8*10+0.2*5", expect: 9 },
    { label: "Simple average (%)", expr: "(10+5)/2", expect: 7.5 },
    { label: "Table: EV/EBITDA", expr: "310/30", expect: 10.33 },
    { label: "Table: EPS", expr: "15.75/20", expect: 0.7875 },
    { label: "Table: 0.25% in basis points", expr: "0.25*100", expect: 25 },
    { label: "Follow-up: 5.00% to 5.25% in basis points", expr: "(5.25-5)*100", expect: 25 },
    { label: "Try: profit before tax", expr: "40+(-8)", expect: 32 },
    { label: "Try: net income", expr: "32*(1-0.25)", expect: 24 },
    { label: "Try: tax", expr: "32*0.25", expect: 8 },
    { label: "Try: per share", expr: "24/16", expect: 1.5 }
  ]
});

IBP.q({
  id: "fnd-debit-credit",
  title: "Translation key: debit and credit",
  topic: "fnd",
  tier: 0,
  order: 70,
  ask: "When an accountant or a deal document says \"debit\" or \"credit\", what does it mean?",
  testing: "He will hear these words from accountants, auditors and deal documents. Their everyday meanings point the wrong way. So they are translated here into the two-lists logic he already reasons with. The translation comes after that logic is solid, and not before.",
  prereq: ["fnd-two-lists", "fnd-two-moves", "fnd-goods-suppliers", "fnd-sale", "fnd-lasting"],
  learn: [
    { type: "predict",
      q: ["A company's accountant says: \"We debited cash 40 this morning.\"",
          "What happened to the company's cash?"],
      options: [
        { text: "It fell by 40: a debit is money leaving, like a payment with a debit card", right: false,
          because: "Tempting, because that is what \"debit\" means on your bank card and statement. But a bank statement is written from the bank's side (see below). In the company's own books, debit just means the left side of an entry. Cash, an asset, goes up on the left." },
        { text: "It rose by 40: debit just means the left side, and by convention an asset goes up there", right: true,
          because: "Right. Debit and credit are not good and bad, or in and out. They are the two sides of every entry, and each kind of line has the side on which it goes up." },
        { text: "It fell by 40: a debit is a charge against the company, something bad for it", right: false,
          because: "Tempting, because in everyday speech a credit is praise and a debit is a charge. In bookkeeping neither word carries a judgement. A big debit to cash is good news. A big credit to a loan means the company owes more." }
      ] },
    { type: "why", title: "Why two sides, and which goes where?", html: "Every event moves two things, and the two lists stay equal. Bookkeepers write each event as an <b>entry</b>. It has a left side, the <b>debit</b>, and a right side, the <b>credit</b>, equal in amount. Which side raises a line follows from where the line sits in this form of the two lists:<br><b>Assets + Expenses = Liabilities + Equity + Revenue</b><br>This form starts from assets = liabilities + equity. Then the period's revenue and expenses are pulled out of equity and shown on their own. Revenue adds to the owners' claim. Expenses take from it, so expenses move to the other side. With both pulled out, \"Equity\" here means the owners' claim before this period's revenue and expenses.<br>Lines on the left go up with a debit. Lines on the right go up with a credit. Decreases go on the opposite side." },
    { type: "table", caption: "The translation key", head: ["Line", "Goes up with a", "Goes down with a"], rows: [
      ["Asset (cash, equipment, inventory)", "Debit", "Credit"],
      ["Expense (wages, depreciation)", "Debit", "Credit"],
      ["Liability (loan, payable)", "Credit", "Debit"],
      ["Equity (share capital, retained earnings)", "Credit", "Debit"],
      ["Revenue", "Credit", "Debit"]
    ] },
    { type: "example", title: "One event translated: BikeCo buys equipment for C$40 cash", lines: [
      { label: "Two-lists view", math: "equipment +40, cash −40", result: "assets: +40 − 40 = 0" },
      { label: "Debit (left)", math: "equipment, an asset, goes up", result: "Dr Equipment 40" },
      { label: "Credit (right)", math: "cash, an asset, goes down", result: "Cr Cash 40" },
      { label: "Check", math: "debits 40 = credits 40", result: "equal" }
    ], note: "Dr and Cr are the usual short forms. The entry says nothing the two-lists view did not: it is the same event in bookkeepers' shorthand." },
    { type: "why", title: "Why does my bank statement say \"credit\" when money comes in?", html: "Because the statement is your account as it sits in the <b>bank's</b> books, written from the bank's side. Money you deposit is money the bank owes you: a liability of the bank. A liability goes up with a credit, so your deposit is a credit. A debit-card payment lowers what the bank owes you: a debit. In your own books, the same deposit would be a debit to your cash. Same event, two viewpoints, opposite words. A company's bank statement is flipped against its own books in the same way." },
    { type: "table", caption: "Four meanings of \"credit\"", head: ["Where you meet it", "What it means"], rows: [
      ["A bookkeeping entry", "The right side: raises liabilities, equity and revenue"],
      ["A bank statement", "Money into your account (the bank owes you more)"],
      ["Buying on credit", "Pay later: the seller lets you owe it"],
      ["A credit rating", "A grade of how likely a borrower is to repay"]
    ], note: "Only the first is bookkeeping. \"Credit analyst\" and \"credit markets\" use the lending sense." },
    { type: "try",
      prompt: ["BikeCo pays wages and rent of C$18 in cash."],
      asks: ["Write the payment as a debit and a credit.",
             "Why does each line go on the side it does?",
             "BikeCo's bank statement shows this payment as a debit. Are the statement and BikeCo's entry both right?"],
      hint: "Which two lines move, and which side of the key is each on?",
      answers: ["Two lines move: wages and rent expense up 18, cash down 18<br>Dr Wages and rent expense 18<br>Cr Cash 18<br>Check: debits 18 = credits 18",
                "An expense goes up on the debit side<br>Cash is an asset going down, which is the credit side<br>Two-lists view: assets −18, equity −18 through the expense, so the sides stay equal",
                "Yes<br>The bank writes from its own side: the payment lowers what the bank owes BikeCo, a liability of the bank, so the bank debits it<br>In BikeCo's books its cash, an asset, falls: a credit"],
      answer: "Same event, two viewpoints. Debit and credit only say which side of an entry a line sits on, and the bank writes the entry from its own side." }
  ],
  skeleton: [
    "Debit = the left side of an entry, credit = the right side. The two sides are always equal.",
    "Assets and expenses go up with debits. Liabilities, equity and revenue go up with credits.",
    "A bank statement is the bank's view: your deposit is its liability, so money in is a credit.",
    "\"Credit\" also means pay later, and a borrower's standing (credit rating)."
  ],
  say: [
    "Debit and credit are just the left and right sides of a bookkeeping entry, and the two sides are always equal. Assets and expenses go up on the debit side. Liabilities, equity and revenue go up on the credit side. That is the two lists staying equal, in shorthand. A bank statement is written from the bank's side, which is why money in shows as a credit."
  ],
  followUps: [
    { ask: "Do I need debits and credits to answer interview questions?", say: "No. Interviewers want the effect on the three statements, line by line. Debits and credits are the accountants' way of writing the same thing: worth recognizing in documents, not needed to reason." }
  ],
  traps: [
    "Reading debit as money out or bad news: in a company's own books, a debit to cash means cash went up.",
    "Carrying the bank-statement meaning into a company's books: the statement is written from the bank's side, so the words are flipped.",
    "Mixing the four meanings of credit: an entry's right side, money in on a statement, pay later, and a borrower's standing."
  ],
  terms: [
    { term: "Debit", def: "The left side of a bookkeeping entry. Raises assets and expenses. Lowers liabilities, equity and revenue. Not \"bad\" and not \"money out\"." },
    { term: "Credit", def: "In bookkeeping, the right side of an entry. Raises liabilities, equity and revenue. Lowers assets and expenses. Elsewhere it means money into a bank account, paying later, or a borrower's standing." },
    { term: "Entry", def: "One event written as debits and credits of equal total: the bookkeepers' record that two things moved." },
    { term: "Credit rating", def: "A grade of how likely a borrower is to pay interest and principal on time. A better rating usually means cheaper borrowing." }
  ],
  unlocks: ["acct-sbc", "acct-accrual-cash", "dcf-wacc", "ma-cash-stock-debt", "cm-preferred"],
  checks: [
    { label: "Equipment purchase: change in total assets", expr: "40-40", expect: 0 },
    { label: "Equipment purchase: debits minus credits", expr: "40-40", expect: 0 },
    { label: "Try: debits minus credits", expr: "18-18", expect: 0 },
    { label: "Try: assets change equals equity change", expr: "-18-(-18)", expect: 0 }
  ]
});

IBP.q({
  id: "fnd-morning-check",
  title: "The morning-after check",
  topic: "fnd",
  tier: 0,
  order: 75,
  ask: "The morning-after check: can you answer three problems you have not seen, out loud?",
  testing: "Rating a page minutes after reading it measures how familiar it feels. That feeling fades within days. Answering unseen problems out loud the next day shows what has actually held, and which lesson to redo.",
  prereq: ["fnd-level-flow", "fnd-two-lists", "fnd-two-moves", "fnd-sale", "fnd-timing", "fnd-lasting", "fnd-ladder", "fnd-where-profit-went"],
  learn: [
    { type: "predict",
      q: ["Warm-up, one quick judgement.",
          "A company pays its owners a dividend of C$5.",
          "Does its profit fall?"],
      options: [
        { text: "Yes: C$5 of cash leaves the company, and money leaving is a cost", right: false,
          because: "Tempting, because at home money going out feels like spending. But an expense is something used up to earn revenue. A dividend uses nothing up: it hands part of the owners' claim back to them. Cash falls 5 and retained earnings fall 5. Profit is unchanged. If this fooled you, redo <b>Every event moves two things</b>." },
        { text: "No: cash and retained earnings fall, but nothing was used up to earn revenue", right: true,
          because: "Right. The income statement explains changes in equity other than owners putting money in or taking it out. A dividend is owners taking money out." },
        { text: "Yes, a little: retained earnings fall, and retained earnings is the company's profit", right: false,
          because: "Tempting, because both are built from profit. But retained earnings is a level, the profit kept to date. This year's profit is a flow. The dividend lowers the level without touching the flow. If this fooled you, redo <b>A level on a date, a flow over a period</b> and <b>Where did the profit go?</b>" }
      ] },
    { type: "p", html: "Do this the morning after the lessons, not straight after. For each problem, say your whole answer out loud before you reveal the model answer. Then mark yourself against its checklist. Count only what you reasoned through, not what looks familiar once you see it. Any problem you could not reason through names the lesson to redo. Redo it, then try again in two or three days." },
    { type: "try",
      prompt: ["Northfield issues C$20 of new shares.",
               "It uses all of that cash to repay C$20 of its loan."],
      factsLabel: "Northfield before, at the end of 2025 (C$ millions)",
      facts: ["Total assets: 140",
              "Payables: 8",
              "Loan: 50",
              "Equity: 82"],
      same: "Nothing else happens.",
      asks: ["Which lines move, and by how much?",
             "Is anything a cost?",
             "What are assets, liabilities and equity afterwards?",
             "Are the two sides still equal?"],
      hint: "Follow the cash in, then out.",
      answers: ["Share capital, part of equity: up 20<br>Loan: down 20<br>Cash: in 20, then straight out 20, so it ends where it started",
                "No<br>Issuing shares: owners putting money in<br>Repaying the loan's principal: handing back borrowed money<br>Neither uses anything up to earn revenue, so profit does not change",
                "Assets: still 140<br>Liabilities: from 8 + 50 = 58 to 8 + 30 = 38<br>Equity: from 82 to 82 + 20 = 102",
                "Liabilities + equity: 38 + 102 = 140<br>Assets: 140<br>So the sides are still equal"],
      answer: ["Payables did not change, so they get no line. Northfield's loan costs 8% a year. So one later effect: with 20 less debt, next year's interest is 20 × 8% = 1.60 lower (before tax).",
               "Checklist: names both lines, says cash nets to zero, says no expense and why, shows the totals.",
               "Stuck? Redo <b>Every event moves two things</b> and <b>What the company has, and who has a claim on it</b>."] },
    { type: "try",
      prompt: ["A company signs a two-year service contract with a customer."],
      facts: ["The customer pays C$24 in cash today, before any service.",
              "The service runs for two years, spread evenly."],
      asks: ["What does the company record today?",
             "Today, how much of the 24 is revenue, and how much is a liability?",
             "What does the company record after one year?",
             "After one year, how much has counted as revenue, and how much is still a liability?"],
      hint: "Has the company done its part yet?",
      answers: ["Cash: +24<br>Deferred revenue, a liability: +24<br>Check: assets +24, liabilities +24, sides equal",
                "Revenue: 0. The company has been paid but has not done the work<br>Liability: 24. It owes the customer two years of service",
                "Half the service has been delivered, so revenue counts: 24 ÷ 2 = 12<br>Deferred revenue: from 24 to 24 − 12 = 12<br>Cash: no change during the year, it all came in on day one<br>Liability −12, equity +12 through profit, before the cost of providing the service",
                "Revenue so far: 12<br>Still a liability: 12<br>After year two: the other 12 is revenue and the liability is gone<br>Totals: revenue 12 + 12 = 24, cash 24. Only the timing differed"],
      answer: ["Revenue counts when the company does its part, not when the cash arrives.",
               "Checklist: no revenue on day one, says why it is a liability, splits 12 and 12, says no cash moves in year one.",
               "Stuck? Redo <b>Earned versus collected, used up versus paid</b> and <b>A sale: the business itself changes the owners' claim</b>."] },
    { type: "try",
      prompt: ["This year a company's depreciation goes up by C$10."],
      facts: ["The tax rate is 30%.",
              "Tax is paid in cash, so none is left owing."],
      same: "Revenue stays the same, and so does every other cost except tax.",
      asks: ["What happens to net income?",
             "What happens to cash?",
             "What happens to the balance sheet, and do its two sides still match?"],
      hint: "Who is paid at the depreciation rung? And what is tax charged on?",
      answers: ["Profit before tax: down 10, because depreciation is an expense<br>Tax, charged on that lower profit: 10 × 30% = 3 lower<br>Net income: 10 − 3 = 7 lower, which is 10 × (1 − 30%) = 7.00",
                "Depreciation moves no cash: the cash left when the equipment was bought<br>Tax bill: 3 lower, so cash +3<br>Cash flow view: net income −7, add back depreciation +10, cash −7 + 10 = +3",
                "Equipment: −10, more of its cost used up<br>Cash: +3<br>Assets: −10 + 3 = −7<br>Liabilities: 0, nothing owed changes<br>Equity: −7 through retained earnings, because net income fell 7<br>Check: assets −7 = liabilities 0 + equity −7"],
      answer: ["Depreciation lowers profit without moving cash, and lower profit means a smaller tax bill, so cash rises by the tax saved. Revenue and the other costs before tax did not move, so they get no line.",
               "Checklist: net income −7 with the tax reason, cash +3 with its reason, equipment −10, both sides −7.",
               "Stuck? Redo the lesson for the step you missed.<br>If you missed that no cash moves, redo <b>Things that last: depreciation and the cost basis</b>.<br>If you missed tax at one minus the rate, redo <b>The profit ladder: what is left at each rung</b>.<br>If you missed adding back depreciation, redo <b>Where did the profit go?</b>"] }
  ],
  skeleton: [
    "The next morning, before looking: one balance-sheet-only event, one timing event, the depreciation walk at a new tax rate.",
    "Say each answer out loud in full: which lines move, is anything a cost, are the two sides still equal.",
    "A problem you could not reason through names the lesson to redo. Re-test in two or three days."
  ],
  say: [
    "A page feeling familiar is not the same as knowing it. So the next morning, answer three unseen problems out loud before revealing. First, an event that touches only the balance sheet. Then one where cash and revenue arrive at different times. Then the depreciation walk at a new tax rate. Whatever you could not reason through tells you which lesson to redo."
  ],
  followUps: [
    { ask: "I got all three. What next?", say: "Go on to the interview lessons, starting with the three financial statements. Come back to these problems, or new ones like them, in two or three days. Getting them right again after a gap is what shows the ideas have held." }
  ],
  traps: [
    "Judging readiness by how familiar a page feels just after reading it.",
    "Revealing the answer before saying your own all the way through.",
    "Counting a problem as passed when the numbers matched but the reason was missing. For example, cash +3 without saying it comes from the lower tax bill."
  ],
  terms: [],
  unlocks: ["acct-three-statements", "acct-links", "acct-accrual-cash", "acct-dep-10"],
  checks: [
    { label: "Northfield liabilities before", expr: "8+50", expect: 58 },
    { label: "Northfield sides before", expr: "58+82", expect: 140 },
    { label: "Cash in then out", expr: "20-20", expect: 0 },
    { label: "Debt after repaying 20", expr: "50-20", expect: 30 },
    { label: "Liabilities after", expr: "8+30", expect: 38 },
    { label: "Equity after issuing 20", expr: "82+20", expect: 102 },
    { label: "Sides after", expr: "38+102", expect: 140 },
    { label: "Next year's interest saved (before tax)", expr: "20*0.08", expect: 1.6 },
    { label: "Revenue in year one", expr: "24/2", expect: 12 },
    { label: "Deferred revenue left after year one", expr: "24-12", expect: 12 },
    { label: "Revenue over both years", expr: "12+12", expect: 24 },
    { label: "Tax saved at 30%", expr: "10*0.30", expect: 3 },
    { label: "Net income change", expr: "-(10-3)", expect: -7 },
    { label: "Net income change, one step", expr: "-10*(1-0.30)", expect: -7 },
    { label: "Cash change", expr: "-7+10", expect: 3 },
    { label: "Assets change", expr: "-10+3", expect: -7 }
  ]
});
// FILE-COMPLETE
