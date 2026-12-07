// DCF, Tier 2: seven likely follow-up questions (order 450 to 480).
// EV to share price, unlevering and relevering beta, unlevered vs levered cash flow, sensitivities,
// WACC as debt rises, the mid-year convention, and discount rates for small or early-stage companies.
// Numbers use the shared Northfield Co. base case (docs/SPEC.md section 5, C$ millions). Free cash flow
// for year t is 18.975 x 1.06^(t-1); the checks rebuild every figure from those inputs.

IBP.q({
  id: "dcf-ev-to-price",
  topic: "dcf",
  tier: 2,
  order: 450,
  ask: "Your DCF gives an enterprise value. How do you get to a share price?",
  alsoAsked: [
    "How do you go from enterprise value to equity value per share?",
    "Which share count do you divide by, and why diluted?"
  ],
  testing: "Whether you bridge from the whole business to the shareholders' slice correctly and use a diluted share count.",
  prereq: ["dcf-walk", "ev-bridge", "ev-diluted-shares"],
  learn: [
    { type: "p", html: "Enterprise value is the whole business, owned by everyone who funds it. Shareholders own what is left after everyone ranked ahead of them is paid. So: <b>subtract debt</b> (and any other claims that aren't the common shareholders', such as preferred shares and <b>non-controlling interests</b>, the outside owners' share of subsidiaries the company controls but doesn't fully own), <b>add cash</b>, then <b>divide by diluted shares</b>." },
    { type: "example", title: "Northfield (C$ millions)", lines: [
      { label: "Enterprise value from the DCF", math: "81.28 + 206.95", result: "288.23" },
      { label: "− Debt + cash", math: "288.23 − 50 + 40", result: "278.23" },
      { label: "÷ 20 million shares", math: "278.23 ÷ 20", result: "C$13.91" },
      { label: "Options: 1 million at a C$10 strike, tested at C$13.91", math: "1 − 10 ÷ 13.91", result: "0.28 million net new shares" },
      { label: "Diluted value per share", math: "278.23 ÷ 20.28", result: "C$13.72" }
    ], note: "Each new price changes the option count slightly, so models iterate; here it settles at C$13.73. Quick models often just test options at today's C$15 price: 20.33 million shares, C$13.68.", refs: ["nf.fc.pvsum", "nf.fc.pvtv", "nf.fc.ev"] },
    { type: "why", title: "Why add cash?", html: "The DCF valued the operations' cash flows. Cash already sitting in the bank isn't in those cash flows, yet shareholders own it, so it adds to their value. Debt is the lenders' claim on the business, so it comes off." },
    { type: "why", title: "Why diluted shares, and why at the DCF's own price?", html: "Option holders will buy shares at C$10 whenever a share is worth more than that, so they will share in the value. Ignoring them overstates what each existing share is worth. The <b>treasury stock method</b> assumes the C$10 million they pay is used to buy back shares, so only the net extra shares count. You test the options against the value you just calculated because the question is what a share is worth <i>on your valuation</i>.", lines: ["nf.mk.opts", "nf.mk.strike"], hi: ["nf.mk.strike"] },
    { type: "quiz", q: "Enterprise value 500, debt 120, cash 20, 40 million diluted shares. Value per share?", options: ["C$12.50", "C$10.00", "C$15.50"], a: 1, why: "500 − 120 + 20 = 400 of equity value; 400 ÷ 40 = C$10.00." }
  ],
  skeleton: [
    "Enterprise value − debt − preferred and non-controlling interests + cash = equity value.",
    "Divide by diluted shares, not basic.",
    "Options and warrants via treasury stock method, tested at the implied price (iterate).",
    "Northfield: 288.23 − 50 + 40 = 278.23; ÷ 20 = C$13.91; about C$13.72 diluted."
  ],
  say: [
    "The DCF gives enterprise value, the value of the whole business to all funders. To get to equity value I subtract debt and other claims that aren't the common shareholders', like preferred shares or non-controlling interests, and add cash, because cash belongs to shareholders but isn't in the operating cash flows.",
    "Then I divide by diluted shares: basic shares plus in-the-money options and warrants using the treasury stock method, and convertibles if they'd convert. I'd test the options at the implied share price, which makes it slightly circular, so models iterate.",
    "For example, 288 of enterprise value, minus 50 of debt plus 40 of cash, is 278 of equity; over 20 million shares that's about C$13.90, or about C$13.70 after options."
  ],
  followUps: [
    { ask: "What if the company has convertible debentures?", say: "If they're in the money at my implied price, I treat them as converted: add the shares and don't subtract them as debt. If they're out of the money, they stay as debt." },
    { ask: "Why not divide by basic shares?", say: "Because in-the-money options and convertibles will become shares, so basic shares overstate the value of each one." }
  ],
  traps: [
    "Subtracting cash instead of adding it when going from enterprise value to equity value.",
    "Dividing enterprise value, not equity value, by the share count."
  ],
  terms: [
    { term: "Equity value", def: "What the shareholders' slice of the company is worth: enterprise value minus debt and other claims ahead of shareholders, plus cash. For a listed company it also equals share price × diluted shares." },
    { term: "Treasury stock method", def: "Counts in-the-money options as if exercised, with the exercise cash used to buy back shares; only the net new shares are added." },
    { term: "Diluted shares", def: "Today's shares plus the net new shares that in-the-money options, warrants and convertibles would create. The count to divide equity value by." }
  ],
  checks: [
    { label: "Enterprise value", expr: "81.2792+206.9539", expect: 288.23 },
    { label: "Equity value", expr: "288.2331-50+40", expect: 278.23 },
    { label: "Basic per share", expr: "278.2331/20", expect: 13.91 },
    { label: "Net new shares at 13.91", expr: "1-10/13.91", expect: 0.28, tol: 0.006 },
    { label: "Diluted shares", expr: "20+1-10/13.91", expect: 20.28, tol: 0.006 },
    { label: "Diluted per share", expr: "278.2331/(20+1-10/13.91)", expect: 13.72 },
    { label: "Converged per share", expr: "(278.2331+10)/21", expect: 13.73 },
    { label: "Shares at C$15", expr: "20+1-10/15", expect: 20.33 },
    { label: "Per share at C$15 count", expr: "278.2331/(20+1-10/15)", expect: 13.68 },
    { label: "Quiz equity", expr: "500-120+20", expect: 400 },
    { label: "Quiz per share", expr: "400/40", expect: 10 },
    { label: "Spoken about 13.90", expr: "278.2331/20", expect: 13.9, tol: 0.02 },
    { label: "Spoken about 13.70", expr: "278.2331/(20+1-10/13.91)", expect: 13.7, tol: 0.03 }
  ]
});

