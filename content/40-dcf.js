// DCF, Tier 1: the six must-know discounted cash flow questions (order 400 to 440).
// What cash forever is worth, walk-through, revenue to unlevered free cash flow, WACC, cost of equity (CAPM, beta), terminal value.
// All numbers use the shared Northfield Co. base case from docs/SPEC.md section 5 (C$ millions).
// Every computed figure is mirrored in `checks`; the year-by-year cash flows are 18.975 x 1.06^(t-1),
// because with these assumptions free cash flow grows at exactly the revenue growth rate of 6%.

IBP.q({
  id: "dcf-walk",
  topic: "dcf",
  tier: 1,
  order: 408,
  ask: "Walk me through a DCF.",
  alsoAsked: [
    "How does a discounted cash flow analysis work?",
    "How would you get from a set of projections to a share price?",
    "How would you value a company intrinsically?"
  ],
  testing: "Whether you can give a clean, ordered five-step answer, know which cash flow goes with which discount rate, and land on enterprise value before equity value per share.",
  prereq: ["dcf-forever", "fnd-risk-return", "fnd-number-check"],
  learn: [
    { type: "p", html: "Someone offers you all of <b>Northfield</b>, our made-up manufacturer. What is it worth? A company is worth the cash it will hand to the people who fund it. If that cash grew at one steady rate forever, you'd need one line: <b>next year's cash ÷ (discount rate − growth rate)</b>. That is the formula from <i>What would you pay today for C$10 a year, forever?</i>" },
    { type: "p", html: "But companies don't grow at one steady rate. They grow faster while they're young, then settle down. So split the future in two. <b>Part one:</b> the next five years, forecast one year at a time. <b>Part two:</b> everything after that, when growth has settled and the short formula is fair to use. Bring both parts back to today's money and add them. That is all a <b>discounted cash flow analysis</b>, or <b>DCF</b>, does. It takes five steps." },

    { type: "p", html: "<b>Step 1. Forecast the cash.</b> Which cash? The cash the business has left each year after paying its running costs, its tax and its new equipment, but <b>before</b> anything goes to its lenders. It's called <b>unlevered free cash flow</b> (\"unlevered\" means as if there were no debt). We stop before the lenders because we're valuing the whole business, and it belongs to everyone who funds it: lenders and shareholders." },
    { type: "example", title: "Northfield's cash for 2026, our forecast (C$ millions)", lines: [
      { label: "Sales: 100 in 2025, and we assume they grow 6%", math: "100 × 1.06", result: "106.00" },
      { label: "Operating profit: 25 cents of each dollar of sales, the same as in 2025", math: "106 × 25%", result: "26.50" },
      { label: "Less tax at 25%", math: "26.50 × 25%", result: "−6.625" },
      { label: "Less cash stuck in unpaid customer bills and stock: we assume 15 cents for each extra dollar of sales", math: "6.00 × 15%", result: "−0.90" },
      { label: "New equipment costs 5.30 in cash, but profit already had 5.30 taken off for wear (depreciation) that cost no cash, so they cancel", math: "5.30 − 5.30", result: "0" },
      { label: "Unlevered free cash flow", math: "26.50 − 6.625 − 0.90", result: "18.98" }
    ], note: "These are our assumptions, not facts; the lesson on unlevered free cash flow builds each line. We keep sales growing 6% a year to 2030 and everything else moves with them, so the cash grows 6% a year too: 18.98, 20.11, 21.32, 22.60, 23.96." },

    { type: "p", html: "<b>Step 2. Choose the discount rate.</b> A rate answers the question <i>what could these people earn elsewhere, in companies about as risky?</i> That is their <b>opportunity cost</b>. This cash belongs to lenders and shareholders together, so you need one rate that blends what each group wants. The blend is called <b>WACC</b>, the weighted average cost of capital. Northfield's shareholders want about 10.1% and supply most of the money, its lenders cost it 6.0% after tax, and the blend comes to <b>9.5%</b>. The WACC lesson builds each of those. A riskier company would get a higher rate.", lines: ["nf.mk.rdat", "nf.mk.re", "nf.fc.wacc"], hi: ["nf.fc.wacc"] },

    { type: "p", html: "<b>Step 3. Bring each year's cash back to today.</b> You can't just add 18.98 and 23.96, because the second arrives four years later. Money now can be invested and become more, so money later is worth less today. That is the <b>time value of money</b>. See it on C$100 first, with 10% to keep it easy.", lines: ["nf.fc.f1", "nf.fc.f5"] },
    { type: "example", title: "What does ÷ 1.10² mean?", lines: [
      { label: "C$100 that arrives in one year", math: "100 ÷ 1.10", result: "C$90.91" },
      { label: "Check: invest C$90.91 today at 10%", math: "90.91 × 1.10", result: "C$100" },
      { label: "C$100 that arrives in two years: divide once and you're still a year from today", math: "100 ÷ 1.10", result: "C$90.91" },
      { label: "So divide again", math: "90.91 ÷ 1.10", result: "C$82.64" }
    ], note: "Dividing by 1.10 twice is written ÷ 1.10². The small number counts the years you wait. The result is the <b>present value</b>, and doing it is called <b>discounting</b>." },
    { type: "table", caption: "Northfield's five years, at 9.5% (C$ millions)", head: ["Year", "Cash", "The sum", "Worth today"], rows: [
      ["2026", "18.98", "÷ 1.095", "17.33"],
      ["2027", "20.11", "÷ 1.095²", "16.77"],
      ["2028", "21.32", "÷ 1.095³", "16.24"],
      ["2029", "22.60", "÷ 1.095⁴", "15.72"],
      ["2030", "23.96", "÷ 1.095⁵", "15.22"],
      ["<b>Total</b>", "", "", "<b>81.28</b>"]
    ], note: "The cash grows every year, but its value today shrinks, because 9.5% of discounting beats 6% of growth." },

    { type: "p", html: "<b>Step 4. Put one number on everything after 2030.</b> Northfield doesn't close in 2030. By then we assume growth has settled at 2% a year (our guess: about as fast as prices rise), so now the short formula for cash that never stops, the <b>perpetuity</b> formula, is fair. The answer is called the <b>terminal value</b>. It takes two moves: use the formula, then bring the result back to today.", lines: ["nf.fc.wacc", "nf.fc.tg", "nf.fc.f5"], hi: ["nf.fc.tg"] },
    { type: "example", title: "Every year after 2030, in one number (C$ millions)", lines: [
      { label: "Cash in 2031: 2030's cash, grown one more year at 2%", math: "23.96 × 1.02", result: "24.43" },
      { label: "What all the years from 2031 on are worth, standing at the end of 2030", math: "24.43 ÷ (9.5% − 2%)", result: "325.80" },
      { label: "The end of 2030 is five years away, so divide by 1.095 five times", math: "325.80 ÷ 1.095⁵", result: "206.95" }
    ], note: "The model keeps more decimals than it shows. Retype the rounded figures and you'll be a few cents off (24.44 and 325.86, for example). You can also get a terminal value from the price similar companies sell for; that has its own lesson." },

    { type: "p", html: "<b>Step 5. Add up, then find the shareholders' part.</b> The two parts together are the <b>enterprise value</b>: what the whole business is worth to everyone who funds it. Lenders come first, so take off what they're owed. Northfield has 50 of debt and 40 of cash it could repay some of it with, which leaves <b>net debt</b> of 10. What's left is the <b>equity value</b>, the shareholders' part.", lines: ["nf.mk.debt", "nf.mk.cash", "nf.mk.nd"], hi: ["nf.mk.nd"] },
    { type: "example", title: "From the cash to one share (C$ millions)", lines: [
      { label: "Five forecast years, today", math: "", result: "81.28" },
      { label: "Every year after 2030, today", math: "", result: "206.95" },
      { label: "Enterprise value", math: "81.28 + 206.95", result: "288.23" },
      { label: "Net debt: what's owed, less the cash on hand", math: "50 − 40", result: "10" },
      { label: "Equity value", math: "288.23 − 10", result: "278.23" },
      { label: "Value of one share, with 20 million shares", math: "278.23 ÷ 20", result: "C$13.91" }
    ], note: "The shares trade at C$15 today, so on these guesses Northfield is worth about 7% less than its price. Counting the shares staff could buy with their options (<b>diluted shares</b>) trims C$13.91 to about C$13.72. Preferred shares, if there were any, would come off with the debt." },
    { type: "bars", caption: "Northfield's enterprise value of C$288.23 million", rows: [
      { label: "Where it comes from", parts: [{ name: "2026 to 2030", value: 81.28, show: "81.28" }, { name: "After 2030", value: 206.95, show: "206.95" }] },
      { label: "Who it belongs to", parts: [{ name: "Lenders (net of cash)", value: 10, show: "10" }, { name: "Shareholders", value: 278.23, show: "278.23" }] }
    ], note: "The years after 2030 are 206.95 ÷ 288.23, about 72% of the value." },

    { type: "why", title: "Why not use the short formula from the start?", html: "Try it. If you say Northfield grows 6% forever, it's worth 18.98 ÷ (9.5% − 6%) = <span class=\"num\">542</span>, which is far too much, because nothing grows 6% forever. If you say it slows to 2% tomorrow, it's worth 18.98 ÷ (9.5% − 2%) = <span class=\"num\">253</span>, which ignores five good years. The DCF gives it the five good years, then settles it down, and lands in between, at 288." , lines: ["nf.fc.f1", "nf.fc.wacc", "nf.fc.g", "nf.fc.tg", "nf.fc.ev"], hi: ["nf.fc.g", "nf.fc.tg"] },
    { type: "why", title: "Why do you get enterprise value first, and not equity value?", html: "Because of the cash you started with. It was counted before paying lenders, so it belongs to lenders and shareholders together, and you discounted it at a rate that blends what both want. Everyone's cash at everyone's rate gives everyone's value. Only then do you take off the lenders' part." },
    { type: "why", title: "Why show a range and not one number?", html: "About 72% of the answer sits in the terminal value, and that rests on two guesses about the far future: the discount rate and the 2% growth. Over half is normal for a healthy company. If it reaches 85 or 90%, the forecast probably stops too early, so add years until growth has settled. Either way, move both guesses up and down and show the results in a table. That's a <b>sensitivity table</b>.", lines: ["nf.fc.tg", "nf.fc.pvtv", "nf.fc.ev", "nf.fc.tvshare"], hi: ["nf.fc.tvshare"] },
    { type: "tool", id: "dcf", caption: "Move the WACC and the long-run growth, and watch the value of one share and the share of the value that comes after 2030." },
    { type: "quiz", q: ["You forecast a company's cash before interest and discount it at WACC.", "You add the discounted terminal value. The total is C$400 million.", "The company owes C$150 million and has C$30 million of cash. What are the shares worth in total?"], options: ["C$400 million", "C$280 million", "C$250 million"], a: 1, why: "C$400 million is the enterprise value, which belongs to lenders and shareholders together. Net debt is 150 − 30 = 120, so equity value is 400 − 120 = 280. Stopping at 400 forgets the lenders. C$250 million takes off the debt but forgets that the company could use its C$30 million of cash to repay some of it." }
  ],
  skeleton: [
    "Idea: a company is worth all its future cash, in today's money. Forecast the changing years, use the forever formula for the rest.",
    "1) Unlevered free cash flow for 5 to 10 years. 2) Discount rate: WACC.",
    "3) Discount each year. 4) Terminal value for everything after, discounted too.",
    "5) Add up: enterprise value. Less net debt: equity value. ÷ diluted shares: value per share.",
    "Show a range: the terminal value is usually most of the answer."
  ],
  say: [
    "A DCF says a company is worth all the cash it'll produce for the people who fund it, in today's money. I'd do it in five steps.",
    "First, I forecast unlevered free cash flow, the cash left after tax and reinvestment but before paying lenders, for five to ten years, until growth settles down. Second, I choose the discount rate, WACC, which blends what lenders and shareholders could earn elsewhere at similar risk. Third, I discount each year's cash to today. Fourth, I estimate a terminal value for everything after the forecast, with a long-term growth rate or a multiple, and discount that too.",
    "Fifth, I add them up. That's enterprise value. I subtract net debt to get equity value and divide by diluted shares for a value per share. The terminal value is usually most of it, so I'd show a range."
  ],
  followUps: [
    { ask: "Why project five to ten years, and not two or thirty?", say: "Long enough for growth to settle, so the terminal value formula is fair to use, and short enough that a year-by-year forecast still means something. A fast grower needs the longer end." },
    { ask: "How much of the value usually comes from the terminal value?", say: "Often well over half. For our example it's about 72%. If it's 85 or 90%, I'd extend the forecast until the company reaches a steady state, and lean on the sensitivity table." },
    { ask: "Why use cash flow before interest?", say: "Because it belongs to all the funders, so the value doesn't depend much on how the company is financed. It's also simpler: I don't have to forecast the debt. Cash after interest belongs to shareholders only, and it goes with the cost of equity, not WACC." }
  ],
  traps: [
    "Discounting cash after interest at WACC. Cash for everyone goes with everyone's rate; cash for shareholders goes with the cost of equity.",
    "Forgetting to discount the terminal value. It's a value at the end of the last forecast year, not today.",
    "Stopping at enterprise value when asked for a share price, or dividing by basic shares instead of diluted ones."
  ],
  terms: [
    { term: "DCF (discounted cash flow)", def: "A valuation that adds up all the cash a business will produce for its funders, with each year's cash brought back to today's money." },
    { term: "Unlevered free cash flow", def: "The cash a business has left each year after running costs, tax and reinvestment, before anything is paid to lenders. It belongs to all the funders." },
    { term: "Discounting", def: "Turning a future amount into today's money: divide by (1 + rate) once for each year you wait. The result is its present value." },
    { term: "Terminal value", def: "One number for what every year after the forecast is worth, as at the end of the last forecast year." },
    { term: "Enterprise value", def: "What the whole business is worth to everyone who funds it, lenders and shareholders together." },
    { term: "Net debt", def: "What the company owes its lenders, less the cash it could repay them with." }
  ],
  checks: [
    { label: "Sales 2026", expr: "100*1.06", expect: 106 },
    { label: "Operating profit 2026", expr: "106*0.25", expect: 26.5 },
    { label: "Operating profit margin 2025 %", expr: "25/100*100", expect: 25 },
    { label: "Cash stuck", expr: "(106-100)*0.15", expect: 0.9 },
    { label: "Tax on operating profit", expr: "26.50*0.25", expect: 6.625 },
    { label: "Cash 2026", expr: "26.50-6.625-0.90", expect: 18.98 },
    { label: "Cash 2027", expr: "18.975*1.06", expect: 20.11 },
    { label: "Cash 2028", expr: "18.975*Math.pow(1.06,2)", expect: 21.32 },
    { label: "Cash 2029", expr: "18.975*Math.pow(1.06,3)", expect: 22.60 },
    { label: "Cash 2030", expr: "18.975*Math.pow(1.06,4)", expect: 23.96 },
    { label: "WACC %", expr: "(300*10.1+50*6)/350", expect: 9.5, tol: 0.05 },
    { label: "C$100 in a year at 10%", expr: "100/1.10", expect: 90.91 },
    { label: "Check forward", expr: "90.91*1.10", expect: 100 },
    { label: "C$100 in two years at 10%", expr: "100/1.10/1.10", expect: 82.64 },
    { label: "Today: 2026", expr: "18.975/1.095", expect: 17.33 },
    { label: "Today: 2027", expr: "18.975*1.06/Math.pow(1.095,2)", expect: 16.77 },
    { label: "Today: 2028", expr: "18.975*Math.pow(1.06,2)/Math.pow(1.095,3)", expect: 16.24 },
    { label: "Today: 2029", expr: "18.975*Math.pow(1.06,3)/Math.pow(1.095,4)", expect: 15.72 },
    { label: "Today: 2030", expr: "18.975*Math.pow(1.06,4)/Math.pow(1.095,5)", expect: 15.22 },
    { label: "Five years today", expr: "18.975/1.095+18.975*1.06/Math.pow(1.095,2)+18.975*Math.pow(1.06,2)/Math.pow(1.095,3)+18.975*Math.pow(1.06,3)/Math.pow(1.095,4)+18.975*Math.pow(1.06,4)/Math.pow(1.095,5)", expect: 81.28 },
    { label: "Cash 2031", expr: "18.975*Math.pow(1.06,4)*1.02", expect: 24.43 },
    { label: "Terminal value, end of 2030", expr: "18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)", expect: 325.80 },
    { label: "Terminal value today", expr: "18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)/Math.pow(1.095,5)", expect: 206.95 },
    { label: "Rounded-input cash 2031", expr: "23.96*1.02", expect: 24.44 },
    { label: "Rounded-input terminal value", expr: "23.96*1.02/0.075", expect: 325.86 },
    { label: "Enterprise value", expr: "81.28+206.95", expect: 288.23 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Equity value", expr: "288.23-10", expect: 278.23 },
    { label: "Value per share", expr: "278.23/20", expect: 13.91 },
    { label: "Against the C$15 price %", expr: "(13.91/15-1)*100", expect: -7, tol: 0.5 },
    { label: "Value per share with options", expr: "278.23/(20+1-10/13.91)", expect: 13.72 },
    { label: "Terminal value share %", expr: "206.95/288.23*100", expect: 72, tol: 0.5 },
    { label: "Short formula at 6% growth", expr: "18.975/(0.095-0.06)", expect: 542, tol: 0.5 },
    { label: "Short formula at 2% growth", expr: "18.975/(0.095-0.02)", expect: 253, tol: 0.5 },
    { label: "Quiz: net debt", expr: "150-30", expect: 120 },
    { label: "Quiz: equity value", expr: "400-(150-30)", expect: 280 },
    { label: "Quiz: cash forgotten", expr: "400-150", expect: 250 }
  ]
});

IBP.q({
  id: "dcf-ufcf",
  topic: "dcf",
  tier: 1,
  order: 410,
  ask: "How do you get from revenue to unlevered free cash flow?",
  alsoAsked: [
    "What goes into free cash flow in a DCF?",
    "Walk me from EBITDA to free cash flow.",
    "How do you get to unlevered free cash flow from net income?"
  ],
  testing: "Whether you know each line, why it is there, and why interest is left out of the cash flow you discount at WACC.",
  prereq: ["dcf-walk", "acct-ebitda", "acct-working-capital", "fnd-ladder"],
  learn: [
    { type: "p", html: "<b>Unlevered free cash flow</b> answers: <b>how much cash could the business hand back to all its funders this year, after paying tax and reinvesting to keep growing, but before paying lenders?</b> It is not profit. Profit has non-cash charges in it and leaves out cash spent on equipment and on stock and unpaid invoices. You build it in seven lines." },
    { type: "steps", title: "Revenue to unlevered free cash flow, and why each line", steps: [
      { title: "1. Revenue → EBITDA", html: "Subtract the costs of running the business (materials, wages, overheads) to get <b>EBITDA</b>: operating profit before depreciation and amortization, roughly the cash the operations produce before tax and reinvestment. Northfield 2026: revenue 106.00 at a 30% margin = 31.80.", lines: ["nf.fc.margin", "nf.fc.rev1", "nf.fc.ebitda1"], hi: ["nf.fc.ebitda1"] },
      { title: "2. EBITDA → EBIT", html: "Subtract <b>D&A</b> (depreciation and amortization: the cost of equipment and licences bought in past years, spread over the years they are used). This gives <b>EBIT</b>, operating profit. We need it only because tax is charged on profit after D&A. EBITDA 31.80 − D&A 5.30 (5% of the 106.00 revenue) = EBIT 26.50.", lines: ["nf.fc.dapct", "nf.fc.rev1", "nf.fc.ebitda1", "nf.fc.da1", "nf.fc.ebit1"], hi: ["nf.fc.da1", "nf.fc.ebit1"] },
      { title: "3. Tax on EBIT → NOPAT", html: "Tax EBIT of 26.50 at 25% as if the company had no debt: 26.50 × 25% = 6.625. What is left is <b>NOPAT</b> (net operating profit after tax): operating profit after the tax the business would pay with no borrowing. 26.50 − 6.625 = 19.875. Interest never appears.", lines: ["nf.fc.rev1", "nf.fc.ebitda1", "nf.fc.da1", "nf.fc.ebit1", "nf.fc.taxebit1", "nf.fc.nopat1", "nf.mk.tax"], hi: ["nf.fc.taxebit1", "nf.fc.nopat1"] },
      { title: "4. Add back D&A", html: "D&A cut profit but no cash left the building this year for it, so put it back: + 5.30.", lines: ["nf.fc.rev1", "nf.fc.ebitda1", "nf.fc.da1", "nf.fc.ebit1", "nf.fc.taxebit1", "nf.fc.nopat1", "nf.fc.daback1"], hi: ["nf.fc.daback1"] },
      { title: "5. Subtract capital spending", html: "<b>Capital spending</b> (capex) is cash paid this year for equipment and other long-lived assets. It is not on the income statement, but the cash is gone: − 5.30.", lines: ["nf.fc.rev1", "nf.fc.ebitda1", "nf.fc.da1", "nf.fc.ebit1", "nf.fc.taxebit1", "nf.fc.nopat1", "nf.fc.daback1", "nf.fc.capex1"], hi: ["nf.fc.capex1"] },
      { title: "6. Subtract the increase in working capital", html: "<b>Working capital</b> is cash tied up in running the business: customers' unpaid invoices and inventory, minus bills the company hasn't paid yet. As sales grow, more cash gets stuck there. Northfield ties up 15% of each extra dollar of revenue: 15% × 6.00 (revenue up from 100 to 106) = 0.90. − 0.90.", lines: ["nf.fc.nwcpct", "nf.fc.rev1", "nf.fc.nopat1", "nf.fc.daback1", "nf.fc.capex1", "nf.fc.nwc1", "nf.is.rev"], hi: ["nf.fc.nwc1"] },
      { title: "7. Result", html: "NOPAT 19.875 + D&A 5.30 − capital spending 5.30 − working capital 0.90 = <b>18.98</b> (18.975 before rounding): the cash Northfield's operations free up for lenders and shareholders together in 2026.", lines: ["nf.fc.nopat1", "nf.fc.daback1", "nf.fc.capex1", "nf.fc.nwc1", "nf.fc.f1"], hi: ["nf.fc.f1"] }
    ] },
    { type: "example", title: "Northfield 2026 (C$ millions)", lines: [
      { label: "Revenue (2025: 100, growing 6%)", math: "100 × 1.06", result: "106.00" },
      { label: "EBITDA (30% margin)", math: "106.00 × 30%", result: "31.80" },
      { label: "− D&A (5% of revenue)", math: "106.00 × 5%", result: "5.30" },
      { label: "= EBIT", math: "31.80 − 5.30", result: "26.50" },
      { label: "− Tax on EBIT", math: "26.50 × 25%", result: "6.625" },
      { label: "= NOPAT", math: "26.50 − 6.625", result: "19.875" },
      { label: "+ D&A back", math: "19.875 + 5.30", result: "25.175" },
      { label: "− Capital spending (5% of revenue)", math: "25.175 − 5.30", result: "19.875" },
      { label: "− Increase in working capital", math: "15% × (106 − 100) = 0.90; 19.875 − 0.90", result: "18.975 ≈ 18.98" }
    ], note: "D&A and capital spending happen to be equal here (both 5% of revenue), so they cancel. In a real model they rarely match: a growing company usually spends more on equipment than it depreciates." },
    { type: "why", title: "Why leave interest out?", html: "Because this cash is valued for <i>everyone</i> who funds the company, lenders included. Interest is the lenders' share of the cash, not a cost of running the business. Their return is already charged once, through the cost of debt inside WACC. Subtract interest here as well and you'd charge for debt twice, undervaluing the business. \"Unlevered\" just means before the effects of debt." },
    { type: "why", title: "Why tax EBIT, when the company really pays less tax because of its interest?", html: "The tax saving from interest is real: Northfield's 4 of interest cuts its tax bill by 1 (25% of 4). But a DCF counts it once, inside WACC, by charging debt at its after-tax cost (6% instead of 8%). Count it in the cash flow too and the same saving would raise the value twice. So the DCF's 2026 tax figure (6.625, 25% of EBIT 26.50) is bigger than the 2026 income statement's (5.625, 25% of 26.50 less the 4 of interest) by exactly that 1.00.", lines: ["nf.is.int", "nf.mk.tax", "nf.mk.rd", "nf.mk.rdat", "nf.fc.ebit1", "nf.fc.taxebit1"], hi: ["nf.is.int", "nf.mk.rdat", "nf.fc.taxebit1"] },
    { type: "why", title: "Why add back D&A only to subtract capital spending?", html: "D&A is old equipment spending spread over time; capital spending is this year's actual cheque. A cash flow wants the cheque, not the spread-out version. You still go through EBIT first because D&A lowers the tax bill, so you need it to get the tax right. Add back D&A but forget capital spending, and you'd be valuing a business that never replaces its machines." },
    { type: "example", title: "The two shortcuts interviewers ask for", lines: [
      { label: "From EBITDA: EBITDA − tax on EBIT − capital spending − working capital increase", math: "31.80 − 6.625 − 5.30 − 0.90", result: "18.975" },
      { label: "From net income: first, 2026 net income (interest 4)", math: "(26.50 − 4) × (1 − 25%)", result: "16.875" },
      { label: "Net income + after-tax interest + D&A − capital spending − working capital increase", math: "16.875 + 4 × 0.75 + 5.30 − 5.30 − 0.90", result: "18.975" }
    ], note: "From net income you must add back interest after tax (4 × 0.75 = 3.00), because net income has already paid the lenders and taken the tax saving.", refs: ["nf.fc.ebit1"] },
    { type: "p", html: "Tax: 25% keeps the arithmetic clean. Canadian combined corporate rates are roughly 26 to 27% (Ontario about 26.5%); interviewers usually accept 25% or whatever rate they give you. Under IFRS 16 (the leasing standard Canadian public companies follow), most lease costs are booked as depreciation and interest, so they sit below EBITDA. Be consistent: either subtract lease payments in the cash flow or treat lease liabilities as debt; exactly one of the two, never neither and never both." },
    { type: "quiz", q: "Working capital rises by 0.90. What does that do to free cash flow?", options: ["Raises it by 0.90", "Lowers it by 0.90", "No effect: it is a balance sheet item"], a: 1, why: "More cash is stuck in unpaid invoices and inventory, so less is free to hand back to funders. An increase is a use of cash." }
  ],
  skeleton: [
    "Revenue → EBITDA → minus D&A → EBIT.",
    "Tax EBIT as if no debt → NOPAT. No interest: the cash is for all funders.",
    "Add back D&A (non-cash), subtract capital spending (real cash).",
    "Subtract the increase in working capital (cash stuck as the business grows).",
    "Northfield 2026: 26.50 × 0.75 = 19.875 + 5.30 − 5.30 − 0.90 = 18.98."
  ],
  say: [
    "Start with revenue, subtract operating costs to get EBITDA, then subtract depreciation and amortization to get EBIT. Tax EBIT as if the company had no debt; that's NOPAT. I leave interest out because unlevered free cash flow is the cash available to everyone, lenders and shareholders, and the tax benefit of debt is already in the after-tax cost of debt in WACC.",
    "Then add back depreciation and amortization, since it isn't cash, subtract capital spending, which is, and subtract the increase in working capital, because a growing business ties up cash in receivables and inventory.",
    "So for a company with 26.5 of EBIT, that's 19.9 after tax, plus 5.3 of D&A, minus 5.3 of capex and 0.9 of working capital: about 19 of free cash flow."
  ],
  followUps: [
    { ask: "Why is the tax in your cash flow higher than on the income statement?", say: "Because I tax EBIT, ignoring the interest deduction. The income statement's tax is lower by the interest times the tax rate. I capture that saving once, through the after-tax cost of debt in WACC, so I don't count it twice." },
    { ask: "How would you get there from net income?", say: "Net income, plus interest after tax, plus D&A and other non-cash charges, minus capital spending, minus the increase in working capital. Skip the interest add-back and also count debt repaid or newly borrowed, and you have levered free cash flow, the cash left for shareholders, which goes with the cost of equity." },
    { ask: "Do you add back stock-based compensation?", say: "Stock-based compensation, paying staff in shares or options, is a non-cash expense, so many models add it back. But it's a real cost to shareholders through dilution, so careful analysts either don't add it back or, if they do, count the extra shares in the share count. I'd say which I'm doing." }
  ],
  traps: [
    "Subtracting interest: that makes it levered cash flow, which doesn't go with WACC.",
    "EBITDA minus capital spending with no tax: forgets the tax the business must pay.",
    "Wrong sign on working capital: an increase lowers cash flow."
  ],
  terms: [
    { term: "Unlevered free cash flow", def: "Cash the operations free up for all funders after tax and reinvestment, before any interest or debt repayment." },
    { term: "NOPAT", def: "Net operating profit after tax: EBIT minus the tax the company would pay if it had no debt." },
    { term: "EBIT", def: "Operating profit: earnings after operating costs and D&A, before interest and tax." },
    { term: "Capital spending (capex)", def: "Cash paid for long-lived assets such as equipment; it hits the cash flow statement, not the income statement." },
    { term: "Working capital", def: "Cash tied up in day-to-day operations: receivables plus inventory minus payables." }
  ],
  checks: [
    { label: "Revenue 2026", expr: "100*1.06", expect: 106 },
    { label: "EBITDA", expr: "106*0.30", expect: 31.8 },
    { label: "D&A", expr: "106*0.05", expect: 5.3 },
    { label: "EBIT", expr: "31.8-5.3", expect: 26.5 },
    { label: "Tax on EBIT", expr: "26.5*0.25", expect: 6.625 },
    { label: "NOPAT", expr: "26.5-6.625", expect: 19.875 },
    { label: "NOPAT plus D&A", expr: "19.875+5.3", expect: 25.175 },
    { label: "After capital spending", expr: "25.175-5.3", expect: 19.875 },
    { label: "Working capital increase", expr: "0.15*(106-100)", expect: 0.9 },
    { label: "UFCF", expr: "19.875-0.9", expect: 18.975 },
    { label: "UFCF rounded", expr: "19.875+5.3-5.3-0.9", expect: 18.98, tol: 0.006 },
    { label: "Interest tax saving", expr: "4*0.25", expect: 1 },
    { label: "Income statement tax", expr: "(26.5-4)*0.25", expect: 5.625 },
    { label: "Tax difference", expr: "6.625-5.625", expect: 1 },
    { label: "From EBITDA", expr: "31.8-6.625-5.3-0.9", expect: 18.975 },
    { label: "Net income 2026", expr: "(26.5-4)*(1-0.25)", expect: 16.875 },
    { label: "After-tax interest", expr: "4*0.75", expect: 3 },
    { label: "From net income", expr: "16.875+4*0.75+5.3-5.3-0.9", expect: 18.975 },
    { label: "Spoken: NOPAT", expr: "26.5*0.75", expect: 19.9, tol: 0.03 },
    { label: "Spoken: about 19", expr: "26.5*0.75+5.3-5.3-0.9", expect: 19, tol: 0.03 }
  ]
});

IBP.q({
  id: "dcf-wacc",
  topic: "dcf",
  tier: 1,
  order: 420,
  ask: "What is WACC and how do you calculate it?",
  alsoAsked: [
    "What discount rate do you use in a DCF, and why?",
    "What are the components of WACC?",
    "Why do you use market values rather than book values for the weights?"
  ],
  testing: "Whether you understand WACC as the return the company's funders demand, can build it with weights, after-tax debt and CAPM, and know why market values are used.",
  prereq: ["dcf-walk", "fnd-risk-return"],
  learn: [
    { type: "p", html: "Start with your own money. You have <b>C$10,000</b>, and you've split it three ways. What return do you expect on all of it together? (The rates below are round numbers for the example, not today's market.)" },
    { type: "example", title: "What your C$10,000 should earn in a year", lines: [
      { label: "Shares: C$5,000. You hope for 9% a year from dividends and a rising price. Nobody promises it, and in a bad year you could lose a big part", math: "5,000 × 9%", result: "C$450" },
      { label: "Bonds: C$3,000. You've lent this money, and the borrower has promised 5% interest", math: "3,000 × 5%", result: "C$150" },
      { label: "Savings account: C$2,000. The bank pays 2%, with almost no risk", math: "2,000 × 2%", result: "C$40" },
      { label: "All of it together", math: "450 + 150 + 40", result: "C$640" },
      { label: "As a share of your C$10,000", math: "640 ÷ 10,000", result: "6.4%" }
    ], note: "Notice that 6.4% is not the plain average of 9, 5 and 2, which is 5.3%. Half your money is in shares, so the 9% counts for half. That is a <b>weighted average</b>: each rate counts for as much as the money behind it. 50% × 9% + 30% × 5% + 20% × 2% = 6.4%." },
    { type: "why", title: "Why not put it all in shares and earn 9%?", html: "Because the extra return is payment for extra risk. Shares might fall 20% or 30% in a single year, just when you need the money for rent. So you spread it. <b>Higher possible return, higher risk. Lower risk, lower return.</b> Hold on to that, because it decides every number on this page." },

    { type: "p", html: "<b>Now stand on the other side.</b> You expect your C$450 and your C$150 from the companies you handed your money to. What is a <b>return</b> to you is a <b>cost</b> to them. It's one number seen from two sides. A company also has a mix, but of people it took money from. The two main groups are <b>shareholders</b>, who own a piece of it, and <b>lenders</b>, who are owed interest and their money back. Take the return each group wants, average them by how much money each group has in, and you have the company's <b>weighted average cost of capital</b>, or <b>WACC</b>. \"Capital\" just means the money that funds it." },

    { type: "p", html: "<b>Step 1. Who funds Northfield, and with how much?</b> Its lenders have <b>50</b> in (C$ millions), the amount it still owes them. Its shareholders own 20 million shares, which sell for C$15 each today, so their stake is worth 20 × 15 = <b>300</b>. Together that's 350.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.eqv", "nf.mk.debt"], hi: ["nf.mk.eqv", "nf.mk.debt"] },

    { type: "p", html: "<b>Step 2. What do the lenders want?</b> 8% a year. That's the rate in the loan agreement, and we'll assume a new loan today would also cost 8%, because the <b>cost of debt</b> is what it would cost to borrow <b>now</b>. So the lenders get 50 × 8% = 4 a year. But the loan doesn't really cost Northfield 4. Interest is taken off profit <b>before</b> tax is worked out, so it makes the tax bill smaller. Look at 2025 with and without the loan.", lines: ["nf.mk.debt", "nf.mk.rd", "nf.is.int"], hi: ["nf.is.int"] },
    { type: "table", caption: "What the loan really costs: Northfield, 2025 (C$ millions)", head: ["", "No loan", "With the loan"], rows: [
      ["Operating profit", "25.00", "25.00"],
      ["Interest", "0", "−4.00"],
      ["Profit that gets taxed", "25.00", "21.00"],
      ["Tax at 25%", "−6.25", "−5.25"],
      ["<b>Left for shareholders</b>", "<b>18.75</b>", "<b>15.75</b>"]
    ], note: "Shareholders are worse off by 18.75 − 15.75 = 3, not 4. The other 1 came off the tax bill." },
    { type: "p", html: "So the loan costs 3 on 50, which is 3 ÷ 50 = <span class=\"num\">6.0%</span>. The shortcut is <b>interest rate × (1 − tax rate)</b>: 8% × (1 − 25%) = 6.0%. This is the <b>after-tax cost of debt</b>. In a DCF, this is the only place that tax saving is counted, which is why the forecast cash ignores interest.", lines: ["nf.mk.tax", "nf.mk.rd", "nf.mk.rdat", "nf.mk.intat"], hi: ["nf.mk.rdat"] },

    { type: "p", html: "<b>Step 3. What do the shareholders want?</b> <b>10.1%</b> a year. No contract says so; it has to be estimated. The next lesson builds it: 3.5% they could earn on safe government bonds, plus 6.6% extra for the risk of holding Northfield's shares. They want more than the lenders because they're paid last and promised nothing. This is the <b>cost of equity</b>. On 300, it's 300 × 10.1% = 30.3 a year. No tax saving here, because payments to shareholders come out of profit after tax.", lines: ["nf.mk.rf", "nf.mk.re", "nf.mk.eqv"], hi: ["nf.mk.re"] },

    { type: "p", html: "<b>Step 4. Put them together</b>, exactly as you did with your C$10,000." },
    { type: "example", title: "Northfield's WACC (C$ millions)", lines: [
      { label: "What shareholders want in a year, on their 300", math: "300 × 10.1%", result: "30.3" },
      { label: "What the lenders' 50 costs in a year, after tax", math: "50 × 6.0%", result: "3.0" },
      { label: "Together", math: "30.3 + 3.0", result: "33.3" },
      { label: "All the money in Northfield", math: "300 + 50", result: "350" },
      { label: "WACC", math: "33.3 ÷ 350", result: "9.51%" }
    ], note: "The same thing in percentages: shareholders are 300 ÷ 350 = 85.7% of the money and lenders are 14.3%, so 85.7% × 10.1% + 14.3% × 6.0% = 9.51%." },
    { type: "bars", caption: "Who puts the money in, and what it costs", rows: [
      { label: "Money in: 350", parts: [{ name: "Shareholders", value: 85.7, show: "85.7%" }, { name: "Lenders", value: 14.3, show: "14.3%" }] },
      { label: "Cost a year: 33.3", parts: [{ name: "Shareholders", value: 91, show: "91.0%" }, { name: "Lenders", value: 9, show: "9.0%" }] }
    ], note: "Shareholders' money is the expensive kind: 85.7% of the money, but 91% of the cost." },
    { type: "p", html: "As a formula, in words: <b>WACC = shareholders' share of the money × cost of equity + lenders' share × cost of debt × (1 − tax rate)</b>. If a company has <b>preferred shares</b> (shares paid a fixed dividend before ordinary shareholders get anything), they get their own share and their own cost, with no tax saving." },

    { type: "why", title: "Why is 10.1% a cost, when shareholders never send a bill?", html: "True, Northfield will never get an invoice for 30.3. So sit in a shareholder's chair. They could sell today and buy shares in other companies about as risky, where they'd expect 10.1%. That's their <b>opportunity cost</b>, and Northfield has to match it.<br><br>Suppose it doesn't. It takes C$100 of shareholders' money and buys a machine that earns C$6 a year, forever. What will people who want 10.1% pay for C$6 a year? Cash ÷ rate: 6 ÷ 10.1% = <span class=\"num\">C$59.41</span>. So C$100 went in, and something worth C$59.41 came out. The missing C$40.59 is the bill. It arrives as a lower share price.", lines: ["nf.mk.re"] },
    { type: "p", html: "<b>Another way to see it.</b> Say you put C$1,000 into Northfield in the same mix: C$857.14 in its shares and C$142.86 in its debt. You'd expect 857.14 × 10.1% = C$86.57 from the shares and 142.86 × 8% = C$11.43 from the debt. That's C$98 a year, or 9.8%. Not every year, because some years the shares will fall, but on average over a long time. Northfield's own cost is a little lower, 9.51%, only because the smaller tax bill covers part of the interest.", lines: ["nf.mk.rd", "nf.mk.re", "nf.mk.we", "nf.mk.wd", "nf.mk.wacc"], hi: ["nf.mk.wacc"] },
    { type: "why", title: "Why use the C$15 share price, and not the equity on the balance sheet?", html: "Because people judge their return on what their stake is worth <b>today</b>. That's what they could sell it for and move elsewhere. The balance sheet says equity is <b>82</b>, but that only counts what shareholders paid in over the years plus profits the company kept. Use 82, and shareholders look like only 82 ÷ 132 = 62% of the money. Cheap debt then counts for too much, WACC drops to about 8.5%, and the company looks worth more than it is. For debt, what's owed and what it's worth today are usually close, so most people just use the amount owed.", lines: ["nf.bs.debt", "nf.bs.eq", "nf.mk.eqv", "nf.mk.wacc"], hi: ["nf.bs.eq", "nf.mk.eqv"] },
    { type: "p", html: "<b>What do you do with 9.51%?</b> In a DCF it's the <b>discount rate</b>, because the cash you forecast belongs to lenders and shareholders together. Inside a company it's the bar a project has to clear: earn less than that, and the funders would have done better elsewhere. But don't argue over 9.51% against 9.4%. The 10.1% is an estimate, so WACC is an estimate too. Bankers round it (we use 9.5%) and show a range, such as 8.5% to 10.5%.", lines: ["nf.mk.wacc", "nf.fc.wacc"], hi: ["nf.fc.wacc"] },
    { type: "tool", id: "wacc", caption: "Change beta, the debt mix or the tax rate and watch WACC respond." },
    { type: "quiz", q: ["A company's shares are worth C$600 million, and shareholders want 12%.", "It also has C$400 million of debt at 5% interest. The tax rate is 25%.", "What is its WACC?"], options: ["9.2%", "8.7%", "8.5%"], a: 1, why: "Shareholders: 600 × 12% = 72. Debt after tax: 400 × 5% × (1 − 25%) = 15. Together 87 on 1,000, a weighted average cost of 8.7%. 9.2% uses the full 5% and forgets that interest cuts the tax bill. 8.5% is the plain average of 12 and 5, which treats the two groups as if they had put in the same amount.", noStrip: "The quiz uses its own made-up company, not Northfield" }
  ],
  skeleton: [
    "WACC = the blended return a company's shareholders and lenders want, so it's what the company's money costs.",
    "Weights at market value: share price × shares, and debt.",
    "Cost of debt after tax: rate × (1 − tax), because interest cuts the tax bill.",
    "Cost of equity from CAPM: safe rate + beta × extra for shares. No bill, but an opportunity cost.",
    "Northfield: (300 × 10.1% + 50 × 6.0%) ÷ 350 = 9.5%. Use a range."
  ],
  say: [
    "WACC is the weighted average cost of capital: the blended return a company's shareholders and lenders want for their money. What's a return to them is a cost to the company, so it's the rate we discount unlevered free cash flow at.",
    "You take each group's share of the total funding, at market value, and multiply it by its cost. For debt, that's the rate the company would pay to borrow today, less the tax it saves on the interest, so 8% becomes 6% at a 25% tax rate. For equity, it's usually estimated with CAPM: the risk-free rate, plus beta times the equity risk premium.",
    "For example, 300 of equity at 10.1% and 50 of debt at 6% after tax costs 33.3 a year on 350, so WACC is about 9.5%. It's an estimate, so I'd show a range."
  ],
  followUps: [
    { ask: "Which is cheaper, debt or equity?", say: "Debt. Lenders are paid first, often have security, and interest is tax-deductible. Shareholders come last with nothing promised, so they want more. Past a point, though, more debt makes the company riskier and pushes up the cost of both." },
    { ask: "What do you use for a private company with no share price?", say: "Similar listed companies: take their betas, strip out their debt, add back debt at a mix that suits our company, and use a similar mix for the weights. I'd usually add something for small size and for shares that are hard to sell." },
    { ask: "Where do you find the cost of debt?", say: "The quickest way is interest expense divided by average debt. Better is the yield on the company's bonds today, or the government bond yield plus the extra that lenders charge companies with that credit rating." }
  ],
  traps: [
    "Using the interest rate before tax. Interest cuts the tax bill, so 8% costs 6%.",
    "Weighting by the equity on the balance sheet. It makes equity look small and WACC too low.",
    "Saying equity is cheaper because there's no interest to pay. Shareholders want the highest return of all."
  ],
  terms: [
    { term: "WACC", def: "Weighted average cost of capital: the yearly return a company's shareholders and lenders want, averaged by how much money each has in at today's value." },
    { term: "Weighted average", def: "An average where each number counts for as much as the money (or size) behind it, instead of all counting the same." },
    { term: "Cost of debt", def: "The interest rate the company would pay to borrow today. After tax it's rate × (1 − tax rate), because interest cuts the tax bill." },
    { term: "Cost of equity", def: "The yearly return shareholders want for holding the shares. It's an opportunity cost, not a bill, so it has to be estimated." },
    { term: "Market value", def: "What a stake is worth today. For equity it's share price × shares; for debt it's usually close to the amount owed." }
  ],
  checks: [
    { label: "Shares earn", expr: "5000*0.09", expect: 450 },
    { label: "Bonds earn", expr: "3000*0.05", expect: 150 },
    { label: "Savings earn", expr: "2000*0.02", expect: 40 },
    { label: "Together", expr: "450+150+40", expect: 640 },
    { label: "Overall %", expr: "640/10000*100", expect: 6.4 },
    { label: "Plain average %", expr: "(9+5+2)/3", expect: 5.3, tol: 0.05 },
    { label: "Weighted average %", expr: "0.5*9+0.3*5+0.2*2", expect: 6.4 },
    { label: "Equity value", expr: "20*15", expect: 300 },
    { label: "Total funding", expr: "300+50", expect: 350 },
    { label: "Interest", expr: "50*0.08", expect: 4 },
    { label: "Tax, no loan", expr: "25*0.25", expect: 6.25 },
    { label: "Left, no loan", expr: "25-6.25", expect: 18.75 },
    { label: "Taxed profit, with loan", expr: "25-4", expect: 21 },
    { label: "Tax, with loan", expr: "21*0.25", expect: 5.25 },
    { label: "Left, with loan", expr: "21-5.25", expect: 15.75 },
    { label: "Real cost of the loan", expr: "18.75-15.75", expect: 3 },
    { label: "Tax saved", expr: "6.25-5.25", expect: 1 },
    { label: "After-tax cost %", expr: "3/50*100", expect: 6 },
    { label: "After-tax cost, shortcut %", expr: "8*(1-0.25)", expect: 6 },
    { label: "Extra for risk %", expr: "1.2*5.5", expect: 6.6 },
    { label: "Cost of equity %", expr: "3.5+6.6", expect: 10.1 },
    { label: "Shareholders want", expr: "300*0.101", expect: 30.3 },
    { label: "Debt costs", expr: "50*0.06", expect: 3 },
    { label: "Both", expr: "30.3+3", expect: 33.3 },
    { label: "WACC %", expr: "33.3/350*100", expect: 9.51 },
    { label: "Equity weight %", expr: "300/350*100", expect: 85.7, tol: 0.05 },
    { label: "Debt weight %", expr: "50/350*100", expect: 14.3, tol: 0.05 },
    { label: "WACC from rounded weights %", expr: "0.857*10.1+0.143*6", expect: 9.51 },
    { label: "Shareholders' part of the cost %", expr: "30.3/33.3*100", expect: 91, tol: 0.05 },
    { label: "Lenders' part of the cost %", expr: "3/33.3*100", expect: 9, tol: 0.05 },
    { label: "C$6 a year at 10.1%", expr: "6/0.101", expect: 59.41 },
    { label: "The missing part", expr: "100-59.41", expect: 40.59 },
    { label: "C$1,000: in shares", expr: "1000*300/350", expect: 857.14 },
    { label: "C$1,000: in debt", expr: "1000*50/350", expect: 142.86 },
    { label: "From the shares", expr: "857.14*0.101", expect: 86.57 },
    { label: "From the debt", expr: "142.86*0.08", expect: 11.43 },
    { label: "Together", expr: "86.57+11.43", expect: 98 },
    { label: "As a return %", expr: "98/1000*100", expect: 9.8 },
    { label: "Book equity weight %", expr: "82/(82+50)*100", expect: 62, tol: 0.2 },
    { label: "Book equity plus debt", expr: "82+50", expect: 132 },
    { label: "WACC on book weights %", expr: "82/132*10.1+50/132*6", expect: 8.5, tol: 0.05 },
    { label: "Quiz: shareholders", expr: "600*0.12", expect: 72 },
    { label: "Quiz: debt", expr: "400*0.05*(1-0.25)", expect: 15 },
    { label: "Quiz: WACC %", expr: "(72+15)/1000*100", expect: 8.7 },
    { label: "Quiz: tax forgotten %", expr: "(72+400*0.05)/1000*100", expect: 9.2 },
    { label: "Quiz: plain average %", expr: "(12+5)/2", expect: 8.5 }
  ]
});

