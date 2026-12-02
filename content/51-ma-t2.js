// M&A, Tier 2: LBOs, the sale process, premiums, all-share mergers, buyer types, purchase price
// allocation, fairness opinions and earnouts (orders 552 to 585).
// LBO example: a generic services business, EBITDA C$10M, bought at 10x with 60% debt, held 5 years,
// sold at 10x. Every computed number shown on a page is listed in that question's `checks`.
// Loaded in the browser after app.js and under Node by test.js: only IBP.q() calls, no DOM use.

IBP.q({
  id: "ma-lbo-walk",
  topic: "ma",
  tier: 2,
  order: 552,
  ask: "Walk me through an LBO.",
  alsoAsked: ["What is a leveraged buyout?", "Why does a private equity fund use so much debt?"],
  testing: "Whether you understand why borrowing raises the buyer's return, can list the five steps, and know where the return comes from.",
  prereq: ["ma-why-buy"],
  learn: [
    { type: "p", html: "A <b>leveraged buyout (LBO)</b> is buying a company mostly with borrowed money, where the company's own cash flow repays the debt. The buyer is usually a <b>private equity fund</b>: a pool of investors' money that buys companies, improves them and sells them, typically within three to seven years." },
    { type: "example", title: "First principles: a house bought with a mortgage", lines: [
      { label: "House price", math: "40 of your money + 60 mortgage", result: "100" },
      { label: "Sell it later for 130, repay the mortgage", math: "130 − 60", result: "70 is yours" },
      { label: "House rose", math: "130 ÷ 100 − 1", result: "+30%" },
      { label: "Your money rose", math: "70 ÷ 40 − 1", result: "+75% (1.75x)" }
    ], note: "Ignoring mortgage interest. The lender gets a fixed amount back, so the whole gain lands on your smaller cheque." },
    { type: "why", title: "Why does debt raise the return?", html: "Lenders are paid a fixed amount and nothing more. Every dollar of increase in value belongs to the owner, but the owner only put in part of the price. Same gain, smaller cheque, bigger percentage return. The flip side: if the value falls, the owner's stake shrinks faster too." },
    { type: "steps", title: "The five steps", steps: [
      { title: "1. Purchase price", html: "Usually a multiple of EBITDA (yearly operating cash profit before interest and tax): 10 × EBITDA of 10 = 100." },
      { title: "2. Debt and equity split", html: "Borrow 60% (60), the fund puts in 40% (40) of its own money, called equity." },
      { title: "3. Project cash flows and pay down debt", html: "Forecast five years. The business's spare cash after interest, tax and investment repays debt: here 25, so debt falls from 60 to 35." },
      { title: "4. Exit", html: "Assume a sale after five years at a multiple of EBITDA, usually the same multiple as at entry, then repay the remaining debt." },
      { title: "5. Return", html: "<b>Multiple of money</b> (money back ÷ money in) and <b>IRR</b> (internal rate of return: the yearly compound return that turns the money in into the money back)." }
    ] },
    { type: "example", title: "The services business, line by line", lines: [
      { label: "Entry price", math: "10 × 10", result: "100" },
      { label: "Debt / fund equity", math: "100 × 60% ; 100 − 60", result: "60 ; 40" },
      { label: "EBITDA after 5 years at 5.44% a year", math: "10 × 1.0544<sup>5</sup>", result: "13.03" },
      { label: "Exit value at 10x", math: "13.03 × 10", result: "130.3" },
      { label: "Debt left after repaying 25", math: "60 − 25", result: "35" },
      { label: "Equity to the fund", math: "130.3 − 35", result: "95.3" },
      { label: "Multiple of money", math: "95.3 ÷ 40", result: "2.38x" },
      { label: "IRR", math: "2.38<sup>1/5</sup> − 1", result: "about 19% a year" }
    ], note: "Rules of thumb: 2x in five years is about 15% a year; 3x is about 25%." },
    { type: "why", title: "Why did the fund's 40 grow by 55.3?", html: "Three levers: <b>EBITDA growth</b> (3.03 more EBITDA × 10 = 30.3 more value), <b>debt paydown</b> (25 of value moved from the lenders to the fund) and <b>multiple expansion</b> (selling at a higher multiple than you paid: zero here). The exit multiple is kept equal to entry so the plan doesn't depend on market luck. Without debt, the fund would pay all 100 itself and get back the 130.3 sale price plus the 25 of cash the business generated, about 155.3, only about 1.55x (a little more in reality, since it would pay no interest)." },
    { type: "tool", id: "lbo", caption: "Step through the LBO: change the debt share, growth and exit multiple." },
    { type: "quiz", q: "Which is NOT a source of an LBO fund's return?", options: ["Paying down debt", "Growing EBITDA", "Selling at a higher multiple", "Paying a higher interest rate"], a: 3, why: "Higher interest is a cost: it leaves less cash to repay debt. The three levers are debt paydown, EBITDA growth and multiple expansion." }
  ],
  skeleton: [
    "A fund buys a company mostly with debt; the company's cash repays it.",
    "Debt magnifies the return: lenders get a fixed amount, the fund keeps all the gain.",
    "Steps: price, debt/equity split, project cash and pay down debt, exit, return (multiple and IRR).",
    "Returns come from debt paydown, EBITDA growth and multiple expansion."
  ],
  say: [
    "In an LBO, a private equity fund buys a company using mostly borrowed money, and the company's own cash flow pays the debt down. It's like buying a house with a mortgage: the lender gets a fixed amount back, so the gain lands on your smaller down payment.",
    "There are five steps. Set the purchase price, usually a multiple of EBITDA. Split it into debt and equity. Project the cash flows and use the spare cash to repay debt. Assume an exit after about five years, usually at the entry multiple. Then calculate the return as a multiple of money and an IRR.",
    "For example, buy at 10 times 10 of EBITDA with 60 of debt, grow EBITDA to about 13 and repay 25, and the fund's 40 becomes about 95, roughly 2.4 times or 19% a year. The return comes from debt paydown, EBITDA growth and any multiple expansion."
  ],
  followUps: [
    { ask: "What happens if the business does badly?", say: "Debt magnifies losses too. If the business were sold for 70 with 35 of debt left, the fund would get 35 back on its 40. With too much debt it can't meet interest at all and the lenders take over." },
    { ask: "Why is a lower entry price so important?", say: "Every dollar saved at entry is a dollar more of the exit value for the fund, on a smaller cheque, so price discipline drives the IRR directly." }
  ],
  traps: [
    "Forgetting to subtract the remaining debt at exit.",
    "Relying on a higher exit multiple to make the numbers work.",
    "Saying debt makes the business more valuable: it changes who gets the value, and adds risk."
  ],
  terms: [
    { term: "LBO (leveraged buyout)", def: "Buying a company mostly with borrowed money that the company's own cash flow repays." },
    { term: "Private equity fund", def: "A pool of investors' money that buys companies, improves them and sells them within a few years." },
    { term: "Multiple of money", def: "Money returned ÷ money invested, for example 2.38x." },
    { term: "IRR (internal rate of return)", def: "The yearly compound return that turns the money invested into the money returned." },
    { term: "Multiple expansion", def: "Selling a business at a higher multiple of EBITDA than you paid." }
  ],
  checks: [
    { label: "House equity at sale", expr: "130-60", expect: 70 },
    { label: "House rise %", expr: "(130/100-1)*100", expect: 30 },
    { label: "Equity rise %", expr: "(70/40-1)*100", expect: 75 },
    { label: "Equity multiple", expr: "70/40", expect: 1.75 },
    { label: "Entry price", expr: "10*10", expect: 100 },
    { label: "Debt", expr: "100*0.6", expect: 60 },
    { label: "Equity", expr: "100-60", expect: 40 },
    { label: "EBITDA year 5", expr: "10*Math.pow(1.0544,5)", expect: 13.03, tol: 0.01 },
    { label: "Exit value", expr: "10*Math.pow(1.0544,5)*10", expect: 130.3, tol: 0.05 },
    { label: "Debt left", expr: "60-25", expect: 35 },
    { label: "Exit equity", expr: "10*Math.pow(1.0544,5)*10-35", expect: 95.3, tol: 0.05 },
    { label: "Multiple of money", expr: "(10*Math.pow(1.0544,5)*10-35)/40", expect: 2.38, tol: 0.01 },
    { label: "IRR %", expr: "(Math.pow((10*Math.pow(1.0544,5)*10-35)/40,0.2)-1)*100", expect: 19, tol: 0.1 },
    { label: "2x rule %", expr: "(Math.pow(2,0.2)-1)*100", expect: 15, tol: 0.2 },
    { label: "3x rule %", expr: "(Math.pow(3,0.2)-1)*100", expect: 25, tol: 0.5 },
    { label: "Value from EBITDA growth", expr: "(10*Math.pow(1.0544,5)-10)*10", expect: 30.3, tol: 0.05 },
    { label: "Extra EBITDA", expr: "10*Math.pow(1.0544,5)-10", expect: 3.03, tol: 0.01 },
    { label: "Total gain", expr: "10*Math.pow(1.0544,5)*10-35-40", expect: 55.3, tol: 0.05 },
    { label: "Gain split", expr: "30.3+25+0", expect: 55.3 },
    { label: "No-debt proceeds", expr: "130.3+25", expect: 155.3 },
    { label: "No-debt multiple", expr: "155.3/100", expect: 1.55, tol: 0.01 },
    { label: "Downside: fund gets", expr: "70-35", expect: 35 },
    { label: "Spoken: about 2.4x", expr: "95.3/40", expect: 2.4, tol: 0.05 }
  ]
});