IBP.q({
  id: "dcf-beta-relever",
  topic: "dcf",
  tier: 2,
  order: 455,
  ask: "Why and how do you unlever and relever beta?",
  alsoAsked: [
    "How do you get a beta for a private company?",
    "What is the difference between levered and unlevered beta?"
  ],
  testing: "Whether you know that a share's beta mixes business risk with borrowing risk, and can strip one out and put the right one back with the formula.",
  prereq: ["dcf-cost-of-equity"],
  learn: [
    { type: "p", html: "A share's observed beta (<b>levered beta</b>) mixes two risks: how risky the <i>business</i> is, and how much the company has <i>borrowed</i>. Borrowing makes shareholders' returns swing more, because lenders get paid first. When you borrow a beta from peer companies (because your company is private, or its own beta is unreliable), their debt levels are not yours. So you strip out the peers' borrowing to get <b>unlevered beta</b>, pure business risk, then add back your company's." },
    { type: "example", title: "One peer, relevered for Northfield (tax 25%)", lines: [
      { label: "Peer: levered beta 1.5, debt/equity 0.5", math: "1.5 ÷ (1 + (1 − 0.25) × 0.5) = 1.5 ÷ 1.375", result: "unlevered 1.09" },
      { label: "Northfield's debt/equity at market value", math: "50 ÷ 300", result: "0.167" },
      { label: "Relever", math: "1.09 × (1 + 0.75 × 0.167) = 1.09 × 1.125", result: "1.23" },
      { label: "Cost of equity with that beta", math: "3.5% + 1.227 × 5.5%", result: "10.25%" }
    ], note: "The cost of equity uses the relevered beta before rounding, 1.227. In practice you unlever every peer, take the median unlevered beta, and relever once. The result lands close to Northfield's own observed 1.2.", refs: ["nf.mk.eqv", "nf.mk.debt", "nf.mk.rf", "nf.mk.erp"], hi: ["nf.mk.eqv", "nf.mk.debt"] },
    { type: "why", title: "Why the (1 − tax) in the formula?", html: "Interest is tax-deductible, so the government effectively carries part of the debt's burden. Each dollar of debt adds a little less risk for shareholders than it would with no tax, so debt is counted after tax. The formula also assumes the company's debt itself carries no market risk; with very risky debt it overstates the effect." },
    { type: "quiz", q: "A peer has levered beta 1.2 and no debt. Its unlevered beta?", options: ["0.9", "1.2", "1.6"], a: 1, why: "With debt/equity of 0, the divisor is 1, so unlevered equals levered: 1.2." }
  ],
  skeleton: [
    "Levered beta = business risk + borrowing risk.",
    "Peers borrow differently, so strip it out: unlevered = levered ÷ (1 + (1 − t) × D/E).",
    "Take the peer median, relever at your company's D/E: × (1 + (1 − t) × D/E).",
    "Peer 1.5 at D/E 0.5 → 1.09 → Northfield at 0.167 → 1.23."
  ],
  say: [
    "A company's observed beta reflects two things: the risk of its business and the extra risk from its debt, since shareholders get paid after lenders. When I use peers' betas, say because the company is private, their debt levels differ from my company's, so I'd unlever each peer's beta: levered beta divided by one plus one minus the tax rate times debt over equity. That gives pure business risk.",
    "Then I take the median and relever at my company's own debt-to-equity, multiplying by the same factor. For example, a peer at 1.5 with debt half its equity unlevers to about 1.09; relevered at a debt-to-equity of about 0.17, that's about 1.23."
  ],
  followUps: [
    { ask: "Which is higher, levered or unlevered beta?", say: "Levered, whenever the company has debt, because debt makes the shareholders' returns more volatile. With no debt they're equal." }
  ],
  traps: [
    "Averaging peers' levered betas directly: mixes in their borrowing.",
    "Relevering at book debt/equity instead of market values or a target structure."
  ],
  terms: [
    { term: "Levered beta", def: "A share's observed beta, reflecting both business risk and the extra risk from the company's debt." },
    { term: "Unlevered beta", def: "Beta with the effect of debt removed: the risk of the business alone." },
    { term: "Debt/equity ratio", def: "Debt divided by the market value of equity: how heavily the company leans on borrowing." }
  ],
  checks: [
    { label: "Divisor", expr: "1+(1-0.25)*0.5", expect: 1.375 },
    { label: "Unlevered beta", expr: "1.5/1.375", expect: 1.09, tol: 0.006 },
    { label: "Northfield D/E", expr: "50/300", expect: 0.167, tol: 0.001 },
    { label: "Relever factor", expr: "1+0.75*50/300", expect: 1.125 },
    { label: "Relevered beta", expr: "1.5/1.375*1.125", expect: 1.23, tol: 0.006 },
    { label: "Relevered beta, 3 decimals", expr: "1.5/1.375*1.125", expect: 1.227, tol: 0.0006 },
    { label: "Cost of equity %", expr: "3.5+1.5/1.375*1.125*5.5", expect: 10.25 },
    { label: "Cost of equity, rounded beta %", expr: "3.5+1.227*5.5", expect: 10.25, tol: 0.006 },
    { label: "Hand check: 1.09 x 1.125", expr: "1.09*1.125", expect: 1.23, tol: 0.006 },
    { label: "Spoken 0.17", expr: "50/300", expect: 0.17, tol: 0.006 }
  ]
});