IBP.q({
  id: "dcf-cost-of-equity",
  topic: "dcf",
  tier: 1,
  order: 430,
  ask: "How do you calculate the cost of equity? What is beta?",
  alsoAsked: [
    "Walk me through the CAPM.",
    "What does a beta of 1.2 mean?",
    "Which has the higher beta, a utility or a software company?"
  ],
  testing: "Whether you can build the CAPM from the idea of a reward for risk, explain beta in plain words, and say where each input comes from.",
  prereq: ["dcf-wacc", "fnd-risk-return"],
  learn: [
    { type: "p", html: "You have C$1,000 to invest for a year, and someone suggests shares in <b>Northfield</b>. What return would you need to expect before you said yes? That number is Northfield's <b>cost of equity</b>. It's a return to you and a cost to the company, the same number seen from two sides." },
    { type: "p", html: "With a loan, you'd read the rate in the contract. Shareholders have no contract, and nobody promises them anything. Their return comes from dividends and from the share price going up, if it does. So you have to build the number yourself, by asking three questions in order. We'll finish with the formula, but each piece is an ordinary idea first." },

    { type: "p", html: "<b>Question 1. What could I earn without taking any real risk?</b> You could lend your C$1,000 to the government by buying one of its bonds. Say that pays <b>3.5%</b> a year (a round number for this example). That's C$35, and you're as sure as you can be of getting it. This is the <b>risk-free rate</b>. It pays you just for waiting. Nobody would hold Northfield's shares for less than this, so it's the floor.<br><br>In real life you look it up: for a Canadian company, the yearly return on a 10-year Government of Canada bond. Use the government whose currency the company's cash comes in.", lines: ["nf.mk.rf"], hi: ["nf.mk.rf"] },
    { type: "p", html: "<b>Question 2. How much more would I want for owning shares at all?</b> Forget Northfield for a moment. Suppose you bought a tiny piece of every company on the stock market. Some years that rises 20%, some years it falls 20%, so you'd want more than 3.5%. Say investors expect the whole market to return <b>9.0%</b> a year over the long run (again, a number for this example). The extra is 9.0% − 3.5% = <b>5.5%</b>. This is the <b>equity risk premium</b>: what you're paid for leaving safe bonds and owning shares in general.<br><br>Nobody knows the true figure. People estimate it from long stretches of history or from forecasts, and for developed markets most land around 4% to 6%. In practice you look up a published estimate and say which one you used.", lines: ["nf.mk.rf", "nf.mk.erp"], hi: ["nf.mk.erp"] },
    { type: "p", html: "<b>Question 3. Is this share jumpier or calmer than the market?</b> Now come back to Northfield. When the whole market goes up 10%, its shares tend to go up about 12%. When the market falls 10%, they tend to fall about 12%. So its moves are 1.2 times the market's. That 1.2 is its <b>beta</b>. And if you're taking 1.2 times the market's risk, you want 1.2 times the market's extra: 1.2 × 5.5% = <b>6.6%</b>.", lines: ["nf.mk.beta", "nf.mk.erp"], hi: ["nf.mk.beta"] },
    { type: "table", caption: "What different betas mean", head: ["Beta", "Market +10%", "Market −10%", "Return you'd want"], rows: [
      ["0.6, a calm share", "about +6%", "about −6%", "3.5% + 3.3% = 6.8%"],
      ["1.0, moves with the market", "about +10%", "about −10%", "3.5% + 5.5% = 9.0%"],
      ["<b>1.2, Northfield</b>", "<b>about +12%</b>", "<b>about −12%</b>", "<b>3.5% + 6.6% = 10.1%</b>"],
      ["2.0, a jumpy share", "about +20%", "about −20%", "3.5% + 11.0% = 14.5%"]
    ], note: "The extra is always beta × 5.5%. A power company sits near the top of this table, because people pay their electricity bill in good years and bad. A young software company sits near the bottom." },

    { type: "p", html: "<b>Now add the pieces up</b>, on your C$1,000." },
    { type: "example", title: "What you'd want from Northfield's shares", lines: [
      { label: "For waiting: what a safe government bond pays", math: "1,000 × 3.5%", result: "C$35" },
      { label: "For the risk: the market's extra, 5.5%, times Northfield's 1.2", math: "1,000 × 1.2 × 5.5%", result: "C$66" },
      { label: "Together", math: "35 + 66", result: "C$101" },
      { label: "As a yearly return: Northfield's cost of equity", math: "101 ÷ 1,000", result: "10.1%" }
    ] },
    { type: "p", html: "In words: <b>cost of equity = risk-free rate + beta × equity risk premium</b>. For Northfield, 3.5% + 1.2 × 5.5% = 10.1%. This formula has a name, the <b>capital asset pricing model</b>, or <b>CAPM</b> (say \"cap-M\"). All it says is: pay me for waiting, then pay me for the risk.", lines: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp", "nf.mk.re"], hi: ["nf.mk.re"] },
    { type: "p", html: "<b>Another way to see it.</b> Lenders think the same way. Northfield's lenders charge 8%, which is the same safe 3.5% plus 4.5% extra for the chance that Northfield can't pay them back. Shareholders start from the same 3.5% and add 6.6%. Their extra is bigger because they're paid after the lenders, and nobody promised them anything.", lines: ["nf.mk.rd", "nf.mk.rf", "nf.mk.re"], hi: ["nf.mk.rd", "nf.mk.re"] },

    { type: "why", title: "Why does beta multiply only the 5.5%, and not the whole 9.0%?", html: "Because the 9.0% has two parts, and only one of them is for risk. The first 3.5% pays you for waiting, and a jumpy share doesn't make you wait any longer than a calm one. Only the 5.5% is pay for risk, so that's the only part that grows when the risk does. Multiply the whole thing and you'd get 1.2 × 9.0% = 10.8%, or 3.5% + 1.2 × 9.0% = 14.3%. Both are common slips.", lines: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp"], hi: ["nf.mk.erp"] },
    { type: "why", title: "Why does beta count only moves with the market, and not every jump in the share?", html: "Because you can get rid of the rest almost for free. Suppose Northfield loses a big customer and its shares drop. If you also own forty other companies, one of them probably had a lucky break the same week, and the two roughly cancel. Since anyone can do that, nobody pays you extra for that kind of risk. What you can't get rid of is the risk that hits every company at once, such as a recession. Beta measures that part." },
    { type: "why", title: "Why does a riskier share have to offer a higher return?", html: "Because buyers have a choice. Take a share expected to pay C$10 a year, forever. If its beta is 1.0, buyers want 9.0% and pay 10 ÷ 9.0% = <span class=\"num\">C$111.11</span>. If its beta is 1.2, they want 10.1%, so they pay only 10 ÷ 10.1% = <span class=\"num\">C$99.01</span>. Same cash, more risk, lower price. The lower price is how the higher return gets paid. This is also why a higher cost of equity makes a company worth less in a DCF.", lines: ["nf.mk.beta", "nf.mk.re"] },

    { type: "p", html: "<b>Where does the 1.2 come from?</b> For a listed company, you look it up on a finance website. Behind it, someone lined up the share's past moves against the market's, for example every month for five years, and measured how far the share usually went for each 1% the market moved. That beta has two risks mixed together: how risky the <b>business</b> is, and how much <b>debt</b> it carries, since shareholders are paid after the lenders. That's why it's called <b>levered beta</b> (\"levered\" means with debt).<br><br>If the company isn't listed, or its own figure looks odd, use the betas of similar companies and adjust them for debt. That adjustment has its own lesson. For a small company, many bankers also add a <b>size premium</b>, a bit more return because small companies have been riskier and their shares are harder to sell." },
    { type: "p", html: "<b>How sure are we of 10.1%?</b> Not very. Use an equity risk premium of 5% and you get 3.5% + 1.2 × 5% = 9.5%. Use 6% and you get 10.7%. So the honest answer is a range, somewhere around 9.5% to 10.7%, and there's no point arguing over the second decimal.", lines: ["nf.mk.rf", "nf.mk.beta", "nf.mk.re"], hi: ["nf.mk.re"] },
    { type: "tool", id: "wacc", caption: "Slide beta and the equity risk premium and watch the cost of equity and WACC move." },
    { type: "quiz", q: ["Safe government bonds pay 4%. Investors expect the whole stock market to return 9%.", "A company's beta is 1.5.", "What is its cost of equity?"], options: ["13.5%", "17.5%", "11.5%"], a: 2, why: "The equity risk premium is the market's extra: 9% − 4% = 5%. Beta makes it 1.5 × 5% = 7.5%, and 4% + 7.5% = 11.5%. 13.5% is 1.5 × 9%, which multiplies the part you get just for waiting as well. 17.5% is 4% + 1.5 × 9%, which pays you the safe 4% once on its own and again inside the 9%.", noStrip: "The quiz uses its own made-up company, not Northfield" }
  ],
  skeleton: [
    "Cost of equity = the return shareholders want. No contract, so you estimate it, usually with CAPM.",
    "Pay for waiting: the risk-free rate (government bond, same currency as the cash).",
    "Pay for risk: beta × equity risk premium (what shares in general pay above safe bonds).",
    "Beta = how far the share moves when the market moves. 1.2: market 10%, share about 12%.",
    "Northfield: 3.5% + 1.2 × 5.5% = 10.1%. Give a range."
  ],
  say: [
    "The cost of equity is the return shareholders need for holding the shares. There's no contract to read it from, so you estimate it, usually with CAPM: the risk-free rate, plus beta times the equity risk premium.",
    "The risk-free rate is what a safe government bond pays, so for a Canadian company, the 10-year Government of Canada yield. The equity risk premium is the extra that investors expect for owning the stock market instead of bonds, usually around 5%. Beta is how much this share moves compared with the market. With a beta of 1.2, if the market falls 10%, the share tends to fall about 12%.",
    "So with 3.5%, a beta of 1.2 and a 5.5% premium, it's 10.1%. The inputs are estimates, so I'd quote a range, and for a small company I'd consider a size premium."
  ],
  followUps: [
    { ask: "Which has the higher beta, a utility or a software company?", say: "The software company. Its sales swing much more with the economy, while people keep paying their power bills in a recession, so a utility's beta is usually well below 1." },
    { ask: "What happens to the cost of equity if the company borrows more?", say: "It goes up. Shareholders are paid after the lenders, so more debt makes their part riskier and raises beta. That's why you take the debt out of other companies' betas and put your own company's back in." },
    { ask: "Can beta be negative?", say: "In principle, for something that tends to rise when the market falls, like gold at times. It's rare for an operating company, and you wouldn't use one for a company like that." }
  ],
  traps: [
    "Multiplying beta by the market's whole return (9%) instead of by the extra over the risk-free rate (5.5%).",
    "Using a US government bond for cash in Canadian dollars. Match the currency.",
    "Describing beta as how much the share jumps around in total. It measures only the moves that go with the market."
  ],
  terms: [
    { term: "CAPM", def: "Capital asset pricing model: the return a share must offer = risk-free rate + beta × equity risk premium. Pay for waiting, plus pay for risk." },
    { term: "Risk-free rate", def: "What you earn by lending to the government, in the same currency as the company's cash. The return for waiting, with almost no risk." },
    { term: "Equity risk premium", def: "The extra yearly return investors expect for owning the stock market as a whole instead of safe government bonds." },
    { term: "Beta", def: "How far a share tends to move when the whole market moves. 1.2 means about 12% when the market moves 10%." },
    { term: "Size premium", def: "Extra return added for small companies, which historically have been riskier and harder to sell than large ones." }
  ],
  checks: [
    { label: "Safe bond on C$1,000", expr: "1000*0.035", expect: 35 },
    { label: "Equity risk premium %", expr: "9.0-3.5", expect: 5.5 },
    { label: "Beta 1.2, market moves 10%", expr: "1.2*10", expect: 12 },
    { label: "Extra for Northfield %", expr: "1.2*5.5", expect: 6.6 },
    { label: "Beta 0.6, market moves 10%", expr: "0.6*10", expect: 6 },
    { label: "Beta 0.6, extra %", expr: "0.6*5.5", expect: 3.3 },
    { label: "Beta 0.6, return %", expr: "3.5+3.3", expect: 6.8 },
    { label: "Beta 1.0, return %", expr: "3.5+5.5", expect: 9 },
    { label: "Beta 1.2, return %", expr: "3.5+1.2*5.5", expect: 10.1 },
    { label: "Beta 2.0, market moves 10%", expr: "2*10", expect: 20 },
    { label: "Beta 2.0, extra %", expr: "2*5.5", expect: 11 },
    { label: "Beta 2.0, return %", expr: "3.5+11", expect: 14.5 },
    { label: "Risk part on C$1,000", expr: "1000*1.2*0.055", expect: 66 },
    { label: "Together on C$1,000", expr: "35+66", expect: 101 },
    { label: "As a return %", expr: "101/1000*100", expect: 10.1 },
    { label: "Lenders' extra %", expr: "8-3.5", expect: 4.5 },
    { label: "Slip: beta on the whole return %", expr: "1.2*9", expect: 10.8 },
    { label: "Slip: plus the safe rate %", expr: "3.5+1.2*9", expect: 14.3 },
    { label: "Price at 9.0%", expr: "10/0.09", expect: 111.11 },
    { label: "Price at 10.1%", expr: "10/0.101", expect: 99.01 },
    { label: "Premium of 5% %", expr: "3.5+1.2*5", expect: 9.5 },
    { label: "Premium of 6% %", expr: "3.5+1.2*6", expect: 10.7 },
    { label: "Quiz: premium %", expr: "9-4", expect: 5 },
    { label: "Quiz: extra %", expr: "1.5*5", expect: 7.5 },
    { label: "Quiz: cost of equity %", expr: "4+1.5*(9-4)", expect: 11.5 },
    { label: "Quiz: beta on the whole return %", expr: "1.5*9", expect: 13.5 },
    { label: "Quiz: safe rate counted twice %", expr: "4+1.5*9", expect: 17.5 }
  ]
});

IBP.q({
  id: "dcf-terminal",
  topic: "dcf",
  tier: 1,
  order: 440,
  ask: "How do you calculate terminal value?",
  alsoAsked: [
    "What are the two ways to calculate terminal value, and which do you prefer?",
    "How do you pick the long-term growth rate?",
    "How would you sanity-check a terminal value?"
  ],
  testing: "Whether you know both methods, can do the growth formula with numbers, know why growth must stay low, and can cross-check one method with the other.",
  prereq: ["dcf-forever", "dcf-walk"],
  learn: [
    { type: "p", html: "We've forecast Northfield's cash one year at a time, from 2026 to 2030. It won't close its doors on 31 December 2030. It should go on making cash for decades, but no one can forecast 2047 line by line. So stand at the end of 2030 and ask: <b>if I sold the whole business on that day, what would every year still to come be worth?</b> That one number is the <b>terminal value</b>. (\"Terminal\" is just the name for the period after the forecast.)" },
    { type: "p", html: "There are two ways to answer. <b>Method 1:</b> work out what cash that goes on forever is worth. <b>Method 2:</b> look at what buyers pay for similar companies. A careful banker does one and checks it with the other." },

    { type: "p", html: "<b>Method 1: cash that goes on forever.</b> You already have the formula: <b>next year's cash ÷ (discount rate − growth rate)</b>. A quick reminder of why it works. Put C$125 in a deposit at 10%. It earns C$12.50. Pay yourself C$10 and leave C$2.50 in, which makes the deposit 2% bigger, so next year it can pay you 2% more. It never runs out. So C$10 next year, growing 2% a year, is worth 10 ÷ (10% − 2%) = <span class=\"num\">C$125</span>. That's a <b>growing perpetuity</b>.", noStrip: "A C$10 example of its own, not Northfield's figures" },
    { type: "why", title: "Why can we use that formula now, and not back in 2026?", html: "Because it needs one growth rate and one discount rate that never change. From 2026 to 2030 Northfield is still growing 6% a year, which can't last. By the end of 2030 we assume it has settled into a slow, steady pace. The cash itself keeps rising every year. It's the <b>rates</b> that have to stay put." },

    { type: "p", html: "<b>Step 1. Find next year's cash.</b> Standing at the end of 2030, \"next year\" is 2031. Our forecast says 2030's cash is 23.96 (C$ millions). We assume 2% growth from then on, so 2031's cash is 23.96 × 1.02 = <span class=\"num\">24.43</span>.", lines: ["nf.fc.f5", "nf.fc.tg"], hi: ["nf.fc.f5"] },
    { type: "why", title: "Why grow it one more year?", html: "Because 2030's cash has already been counted. It's in the forecast. A buyer who takes over at the end of 2030 doesn't get it; the first cash they see is 2031's. The formula always starts with the cash that arrives one year after the day you're standing on." },
    { type: "p", html: "<b>Step 2. Use the formula.</b> Northfield's discount rate is its <b>WACC</b> of 9.5%, the blended return its lenders and shareholders want. So 24.43 ÷ (9.5% − 2%) = 24.43 ÷ 0.075 = <span class=\"num\">325.80</span>. That's what a buyer would pay at the end of 2030.", lines: ["nf.fc.wacc", "nf.fc.tg", "nf.fc.tv"], hi: ["nf.fc.tv"] },
    { type: "p", html: "<b>Step 3. Bring it back to today.</b> 325.80 is money at the end of 2030, five years away, and money later is worth less than money now. So divide by 1.095 once for each year, five times in all. 1.095 multiplied by itself five times (1.095⁵) is 1.5742, so 325.80 ÷ 1.5742 = <span class=\"num\">206.95</span>. That's the terminal value's <b>present value</b>, the part that goes into today's price. Forgetting this step is one of the most common mistakes.", lines: ["nf.fc.wacc", "nf.fc.tv", "nf.fc.pvtv"], hi: ["nf.fc.pvtv"] },
    { type: "p", html: "If you retype these rounded figures you'll land a few cents off: 24.44, 325.86 and 206.96. The model keeps more decimals than it shows." },

    { type: "p", html: "<b>Where does the 2% come from?</b> It's our guess, and it has to be a modest one. Watch what happens to the same company when only that guess changes." },
    { type: "table", caption: "One company, five guesses about growth forever", head: ["Growth", "2031 cash", "Divide by", "Worth, end of 2030"], rows: [
      ["0%", "23.96", "9.5%", "252.16"],
      ["2%", "24.43", "7.5%", "325.80"],
      ["3%", "24.67", "6.5%", "379.60"],
      ["6%", "25.39", "3.5%", "725.51"],
      ["9.5%", "26.23", "0%", "no answer"]
    ], note: "C$ millions. The cash barely changes from row to row. It's the \"divide by\" column that does the damage." },
    { type: "why", title: "Why must growth forever be so low?", html: "Because forever is a very long time. No economy grows 6% a year forever; even the fastest ones slow down. A company that kept growing faster than its economy would end up bigger than the economy it sells to. So keep it below long-run economic growth. For a Canadian company that usually means around 2% to 3%. The Bank of Canada aims for prices to rise 2% a year, and the economy, counting those price rises, has grown perhaps 3% to 4% a year over the long run. And it must always be below WACC, or the formula breaks, as the last row shows.", lines: ["nf.fc.wacc", "nf.fc.tg"] },

    { type: "p", html: "<b>Method 2: ask what buyers pay.</b> Forget the formula. Suppose we sold Northfield at the end of 2030 for the kind of price similar companies sell for. Buyers usually talk about price as a <b>multiple</b> of <b>EBITDA</b>, which is profit before interest, tax, and the yearly charge for wear on equipment and other long-lived assets. We forecast that 2030 EBITDA will be 40.15: sales of 133.82 (100 in 2025, growing 6% a year for five years), of which Northfield keeps 30%. Say similar companies sell for 10 times EBITDA. Then the terminal value is 40.15 × 10 = <span class=\"num\">401.5</span>. This is the <b>exit multiple method</b>, and it still has to be brought back to today: 401.5 ÷ 1.5742, or about <span class=\"num\">255</span>.", lines: ["nf.fc.margin", "nf.fc.ebitda5"], hi: ["nf.fc.ebitda5"] },
    { type: "why", title: "Why does a multiple work, if it ignores the cash forecast?", html: "It doesn't really ignore it. A multiple is the formula in shorthand. At a 9.5% rate and 2% growth, a company is worth 1 ÷ (9.5% − 2%) = <span class=\"num\">13.3 times</span> its yearly cash. Northfield turns about 60% of its EBITDA into that cash, and 60% of 13.3 is about <span class=\"num\">8 times</span> EBITDA. So when buyers pay 10 times, they've already made a guess about risk and growth. They just haven't said it out loud.", lines: ["nf.fc.wacc", "nf.fc.tg", "nf.fc.f5", "nf.fc.ebitda5"], hi: ["nf.fc.f5", "nf.fc.ebitda5"] },

    { type: "p", html: "<b>Now check one against the other.</b> The question is always: <i>have I assumed something silly without noticing?</i>" },
    { type: "example", title: "Turn each answer into the other's language", lines: [
      { label: "Method 1 said 325.80. What multiple of 2030 EBITDA is that?", math: "325.80 ÷ 40.15", result: "8.1x" },
      { label: "Method 2 said 401.5. Which growth rate gives that? Try 3%", math: "23.96 × 1.03 ÷ (9.5% − 3%)", result: "about 380: too low" },
      { label: "Try 3.5%", math: "23.96 × 1.035 ÷ (9.5% − 3.5%)", result: "about 413: too high" },
      { label: "So it's in between", math: "", result: "about 3.3%" }
    ], note: "8.1x looks sensible: Northfield trades at 10.33x today, and by 2030 it will be growing more slowly, so it should fetch a bit less. 3.3% forever is on the high side for a mature company, so 10x is a little generous.", refs: ["nf.mk.evebitda"] },
    { type: "bars", caption: "What each method does to Northfield's value today (C$ millions)", rows: [
      { label: "Growth at 2%: 288.23 in all, C$13.91 a share", parts: [{ name: "2026 to 2030", value: 81.28, show: "81.28" }, { name: "After 2030", value: 206.95, show: "206.95" }] },
      { label: "Sale at 10x: 336.30 in all, C$16.32 a share", parts: [{ name: "2026 to 2030", value: 81.28, show: "81.28" }, { name: "After 2030", value: 255.02, show: "255.02" }] }
    ], note: "The 81.28 is the five forecast years in today's money. Per share: take off net debt of 10, then divide by 20 million shares. The shares trade at C$15, so one method says they're a little dear and the other says they're a little cheap. That's why nobody should show just one number." },
    { type: "p", html: "<b>One more check: how much rests on it?</b> With method 1, the terminal value is 206.95 of 288.23, about <b>72%</b> of the total. Over half is normal, because a healthy company lives for a long time after year five. But if it reaches 85% or 90%, your five years of careful forecasting hardly matter, and everything hangs on two guesses. Extend the forecast to 10 years or more, until growth has really settled.", lines: ["nf.fc.pvtv", "nf.fc.ev", "nf.fc.tvshare"], hi: ["nf.fc.tvshare"] },
    { type: "tool", id: "dcf", caption: "Move the WACC and the long-run growth and watch the terminal value's share of the total change." },
    { type: "quiz", q: ["A company's cash in the last forecast year is C$50 million.", "WACC is 10%, and cash will grow 2% a year forever after that.", "What is the terminal value at the end of the forecast?"], options: ["C$625.0 million", "C$637.5 million", "C$510.0 million"], a: 1, why: "Next year's cash is 50 × 1.02 = 51, and 51 ÷ (10% − 2%) = 637.5, a growing perpetuity. C$625 million is 50 ÷ 8%: it uses cash that has already been counted in the forecast. C$510 million is 51 ÷ 10%: it forgets that the cash keeps growing.", noStrip: "The quiz uses its own made-up company, not Northfield" }
  ],
  skeleton: [
    "Terminal value: what every year after the forecast is worth, standing at the end of the last forecast year.",
    "Perpetuity growth: final-year cash × (1 + g) ÷ (WACC − g). Keep g around 2 to 3%, below the economy and below WACC.",
    "Exit multiple: final-year EBITDA × what similar companies sell for.",
    "Either way, discount it back to today.",
    "Cross-check: implied multiple, implied growth, and its share of the total."
  ],
  say: [
    "The terminal value is what every year after the forecast is worth, and there are two ways to get it.",
    "With perpetuity growth, I take the final year's free cash flow, grow it one more year, and divide by WACC minus a long-term growth rate. That rate has to be modest, around 2 to 3%, because nothing outgrows the economy forever. With an exit multiple, I multiply final-year EBITDA by what similar companies sell for. Both give a value at the end of the forecast, so I still discount it back to today.",
    "Then I check one against the other. What multiple does my growth rate imply, and what growth does my multiple imply? I also look at its share of the total. Over half is normal, but if it's close to 90%, I'd extend the forecast."
  ],
  followUps: [
    { ask: "Which method do bankers use more?", say: "The exit multiple is very common, because it ties to prices you can see in the market, with the growth method as a check. The growth method is cleaner when there are no good comparable companies." },
    { ask: "Which gives the higher value?", say: "Neither by rule; it depends on the inputs. That's why you turn each one into the other's terms and see whether either looks unreasonable." },
    { ask: "Should the exit multiple be lower than today's?", say: "Often, yes. If the company is growing more slowly by then, buyers should pay less for each dollar of profit. In a business that swings with the cycle, I'd look at its long-run average multiple instead." }
  ],
  traps: [
    "Using the final year's cash without growing it by (1 + g).",
    "Forgetting to discount the terminal value back to today, or discounting it one year too many.",
    "A growth rate at or above WACC, or one that's faster than the whole economy."
  ],
  terms: [
    { term: "Terminal value", def: "One number for what every year after the forecast is worth, as at the end of the last forecast year." },
    { term: "Perpetuity growth method", def: "Terminal value = next year's free cash flow ÷ (WACC − long-run growth). Also called the Gordon growth method." },
    { term: "Exit multiple method", def: "Terminal value = final-year EBITDA × a multiple that similar companies trade or sell for, as if you sold the business then." },
    { term: "EBITDA", def: "Profit before interest, tax, and the yearly charges that spread the cost of past purchases (depreciation and amortization). It lets buyers compare companies however they're financed." }
  ],
  checks: [
    { label: "Deposit interest", expr: "125*0.10", expect: 12.5 },
    { label: "Left in the deposit", expr: "12.5-10", expect: 2.5 },
    { label: "Deposit growth %", expr: "2.5/125*100", expect: 2 },
    { label: "C$10 growing 2% at 10%", expr: "10/(0.10-0.02)", expect: 125 },
    { label: "Cash 2030", expr: "18.975*Math.pow(1.06,4)", expect: 23.96 },
    { label: "Cash 2031 at 2%", expr: "18.975*Math.pow(1.06,4)*1.02", expect: 24.43 },
    { label: "WACC less growth", expr: "0.095-0.02", expect: 0.075, tol: 0.0001 },
    { label: "Terminal value at 2%", expr: "18.975*Math.pow(1.06,4)*1.02/0.075", expect: 325.80 },
    { label: "1.095 to the 5th", expr: "Math.pow(1.095,5)", expect: 1.5742, tol: 0.0001 },
    { label: "Terminal value today", expr: "18.975*Math.pow(1.06,4)*1.02/0.075/Math.pow(1.095,5)", expect: 206.95 },
    { label: "Rounded-input cash 2031", expr: "23.96*1.02", expect: 24.44 },
    { label: "Rounded-input terminal value", expr: "23.96*1.02/0.075", expect: 325.86 },
    { label: "Rounded-input terminal value today", expr: "325.80/1.5742", expect: 206.96 },
    { label: "Terminal value at 0%", expr: "18.975*Math.pow(1.06,4)/0.095", expect: 252.16 },
    { label: "Cash 2031 at 3%", expr: "18.975*Math.pow(1.06,4)*1.03", expect: 24.67 },
    { label: "Terminal value at 3%", expr: "18.975*Math.pow(1.06,4)*1.03/0.065", expect: 379.60 },
    { label: "Cash 2031 at 6%", expr: "18.975*Math.pow(1.06,4)*1.06", expect: 25.39 },
    { label: "Terminal value at 6%", expr: "18.975*Math.pow(1.06,4)*1.06/0.035", expect: 725.51 },
    { label: "Cash 2031 at 9.5%", expr: "18.975*Math.pow(1.06,4)*1.095", expect: 26.23 },
    { label: "Sales 2030", expr: "100*Math.pow(1.06,5)", expect: 133.82 },
    { label: "EBITDA 2030", expr: "100*Math.pow(1.06,5)*0.30", expect: 40.15 },
    { label: "Sale at 10x", expr: "100*Math.pow(1.06,5)*0.30*10", expect: 401.5, tol: 0.05 },
    { label: "Sale at 10x, today", expr: "100*Math.pow(1.06,5)*0.30*10/Math.pow(1.095,5)", expect: 255.02 },
    { label: "Sale at 10x, today, about", expr: "401.5/1.5742", expect: 255, tol: 0.5 },
    { label: "Multiple of cash", expr: "1/(0.095-0.02)", expect: 13.3, tol: 0.05 },
    { label: "Cash as % of EBITDA 2030", expr: "23.96/40.15*100", expect: 60, tol: 0.5 },
    { label: "Multiple of EBITDA", expr: "0.6*13.3", expect: 8, tol: 0.05 },
    { label: "Implied multiple", expr: "325.80/40.15", expect: 8.1, tol: 0.05 },
    { label: "Terminal value at 3.5%", expr: "23.96*1.035/0.06", expect: 413, tol: 0.5 },
    { label: "Terminal value at 3%, about", expr: "23.96*1.03/0.065", expect: 380, tol: 0.5 },
    { label: "Implied growth lands on 401.5", expr: "18.975*Math.pow(1.06,4)*1.0333/(0.095-0.0333)", expect: 401.5, tol: 0.5 },
    { label: "Northfield EV/EBITDA today", expr: "310/30", expect: 10.33 },
    { label: "Total, growth method", expr: "81.28+206.95", expect: 288.23 },
    { label: "Per share, growth method", expr: "(288.23-10)/20", expect: 13.91 },
    { label: "Total, multiple method", expr: "81.28+255.02", expect: 336.30 },
    { label: "Per share, multiple method", expr: "(336.30-10)/20", expect: 16.32 },
    { label: "Terminal value share %", expr: "206.95/288.23*100", expect: 72, tol: 0.5 },
    { label: "Quiz: next year's cash", expr: "50*1.02", expect: 51 },
    { label: "Quiz: terminal value", expr: "50*1.02/(0.10-0.02)", expect: 637.5 },
    { label: "Quiz: cash not grown", expr: "50/0.08", expect: 625 },
    { label: "Quiz: growth forgotten", expr: "51/0.10", expect: 510 }
  ]
});

IBP.q({
  id: "dcf-forever",
  topic: "dcf",
  tier: 1,
  order: 400,
  ask: "What would you pay today for C$10 a year, forever?",
  alsoAsked: ["How much would you pay for a company that makes the same cash every year?", "What is a discount rate?", "What does growth do to that price?"],
  testing: "Whether you see that a price depends on what your money could earn elsewhere, can get to cash ÷ (discount rate − growth), and can explain it in plain words.",
  prereq: ["fnd-risk-return", "fnd-number-check"],
  learn: [
    { type: "p", html: "Someone offers you a promise: C$10 every year, the same amount each time, and it never stops. What would you pay for it today? It sounds like a riddle, but every company is valued this way, because a company is also something that hands out cash year after year.<br><br>You can't answer yet. One thing is missing: <b>what could your money earn somewhere else?</b>" },
    { type: "why", title: "Why does it matter what I could earn elsewhere?", html: "Say you're renting a small office. The landlord offers two deals. <b>Deal A:</b> hand over a C$100,000 deposit, pay no rent, and get all C$100,000 back when you leave. <b>Deal B:</b> no deposit, but rent of C$6,000 a year. Most people take A, because they \"don't lose anything\".<br><br>But while the landlord holds your C$100,000, you can't use it. If you could have earned 8% a year on it elsewhere, you gave up 100,000 × 8% = <span class=\"num\">C$8,000</span> in the first year, to save C$6,000 of rent. A is the expensive deal. If you could only have earned 4%, you gave up C$4,000, and A is the better one.<br><br>What you give up by putting your money in one place instead of another is its <b>opportunity cost</b>. It never shows up on a bill, which is why people forget it." },
    { type: "p", html: "That rate has several names: your <b>opportunity cost</b>, the <b>return you require</b>, your target yield, the <b>discount rate</b>. Same number. One condition: compare with things that are <b>about as risky</b>. A safe promise is compared with other safe promises." },

    { type: "p", html: "<b>Step 1. Find the price.</b> Suppose a bank deposit, just as safe as this promise, pays 8% a year (8% is simply the rate for this example). Ask: <i>how much would I have to put in that deposit to get the same C$10 every year?</i> That amount is the most you should pay for the promise. Call it P." },
    { type: "example", title: "How big must the deposit be?", lines: [
      { label: "What the deposit earns in a year: 8% of whatever you put in", math: "P × 8%", result: "" },
      { label: "What you need it to pay you each year", math: "", result: "C$10" },
      { label: "Those two must be equal", math: "P × 8% = 10", result: "" },
      { label: "Divide both sides by 8%, so that P stands alone", math: "P = 10 ÷ 8%", result: "" },
      { label: "8% is 8 out of 100, or 0.08", math: "10 ÷ 0.08", result: "C$125" },
      { label: "Check: one year's interest on C$125", math: "125 × 8%", result: "C$10" }
    ], note: "You only ever take out the interest. The C$125 stays where it is, so it pays C$10 again next year, and the year after, forever." },
    { type: "p", html: "So the answer is <b>C$125</b>, and the rule is <b>cash per year ÷ discount rate</b>. An equal payment that never stops is called a <b>perpetuity</b>. The C$125 is its <b>present value</b>: what money that arrives in the future is worth to you today." },

    { type: "p", html: "<b>Step 2. Pay more, or less, than that.</b> Let's try three asking prices. The promise doesn't change. It still pays C$10 a year." },
    { type: "table", caption: "The same C$10 a year at three prices", head: ["You pay", "You earn a year", "The deposit pays", "So"], rows: [
      ["C$100", "10 ÷ 100 = 10%", "8%", "Buy it"],
      ["C$125", "10 ÷ 125 = 8%", "8%", "No difference"],
      ["C$200", "10 ÷ 200 = 5%", "8%", "Use the deposit"]
    ], note: "The more you pay for the same cash, the lower your return." },
    { type: "p", html: "Now leave the promise alone and change your <b>other options</b>. If you could earn 20% elsewhere at the same risk, C$10 a year isn't very exciting, and you'd pay only 10 ÷ 20% = <span class=\"num\">C$50</span>. If 4% is the best you can find, you'd pay 10 ÷ 4% = <span class=\"num\">C$250</span>. The better your options elsewhere, the less this one is worth to you." },

    { type: "why", title: "Why isn't money that never stops worth an endless amount?", html: "Because each payment is worth less today the longer you wait for it. That is the <b>time value of money</b>: a dollar now beats a dollar later. The main reason isn't inflation (prices rising). It's that a dollar you have now can be invested and become more than a dollar.<br><br>Take the C$10 that arrives in <b>one year</b>. At 8%, C$1 grows to C$1.08 in a year. So today you'd need 10 ÷ 1.08 = <span class=\"num\">C$9.26</span>, because 9.26 × 1.08 = 10.<br><br>Now the C$10 that arrives in <b>two years</b>. Divide by 1.08 once and you get 9.26, but that is its value one year from now. You're still a year away from today, so divide again: 9.26 ÷ 1.08 = <span class=\"num\">C$8.57</span>. That is all <b>÷ 1.08²</b> means: divide by 1.08 twice, once for each year you wait. This is called <b>discounting</b>." },
    { type: "table", caption: "Each C$10 payment, in today's money at 8%", head: ["Arrives in", "The sum", "Worth today", "Total so far"], rows: [
      ["Year 1", "10 ÷ 1.08", "C$9.26", "C$9.26"],
      ["Year 2", "10 ÷ 1.08²", "C$8.57", "C$17.83"],
      ["Year 10", "10 ÷ 1.08¹⁰", "C$4.63", "C$67.10"],
      ["Year 50", "10 ÷ 1.08⁵⁰", "C$0.21", "C$122.33"],
      ["Year 100", "10 ÷ 1.08¹⁰⁰", "under 1 cent", "C$124.94"]
    ], note: "\"Total so far\" adds up every year to that row, including the years not shown. It creeps towards C$125 and never passes it: the same answer by another route." },

    { type: "p", html: "<b>Step 3. Let the payment grow.</b> One change: C$10 next year, then 3% more every year (again, a rate picked for this example). So 10, then 10.30, then 10.61, forever. You'd pay more than C$125 for that. But how much more can you pay and <b>still earn your 8%</b>? Go back to the deposit. It now has two jobs: pay you, and get 3% bigger itself, so that next year it can pay you 3% more." },
    { type: "example", title: "How big must the deposit be now?", lines: [
      { label: "What the deposit earns in a year", math: "P × 8%", result: "" },
      { label: "Job 1: what it pays you in the first year", math: "", result: "C$10" },
      { label: "Job 2: what must stay in, so the deposit grows 3%", math: "P × 3%", result: "" },
      { label: "The interest has to cover both jobs", math: "P × 8% = 10 + P × 3%", result: "" },
      { label: "Take P × 3% away from both sides", math: "P × 8% − P × 3% = 10", result: "" },
      { label: "8% of P less 3% of P is 5% of P", math: "P × (8% − 3%) = 10", result: "" },
      { label: "Divide both sides by (8% − 3%)", math: "P = 10 ÷ (8% − 3%) = 10 ÷ 0.05", result: "C$200" }
    ], note: "That is where the minus sign comes from. Part of the interest has to stay behind to pay for the growth, so only 5% of P is left to pay you." },
    { type: "table", caption: "Check it: put C$200 in at 8%", head: ["Year", "In the deposit", "Interest", "Paid to you"], rows: [
      ["1", "C$200.00", "C$16.00", "C$10.00"],
      ["2", "C$206.00", "C$16.48", "C$10.30"],
      ["3", "C$212.18", "C$16.97", "C$10.61"]
    ], note: "Each year starts with last year's amount, plus the interest, less what you were paid: 200 + 16 − 10 = 206. The deposit and the payment both grow 3% a year, so this can go on forever." },
    { type: "p", html: "<b>Another way to see it.</b> You paid C$200 and got C$10 in the first year. That is only 5%, well short of 8%. But next year it's 10.30 ÷ 200 = 5.15%, then 5.30%, and it keeps climbing. By year 17 you collect C$16.05, which is 8.02% of what you paid. The fat later years make up for the thin early ones, and over the whole life of the promise you earn your 8%. That's why growth lets you pay more up front." },

    { type: "p", html: "<b>Step 4. Now make it a company.</b> If you keep one formula from all of valuation, keep this one:<br><br><b>Value today = next year's cash ÷ (discount rate − growth rate)</b><br><br>For a company, \"cash\" is what the business could hand to the people who funded it, the discount rate is what those people could earn in other companies about as risky, and growth is how fast the cash rises each year. Here is our C$200 case again, moving one thing at a time." },
    { type: "table", caption: "What makes a company worth more or less", head: ["Change", "The sum", "Worth", "Because"], rows: [
      ["Nothing", "10 ÷ (8% − 3%)", "C$200", "Starting point"],
      ["Cash is 12", "12 ÷ (8% − 3%)", "C$240", "More to collect"],
      ["Rate is 10%", "10 ÷ (10% − 3%)", "C$142.86", "Better options elsewhere"],
      ["Growth is 4%", "10 ÷ (8% − 4%)", "C$250", "Later years pay more"]
    ], note: "A riskier company also gets a higher discount rate, because people who could own something safer want a higher return to own it. So more risk means a lower price for the same cash." },
    { type: "why", title: "Why must growth be lower than the discount rate?", html: "Ask the deposit. For the payment to grow 8% a year, the deposit would have to keep <b>all</b> of its 8% interest, and nothing would be left to pay you. No deposit is big enough to do both. In the formula you'd be dividing by 8% − 8% = 0.<br><br><b>Another way to see it.</b> If something really could grow faster than 8% forever, then 8% isn't the best you can do with your money any more. Your discount rate was wrong, and you'd have to raise it." },
    { type: "p", html: "<b>Where the formula stops working.</b> It assumes one growth rate and one discount rate, forever. Real companies tend to grow fast while they're young, then slow down and get less risky as they mature. So bankers forecast the first 5 to 10 years one at a time, and use this formula only for the steady years after that. That is a <b>DCF</b>, the next must-know question." },
    { type: "quiz", q: ["A company will produce C$20 million of cash next year.", "The cash will grow 2% a year forever. Investors could earn 12% in companies about as risky.", "What is the company worth today?"], options: ["C$166.7 million", "C$200 million", "C$142.9 million"], a: 1, why: "This is a growing perpetuity: 20 ÷ (12% − 2%) = 20 ÷ 0.10 = 200. C$166.7 million is 20 ÷ 12%, which forgets the growth. C$142.9 million is 20 ÷ (12% + 2%), which adds growth to the rate. That can't be right, because it makes a growing company worth less than one that stands still." }
  ],
  skeleton: [
    "It depends on what my money could earn elsewhere at similar risk: my opportunity cost, or discount rate.",
    "No growth: cash ÷ rate. At 8%, 10 ÷ 8% = C$125, because 8% of 125 is 10.",
    "Pay less and I earn more than 8%; pay more and I earn less.",
    "Growth: cash ÷ (rate − growth). At 3% growth, 10 ÷ 5% = C$200.",
    "Any company: more cash or growth, worth more; higher rate, worth less. Growth must stay below the rate."
  ],
  say: [
    "It depends on what I could earn elsewhere at similar risk. Say that's 8%. Then I'd pay 10 divided by 8%, or 125 dollars, because 8% of 125 is 10. If I paid 200, I'd only be earning 5%, so I'd be better off elsewhere.",
    "If the payment grew, I could pay more up front and still earn my 8%. With 3% growth it's 10 divided by 8% minus 3%, which is 200. The first year's yield is only 5%, but it rises every year and makes up for it.",
    "That's the core of valuing any company: next year's cash over the discount rate less growth, as long as growth is the smaller of the two. Real companies don't grow at one steady rate, so a DCF forecasts the early years one by one and uses this formula for the rest."
  ],
  followUps: [
    { ask: "What happens to the price if interest rates rise?", say: "It falls. If safe investments pay more, my other options are better, so I need a higher return here. The same C$10 a year at 10% instead of 8% is worth 100, not 125." },
    { ask: "How does this connect to a multiple, like 20 times cash flow?", say: "A multiple is the same formula in shorthand. At an 8% rate and 3% growth, 1 divided by 5% is 20, so the company is worth 20 times next year's cash. A higher multiple means the market expects more growth or sees less risk." }
  ],
  traps: [
    "Saying \"an infinite amount, because it never ends\". Far-off payments are worth almost nothing today, so the total stops at C$125.",
    "Naming a price without first asking for the discount rate. The question can't be answered without one.",
    "Using growth equal to or above the discount rate. The formula only works when growth is lower."
  ],
  terms: [
    { term: "Time value of money", def: "Money now is worth more than the same amount later, because money you have now can be invested and earn something in the meantime." },
    { term: "Opportunity cost", def: "What you give up by putting your money in one place instead of another: the return you could have earned elsewhere at similar risk." },
    { term: "Discount rate", def: "Your opportunity cost used as a rate, to turn future money into today's money. Higher when the investment is riskier." },
    { term: "Present value", def: "What money that arrives in the future is worth today: the amount you'd have to invest now, at the discount rate, to end up with it." },
    { term: "Perpetuity", def: "A payment that arrives every year and never stops. Its value today is the yearly cash ÷ the discount rate, or ÷ (discount rate − growth) if it grows." }
  ],
  checks: [
    { label: "Deposit: earnings given up at 8%", expr: "100000*0.08", expect: 8000 },
    { label: "Deposit: earnings given up at 4%", expr: "100000*0.04", expect: 4000 },
    { label: "C$10 forever at 8%", expr: "10/0.08", expect: 125 },
    { label: "Interest on 125", expr: "125*0.08", expect: 10 },
    { label: "Return at a price of 100 %", expr: "10/100*100", expect: 10 },
    { label: "Return at a price of 125 %", expr: "10/125*100", expect: 8 },
    { label: "Return at a price of 200 %", expr: "10/200*100", expect: 5 },
    { label: "Price at 20%", expr: "10/0.20", expect: 50 },
    { label: "Price at 4%", expr: "10/0.04", expect: 250 },
    { label: "Year 1 today", expr: "10/1.08", expect: 9.26 },
    { label: "Year 1 forward", expr: "9.26*1.08", expect: 10 },
    { label: "Year 2 today", expr: "10/1.08/1.08", expect: 8.57 },
    { label: "Year 10 today", expr: "10/Math.pow(1.08,10)", expect: 4.63 },
    { label: "Year 50 today", expr: "10/Math.pow(1.08,50)", expect: 0.21 },
    { label: "Year 100 today is under a cent", expr: "10/Math.pow(1.08,100)", expect: 0.0045, tol: 0.0001 },
    { label: "Total to year 2", expr: "10/1.08+10/Math.pow(1.08,2)", expect: 17.83 },
    { label: "Total to year 10", expr: "10*(1-Math.pow(1.08,-10))/0.08", expect: 67.10 },
    { label: "Total to year 50", expr: "10*(1-Math.pow(1.08,-50))/0.08", expect: 122.33 },
    { label: "Total to year 100", expr: "10*(1-Math.pow(1.08,-100))/0.08", expect: 124.94 },
    { label: "Payment in year 2", expr: "10*1.03", expect: 10.3 },
    { label: "Payment in year 3", expr: "10*1.03*1.03", expect: 10.61 },
    { label: "Rate less growth", expr: "0.08-0.03", expect: 0.05, tol: 0.0001 },
    { label: "C$10 growing 3% at 8%", expr: "10/(0.08-0.03)", expect: 200 },
    { label: "Interest year 1", expr: "200*0.08", expect: 16 },
    { label: "Deposit year 2", expr: "200+16-10", expect: 206 },
    { label: "Interest year 2", expr: "206*0.08", expect: 16.48 },
    { label: "Deposit year 3", expr: "206+16.48-10.30", expect: 212.18 },
    { label: "Interest year 3", expr: "212.18*0.08", expect: 16.97 },
    { label: "Yield year 2 %", expr: "10.30/200*100", expect: 5.15 },
    { label: "Yield year 3 %", expr: "10.609/200*100", expect: 5.30 },
    { label: "Payment in year 17", expr: "10*Math.pow(1.03,16)", expect: 16.05 },
    { label: "Yield year 17 %", expr: "10*Math.pow(1.03,16)/200*100", expect: 8.02 },
    { label: "Cash of 12", expr: "12/(0.08-0.03)", expect: 240 },
    { label: "Rate of 10%", expr: "10/(0.10-0.03)", expect: 142.86 },
    { label: "Growth of 4%", expr: "10/(0.08-0.04)", expect: 250 },
    { label: "Quiz", expr: "20/(0.12-0.02)", expect: 200 },
    { label: "Quiz: growth forgotten", expr: "20/0.12", expect: 166.7, tol: 0.05 },
    { label: "Quiz: growth added", expr: "20/(0.12+0.02)", expect: 142.9, tol: 0.05 },
    { label: "Follow-up: 10% rate, no growth", expr: "10/0.10", expect: 100 },
    { label: "Follow-up: multiple", expr: "1/(0.08-0.03)", expect: 20 }
  ]
});
// FILE-COMPLETE