IBP.q({
  id: "ma-lbo-candidate",
  topic: "ma",
  tier: 2,
  order: 554,
  ask: "What makes a good LBO candidate, and why does an LBO usually give the lowest valuation?",
  alsoAsked: ["Why is an LBO analysis a floor valuation?", "Would a cash-burning start-up be a good LBO?"],
  testing: "Whether you can link each trait to the need to repay debt, and explain why a financial buyer's price is capped by its required return.",
  prereq: ["ma-lbo-walk"],
  learn: [
    { type: "p", html: "An LBO only works if the company can carry a lot of debt and repay it from its own cash. So every trait of a good candidate comes back to one question: will there be steady spare cash for the lenders?" },
    { type: "steps", title: "What a good candidate looks like", steps: [
      { title: "Stable, predictable cash flow", html: "Interest must be paid every quarter, in good years and bad. Recurring customers and contracts help." },
      { title: "Low capital spending needs", html: "Cash spent replacing equipment can't go to the lenders." },
      { title: "Room to cut costs or improve", html: "Gives the fund a way to grow EBITDA that it controls." },
      { title: "Strong assets", html: "Equipment, property or receivables that lenders can take as security make them willing to lend more and cheaper." },
      { title: "Little existing debt", html: "Leaves room to borrow." },
      { title: "A reasonable price and a clear exit", html: "Paying less raises the return; the fund also needs a likely buyer in five years." }
    ] },
    { type: "why", title: "Why does an LBO usually set the floor?", html: "A financial buyer has no synergies: it earns only what the business makes on its own plus the boost from debt. And it needs a high return, often quoted as 20% a year or more (a convention, not a rule). So its maximum price is whatever still delivers that return. A strategic buyer can add its synergies and pay more. If a company ever traded well below what a fund could pay, a fund would buy it, which is why the LBO value works as a floor." },
    { type: "example", title: "The most a fund would pay for the services business to earn 20%", lines: [
      { label: "Equity worth at exit (from the LBO walk)", math: "", result: "95.3" },
      { label: "Most equity it can put in", math: "95.3 ÷ 1.2<sup>5</sup>", result: "38.3" },
      { label: "Plus the same 60 of debt (lenders size it on what the business can repay, not on the price)", math: "38.3 + 60", result: "98.3" },
      { label: "As a multiple of EBITDA 10", math: "98.3 ÷ 10", result: "9.8x" }
    ], note: "Simplification: with the same 60 of debt, the same growth and the same exit, the fund still gets 95.3 at exit whatever it paid. At 10x the return was about 19%, just short of 20%, so this fund's ceiling is just under 10x." },
    { type: "quiz", q: "Why is an early-stage company burning cash a poor LBO candidate?", options: ["It has no cash flow to pay interest", "Its shares are too cheap", "It has too many assets"], a: 0, why: "Debt is repaid from cash flow. A company that burns cash can't service it, and few lenders would fund it." }
  ],
  skeleton: [
    "Everything comes back to repaying debt from steady cash.",
    "Traits: stable cash flow, low capital spending, cost upside, strong assets, low existing debt, sensible price and exit.",
    "Floor: a fund has no synergies and needs a 20%+ return, so its price is capped.",
    "Strategics can pay more because they add synergies."
  ],
  say: [
    "A good LBO candidate is one that can carry a lot of debt and repay it from its own cash. So I'd look for stable, predictable cash flow, low capital spending needs, room to cut costs, solid assets lenders can lend against, little existing debt, and a reasonable price with a clear exit in about five years.",
    "An LBO usually gives the lowest valuation because a private equity fund has no synergies, and it needs a high return, often 20% a year or more. Its maximum price is whatever still hits that return. A strategic buyer can count on synergies and pay more. So the LBO value acts as a floor: if a company traded well below it, a fund would step in and buy it."
  ],
  followUps: [
    { ask: "When might a fund pay as much as a strategic buyer?", say: "When it already owns a similar company it can merge the target into, which gives it synergies, or when debt is cheap and plentiful, which raises the price it can afford." }
  ],
  traps: [
    "Listing traits without linking them to repaying debt.",
    "Saying an LBO is always lowest: it is usually the floor, not a law."
  ],
  terms: [
    { term: "Financial buyer", def: "A buyer, usually a private equity fund, that owns a company for the investment return and sells it later." },
    { term: "Strategic buyer", def: "A company in the same or a related business that plans to keep the target and combine operations." },
    { term: "Required return", def: "The yearly return an investor needs before it will invest; for a fund often 20% or more." },
    { term: "Security (for a loan)", def: "Assets a lender can take if the loan isn't repaid." }
  ],
  checks: [
    { label: "Max equity", expr: "95.3/Math.pow(1.2,5)", expect: 38.3, tol: 0.01 },
    { label: "Max price", expr: "38.3+60", expect: 98.3 },
    { label: "Max multiple", expr: "98.3/10", expect: 9.8, tol: 0.05 }
  ]
});