IBP.q({
  id: "dcf-unlevered-vs-levered",
  topic: "dcf",
  tier: 2,
  order: 460,
  ask: "Why use unlevered free cash flow and WACC rather than levered cash flow?",
  alsoAsked: [
    "Should you discount levered or unlevered free cash flow, and at what rate?",
    "What is levered free cash flow?"
  ],
  testing: "Whether you match each cash flow to the people who own it and the rate they demand, and know why bankers default to unlevered.",
  prereq: ["dcf-ufcf", "dcf-wacc"],
  learn: [
    { type: "p", html: "<b>Levered free cash flow</b> answers: how much cash is left for <i>shareholders alone</i> after the lenders get their interest and any required debt repayments? The rule is to match cash to its owners: cash for everyone goes with everyone's rate (WACC) and gives enterprise value; cash for shareholders goes with the shareholders' rate (cost of equity) and gives equity value directly." },
    { type: "example", title: "Northfield 2026 (C$ millions)", lines: [
      { label: "Unlevered free cash flow", math: "from the revenue build", result: "18.98" },
      { label: "− Interest after tax", math: "4 × (1 − 25%)", result: "3.00" },
      { label: "− Required debt repayment", math: "none assumed", result: "0" },
      { label: "= Levered free cash flow", math: "18.975 − 3.00", result: "15.98" }
    ], note: "Levered: discount at the 10.1% cost of equity. Unlevered: at the 9.5% WACC." },
    { type: "why", title: "Why do bankers prefer unlevered?", html: "Because it doesn't depend on how the company is financed. In an M&A deal the buyer will usually change the debt, so a value that rests on today's borrowing plan is fragile. Unlevered cash flow also avoids forecasting a debt schedule, and it lines up with enterprise-value multiples like EV/EBITDA. Levered DCFs are used mainly for banks and insurers, where debt is part of the business itself." },
    { type: "quiz", q: "You discount levered free cash flow at the cost of equity. What do you get?", options: ["Enterprise value", "Equity value", "Net debt"], a: 1, why: "Cash for shareholders at the shareholders' rate gives the shareholders' value: equity value." }
  ],
  skeleton: [
    "Match cash flow to its owners and their rate.",
    "Unlevered (before interest) at WACC → enterprise value.",
    "Levered (after interest and repayments) at cost of equity → equity value.",
    "Unlevered preferred: independent of financing, no debt schedule, matches EV multiples."
  ],
  say: [
    "It comes down to matching. Unlevered free cash flow is before interest, so it's available to lenders and shareholders, and you discount it at WACC, their blended return, to get enterprise value. Levered free cash flow is after interest and required debt repayments, so it belongs only to shareholders; you discount it at the cost of equity and get equity value directly.",
    "Bankers usually prefer unlevered because the answer doesn't depend on the current financing, which a buyer will often change, you don't have to forecast a debt schedule, and it lines up with enterprise value multiples. Done consistently, both should give a similar equity value."
  ],
  followUps: [
    { ask: "When would you use a levered DCF?", say: "For banks and insurers, where borrowing and lending is the business, so you can't separate operations from financing. Usually as a dividend discount model." }
  ],
  traps: [
    "Discounting levered cash flow at WACC, or unlevered at the cost of equity.",
    "Forgetting required debt repayments in levered free cash flow."
  ],
  terms: [
    { term: "Levered free cash flow", def: "Cash left for shareholders after interest and required debt repayments." },
    { term: "Cost of equity", def: "The yearly return shareholders require; the discount rate for levered cash flow." }
  ],
  checks: [
    { label: "UFCF", expr: "18.975", expect: 18.98, tol: 0.006 },
    { label: "After-tax interest", expr: "4*(1-0.25)", expect: 3 },
    { label: "Levered FCF", expr: "18.975-3-0", expect: 15.98, tol: 0.006 }
  ]
});

