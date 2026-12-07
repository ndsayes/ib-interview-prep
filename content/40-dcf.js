// DCF, Tier 1: the five must-know discounted cash flow questions (order 400 to 440).
// Walk-through, revenue to unlevered free cash flow, WACC, cost of equity (CAPM, beta), terminal value.
// All numbers use the shared Northfield Co. base case from docs/SPEC.md section 5 (C$ millions).
// Every computed figure is mirrored in `checks`; the year-by-year cash flows are 18.975 x 1.06^(t-1),
// because with these assumptions free cash flow grows at exactly the revenue growth rate of 6%.

IBP.q({
  id: "dcf-walk",
  topic: "dcf",
  tier: 1,
  order: 400,
  ask: "Walk me through a DCF.",
  alsoAsked: [
    "How does a discounted cash flow analysis work?",
    "How would you get from a set of projections to a share price?",
    "How would you value a company intrinsically?"
  ],
  testing: "Whether you can give a clean, ordered five-step answer, know which cash flow goes with which discount rate, and land on enterprise value before equity value per share.",
  prereq: ["fnd-risk-return", "fnd-number-check"],
  learn: [
    { type: "p", html: "A DCF (discounted cash flow) answers one question: <b>what is all the cash this business will ever hand to the people who fund it worth in today's money?</b> It rests on one idea you can check on a calculator: money you get later is worth less than money you get now." },
    { type: "example", title: "Money later is worth less", lines: [
      { label: "You can earn 10% a year elsewhere. C$100 arrives in one year.", math: "100 ÷ 1.10", result: "C$90.91 today" },
      { label: "Check it forward: invest 90.91 now at 10%", math: "90.91 × 1.10", result: "C$100 in a year" },
      { label: "C$100 arriving in two years", math: "100 ÷ 1.10²", result: "C$82.64 today" }
    ], note: "Bringing a future amount back to today is called <b>discounting</b>; the result is its <b>present value</b>. You divide by (1 + rate) once for every year you wait." },
    { type: "why", title: "Why is money later worth less?", html: "Because money now can be put to work. If you can earn 10% at similar risk somewhere else, waiting a year for C$100 is only worth what you'd have to invest today to end up with C$100: C$90.91. Pay more than that and you'd have done better elsewhere. Risk that the money never arrives makes waiting worse still, which is why riskier cash gets a higher rate." },
    { type: "p", html: "A business is just a long stack of these future payments, one per year. A DCF forecasts each year's cash, discounts each one back to today, and adds them up. Interviewers want that idea packaged as five steps." },
    { type: "steps", title: "The five steps, run on Northfield", steps: [
      { title: "1. Project unlevered free cash flow (5 to 10 years)", html: "<b>Unlevered free cash flow</b> answers: how much cash do the operations throw off after tax and after reinvesting in equipment and working capital, <i>before</i> lenders are paid? \"Unlevered\" means before debt, so the cash belongs to lenders and shareholders together. Northfield: <b>18.98, 20.11, 21.32, 22.60, 23.96</b> for 2026 to 2030 (C$ millions). Five to ten years is as far as anyone can forecast line by line.", lines: ["nf.fc.f1", "nf.fc.f2", "nf.fc.f3", "nf.fc.f4", "nf.fc.f5"] },
      { title: "2. Pick the discount rate: WACC", html: "<b>WACC</b> (weighted average cost of capital) answers: what yearly return do the company's lenders and shareholders, taken together, demand for funding it? It is a blend of what each group wants, weighted by how much each provides. Northfield: <b>9.5%</b>. A riskier business gets a higher rate, so its future cash is worth less today.", lines: ["nf.fc.wacc"], hi: ["nf.fc.wacc"] },
      { title: "3. Estimate a terminal value", html: "The company doesn't stop in 2030. The <b>terminal value</b> answers: what is every year after the forecast worth, in one number, as at the end of 2030? Either assume cash keeps growing at a slow steady rate forever (Northfield: 2%), or assume the business could be sold at a multiple of its <b>EBITDA</b> (operating profit before depreciation, the profit figure buyers price companies on). Northfield, growth method: <b>325.80</b>.", lines: ["nf.fc.tg", "nf.fc.f5", "nf.fc.tv"], hi: ["nf.fc.tg", "nf.fc.tv"] },
      { title: "4. Discount everything and add: enterprise value", html: "Divide each year's cash by 1.095 (1 + the 9.5% WACC) once per year of waiting, and the terminal value by 1.095 five times. Five years of cash are worth <b>81.28</b> today; the terminal value <b>206.95</b>. The sum, <b>288.23</b>, is <b>enterprise value</b>: what the whole business is worth to everyone who funds it.", lines: ["nf.fc.wacc", "nf.fc.pvsum", "nf.fc.tv", "nf.fc.pvtv", "nf.fc.ev"], hi: ["nf.fc.pvsum", "nf.fc.pvtv", "nf.fc.ev"] },
      { title: "5. Bridge to equity value and divide by shares", html: "Shareholders own what is left after lenders: subtract <b>net debt</b> (debt minus cash: 50 − 40 = 10), and any other claims that rank ahead of ordinary shareholders, such as <b>preferred shares</b> (shares paid a fixed dividend before ordinary shareholders get anything; Northfield has none), to get <b>equity value</b>, 278.23. Divide by <b>diluted shares</b>, meaning today's shares plus any options likely to turn into shares. The base case uses Northfield's 20 million shares for simplicity: <b>C$13.91 per share</b> (counting its options trims this to about C$13.72; see the share-price question).", lines: ["nf.mk.shares", "nf.mk.debt", "nf.mk.cash", "nf.fc.ev", "nf.fc.nd", "nf.fc.eqv", "nf.fc.ps"], hi: ["nf.fc.eqv", "nf.fc.ps"] }
    ] },
    { type: "example", title: "Northfield's DCF, line by line (C$ millions, WACC 9.5%)", lines: [
      { label: "2026 cash, discounted 1 year", math: "18.98 ÷ 1.095", result: "17.33" },
      { label: "2027 cash, discounted 2 years", math: "20.11 ÷ 1.095²", result: "16.77" },
      { label: "2028 cash, discounted 3 years", math: "21.32 ÷ 1.095³", result: "16.24" },
      { label: "2029 cash, discounted 4 years", math: "22.60 ÷ 1.095⁴", result: "15.72" },
      { label: "2030 cash, discounted 5 years", math: "23.96 ÷ 1.095⁵", result: "15.22" },
      { label: "Present value of the five years", math: "17.33 + 16.77 + 16.24 + 15.72 + 15.22", result: "81.28" },
      { label: "Terminal value, as at end of 2030 (growing-forever formula; the terminal-value lesson builds it)", math: "23.96 × 1.02 ÷ (9.5% − 2%)", result: "325.80" },
      { label: "Terminal value today", math: "325.80 ÷ 1.095⁵ (= ÷ 1.5742)", result: "206.95" },
      { label: "Enterprise value", math: "81.28 + 206.95", result: "288.23" },
      { label: "Equity value", math: "288.23 − net debt 10", result: "278.23" },
      { label: "Value per share", math: "278.23 ÷ 20 million shares", result: "C$13.91" }
    ], note: "The model carries unrounded figures, so a row typed from the rounded ones can be slightly off: 23.96 × 1.02 ÷ (9.5% − 2%) gives 325.86, and 325.80 ÷ 1.5742 gives 206.96; the model's 325.80 and 206.95 are right, and the gaps are rounding. Against today's C$15 share price, this case says Northfield looks about 7% expensive." },
    { type: "why", title: "Why land on enterprise value first, not equity value?", html: "Because the cash you discounted is before interest: it belongs to lenders and shareholders together, and WACC is the return both groups demand. Discounting cash for everyone at everyone's rate gives the value of the whole business. Shareholders only own what is left after the lenders are repaid, so you subtract the debt (and add back the cash the company holds) to get to their slice." },
    { type: "why", title: "Why does the terminal value carry most of the value?", html: "Here it is 206.95 of 288.23, about 72%. A healthy company keeps producing cash long after year five, and all of those years sit in that one number. That is normal, but it means the answer leans heavily on two guesses, the discount rate and the long-run growth rate, which is why bankers always show a sensitivity table rather than a single price.", lines: ["nf.fc.pvtv", "nf.fc.ev", "nf.fc.tvshare"], hi: ["nf.fc.tvshare"] },
    { type: "tool", id: "dcf", caption: "Move WACC and long-run growth and watch the value per share and the terminal value's share of the total change." },
    { type: "quiz", q: "You discounted unlevered free cash flow at WACC and added the discounted terminal value. What do you have?", options: ["Equity value", "Enterprise value", "Value per share"], a: 1, why: "Cash before interest, at a rate for all funders, values the whole business: enterprise value. You still need to subtract net debt and divide by diluted shares." }
  ],
  skeleton: [
    "Idea: value = all future cash for every funder, discounted back to today.",
    "1) Project unlevered free cash flow 5 to 10 years. 2) Discount rate = WACC.",
    "3) Terminal value: perpetuity growth or exit multiple on final-year EBITDA.",
    "4) Discount everything and add = enterprise value.",
    "5) Minus net debt (and preferred, if any) = equity value; ÷ diluted shares = value per share; show a range."
  ],
  say: [
    "A DCF values a business as the cash it'll generate for everyone who funds it, brought back to today's money. I'd do it in five steps.",
    "First, project unlevered free cash flow, the cash the operations produce after tax and reinvestment but before paying lenders, usually for five to ten years. Second, pick the discount rate, the WACC, which is the blended return lenders and shareholders require. Third, estimate a terminal value for everything after the forecast, either with a perpetual growth rate or an exit multiple on final-year EBITDA. Fourth, discount the cash flows and the terminal value to today and sum them: that's enterprise value.",
    "Finally, subtract net debt and any preferred shares for equity value, and divide by diluted shares for a value per share. Because the terminal value is usually most of the answer, I'd show a range using a sensitivity table on WACC and growth."
  ],
  followUps: [
    { ask: "Why project five to ten years, and not two or thirty?", say: "Long enough for the company to settle into a steady, sustainable growth rate, so the terminal value formula is fair to use; short enough that the line-by-line forecast still means something. A fast grower needs the longer end." },
    { ask: "How much of the value usually comes from the terminal value?", say: "Often well over half. For our example it's about 72%. If it's 85 or 90% or more, I'd check the forecast runs long enough to reach a steady state and lean hard on the sensitivity table." },
    { ask: "Which inputs move the answer most?", say: "The discount rate and the long-run growth rate, because both sit in the terminal value's denominator. After that, revenue growth and margins in the forecast." }
  ],
  traps: [
    "Discounting cash flow after interest (levered) at WACC: mixed claims. Before-interest cash goes with WACC and gives enterprise value.",
    "Forgetting to discount the terminal value: it is a value at the end of year five, not today.",
    "Stopping at enterprise value when asked for a share price, or dividing by basic instead of diluted shares."
  ],
  terms: [
    { term: "DCF (discounted cash flow)", def: "A valuation that adds up all the cash a business will produce for its funders, each year's cash brought back to today's money." },
    { term: "Present value", def: "What a future amount is worth today: the sum you would need to invest now, at the given rate, to end up with that amount later." },
    { term: "Discounting", def: "Dividing a future amount by (1 + rate) once for each year of waiting, to turn it into today's money." },
    { term: "Enterprise value", def: "What the whole operating business is worth to everyone who funds it, lenders and shareholders together: equity value plus net debt and any other claims on the business." },
    { term: "Net debt", def: "Borrowings minus cash: what the company owes lenders, less the cash it could pay them with. The amount lenders would still be owed if the company used its cash to pay them down." }
  ],
  checks: [
    { label: "C$100 in a year at 10%", expr: "100/1.10", expect: 90.91 },
    { label: "Check forward", expr: "90.91*1.10", expect: 100, tol: 0.01 },
    { label: "C$100 in two years at 10%", expr: "100/Math.pow(1.10,2)", expect: 82.64 },
    { label: "UFCF 2026", expr: "18.975", expect: 18.98, tol: 0.006 },
    { label: "UFCF 2027", expr: "18.975*1.06", expect: 20.11 },
    { label: "UFCF 2028", expr: "18.975*Math.pow(1.06,2)", expect: 21.32 },
    { label: "UFCF 2029", expr: "18.975*Math.pow(1.06,3)", expect: 22.60 },
    { label: "UFCF 2030", expr: "18.975*Math.pow(1.06,4)", expect: 23.96 },
    { label: "PV 2026", expr: "18.975/1.095", expect: 17.33 },
    { label: "PV 2027", expr: "18.975*1.06/Math.pow(1.095,2)", expect: 16.77 },
    { label: "PV 2028", expr: "18.975*Math.pow(1.06,2)/Math.pow(1.095,3)", expect: 16.24 },
    { label: "PV 2029", expr: "18.975*Math.pow(1.06,3)/Math.pow(1.095,4)", expect: 15.72 },
    { label: "PV 2030", expr: "18.975*Math.pow(1.06,4)/Math.pow(1.095,5)", expect: 15.22 },
    { label: "PV of five years", expr: "18.975/1.095+18.975*1.06/Math.pow(1.095,2)+18.975*Math.pow(1.06,2)/Math.pow(1.095,3)+18.975*Math.pow(1.06,3)/Math.pow(1.095,4)+18.975*Math.pow(1.06,4)/Math.pow(1.095,5)", expect: 81.28 },
    { label: "Terminal value", expr: "18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)", expect: 325.80 },
    { label: "1.095 to the 5th", expr: "Math.pow(1.095,5)", expect: 1.5742 },
    { label: "PV of terminal value", expr: "18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)/Math.pow(1.095,5)", expect: 206.95 },
    { label: "Enterprise value", expr: "81.2792+206.9539", expect: 288.23 },
    { label: "Net debt", expr: "50-40", expect: 10 },
    { label: "Equity value", expr: "288.2331-10", expect: 278.23 },
    { label: "Value per share", expr: "278.2331/20", expect: 13.91 },
    { label: "Diluted value per share (options at C$13.91)", expr: "278.2331/(20+1-10/13.91)", expect: 13.72 },
    { label: "Versus C$15 share price", expr: "(13.9117/15-1)*100", expect: -7, tol: 0.5 },
    { label: "Terminal value share of EV", expr: "206.9539/288.2331*100", expect: 72, tol: 0.5 },
    { label: "Rounded-input TV", expr: "23.96*1.02/0.075", expect: 325.86 },
    { label: "Rounded-input PV of TV", expr: "325.80/1.5742", expect: 206.96 }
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
    { type: "p", html: "Start with a question: <b>what return do the people funding this company demand?</b> Two groups put money in. <b>Lenders</b> want their interest. <b>Shareholders</b> want a return on their shares, from dividends and a rising price. The company has to earn at least the blend of the two, or its funders would be better off putting their money elsewhere at similar risk. That blend is <b>WACC</b>, the weighted average cost of capital." },
    { type: "steps", title: "Building Northfield's WACC", steps: [
      { title: "1. How much does each group provide? (weights)", html: "Use <b>market values</b>: shares worth 20 million × C$15 = 300; debt 50. Total funding 350. Shareholders provide 300 ÷ 350 = <b>85.7%</b>, lenders 50 ÷ 350 = <b>14.3%</b>.", lines: ["nf.mk.price", "nf.mk.shares", "nf.mk.eqv", "nf.mk.debt", "nf.mk.we", "nf.mk.wd"], hi: ["nf.mk.we", "nf.mk.wd"] },
      { title: "2. What do lenders want? (cost of debt)", html: "The rate the company would pay to borrow today, usually the yield on its own bonds or on debt with a similar credit rating. Assume Northfield could borrow at 8% today, the same rate it pays on its existing debt. Interest cuts taxable profit, so after tax it costs 8% × (1 − 25%) = <b>6.0%</b>.", lines: ["nf.mk.tax", "nf.mk.rd", "nf.mk.rdat"], hi: ["nf.mk.rdat"] },
      { title: "3. What do shareholders want? (cost of equity)", html: "Shareholders get no promised payment, so they need a higher return. It is estimated with the <b>CAPM</b> (capital asset pricing model), a formula for the return shareholders require given how risky the share is: risk-free rate 3.5% + beta 1.2 × equity risk premium 5.5% = <b>10.1%</b>. (Its own question comes next.)", lines: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp", "nf.mk.re"], hi: ["nf.mk.re"] },
      { title: "4. Blend them", html: "85.7% × 10.1% + 14.3% × 6.0% = 8.657% + 0.857% = <b>9.51%</b> (the two pieces use the exact weights, 300 ÷ 350 and 50 ÷ 350; typed with the rounded 85.7% and 14.3% they are 8.656% and 0.858%, the same 9.51%). The model rounds to 9.5%. If there were preferred shares, they would get their own weight and cost too.", lines: ["nf.mk.rdat", "nf.mk.re", "nf.mk.we", "nf.mk.wd", "nf.mk.wacc", "nf.fc.wacc"], hi: ["nf.mk.wacc", "nf.fc.wacc"] }
    ] },
    { type: "example", title: "Northfield's WACC", lines: [
      { label: "Equity value (market)", math: "20 million × C$15", result: "300" },
      { label: "Weights", math: "300 ÷ 350 and 50 ÷ 350", result: "85.7% / 14.3%" },
      { label: "After-tax cost of debt", math: "8% × (1 − 25%)", result: "6.0%" },
      { label: "Cost of equity", math: "3.5% + 1.2 × 5.5%", result: "10.1%" },
      { label: "WACC", math: "85.7% × 10.1% + 14.3% × 6.0%", result: "9.51%" }
    ], note: "These market inputs are round illustrative numbers, not today's market data.", refs: ["nf.mk.debt", "nf.mk.tax", "nf.mk.rd", "nf.mk.rf", "nf.mk.beta", "nf.mk.erp"] },
    { type: "why", title: "Why use the after-tax cost of debt?", html: "Because interest is tax-deductible. Northfield pays 4 of interest on 50 of debt; that lowers its taxable profit by 4, so its tax bill falls by 1. The real cost is 4 − 1 = 3, and 3 is 6% of 50. This is also the one place a DCF counts the tax saving from debt, which is why the free cash flow ignores interest.", lines: ["nf.is.int", "nf.mk.debt", "nf.mk.tax", "nf.mk.rdat", "nf.mk.intat"], hi: ["nf.mk.rdat", "nf.mk.intat"] },
    { type: "why", title: "Why weight by market values, not book values?", html: "WACC is the return funders demand on what their stake is <i>worth today</i>, since that is what they could sell it for and invest elsewhere. Book equity (82, what shareholders originally put in plus kept profits) says nothing about that. Using it would give weights of 62% / 38% and a WACC of about 8.5%, overstating the share of cheap debt and the value. Debt's book value is usually close to its market value, so book debt is a common shortcut.", lines: ["nf.bs.debt", "nf.bs.eq", "nf.mk.eqv", "nf.mk.we", "nf.mk.wd", "nf.mk.wacc"], hi: ["nf.bs.eq", "nf.mk.eqv"] },
    { type: "why", title: "Why blend the two rates at all?", html: "Because the free cash flow you discount belongs to both groups. Of every dollar of Northfield's value, about 86 cents belongs to shareholders who want 10.1% and 14 cents to lenders who want 6%. So each dollar has to earn 85.7% × 10.1% + 14.3% × 6.0%.", lines: ["nf.mk.rdat", "nf.mk.re", "nf.mk.we", "nf.mk.wd"], hi: ["nf.mk.we", "nf.mk.wd"] },
    { type: "tool", id: "wacc", caption: "Change beta, the debt mix or the tax rate and watch WACC respond." },
    { type: "quiz", q: "Northfield's interest rate rises from 8% to 10%. What is its new after-tax cost of debt?", options: ["10.0%", "7.5%", "8.0%"], a: 1, why: "10% × (1 − 25%) = 7.5%. Interest is deductible, so a quarter of it comes back as lower tax.", lines: ["nf.mk.tax", "nf.mk.rd"], hi: ["nf.mk.rd"] }
  ],
  skeleton: [
    "WACC = the blended return lenders and shareholders demand: the DCF's discount rate.",
    "Weights from market values: equity at share price × shares, debt.",
    "Cost of debt after tax: rate × (1 − tax), because interest is deductible.",
    "Cost of equity from CAPM: risk-free + beta × equity risk premium.",
    "Northfield: 85.7% × 10.1% + 14.3% × 6.0% = 9.5%."
  ],
  say: [
    "WACC is the weighted average cost of capital: the blended return that a company's lenders and shareholders require, so it's the rate we discount unlevered free cash flow at.",
    "You take each source of funding's share of the total, using market values, and multiply by its cost. The cost of debt is what the company would pay to borrow today, times one minus the tax rate, because interest is tax-deductible. The cost of equity usually comes from CAPM: the risk-free rate plus beta times the equity risk premium.",
    "For example, with 300 of equity and 50 of debt, that's about 86% equity at 10.1% and 14% debt at 6% after tax, which gives a WACC of about 9.5%. If there were preferred shares, they'd get their own weight and cost."
  ],
  followUps: [
    { ask: "Which is cheaper, debt or equity?", say: "Debt. Lenders get paid first, often have security, and interest is tax-deductible. Shareholders are last in line with no promised payment, so they demand more. Past a point, though, more debt raises the risk of financial distress and pushes up the cost of both." },
    { ask: "What do you use for a private company with no share price?", say: "Peer companies: take their betas, strip out their debt, relever at a target debt mix for our company, and use market-based weights from the peers or the target structure. I'd usually add a premium for size and lower liquidity." },
    { ask: "What risk-free rate would you use for a Canadian company?", say: "The yield on a long-dated Government of Canada bond, usually the 10-year, so the rate is in the same currency as the cash flows." }
  ],
  traps: [
    "Using the pre-tax cost of debt: forgets the interest tax saving.",
    "Weighting by book equity: understates equity's share and understates WACC.",
    "Saying equity is cheaper because it has no interest: shareholders demand the highest return."
  ],
  terms: [
    { term: "WACC", def: "Weighted average cost of capital: the blended yearly return a company's lenders and shareholders demand, weighted by how much each provides at market value." },
    { term: "Cost of debt", def: "The interest rate the company would pay to borrow today; after tax it is rate × (1 − tax rate)." },
    { term: "Cost of equity", def: "The yearly return shareholders require for holding the shares, usually estimated as the return on safe government bonds plus extra for how risky the shares are (the CAPM, built in the next lesson)." },
    { term: "Market value", def: "What a stake is worth today: for equity, share price × shares; for debt, roughly its face value (the amount to be repaid) unless it trades well away from it." }
  ],
  checks: [
    { label: "Equity value", expr: "20*15", expect: 300 },
    { label: "Total funding", expr: "300+50", expect: 350 },
    { label: "Equity weight %", expr: "300/350*100", expect: 85.7, tol: 0.05 },
    { label: "Debt weight %", expr: "50/350*100", expect: 14.3, tol: 0.05 },
    { label: "After-tax cost of debt %", expr: "8*(1-0.25)", expect: 6 },
    { label: "Cost of equity %", expr: "3.5+1.2*5.5", expect: 10.1 },
    { label: "Equity part %", expr: "300/350*10.1", expect: 8.657, tol: 0.0006 },
    { label: "Debt part %", expr: "50/350*6", expect: 0.857, tol: 0.0006 },
    { label: "Pieces add to WACC %", expr: "8.657+0.857", expect: 9.51, tol: 0.006 },
    { label: "Rounded-weight WACC %", expr: "0.857*10.1+0.143*6", expect: 9.51, tol: 0.006 },
    { label: "Equity cents per dollar", expr: "300/350*100", expect: 86, tol: 0.5 },
    { label: "Debt cents per dollar", expr: "50/350*100", expect: 14, tol: 0.5 },
    { label: "Real interest cost after tax", expr: "4-1", expect: 3 },
    { label: "WACC %", expr: "300/350*10.1+50/350*6", expect: 9.51 },
    { label: "Interest", expr: "50*0.08", expect: 4 },
    { label: "Tax saving", expr: "4*0.25", expect: 1 },
    { label: "After-tax interest as % of debt", expr: "(4-1)/50*100", expect: 6 },
    { label: "Book weights equity %", expr: "82/132*100", expect: 62, tol: 0.2 },
    { label: "Book weights debt %", expr: "50/132*100", expect: 38, tol: 0.2 },
    { label: "Book-weight WACC %", expr: "82/132*10.1+50/132*6", expect: 8.5, tol: 0.05 },
    { label: "Quiz: 10% after tax", expr: "10*(1-0.25)", expect: 7.5 },
    { label: "Equity part, rounded weight %", expr: "0.857*10.1", expect: 8.656, tol: 0.0006 },
    { label: "Debt part, rounded weight %", expr: "0.143*6", expect: 0.858, tol: 0.0006 }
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
    { type: "p", html: "The <b>cost of equity</b> answers: <b>what yearly return do shareholders need before they'll hold this company's shares?</b> Nobody promises them anything, so you can't read it off a contract the way you can an interest rate. You build it in three moves." },
    { type: "steps", title: "Building the CAPM from scratch", steps: [
      { title: "1. What can you earn taking no risk?", html: "Lend to the government. The <b>risk-free rate</b> is the yield on a government bond: you are as sure as you can be of getting paid. Northfield: <b>3.5%</b> (for a Canadian company, a long-dated Government of Canada bond, usually the 10-year).", lines: ["nf.mk.rf"], hi: ["nf.mk.rf"] },
      { title: "2. How much extra does the stock market as a whole pay?", html: "Shares can fall, so investors only hold them if they expect more than the risk-free rate. The <b>equity risk premium</b> is that extra for holding the whole market: <b>5.5%</b> here, so the market is expected to return 3.5% + 5.5% = 9.0%. It comes from long-run history or from surveys and forecasts; estimates for developed markets typically fall somewhere around 4 to 6%.", lines: ["nf.mk.rf", "nf.mk.erp"], hi: ["nf.mk.erp"] },
      { title: "3. Is this share riskier or safer than the market?", html: "<b>Beta</b> answers: when the whole market moves, how much does this share tend to move with it? Beta 1.0 moves in step; <b>1.2</b> means when the market rises or falls 10%, Northfield's shares tend to rise or fall about 12%. So shareholders get 1.2 times the market's extra: 1.2 × 5.5% = 6.6%.", lines: ["nf.mk.beta", "nf.mk.erp"], hi: ["nf.mk.beta"] },
      { title: "4. Add it up", html: "Cost of equity = risk-free rate + beta × equity risk premium = 3.5% + 6.6% = <b>10.1%</b>.", lines: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp", "nf.mk.re"], hi: ["nf.mk.re"] }
    ] },
    { type: "example", title: "Northfield's cost of equity", lines: [
      { label: "Market's expected return", math: "3.5% + 5.5%", result: "9.0%" },
      { label: "Northfield's extra for risk", math: "1.2 × 5.5%", result: "6.6%" },
      { label: "Cost of equity", math: "3.5% + 6.6%", result: "10.1%" },
      { label: "If beta were 0.8 (a steadier business)", math: "3.5% + 0.8 × 5.5%", result: "7.9%" }
    ], note: "Illustrative inputs, not today's market data.", refs: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp"] },
    { type: "why", title: "Why only beta, and not how much the share jumps around overall?", html: "Because a lot of a single share's ups and downs can be diversified away. A lost customer at one company is offset by a lucky break at another if you hold many shares, so the market doesn't pay you extra for that kind of risk. What you can't diversify away is how the share moves with the whole economy. Beta measures exactly that part." },
    { type: "why", title: "Why must a riskier share offer a higher return?", html: "Investors choose between investments. If two shares promise the same expected cash but one is riskier, people will only buy the risky one at a lower price, and paying less for the same cash means a higher return. So more risk shows up as a higher required return, which means a higher discount rate and a lower value today." },
    { type: "p", html: "Where beta comes from: line up the share's past returns against the market's over the same weeks or months (common conventions are weekly over two years or monthly over five) and measure how far the share typically moved for each 1% market move (a statistical fit called a regression), or, when the company's own figure is unreliable or doesn't exist, take peer companies' betas, strip out their debt and relever at this company's debt mix (a Tier 2 question). For a small, thinly traded company many bankers also add a <b>size premium</b> on top." },
    { type: "tool", id: "wacc", caption: "Slide beta and the equity risk premium and watch the cost of equity and WACC move." },
    { type: "quiz", q: "Risk-free rate 4%, beta 1.5, equity risk premium 5%. Cost of equity?", options: ["9.0%", "11.5%", "13.5%"], a: 1, why: "4% + 1.5 × 5% = 4% + 7.5% = 11.5%." }
  ],
  skeleton: [
    "Cost of equity = return shareholders require; estimated with CAPM.",
    "Risk-free rate (government bond yield) + beta × equity risk premium.",
    "Beta = how much the share moves with the market: 1.2 → market 10%, share about 12%.",
    "Only market-wide risk is rewarded; company-specific risk diversifies away.",
    "Northfield: 3.5% + 1.2 × 5.5% = 10.1%."
  ],
  say: [
    "The cost of equity is the return shareholders require, and the standard way to estimate it is the CAPM: the risk-free rate plus beta times the equity risk premium.",
    "The risk-free rate is what you earn on a government bond, so for a Canadian company the 10-year Government of Canada yield. The equity risk premium is the extra return investors expect for holding the stock market rather than bonds, usually somewhere around 5%. Beta measures how much the share moves with the market: a beta of 1.2 means that if the market moves 10%, the share tends to move about 12%.",
    "So with 3.5%, a beta of 1.2 and a 5.5% premium, that's 10.1%. For a small company I'd consider adding a size premium."
  ],
  followUps: [
    { ask: "Which has the higher beta, a utility or a software company?", say: "The software company. Its sales swing much more with the economy, while people keep paying their power bills in a recession, so a utility's beta is usually well below 1." },
    { ask: "What happens to the cost of equity if the company borrows more?", say: "It goes up. Shareholders are paid after the lenders, so more debt makes their slice riskier and raises beta. That's why you unlever and relever betas." },
    { ask: "Can beta be negative?", say: "In principle, for something that tends to rise when the market falls, like gold at times, but it's rare for an operating company and you wouldn't use it for one." }
  ],
  traps: [
    "Multiplying beta by the market's whole return (9%) instead of by the premium over the risk-free rate (5.5%).",
    "Using a US government bond yield for cash flows in Canadian dollars: match the currency.",
    "Describing beta as total volatility: it measures movement with the market only."
  ],
  terms: [
    { term: "CAPM", def: "Capital asset pricing model: a share's required return = risk-free rate + beta × equity risk premium." },
    { term: "Risk-free rate", def: "What you earn lending to the government by buying its bonds (loans that pay a fixed interest rate), in the same currency as the cash flows: the return for taking no risk." },
    { term: "Equity risk premium", def: "The extra yearly return investors expect for holding the stock market as a whole instead of government bonds." },
    { term: "Beta", def: "How much a share tends to move when the whole market moves: 1.2 means about 12% for a 10% market move." },
    { term: "Size premium", def: "An extra return added for small companies, which historically have been riskier and harder to trade than large ones." }
  ],
  checks: [
    { label: "Market expected return %", expr: "3.5+5.5", expect: 9 },
    { label: "Beta times premium %", expr: "1.2*5.5", expect: 6.6 },
    { label: "Cost of equity %", expr: "3.5+1.2*5.5", expect: 10.1 },
    { label: "Beta 1.2 on a 10% market move", expr: "1.2*10", expect: 12 },
    { label: "Beta 0.8 cost of equity %", expr: "3.5+0.8*5.5", expect: 7.9 },
    { label: "Quiz premium part %", expr: "1.5*5", expect: 7.5 },
    { label: "Quiz cost of equity %", expr: "4+1.5*5", expect: 11.5 }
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
  prereq: ["dcf-walk"],
  learn: [
    { type: "p", html: "A forecast stops after five or ten years, but the company doesn't. The <b>terminal value</b> answers: <b>what is every year after the forecast worth, in one number, as at the end of the last forecast year?</b> There are two ways to get it: assume steady growth forever, or assume you sell the business at a market multiple." },
    { type: "example", title: "The idea behind the growth formula: money forever", lines: [
      { label: "C$1 a year forever, at 10%", math: "1 ÷ 10%", result: "C$10" },
      { label: "Check: C$10 in the bank at 10%", math: "10 × 10%", result: "pays C$1 a year, forever" },
      { label: "Next year's C$10, growing 2% a year forever, at 10%", math: "10 ÷ (10% − 2%)", result: "C$125" }
    ], note: "Growth makes each future payment shrink less, and the sum simplifies to dividing by (rate − growth) instead of by the rate." },
    { type: "steps", title: "Method 1: perpetuity growth, on Northfield", steps: [
      { title: "1. Next year's cash", html: "The formula needs the first cash flow <i>after</i> the forecast: 2030's cash grown once at 2%. The model carries more decimals than it shows: 23.9555 × 1.02 = <b>24.43</b>.", lines: ["nf.fc.tg", "nf.fc.f5"], hi: ["nf.fc.f5"] },
      { title: "2. Divide by WACC minus growth", html: "Next year's cash ÷ (WACC − growth): 24.4346 ÷ (9.5% − 2%) = 24.4346 ÷ 0.075 = <b>325.80</b> (325.795 before rounding). That is a value as at the end of 2030, not today.", lines: ["nf.fc.wacc", "nf.fc.tg", "nf.fc.tv"], hi: ["nf.fc.tv"] },
      { title: "3. Discount it back five years", html: "1.095 is 1 + the 9.5% WACC. 325.80 ÷ 1.095⁵ = 325.80 ÷ 1.5742 = <b>206.95</b> in today's money. Typed from these rounded figures it gives 206.96; the cent is rounding, because the model carries the unrounded numbers.", lines: ["nf.fc.wacc", "nf.fc.tv", "nf.fc.pvtv"], hi: ["nf.fc.pvtv"] },
      { title: "A note on rounding", html: "Typing in the rounded 23.96 gives 325.86 instead; the 0.06 gap is rounding, not an error.", lines: ["nf.fc.f5", "nf.fc.tv"], hi: ["nf.fc.f5", "nf.fc.tv"] }
    ] },
    { type: "why", title: "Why must growth stay below the economy's long-run growth rate?", html: "Because \"forever\" is a long time. A company growing faster than the whole economy forever would eventually <i>be</i> the economy. So the rate is usually set around inflation to long-run nominal economic growth: roughly 2 to 3% for a Canadian company (the Bank of Canada targets 2% inflation; long-run nominal growth, meaning growth measured in ordinary dollars including inflation, runs around 3 to 4%). And growth must be below WACC: at equal rates the formula divides by zero, and above WACC it gives a meaningless negative value." },
    { type: "p", html: "<b>Method 2: exit multiple.</b> Assume the business is sold at the end of the forecast at a multiple of its <b>EBITDA</b> (operating profit before depreciation, the figure buyers price companies on), taken from what similar companies trade or sell for today. Northfield's 2030 EBITDA is 40.15; at a 10x multiple, the terminal value is about 401.5.", lines: ["nf.fc.ebitda5"], hi: ["nf.fc.ebitda5"] },
    { type: "why", title: "Why does an exit multiple work as a terminal value?", html: "A multiple is the growth formula in disguise. Value ÷ cash = 1 ÷ (WACC − g): at 9.5% and 2% that is 13.3x free cash flow. Northfield turns about 60% of its EBITDA into free cash flow, which is roughly 8x EBITDA. So a market multiple quietly bakes in the market's view of risk and growth.", lines: ["nf.fc.wacc", "nf.fc.tg", "nf.fc.f5", "nf.fc.ebitda5", "nf.fc.tvmult"], hi: ["nf.fc.f5", "nf.fc.ebitda5"] },
    { type: "example", title: "Sanity checks: use each method to test the other", lines: [
      { label: "Terminal value's share of enterprise value", math: "206.95 ÷ 288.23", result: "about 72%" },
      { label: "Multiple implied by the growth method", math: "325.80 ÷ 2030 EBITDA 40.15", result: "about 8.1x" },
      { label: "Exit at 10x instead", math: "40.15 × 10", result: "401.5" },
      { label: "Growth implied by a 10x exit", math: "(401.5 × 9.5% − 23.96) ÷ (401.5 + 23.96)", result: "about 3.3%" }
    ], note: "An 8.1x exit is plausible for a mature manufacturer (Northfield trades at 10.33x today, while still growing 6%). A 10x exit implies 3.3% growth forever, a little above the usual 2 to 3% band, so it leans rich for a mature company. If the implied number looks silly, revisit the assumption.", refs: ["nf.fc.wacc", "nf.fc.f5", "nf.fc.tv", "nf.fc.pvtv", "nf.fc.ev"] },
    { type: "why", title: "Why check the terminal value's share of the total?", html: "Because it tells you how much of the answer rests on guesses about the far future. Over half is normal for a healthy company. Around 85 to 90% or more suggests the forecast stops before the business reaches a steady state, and the result is only as good as two numbers: WACC and growth." },
    { type: "quiz", q: "Next year's cash flow is 10, WACC is 10% and growth forever is 2%. Terminal value?", options: ["100", "125", "500"], a: 1, why: "10 ÷ (10% − 2%) = 10 ÷ 0.08 = 125. Use next year's cash, divide by rate minus growth." }
  ],
  skeleton: [
    "Terminal value = value of all years after the forecast, as at the last forecast year.",
    "Perpetuity growth: final-year cash × (1 + g) ÷ (WACC − g); g about inflation to GDP, below WACC.",
    "Exit multiple: final-year EBITDA × a multiple from comparable companies or deals.",
    "Discount it back to today like the other years.",
    "Cross-check: implied multiple vs implied growth; watch its share of the total."
  ],
  say: [
    "There are two ways. With the perpetuity growth method, you take the final year's free cash flow, grow it one more year, and divide by WACC minus a long-term growth rate. That rate should be modest, around inflation to long-run GDP growth, so 2 to 3%, and always below WACC. With the exit multiple method, you multiply final-year EBITDA by a multiple taken from comparable companies or deals.",
    "Either way, the result is a value at the end of the forecast, so you still discount it back to today.",
    "I'd use one and cross-check with the other: what multiple does my growth rate imply, and what growth does my multiple imply? I'd also watch how much of the total value comes from the terminal value, since it's often well over half."
  ],
  followUps: [
    { ask: "Which method do bankers use more?", say: "In practice the exit multiple is very common because it ties to market data, with the growth method as a cross-check. The growth method is cleaner when there are no good comparables." },
    { ask: "Which gives the higher value?", say: "Neither by rule; it depends on the inputs. That's why you convert each into the other's terms and see whether either looks unreasonable." },
    { ask: "Why use next year's cash flow and not this year's?", say: "Because the formula values a stream that starts one year after the point you're standing at. Standing at the end of the forecast, the first payment is the year after." }
  ],
  traps: [
    "Using the final year's cash flow without growing it by (1 + g).",
    "Forgetting to discount the terminal value back, or discounting it one year too many.",
    "A growth rate at or above WACC, or far above long-run economic growth."
  ],
  terms: [
    { term: "Terminal value", def: "The value of every year after the forecast, in one number, as at the end of the forecast." },
    { term: "Perpetuity growth method", def: "Terminal value = next year's free cash flow ÷ (WACC − long-run growth). Also called the Gordon growth method." },
    { term: "Exit multiple method", def: "Terminal value = final-year EBITDA × a multiple from comparable companies or deals, as if the business were sold then." },
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." }
  ],
  checks: [
    { label: "Perpetuity C$1 at 10%", expr: "1/0.10", expect: 10 },
    { label: "Bank check", expr: "10*0.10", expect: 1 },
    { label: "Growing perpetuity", expr: "10/(0.10-0.02)", expect: 125 },
    { label: "Year 6 cash", expr: "18.975*Math.pow(1.06,4)*1.02", expect: 24.43 },
    { label: "Year 6 cash, 4 decimals", expr: "18.975*Math.pow(1.06,4)*1.02", expect: 24.4346, tol: 0.0001 },
    { label: "2030 cash, 4 decimals", expr: "18.975*Math.pow(1.06,4)", expect: 23.9555, tol: 0.0001 },
    { label: "TV before rounding", expr: "18.975*Math.pow(1.06,4)*1.02/0.075", expect: 325.795, tol: 0.001 },
    { label: "WACC minus g", expr: "0.095-0.02", expect: 0.075 },
    { label: "Terminal value (unrounded inputs)", expr: "18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)", expect: 325.80 },
    { label: "Discount factor", expr: "Math.pow(1.095,5)", expect: 1.5742 },
    { label: "PV of terminal value", expr: "18.975*Math.pow(1.06,4)*1.02/0.075/Math.pow(1.095,5)", expect: 206.95 },
    { label: "Rounded-input TV", expr: "23.96*1.02/0.075", expect: 325.86 },
    { label: "Rounding gap", expr: "23.96*1.02/0.075-18.975*Math.pow(1.06,4)*1.02/0.075", expect: 0.06, tol: 0.006 },
    { label: "2030 EBITDA", expr: "100*Math.pow(1.06,5)*0.30", expect: 40.15 },
    { label: "Exit TV at 10x", expr: "100*Math.pow(1.06,5)*0.30*10", expect: 401.5, tol: 0.05 },
    { label: "Implied growth, rounded inputs %", expr: "(401.5*0.095-23.96)/(401.5+23.96)*100", expect: 3.3, tol: 0.05 },
    { label: "Value / FCF multiple", expr: "1/(0.095-0.02)", expect: 13.3, tol: 0.05 },
    { label: "FCF as % of EBITDA 2030", expr: "18.975*Math.pow(1.06,4)/(100*Math.pow(1.06,5)*0.30)*100", expect: 60, tol: 0.5 },
    { label: "Rough multiple", expr: "13.3333*0.5967", expect: 8, tol: 0.05 },
    { label: "TV share of EV %", expr: "206.9539/288.2331*100", expect: 72, tol: 0.5 },
    { label: "Implied exit multiple", expr: "325.7948/(100*Math.pow(1.06,5)*0.30)", expect: 8.1, tol: 0.05 },
    { label: "Implied growth from 10x %", expr: "(401.4677*0.095-18.975*Math.pow(1.06,4))/(401.4677+18.975*Math.pow(1.06,4))*100", expect: 3.3, tol: 0.05 },
    { label: "Northfield EV/EBITDA today", expr: "310/30", expect: 10.33 },
    { label: "Quiz", expr: "10/0.08", expect: 125 },
    { label: "Rounded-input PV of TV", expr: "325.80/1.5742", expect: 206.96 }
  ]
});
// FILE-COMPLETE