IBP.q({
  id: "ma-sell-side-process",
  topic: "ma",
  tier: 2,
  order: 560,
  ask: "Walk me through a sell-side M&A process.",
  alsoAsked: ["What does an analyst do in a sale process?", "What is a CIM?"],
  testing: "Whether you know the stages of selling a company in order, the documents at each stage, and what the junior banker actually does.",
  prereq: ["ma-why-buy"],
  learn: [
    { type: "p", html: "<b>Sell-side</b> means the bank advises the company (or its owners) that is being sold. The usual format is an <b>auction</b>: several buyers bid in rounds, which creates competition on price. It typically takes several months." },
    { type: "steps", title: "The stages, and what the junior banker does", steps: [
      { title: "1. Pitch and engagement", html: "The bank pitches for the job and signs an <b>engagement letter</b> (the contract setting its role and fee, mostly paid only if a deal closes). Junior: pitch book, valuation, list of likely buyers." },
      { title: "2. Teaser and CIM", html: "The <b>teaser</b> is a one-to-two page anonymous summary to spark interest. The <b>confidential information memorandum (CIM)</b> is the full sales document: business, market, management, financials. Junior: drafts both and builds the financial model." },
      { title: "3. Contact buyers, sign NDAs", html: "Send teasers to the buyer list. Interested buyers sign a <b>non-disclosure agreement (NDA)</b>, a promise to keep the information confidential, then receive the CIM. Junior: tracks every contact and document." },
      { title: "4. First-round bids", html: "Buyers send non-binding <b>indications of interest</b>: a price range and key terms. Junior: compares bids side by side; the best few go through." },
      { title: "5. Management presentations and data room", html: "Shortlisted buyers meet management and do <b>due diligence</b> (checking the business) in the <b>data room</b>, an online folder of contracts, financials and other documents. Junior: runs the data room and answers questions." },
      { title: "6. Final bids", html: "Binding offers, usually with a marked-up draft of the purchase agreement. Junior: compares price and terms." },
      { title: "7. Negotiate the agreement", html: "Price, adjustments, conditions and protections are settled in the <b>definitive agreement</b>, then signed and announced. For a public target the bank often gives a fairness opinion." },
      { title: "8. Closing", html: "Approvals (shareholder vote, court approval for a Canadian plan of arrangement, regulators if needed), then the money changes hands. Junior: closing checklists and the flow of funds." }
    ] },
    { type: "why", title: "Why run an auction in rounds?", html: "Competition lifts the price, and rounds let the seller share sensitive information only with serious buyers. A <b>targeted auction</b> (a few buyers) or a one-on-one <b>negotiated sale</b> trades some price tension for speed and confidentiality." },
    { type: "quiz", q: "What does a buyer receive after signing an NDA?", options: ["The teaser", "The CIM", "The final purchase agreement"], a: 1, why: "The anonymous teaser comes first; the NDA unlocks the confidential information memorandum." }
  ],
  skeleton: [
    "Prepare: engagement, model, buyer list, teaser and CIM.",
    "Market: contact buyers, NDAs, CIM, first-round non-binding bids.",
    "Diligence: management presentations, data room.",
    "Final binding bids, negotiate and sign the agreement.",
    "Approvals and closing."
  ],
  say: [
    "A sell-side process usually runs as an auction in a few stages.",
    "First, preparation: the bank is engaged, builds the model and valuation, draws up a buyer list, and writes a teaser, an anonymous one-pager, and the confidential information memorandum, the full sales document.",
    "Then marketing: buyers get the teaser, interested ones sign NDAs and receive the CIM, and they send non-binding first-round bids.",
    "The shortlist meets management and does due diligence in the data room, then submits binding final bids with a marked-up purchase agreement. We negotiate with the best bidder, sign and announce, get shareholder, court or regulatory approvals, and close.",
    "As a junior, I'd be building the model, drafting the CIM, tracking buyers and running the data room."
  ],
  followUps: [
    { ask: "Broad auction or targeted?", say: "Broad maximises competition but leaks more information and distracts the business. Targeted is quicker and more confidential, and suits a business with a few obvious buyers." }
  ],
  traps: [
    "Confusing first-round non-binding bids with binding final bids.",
    "Skipping the junior banker's role when asked what you would do."
  ],
  terms: [
    { term: "Sell-side", def: "Advising the company or owners selling a business." },
    { term: "Teaser", def: "A short anonymous summary sent to possible buyers to test interest." },
    { term: "CIM (confidential information memorandum)", def: "The detailed sales document given to buyers who sign an NDA." },
    { term: "NDA (non-disclosure agreement)", def: "A buyer's promise to keep the seller's information confidential." },
    { term: "Indication of interest", def: "A non-binding first-round bid: a price range and key terms." },
    { term: "Due diligence and data room", def: "A buyer's checking of the business, using an online folder of the company's documents." },
    { term: "Definitive agreement", def: "The signed, binding purchase agreement." }
  ],
  checks: []
});