IBP.q({
  id: "dcf-sensitivity",
  topic: "dcf",
  tier: 2,
  order: 465,
  ask: "Which assumptions move a DCF most, and how do you sanity-check the terminal value?",
  alsoAsked: [
    "What would you sensitize in a DCF?",
    "What if the terminal value is 90% of the total?"
  ],
  testing: "Whether you know the discount rate and long-run growth dominate, can read a sensitivity grid, and can cross-check the terminal value.",
  prereq: ["dcf-terminal"],
  learn: [
    { type: "p", html: "The discount rate and the long-run growth rate move a DCF most, because both sit in the terminal value's denominator (WACC − g), and the terminal value is usually most of the answer. A <b>sensitivity table</b> recomputes the value per share for a grid of those two inputs, so you present a range, not a false-precise number." },
    { type: "table", caption: "Northfield value per share (C$)", head: ["WACC", "g 1.5%", "g 2.0%", "g 2.5%"], rows: [
      ["8.5%", "15.23", "16.18", "17.28"],
      ["9.5%", "13.22", "<b>13.91</b>", "14.71"],
      ["10.5%", "11.66", "12.18", "12.77"]
    ], note: "Every cell is a full rerun of the base case. One point of WACC moves the value by C$1.56 to C$2.57; half a point of growth by C$0.52 to C$1.10. Gaps widen as WACC − g narrows." },
    { type: "why", title: "Why is the effect lopsided?", html: "Value is roughly cash ÷ (WACC − g). At 9.5% and 2% that gap is 7.5 points; cut it to 6 points (8.5% and 2.5%) and the terminal value jumps by about a quarter. The closer WACC and growth get, the more each tenth of a point matters.", lines: ["nf.fc.wacc", "nf.fc.tg"], hi: ["nf.fc.wacc", "nf.fc.tg"] },
    { type: "p", html: "Sanity checks on the terminal value: (1) its share of enterprise value: Northfield's is about 72%; much above 85 to 90% means the forecast probably stops too early; (2) the exit multiple your growth rate implies (Northfield: about 8.1x EBITDA, against 10.3x for the company today); (3) the growth rate your exit multiple implies (a 10x exit implies about 3.3% forever, on the high side for a mature company). After those, revenue growth and margins are the next things to flex.", lines: ["nf.mk.evebitda", "nf.fc.tvshare", "nf.fc.tvmult"], hi: ["nf.fc.tvshare", "nf.fc.tvmult"] },
    { type: "tool", id: "dcf", caption: "Move WACC and growth and compare with the grid." },
    { type: "quiz", q: "Which change raises Northfield's value most?", options: ["WACC 9.5% → 8.5%", "Growth 2.0% → 2.5%", "Both are equal"], a: 0, why: "C$16.18 versus C$14.71: a point of WACC is worth more than half a point of growth." }
  ],
  skeleton: [
    "WACC and terminal growth move it most: both in the terminal value's denominator.",
    "Show a sensitivity grid and a range, not one number.",
    "Check terminal value share of the total (worry above about 85 to 90%).",
    "Cross-check implied exit multiple and implied growth; then flex revenue growth and margins."
  ],
  say: [
    "The discount rate and the terminal growth rate, or exit multiple, matter most, because the terminal value is usually most of the value and both inputs sit in its denominator. So I'd always show a sensitivity table of value per share across WACC and growth. In my example, one point more on WACC cuts the value per share by about 12%, and one point less adds about 16%.",
    "To sanity-check the terminal value, I'd look at its share of the total: well over half is normal, but at 85 or 90% the forecast probably isn't long enough. I'd also check the exit multiple implied by my growth rate against what comparable companies trade at, and the growth rate implied by my exit multiple against long-run economic growth. Then I'd flex revenue growth and margins."
  ],
  followUps: [
    { ask: "How would you reduce dependence on the terminal value?", say: "Extend the forecast until the company reaches a steady state, so more of the value sits in explicit years, and present scenarios." }
  ],
  traps: [
    "Treating a 75% terminal value share as an error: it's normal; flag it only when extreme.",
    "Presenting one precise share price with no range."
  ],
  terms: [
    { term: "Sensitivity table", def: "A grid showing the valuation under different combinations of two key assumptions." },
    { term: "Implied exit multiple", def: "Terminal value from the growth method divided by final-year EBITDA: the sale multiple your growth rate assumes." }
  ],
  checks: [
    { label: "8.5% / 1.5%", expr: "(18.975*(1-Math.pow(1.06/1.085,5))/(1.085-1.06)+18.975*Math.pow(1.06,4)*1.015/(0.085-0.015)/Math.pow(1.085,5)-10)/20", expect: 15.23 },
    { label: "8.5% / 2.0%", expr: "(18.975*(1-Math.pow(1.06/1.085,5))/(1.085-1.06)+18.975*Math.pow(1.06,4)*1.02/(0.085-0.02)/Math.pow(1.085,5)-10)/20", expect: 16.18 },
    { label: "8.5% / 2.5%", expr: "(18.975*(1-Math.pow(1.06/1.085,5))/(1.085-1.06)+18.975*Math.pow(1.06,4)*1.025/(0.085-0.025)/Math.pow(1.085,5)-10)/20", expect: 17.28 },
    { label: "9.5% / 1.5%", expr: "(18.975*(1-Math.pow(1.06/1.095,5))/(1.095-1.06)+18.975*Math.pow(1.06,4)*1.015/(0.095-0.015)/Math.pow(1.095,5)-10)/20", expect: 13.22 },
    { label: "9.5% / 2.0%", expr: "(18.975*(1-Math.pow(1.06/1.095,5))/(1.095-1.06)+18.975*Math.pow(1.06,4)*1.02/(0.095-0.02)/Math.pow(1.095,5)-10)/20", expect: 13.91 },
    { label: "9.5% / 2.5%", expr: "(18.975*(1-Math.pow(1.06/1.095,5))/(1.095-1.06)+18.975*Math.pow(1.06,4)*1.025/(0.095-0.025)/Math.pow(1.095,5)-10)/20", expect: 14.71 },
    { label: "10.5% / 1.5%", expr: "(18.975*(1-Math.pow(1.06/1.105,5))/(1.105-1.06)+18.975*Math.pow(1.06,4)*1.015/(0.105-0.015)/Math.pow(1.105,5)-10)/20", expect: 11.66 },
    { label: "10.5% / 2.0%", expr: "(18.975*(1-Math.pow(1.06/1.105,5))/(1.105-1.06)+18.975*Math.pow(1.06,4)*1.02/(0.105-0.02)/Math.pow(1.105,5)-10)/20", expect: 12.18 },
    { label: "10.5% / 2.5%", expr: "(18.975*(1-Math.pow(1.06/1.105,5))/(1.105-1.06)+18.975*Math.pow(1.06,4)*1.025/(0.105-0.025)/Math.pow(1.105,5)-10)/20", expect: 12.77 },
    { label: "Smallest WACC step", expr: "13.22-11.66", expect: 1.56 },
    { label: "Largest WACC step", expr: "17.28-14.71", expect: 2.57 },
    { label: "Smallest growth step", expr: "12.18-11.66", expect: 0.52 },
    { label: "Largest growth step", expr: "17.28-16.18", expect: 1.1 },
    { label: "Spread base", expr: "9.5-2", expect: 7.5 },
    { label: "Spread low", expr: "8.5-2.5", expect: 6 },
    { label: "TV jump", expr: "(7.5/6-1)*100", expect: 25 },
    { label: "TV jump with growth in the numerator %", expr: "(18.975*Math.pow(1.06,4)*1.025/0.06)/(18.975*Math.pow(1.06,4)*1.02/0.075)*100-100", expect: 25.6, tol: 0.05 },
    { label: "One point more WACC, % fall", expr: "(13.9117-12.1819)/13.9117*100", expect: 12, tol: 0.5 },
    { label: "One point less WACC, % rise", expr: "(16.1753-13.9117)/13.9117*100", expect: 16, tol: 0.5 },
    { label: "TV share %", expr: "206.9539/288.2331*100", expect: 72, tol: 0.5 },
    { label: "Implied multiple", expr: "325.7948/40.1468", expect: 8.1, tol: 0.05 },
    { label: "Today's multiple", expr: "310/30", expect: 10.3, tol: 0.05 },
    { label: "Implied growth at 10x %", expr: "(401.4677*0.095-23.9555)/(401.4677+23.9555)*100", expect: 3.3, tol: 0.05 }
  ]
});