IBP.q({
  id: "ma-premium",
  topic: "ma",
  tier: 2,
  order: 565,
  ask: "Why do buyers pay a premium, and how do you judge whether it is reasonable?",
  alsoAsked: ["What is a control premium?", "What premium is typical?"],
  testing: "Whether you can explain why a premium is paid, measure it from the right price, and test it against precedents and synergies.",
  prereq: ["ma-synergies"],
  learn: [
    { type: "p", html: "A <b>control premium</b> is how much more than the market share price a buyer pays to own the whole company. It is measured from the <b>unaffected share price</b>: the price before news or rumours of the deal pushed it up." },
    { type: "example", title: "Measuring it", lines: [
      { label: "Unaffected price, offer price", math: "C$8.00 ; C$10.00", result: "" },
      { label: "Premium", math: "10 ÷ 8 − 1", result: "25%" },
      { label: "In total, 20M shares", math: "20 × (10 − 8)", result: "C$40M" }
    ] },
    { type: "why", title: "Why pay more than the market price?", html: "The share price is what investors pay for a small, passive stake. Owning all of it brings control of strategy and cash, plus the synergies only this buyer can capture. And shareholders need a reason to sell instead of keeping shares the market values at C$8." },
    { type: "p", html: "A common rule of thumb for public companies is a premium of roughly <b>20 to 40%</b> over the unaffected price, often around 30%. It varies because it depends on how many bidders are competing, how much synergy the buyer expects, whether the shares were already cheap or had already run up, and market conditions. Judge a premium two ways: against <b>precedents</b> (premiums paid in similar recent deals) and against the value of the <b>synergies</b>." },
    { type: "example", title: "Synergy test (from the synergies question)", lines: [
      { label: "After-tax savings, valued at 10%", math: "4.5 ÷ 10%", result: "C$45M" },
      { label: "Most the buyer can pay without losing value", math: "160 + 45", result: "C$205M" },
      { label: "Per share", math: "205 ÷ 20", result: "C$10.25" }
    ], note: "Offer of C$10.00 (premium C$40M) is below the C$45M synergy value, so the buyer keeps some of the gain." },
    { type: "quiz", q: "Why measure the premium from the unaffected price?", options: ["Because rumours may have already lifted the price", "Because it is always lower than book value", "Because regulators require it"], a: 0, why: "If the stock jumped on rumours, measuring from that price would understate how much the buyer is really paying above the market." }
  ],
  skeleton: [
    "Premium: offer price above the unaffected share price.",
    "Why: control, synergies, and giving holders a reason to sell.",
    "Rule of thumb roughly 20 to 40%; varies with competition, synergies and market conditions.",
    "Judge it against precedent premiums and the value of synergies."
  ],
  say: [
    "Buyers pay a premium because the market price reflects a small passive stake, while the buyer gets control of the whole company and its cash, plus synergies only it can capture, and shareholders need a reason to sell.",
    "I'd measure it from the unaffected share price, before any rumours. A typical range quoted is roughly 20 to 40%, but it varies a lot.",
    "To judge it, I'd compare it with premiums in similar recent deals, and check it against the value of the synergies. For example, if the target is worth 160 on the market and synergies are worth about 45, paying 200 is a 25% premium that the synergies still cover. If the premium exceeds the synergy value, the buyer is giving value away."
  ],
  followUps: [
    { ask: "Why might a premium be lower in a merger of two small companies?", say: "In a share-for-share merger both sets of holders stay owners of the combined company, and neither is clearly taking control, so premiums are often small." }
  ],
  traps: [
    "Measuring from a share price already lifted by rumours.",
    "Quoting a premium range as a fixed rule."
  ],
  terms: [
    { term: "Control premium", def: "The amount above the market share price paid to own the whole company." },
    { term: "Unaffected share price", def: "The share price before news or rumours of the deal moved it." },
    { term: "Precedents", def: "Similar past deals used to compare prices and premiums." }
  ],
  checks: [
    { label: "Premium %", expr: "(10/8-1)*100", expect: 25 },
    { label: "Premium C$M", expr: "20*(10-8)", expect: 40 },
    { label: "Synergy value", expr: "4.5/0.10", expect: 45 },
    { label: "Max price", expr: "160+45", expect: 205 },
    { label: "Max per share", expr: "205/20", expect: 10.25 },
    { label: "Target market value", expr: "20*8", expect: 160 },
    { label: "Offer total", expr: "20*10", expect: 200 }
  ]
});

IBP.q({
  id: "ma-exchange-ratio",
  topic: "ma",
  tier: 2,
  order: 570,
  ask: "In an all-share merger, how is the exchange ratio set and who ends up owning what?",
  alsoAsked: ["Fixed exchange ratio or fixed value: what's the difference?", "Two small caps merge for shares. How do you analyse it?"],
  testing: "Whether you can compute the exchange ratio, new shares and ownership split, and explain who bears share-price risk.",
  prereq: ["ma-premium"],
  learn: [
    { type: "p", html: "In an all-share deal the target's holders get buyer shares instead of cash. The <b>exchange ratio</b> answers: how many buyer shares does each target share become? It equals the offer price per target share ÷ the buyer's share price." },
    { type: "example", title: "Buyer: 30M shares at C$5. Target: 20M shares at C$2, offered C$2.50", lines: [
      { label: "Premium", math: "2.50 ÷ 2.00 − 1", result: "25%" },
      { label: "Exchange ratio", math: "2.50 ÷ 5.00", result: "0.5 buyer shares each" },
      { label: "New buyer shares issued", math: "20 × 0.5", result: "10M" },
      { label: "Total shares after", math: "30 + 10", result: "40M" },
      { label: "Target holders own", math: "10 ÷ 40", result: "25%" },
      { label: "Buyer holders own", math: "30 ÷ 40", result: "75%" }
    ] },
    { type: "p", html: "Between signing and closing the buyer's price moves, so the deal must say what is fixed. A <b>fixed exchange ratio</b> fixes the number of shares; a <b>fixed value</b> fixes the dollar amount and lets the share count float." },
    { type: "example", title: "If the buyer's price falls to C$4 before closing", lines: [
      { label: "Fixed ratio: value per target share", math: "0.5 × 4", result: "C$2.00 (premium gone)" },
      { label: "Fixed value: new ratio", math: "2.50 ÷ 4", result: "0.625" },
      { label: "Fixed value: new shares", math: "50 ÷ 4", result: "12.5M" },
      { label: "Fixed value: target holders own", math: "12.5 ÷ 42.5", result: "29.4%" }
    ], note: "Offer value 20M × C$2.50 = C$50M." },
    { type: "why", title: "Why do the two sides prefer different structures?", html: "A fixed ratio puts the share-price risk on the target's holders but fixes the buyer's dilution, so buyers like it. A fixed value protects the seller's price but can force the buyer to issue many more shares. A <b>collar</b>, which fixes the ratio only within a price band, is a common compromise." },
    { type: "quiz", q: "Buyer at C$10, offer C$3 per target share. Exchange ratio?", options: ["0.3", "3.33", "0.03"], a: 0, why: "Offer per share ÷ buyer price = 3 ÷ 10 = 0.3 buyer shares per target share." }
  ],
  skeleton: [
    "Exchange ratio = offer price per target share ÷ buyer share price.",
    "New shares = target shares × ratio; ownership = each side's shares ÷ total.",
    "Fixed ratio: seller bears price risk, buyer knows dilution.",
    "Fixed value: seller knows the price, buyer's share count floats; a collar splits the difference."
  ],
  say: [
    "The exchange ratio is the offer price per target share divided by the buyer's share price. Say the buyer trades at 5 dollars and offers 2.50 for each target share: the ratio is 0.5. With 20 million target shares, the buyer issues 10 million new shares, so out of 40 million total, target holders own 25% and the buyer's holders 75%.",
    "Then you decide what's fixed. With a fixed ratio, the share count is locked, so if the buyer's stock falls, the target's holders get less value. With a fixed value, the dollar amount is locked and the buyer issues more shares if its price falls. Buyers prefer fixed ratios, sellers fixed value, and a collar is the usual compromise."
  ],
  followUps: [
    { ask: "If both companies lose money, how do you judge the split?", say: "EPS doesn't help, so compare ownership with contribution: what share of the combined revenue, cash, assets or pipeline each side brings, against the share of the company each side ends up owning." }
  ],
  traps: [
    "Dividing the buyer's price by the offer price, upside down.",
    "Forgetting to add the new shares to the buyer's existing shares when computing ownership."
  ],
  terms: [
    { term: "Exchange ratio", def: "How many buyer shares each target share is exchanged for." },
    { term: "Fixed exchange ratio", def: "The number of buyer shares per target share is locked; the value floats with the buyer's price." },
    { term: "Fixed value", def: "The dollar value per target share is locked; the number of buyer shares floats." },
    { term: "Collar", def: "A band of buyer share prices within which the ratio (or value) stays fixed." },
    { term: "Contribution analysis", def: "Comparing what each side contributes to the combined company with what share of it each side ends up owning." }
  ],
  checks: [
    { label: "Premium %", expr: "(2.5/2-1)*100", expect: 25 },
    { label: "Exchange ratio", expr: "2.5/5", expect: 0.5 },
    { label: "New shares", expr: "20*0.5", expect: 10 },
    { label: "Total shares", expr: "30+10", expect: 40 },
    { label: "Target ownership %", expr: "10/40*100", expect: 25 },
    { label: "Buyer ownership %", expr: "30/40*100", expect: 75 },
    { label: "Fixed ratio value", expr: "0.5*4", expect: 2 },
    { label: "Fixed value ratio", expr: "2.5/4", expect: 0.625 },
    { label: "Fixed value new shares", expr: "50/4", expect: 12.5 },
    { label: "Fixed value ownership %", expr: "12.5/42.5*100", expect: 29.4, tol: 0.05 },
    { label: "Offer value", expr: "20*2.5", expect: 50 },
    { label: "Fixed value total shares", expr: "30+12.5", expect: 42.5 },
    { label: "Quiz ratio", expr: "3/10", expect: 0.3 }
  ]
});