IBP.q({
  id: "dcf-wacc-debt",
  topic: "dcf",
  tier: 2,
  order: 470,
  ask: "What happens to WACC as a company adds debt? Which is cheaper, debt or equity, and why?",
  alsoAsked: [
    "Why is the cost of equity higher than the cost of debt?",
    "If debt is cheaper, why not fund a company entirely with debt?"
  ],
  testing: "Whether you know debt is cheaper and why, and that WACC falls at first but rises once borrowing gets risky (a U-shape).",
  prereq: ["dcf-wacc", "dcf-beta-relever"],
  learn: [
    { type: "p", html: "Debt is cheaper for two reasons: <b>lenders rank first</b> (paid before shareholders, often with security), so they accept a lower return; and <b>interest is tax-deductible</b>, so 8% costs Northfield 6% after tax, against 10.1% for equity. Swapping equity for debt therefore lowers WACC, at first.", lines: ["nf.mk.tax", "nf.mk.rd", "nf.mk.rdat", "nf.mk.re"], hi: ["nf.mk.rdat", "nf.mk.re"] },
    { type: "example", title: "Illustrative: Northfield with more debt", lines: [
      { label: "Today: 14.3% debt", math: "85.7% × 10.1% + 14.3% × 6.0%", result: "9.51%" },
      { label: "30% debt, if both costs stayed put", math: "70% × 10.1% + 30% × 6.0%", result: "8.87%" },
      { label: "60% debt; shareholders now want 16%, lenders 12% (9% after tax)", math: "40% × 16% + 60% × 9%", result: "11.8%" }
    ], note: "The 60% line uses made-up but plausible costs to show the shape; they are not derived from a formula.", refs: ["nf.mk.rdat", "nf.mk.re", "nf.mk.we", "nf.mk.wd", "nf.mk.wacc"] },
    { type: "why", title: "Why doesn't WACC keep falling?", html: "Because the costs don't stay put. More debt makes the shareholders' leftover slice riskier (their beta rises), so the cost of equity climbs steadily. Past some point, lenders worry about default and charge more too, and the risk of financial distress (lost customers, forced sales) eats into value. So WACC traces a <b>U-shape</b>: it falls, bottoms out, then rises." },
    { type: "quiz", q: "Short answer: a company with little debt borrows a bit more. WACC most likely…", options: ["Falls", "Rises", "Cannot change"], a: 0, why: "At low debt the cheaper, tax-deductible debt dominates. At high debt the rising costs win and WACC goes up." }
  ],
  skeleton: [
    "Debt cheaper: lenders paid first, interest tax-deductible.",
    "At first, more debt lowers WACC.",
    "But cost of equity rises with debt, and lenders charge more as default risk grows.",
    "So WACC is U-shaped; where it goes depends on where the company sits."
  ],
  say: [
    "Debt is cheaper than equity: lenders get paid first and often have security, so they accept a lower return, and interest is tax-deductible, which lowers its cost further. Shareholders are paid last with no guaranteed return, so they demand more.",
    "So when a company with modest debt borrows more, WACC usually falls at first, because you're replacing expensive equity with cheap debt. But more debt also makes the equity riskier, so the cost of equity rises, and eventually lenders charge more for default risk too. Past some point WACC starts rising, so it's U-shaped. Without knowing where the company sits on that curve, the honest answer is that it depends, though for a lightly levered company it most likely falls."
  ],
  followUps: [
    { ask: "So why don't companies use all debt?", say: "Because the risk of not meeting payments rises: both lenders and shareholders charge more, and distress itself destroys value. Fast-growing companies with unsteady cash flow often can't borrow much at all." }
  ],
  traps: [
    "Saying WACC always falls with more debt because debt is cheaper.",
    "Saying equity is cheaper because it has no interest payments."
  ],
  terms: [
    { term: "Financial distress", def: "When a company struggles to meet its debt payments; it raises costs and loses value even before any default." }
  ],
  checks: [
    { label: "Today", expr: "300/350*10.1+50/350*6", expect: 9.51 },
    { label: "After-tax debt cost %", expr: "8*(1-0.25)", expect: 6 },
    { label: "30% debt, fixed costs", expr: "0.7*10.1+0.3*6", expect: 8.87 },
    { label: "12% after tax", expr: "12*(1-0.25)", expect: 9 },
    { label: "60% debt", expr: "0.4*16+0.6*9", expect: 11.8 }
  ]
});