IBP.q({
  id: "ma-strategic-vs-financial",
  topic: "ma",
  tier: 2,
  order: 575,
  ask: "Who pays more, a strategic buyer or a financial buyer, and why?",
  alsoAsked: ["Can private equity ever outbid a strategic buyer?"],
  testing: "Whether you know strategic buyers usually pay more because of synergies, and when a financial buyer can still win.",
  prereq: ["ma-lbo-candidate", "ma-synergies"],
  learn: [
    { type: "p", html: "A <b>strategic buyer</b> is a company in the same or a related business that plans to keep and combine the target. A <b>financial buyer</b> is usually a private equity fund that owns the target for a return and sells it in a few years." },
    { type: "why", title: "Why does the strategic usually pay more?", html: "Its ceiling is the target's stand-alone value plus the synergies it can capture. The fund's ceiling is the price that still earns its required return, often 20% a year or more, with no synergies." },
    { type: "example", title: "Strategic ceiling (from the synergies question)", lines: [
      { label: "Stand-alone value + synergy value", math: "160 + 45", result: "205" }
    ], note: "A fund with no synergies must stay well below this to hit its return." },
    { type: "steps", title: "When a financial buyer can win", steps: [
      { title: "It owns a similar company", html: "Merging the target into a company it already owns gives the fund synergies of its own." },
      { title: "Debt is cheap and plentiful", html: "More borrowing at low rates raises the price it can afford." },
      { title: "No strategic buyer can act", html: "Competition rules, a weak balance sheet or no strategic interest." },
      { title: "Management or the seller want it", html: "Founders who want to stay and keep a stake, or a seller who values speed and certainty." }
    ] },
    { type: "quiz", q: "Which usually gives a private equity fund room to pay up?", options: ["Owning a similar company it can merge the target into", "A higher required return", "Rising interest rates"], a: 0, why: "That creates synergies. A higher required return or dearer debt lowers what it can pay." }
  ],
  skeleton: [
    "Strategic usually pays more: it adds synergies.",
    "Financial buyer's price is capped by its required return, often 20%+.",
    "A fund can win with a related portfolio company, cheap debt, or no strategic able to act."
  ],
  say: [
    "Usually the strategic buyer pays more. Its maximum price is the target's stand-alone value plus the synergies it can capture, like cutting duplicate costs or selling through its own channels. A private equity fund usually has no synergies, and its price is capped by the return it needs, often 20% a year or more.",
    "A financial buyer can still win, though. If it already owns a similar company, it gets synergies too. When debt is cheap and plentiful it can pay more. And sometimes no strategic can act, because of competition concerns or its own balance sheet, or management prefers a fund so they can stay on and keep a stake."
  ],
  followUps: [
    { ask: "Why might a seller pick a lower bid?", say: "Certainty and speed: fewer approvals, committed financing, fewer conditions, or better terms for staff and management." }
  ],
  traps: [
    "Saying a financial buyer can never outbid a strategic."
  ],
  terms: [
    { term: "Strategic buyer", def: "A company in the same or a related business that plans to keep and combine the target." },
    { term: "Financial buyer", def: "Usually a private equity fund that buys for a return and sells within a few years." },
    { term: "Required return", def: "The yearly return an investor needs before it will invest." }
  ],
  checks: [
    { label: "Strategic ceiling", expr: "160+45", expect: 205 }
  ]
});

IBP.q({
  id: "ma-ppa-dtl",
  topic: "ma",
  tier: 2,
  order: 580,
  ask: "What happens to the balance sheet in an acquisition? (purchase price allocation, write-ups, deferred tax)",
  alsoAsked: ["Why does an asset write-up create a deferred tax liability?", "Walk me through purchase price allocation."],
  testing: "Whether you can allocate a purchase price step by step, explain the deferred tax liability, and show the combined balance sheet balancing.",
  prereq: ["ma-goodwill"],
  learn: [
    { type: "p", html: "<b>Purchase price allocation</b> answers: what exactly did the buyer get for its money? The price is spread over the target's assets and liabilities at fair value, with goodwill taking whatever is left. Example: BigCo pays C$200M cash for a target with assets of 150, liabilities of 50, so book equity of 100." },
    { type: "example", title: "Step by step", lines: [
      { label: "Target's book equity", math: "150 − 50", result: "100" },
      { label: "Write equipment and a customer list up to fair value", math: "", result: "+40" },
      { label: "Deferred tax liability on the write-up", math: "40 × 25%", result: "10" },
      { label: "Fair value of identifiable net assets", math: "100 + 40 − 10", result: "130" },
      { label: "Goodwill (the plug)", math: "200 − 130", result: "70" }
    ] },
    { type: "why", title: "Why a deferred tax liability?", html: "In a share purchase (buying the company's shares), the tax values of the assets don't change. So the extra 40 on the books will be depreciated in the accounts but never deducted for tax. Over time the company will pay 40 × 25% = 10 more tax than its book profit implies. A <b>deferred tax liability</b> records that future tax now. Here the write-up is depreciated over 10 years: 4 a year, and the liability falls by 1 a year. In an asset purchase the tax values are stepped up too, so no liability arises." },
    { type: "example", title: "The combined balance sheet balances", lines: [
      { label: "BigCo's cash paid", math: "", result: "−200" },
      { label: "Target assets + write-up + goodwill", math: "150 + 40 + 70", result: "+260" },
      { label: "Net change in assets", math: "260 − 200", result: "+60" },
      { label: "Target liabilities + deferred tax", math: "50 + 10", result: "+60" },
      { label: "Change in BigCo's equity", math: "60 − 60", result: "0" }
    ], note: "The target's own equity of 100 disappears: it is replaced by what BigCo paid." },
    { type: "quiz", q: "In this example, what happens to goodwill if you forget the deferred tax liability?", options: ["It is 10 too low", "It is 10 too high", "No change"], a: 0, why: "The liability reduces net assets to 130. Without it, net assets would be 140 and goodwill only 60, 10 too low." }
  ],
  skeleton: [
    "Start from the target's book equity.",
    "Write identifiable assets up to fair value.",
    "Record a deferred tax liability = write-up × tax rate (share purchase).",
    "Goodwill = price − fair value of net assets after the liability.",
    "Combine: assets and liabilities each rise by the same amount; target equity is eliminated."
  ],
  say: [
    "The buyer allocates the price to everything it bought at fair value. Say it pays 200 for a target with 100 of book equity. First, write the identifiable assets up to fair value, say by 40. Second, in a share purchase the tax values don't change, so the company will never get a tax deduction for that 40, and it'll pay 25% of it, 10, more tax over time; that's recorded as a deferred tax liability. So net identifiable assets are 100 plus 40 minus 10, or 130, and goodwill is the plug: 200 minus 130, 70.",
    "On the combined balance sheet, cash falls 200, the target's assets, the write-up and goodwill add 260, liabilities rise by 60 including the deferred tax, and the target's equity is eliminated. It balances."
  ],
  followUps: [
    { ask: "What happens to goodwill already on the target's books?", say: "It's written off and replaced by the new goodwill from this deal; it isn't an identifiable asset." }
  ],
  traps: [
    "Forgetting the deferred tax liability, which understates goodwill.",
    "Keeping the target's equity on the combined balance sheet."
  ],
  terms: [
    { term: "Purchase price allocation", def: "Spreading the price paid over the target's assets and liabilities at fair value, with goodwill as the remainder." },
    { term: "Write-up", def: "Raising an asset's value on the books from its old amount to its fair value." },
    { term: "Deferred tax liability", def: "Tax the company will have to pay in future because its book values exceed its tax values." },
    { term: "Share purchase vs asset purchase", def: "Buying the company's shares (tax values unchanged) versus buying its assets directly (tax values reset to the price paid)." }
  ],
  checks: [
    { label: "Book equity", expr: "150-50", expect: 100 },
    { label: "DTL", expr: "40*0.25", expect: 10 },
    { label: "FV net assets", expr: "100+40-10", expect: 130 },
    { label: "Goodwill", expr: "200-130", expect: 70 },
    { label: "Assets added", expr: "150+40+70", expect: 260 },
    { label: "Net asset change", expr: "260-200", expect: 60 },
    { label: "Liabilities added", expr: "50+10", expect: 60 },
    { label: "Equity change", expr: "60-60", expect: 0 },
    { label: "Yearly depreciation", expr: "40/10", expect: 4 },
    { label: "DTL unwind", expr: "4*0.25", expect: 1 },
    { label: "Net assets without DTL", expr: "100+40", expect: 140 },
    { label: "Goodwill without DTL", expr: "200-140", expect: 60 }
  ]
});