IBP.q({
  id: "dcf-mid-year",
  topic: "dcf",
  tier: 2,
  order: 475,
  ask: "What is the mid-year convention?",
  alsoAsked: ["Why would you discount year one's cash flow by half a year?"],
  testing: "Whether you know cash arrives through the year, how the discount periods change, and that it raises the value.",
  prereq: ["dcf-walk"],
  learn: [
    { type: "p", html: "A basic DCF pretends each year's cash arrives on the last day of the year. In reality it trickles in all year, so on average it arrives halfway through. The <b>mid-year convention</b> discounts year one by 0.5 years, year two by 1.5, and so on. Less waiting means a higher value." },
    { type: "example", title: "Northfield (WACC 9.5%)", lines: [
      { label: "2026 cash, end of year", math: "18.975 ÷ 1.095", result: "17.33" },
      { label: "2026 cash, mid-year", math: "18.975 ÷ 1.095^0.5", result: "18.13" },
      { label: "Five years, mid-year", math: "81.28 × 1.095^0.5", result: "85.05" },
      { label: "Enterprise value, terminal value left at 5 years", math: "85.05 + 206.95", result: "292.01" },
      { label: "Value per share", math: "(292.01 − 10) ÷ 20", result: "C$14.10 (vs C$13.91)" },
      { label: "Growth-method terminal value also at 4.5 years", math: "(85.05 + 206.95 × 1.095^0.5 − 10) ÷ 20", result: "C$14.58" }
    ], note: "Typed from the rounded rows, 85.05 + 206.95 gives 292.00; the model's unrounded figures give 292.01, so the cent is rounding. Which terminal value moves? An exit-multiple terminal value stays at 5 years: it is a sale price at the end of the final year. A growth-method terminal value is built from cash that also arrives through each year, so the standard practice is to discount it 4.5 years.", refs: ["nf.mk.shares", "nf.fc.wacc", "nf.fc.pvsum", "nf.fc.pvtv", "nf.fc.nd", "nf.fc.ps"], hi: ["nf.fc.pvsum", "nf.fc.pvtv"] },
    { type: "why", title: "Why does every year rise by the same percentage?", html: "Each year waits half a year less, so every present value is multiplied by the same 1.095^0.5 (about 1.046). The five years together rise about 4.6%.", lines: ["nf.fc.wacc"], hi: ["nf.fc.wacc"] },
    { type: "quiz", q: "Switching on the mid-year convention makes the value…", options: ["Higher", "Lower", "Unchanged"], a: 0, why: "Cash is discounted for less time, so it is worth more today." }
  ],
  skeleton: [
    "Cash arrives through the year, not on 31 December.",
    "Discount periods 0.5, 1.5, 2.5…",
    "Raises value: Northfield C$13.91 → C$14.10 from the forecast years alone.",
    "Terminal value: exit multiple stays at 5 years; growth method moves to 4.5 (C$14.58)."
  ],
  say: [
    "A standard DCF assumes each year's cash flow arrives at the end of the year, but in reality a business earns cash throughout the year. The mid-year convention assumes it arrives on average halfway through, so you discount year one by half a year, year two by one and a half, and so on.",
    "Because the cash is discounted for less time, it raises the valuation slightly: in my example the forecast years alone take it from about C$13.90 to C$14.10 a share. With an exit multiple, the terminal value is still discounted from the end of the final year, since it represents a sale at that point; with the growth method, the standard approach pulls it back half a year too."
  ],
  followUps: [
    { ask: "When does it matter most?", say: "When a lot of value sits in the forecast years, and for businesses whose cash really does come in evenly. For seasonal businesses you'd think about when the cash actually arrives." }
  ],
  traps: ["Saying it lowers the value: less waiting means more value."],
  terms: [
    { term: "Mid-year convention", def: "Discounting each year's cash flow as if it arrived halfway through the year: periods 0.5, 1.5, 2.5 and so on." }
  ],
  checks: [
    { label: "End of year PV", expr: "18.975/1.095", expect: 17.33 },
    { label: "Mid-year PV", expr: "18.975/Math.pow(1.095,0.5)", expect: 18.13 },
    { label: "Five years mid-year", expr: "81.2792*Math.pow(1.095,0.5)", expect: 85.05 },
    { label: "EV mid-year", expr: "81.2792*Math.pow(1.095,0.5)+206.9539", expect: 292.01 },
    { label: "Per share", expr: "(81.2792*Math.pow(1.095,0.5)+206.9539-10)/20", expect: 14.10 },
    { label: "Per share TV at 4.5", expr: "((81.2792+206.9539)*Math.pow(1.095,0.5)-10)/20", expect: 14.58 },
    { label: "Per share TV at 4.5, rounded inputs", expr: "(85.05+206.95*Math.pow(1.095,0.5)-10)/20", expect: 14.58 },
    { label: "Per share rounded inputs", expr: "(292.01-10)/20", expect: 14.10 },
    { label: "Factor", expr: "Math.pow(1.095,0.5)", expect: 1.046, tol: 0.001 },
    { label: "Rise %", expr: "(Math.pow(1.095,0.5)-1)*100", expect: 4.6, tol: 0.05 },
    { label: "Spoken about 13.90", expr: "13.9117", expect: 13.9, tol: 0.02 },
    { label: "Rounded-input EV mid-year", expr: "85.05+206.95", expect: 292.00 }
  ]
});