IBP.q({
  id: "ma-fairness-earnout",
  topic: "ma",
  tier: 2,
  order: 585,
  ask: "What is a fairness opinion? What is an earnout and when is it used?",
  alsoAsked: ["Why does a board want a fairness opinion?", "How does an earnout bridge a valuation gap?"],
  testing: "Whether you know what a fairness opinion is and is not, and how an earnout works and why it is used.",
  prereq: ["ma-sell-side-process"],
  learn: [
    { type: "p", html: "A <b>fairness opinion</b> is a letter from a financial adviser, usually an investment bank, to a company's board saying the price in a deal is fair, from a financial point of view, to the shareholders. It is backed by the usual valuation work: comparable companies, precedent deals, a DCF and premiums paid." },
    { type: "why", title: "Why does a board want one?", html: "Directors must act in the shareholders' best interests. An independent expert view shows they made an informed decision, and it is usually summarized in the document sent to shareholders before they vote. It is not a recommendation on how to vote, not a promise that this is the best possible price, and not a formal valuation. Because the adviser is often paid mainly if the deal closes, boards, especially in larger deals, sometimes also get an opinion from a second adviser paid a flat fee, and Canadian regulators expect the fee arrangement to be disclosed. Securities law does not require a fairness opinion. It can require more: under Multilateral Instrument 61-101, a deal in which an insider or related party is on the other side, such as an insider buying out the public shareholders, can need an independent <b>formal valuation</b> (a full valuation report giving a value range) unless an exemption applies; for example, companies not listed on the Toronto Stock Exchange or a major US exchange, such as those listed only on the TSX Venture Exchange, are exempt from the valuation in business combinations and related-party deals." },
    { type: "p", html: "An <b>earnout</b> is part of the price paid later, only if the business hits agreed targets such as revenue or EBITDA. It bridges a <b>valuation gap</b>: the seller thinks the business is worth more than the buyer will pay today." },
    { type: "example", title: "Bridging the gap", lines: [
      { label: "Paid at closing", math: "", result: "80" },
      { label: "Paid in year 2 only if EBITDA reaches 10", math: "", result: "up to 20" },
      { label: "Maximum total price", math: "80 + 20", result: "100" }
    ], note: "The seller gets its 100 if its forecast comes true; the buyer pays 80 if it doesn't." },
    { type: "why", title: "Why are earnouts common with young companies?", html: "When the target is young or its forecasts are uncertain, buyer and seller disagree most about value. An earnout lets the results settle it, and it keeps founders motivated after the sale. The cost: arguments over how the targets are measured and over how the buyer runs the business meanwhile." },
    { type: "quiz", q: "What does a fairness opinion say?", options: ["The price is fair, financially, to shareholders", "Shareholders should vote for the deal", "No buyer would pay more"], a: 0, why: "It only gives a view on financial fairness; it is not a voting recommendation or a guarantee of the best price." }
  ],
  skeleton: [
    "Fairness opinion: adviser's letter to the board that the price is financially fair to shareholders.",
    "Why: shows the board made an informed decision; not a vote recommendation or best-price guarantee.",
    "Earnout: part of the price paid later only if targets are hit.",
    "Bridges a valuation gap; common with young or uncertain targets; risk of disputes."
  ],
  say: [
    "A fairness opinion is a letter from a financial adviser, usually an investment bank, to the board, saying the price is fair from a financial point of view to the shareholders. It's backed by comps, precedents, a DCF and premium analysis. Boards want it to show they made an informed decision, but it isn't a recommendation on how to vote or a guarantee of the best price.",
    "An earnout is part of the purchase price paid later only if the business hits targets like revenue or EBITDA. For example, 80 at closing plus up to 20 if EBITDA reaches 10 in year two. It bridges a gap when the seller is more optimistic than the buyer, which is common with young companies or uncertain forecasts. The downside is disputes over how the targets are measured."
  ],
  followUps: [
    { ask: "How is an earnout recorded by the buyer?", say: "Under IFRS, at closing the buyer records the earnout's estimated fair value as part of the price, not the maximum. If it will be paid in cash it's a liability, and later changes in that estimate go through profit or loss; if it's payable in a fixed number of the buyer's shares it can be equity, and then it isn't remeasured." }
  ],
  traps: [
    "Calling a fairness opinion a recommendation to vote, or a guarantee of the best price.",
    "Treating the maximum earnout as certain purchase price."
  ],
  terms: [
    { term: "Fairness opinion", def: "An adviser's letter to a board that a deal's price is fair, financially, to the shareholders." },
    { term: "Earnout", def: "Part of the purchase price paid later only if the business meets agreed targets." },
    { term: "Valuation gap", def: "The difference between what a seller thinks a business is worth and what a buyer will pay." }
  ],
  checks: [
    { label: "Maximum total price", expr: "80+20", expect: 100 }
  ]
});
// FILE-COMPLETE