IBP.q({
  id: "dcf-small-company",
  topic: "dcf",
  tier: 2,
  order: 480,
  ask: "How does the discount rate change for a small or early-stage company?",
  alsoAsked: [
    "What discount rate would you use for a startup?",
    "What is a size premium?"
  ],
  testing: "Whether you know small companies get a higher rate and why, and can separate standard practice from rough venture conventions.",
  prereq: ["dcf-cost-of-equity", "val-unprofitable"],
  learn: [
    { type: "p", html: "Smaller companies get a higher cost of equity, built up from the CAPM with extra pieces: a <b>size premium</b> (small companies have historically been riskier than CAPM alone suggests), a <b>company-specific premium</b> (one customer, one product, a thin management team), and allowance for <b>lower liquidity</b> (thinly traded shares are hard to sell without moving the price). Debt costs more too, if a lender will lend at all." },
    { type: "example", title: "Illustrative: a small company with Northfield's beta", lines: [
      { label: "CAPM part", math: "3.5% + 1.2 × 5.5%", result: "10.1%" },
      { label: "+ Size premium (illustrative)", math: "+ 3%", result: "13.1%" },
      { label: "+ Company-specific premium (illustrative)", math: "+ 2%", result: "15.1%" },
      { label: "C$10 in five years, at 10% / 15.1% / 30%", math: "10 ÷ 1.10⁵, 10 ÷ 1.151⁵, 10 ÷ 1.30⁵", result: "6.21 / 4.95 / 2.69" }
    ], note: "The premiums are judgement calls informed by published studies, not outputs of a formula.", refs: ["nf.mk.rf", "nf.mk.beta", "nf.mk.erp"], hi: ["nf.mk.beta"] },
    { type: "p", html: "For early-stage companies, venture investors use much higher target returns by <b>convention</b>: one widely cited set of ranges runs from about 25 to 35% for a company close to going public up to 50 to 70% for a start-up. These are rules of thumb, not a formula: they bundle the chance the company fails, the dilution from future rounds, and the illiquidity into one number." },
    { type: "why", title: "Why not just pile everything into the rate?", html: "A high rate treats every year's cash as equally uncertain. Often it's clearer to model the risk directly: scenarios or probabilities on the cash flows (will the product launch?), with a more normal rate. For early-stage companies a DCF is a cross-check at best, since nearly all the value sits in the terminal value; revenue multiples and recent financing prices usually anchor the valuation." },
    { type: "quiz", q: "Which of these is a convention rather than a formula?", options: ["CAPM cost of equity", "A 30% venture discount rate", "After-tax cost of debt"], a: 1, why: "Venture rates are rules of thumb that bundle several risks; the others are calculated." }
  ],
  skeleton: [
    "Higher rate: CAPM plus size premium, company-specific risk, illiquidity.",
    "Debt is pricier or unavailable.",
    "Early stage: venture target rates by convention, about 25 to 35% near an IPO up to 50 to 70% for a start-up.",
    "Better: model risk in the cash flows; DCF as cross-check, multiples and round prices as anchor."
  ],
  say: [
    "The discount rate goes up. For a small public or private company I'd start from CAPM and add a size premium, since small companies have historically been riskier than beta alone suggests, plus a company-specific premium for things like customer concentration, and allow for the fact that the shares are hard to sell. Borrowing costs more too.",
    "For an early-stage company, venture investors often use target rates from about 25% for a company close to going public up to 50% or more for a start-up, but that's a convention, not a formula; it lumps together failure risk, dilution and illiquidity. Where I can, I'd rather model the risk in the cash flows with scenarios, and I'd treat the DCF as a cross-check next to revenue multiples and recent financing prices."
  ],
  followUps: [
    { ask: "Would you apply a liquidity discount as well?", say: "Possibly, to the final value of a private stake, but I'd be careful not to double count it if I'd already raised the discount rate for illiquidity." }
  ],
  traps: [
    "Presenting a 30% venture rate as if it came from CAPM.",
    "Adding illiquidity in both the rate and a separate discount."
  ],
  terms: [
    { term: "Size premium", def: "Extra return added to the cost of equity for small companies, based on their history of higher risk." },
    { term: "Company-specific premium", def: "A judgement-based addition to the discount rate for risks particular to one company, such as reliance on a single customer." },
    { term: "Liquidity", def: "How easily you can sell a stake quickly without cutting the price." }
  ],
  checks: [
    { label: "CAPM part %", expr: "3.5+1.2*5.5", expect: 10.1 },
    { label: "Plus size %", expr: "10.1+3", expect: 13.1 },
    { label: "Plus specific %", expr: "13.1+2", expect: 15.1 },
    { label: "PV at 10%", expr: "10/Math.pow(1.10,5)", expect: 6.21 },
    { label: "PV at 15.1%", expr: "10/Math.pow(1.151,5)", expect: 4.95 },
    { label: "PV at 30%", expr: "10/Math.pow(1.30,5)", expect: 2.69 }
  ]
});
// FILE-COMPLETE
