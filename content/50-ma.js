// M&A, Tier 1: the seven must-know mergers and acquisitions questions (orders 500 to 551).
// Shared example: BigCo (net income C$100M, 50M shares at C$40, EPS C$2.00, P/E 20; cash earns 4%,
// new debt costs 7%, tax 25%) buys a target for C$200M that earns net income of C$12M.
// Every computed number shown on a page is listed in that question's `checks`.
// Loaded in the browser after app.js and under Node by test.js: only IBP.q() calls, no DOM use.

IBP.q({
  id: "ma-why-buy",
  topic: "ma",
  tier: 1,
  order: 500,
  ask: "Why would one company buy another?",
  alsoAsked: ["What are the main drivers of M&A?", "Why do companies make acquisitions instead of growing on their own?"],
  testing: "Whether you can give the real business reasons for a deal, grouped sensibly, and know that the buyer must expect to earn back the premium it pays.",
  prereq: [],
  learn: [
    { type: "p", html: "Start with a bakery that wants to sell in a new city. It can <b>build</b>: rent a shop, hire bakers, win customers one by one. Or it can <b>buy</b> a bakery that already has the shop, the staff and the customers. Buying is faster and less uncertain, but you pay for it: usually more than the business is worth to its current owners." },
    { type: "p", html: "That extra is the <b>premium</b>. It answers: how much more than the target's current market value is the buyer paying? (The <b>target</b> is the company being bought.) A deal only makes sense if the buyer expects to get more out of the business than that premium costs." },
    { type: "steps", title: "The real reasons, one per line", steps: [
      { title: "Grow faster than building", html: "Buying an existing business adds revenue, customers and staff on day one instead of over years." },
      { title: "Cut costs", html: "Two companies doing the same work can share one head office, one sales team and one set of systems, and buy supplies in bigger volumes. Savings like these are called <b>synergies</b>: profit the combined company makes that neither would make alone." },
      { title: "Get new products, markets or technology", html: "Buy a product line, a region, a customer base or a technology that would take years to develop. Buying a supplier or a customer (securing supply or distribution) belongs here too." },
      { title: "Remove a competitor", html: "Buying a rival takes away a source of price pressure and adds its market share. This is the reason competition regulators look at most closely." },
      { title: "The target is cheap", html: "If the market values the target below what the buyer thinks it is worth, buying it is a bargain in itself." },
      { title: "Put spare cash to work", html: "A company with more cash than it can invest well in its own business may earn more by buying one than by leaving the cash in the bank." }
    ] },
    { type: "why", title: "Why would a buyer ever pay more than the market price?", html: "Because to this buyer the business is worth more than it is to the current owners: the buyer can cut costs, sell more through its own channels, or simply take control and run it differently. The market price reflects the target on its own. If the buyer can't earn back the premium through those changes, the deal transfers value from the buyer's shareholders to the seller's." },
    { type: "p", html: "To say it out loud, group the reasons into three buckets: <b>growth</b> (grow faster, new products, markets or technology), <b>profitability</b> (cost savings, fewer competitors) and <b>financial opportunity</b> (a cheap target, idle cash). For small listed companies there is often a fourth motive: getting big enough to attract larger investors and research coverage, or rolling up a fragmented niche." },
    { type: "why", title: "Why not say “to increase earnings per share”?", html: "Earnings per share (profit divided by the number of shares) is a way of <i>measuring</i> a deal's effect, not a reason to do it. A deal can raise earnings per share and still destroy value if the buyer overpays. Interviewers notice when a candidate leads with it." },
    { type: "quiz", q: "Which is the weakest reason to buy a company?", options: ["It adds a product the buyer would need five years to build", "It saves costs by closing a duplicate head office", "It raises the buyer's earnings per share next year"], a: 2, why: "Earnings per share is a result to check, not a strategic reason. The other two are real sources of value: time saved and lower costs." }
  ],
  skeleton: [
    "Build versus buy: buying is faster, but you pay a premium.",
    "Growth: grow faster, new products, customers, markets or technology.",
    "Profitability: cost synergies, removing a competitor.",
    "Financial: a cheap target, or spare cash with nothing better to do.",
    "Test: the buyer must expect to earn more than the premium."
  ],
  say: [
    "A company can grow by building or by buying, and buying is faster but costs a premium. So the reasons fall into three buckets.",
    "First, growth: buying revenue, customers, a new region, a product line or a technology that would take years to build. Second, profitability: combining two businesses lets you cut duplicate costs, like one head office and one sales team, and buying a competitor reduces price pressure. Third, financial opportunity: the target trades below what you think it's worth, or you have more cash than you can invest well in your own business.",
    "Whatever the reason, the test is the same: the buyer has to expect to get more out of the business than the premium it pays, otherwise the value goes to the seller's shareholders."
  ],
  followUps: [
    { ask: "Why do so many acquisitions fail?", say: "Three usual causes: the buyer overpaid, the synergies didn't show up or cost more to achieve than planned, and integration went badly, meaning systems, people and culture didn't fit and key staff or customers left." },
    { ask: "What's the difference between a horizontal and a vertical deal?", say: "Horizontal is buying a competitor at the same stage of the business, mostly for scale and cost savings. Vertical is buying a supplier or a customer, to secure supply or distribution and capture the margin that used to go to them." }
  ],
  traps: [
    "Leading with “it raises EPS”: that measures a deal, it isn't a reason for one.",
    "Listing reasons without saying the buyer must earn back the premium it pays."
  ],
  terms: [
    { term: "Target", def: "The company being bought in an acquisition." },
    { term: "Premium", def: "How much more than the target's market value the buyer pays. It is the price of control and of the synergies the buyer expects." },
    { term: "Synergies", def: "Extra profit the combined company makes that the two would not make separately, from cost savings or extra sales." },
    { term: "Horizontal and vertical deals", def: "Horizontal: buying a competitor. Vertical: buying a supplier or a customer." }
  ],
  checks: []
});

IBP.q({
  id: "ma-accretion-dilution",
  topic: "ma",
  tier: 1,
  order: 510,
  ask: "What is accretion/dilution, and how do you tell if a deal is accretive?",
  alsoAsked: ["A buyer at a P/E of 25 buys a target at 15 times earnings, all in stock. Accretive or dilutive?", "How can you tell quickly whether a deal raises the buyer's EPS?"],
  testing: "Whether you know what EPS is, can rebuild the combined EPS in each funding case, and can use the earnings yield versus cost-of-funding shortcut and explain why it works.",
  prereq: ["ma-why-buy", "fnd-number-check"],
  learn: [
    { type: "p", html: "<b>Net income</b> answers: how much profit is left for the shareholders after every cost, the lenders' interest and tax? <b>Earnings per share (EPS)</b> answers: how much of that profit belongs to each share? It is net income divided by the number of shares. BigCo earns C$100M on 50M shares, so its EPS is <span class=\"num\">C$2.00</span>." },
    { type: "why", title: "Why do the buyer's shareholders care about EPS?", html: "Many investors value a share as a multiple of its earnings. The <b>P/E</b> (price-to-earnings ratio) answers: how many dollars do investors pay for each dollar of yearly earnings? BigCo's shares trade at C$40, so its P/E is 40 ÷ 2 = <span class=\"num\">20</span>. If a deal lowers EPS and investors keep paying 20 times, the share price falls. A deal that raises the buyer's EPS is <b>accretive</b>; one that lowers it is <b>dilutive</b>." },
    { type: "p", html: "The deal: BigCo buys a target for C$200M that earns net income of C$12M. Whatever BigCo pays with, the two companies together earn 100 + 12 = <span class=\"num\">112</span> before the cost of paying. What changes from case to case is that cost. Tax is 25% here (Canadian combined corporate rates are roughly 26 to 27%; interviewers accept 25% or whatever rate they give you)." },
    { type: "example", title: "Case 1: pay with cash BigCo already has (earning 4%)", lines: [
      { label: "Interest the cash was earning", math: "200 × 4%", result: "8" },
      { label: "Same, after tax", math: "8 × (1 − 25%)", result: "6" },
      { label: "Combined net income", math: "100 + 12 − 6", result: "106" },
      { label: "New EPS (shares unchanged)", math: "106 ÷ 50", result: "C$2.12" },
      { label: "Change", math: "2.12 ÷ 2.00 − 1", result: "+6.0%, accretive" }
    ], note: "Spending cash costs the interest it would have kept earning." },
    { type: "why", title: "Why does spending cash cost anything, and why after tax?", html: "The C$200M was sitting in the bank earning 8 a year. Spend it and that income disappears: an <b>opportunity cost</b>, meaning what you give up by using money one way instead of another. That interest was taxed at 25%, so losing it only cuts net income by 6, not 8." },
    { type: "example", title: "Case 2: borrow the 200 at 7%", lines: [
      { label: "New interest", math: "200 × 7%", result: "14" },
      { label: "Same, after tax", math: "14 × (1 − 25%)", result: "10.5" },
      { label: "Combined net income", math: "100 + 12 − 10.5", result: "101.5" },
      { label: "New EPS (shares unchanged)", math: "101.5 ÷ 50", result: "C$2.03" },
      { label: "Change", math: "2.03 ÷ 2.00 − 1", result: "+1.5%, accretive" }
    ], note: "Interest is deducted before tax, so 14 of interest saves 3.5 of tax." },
    { type: "example", title: "Case 3: pay in new BigCo shares at C$40", lines: [
      { label: "New shares issued", math: "200 ÷ 40", result: "5M" },
      { label: "Combined net income (no interest)", math: "100 + 12", result: "112" },
      { label: "Share count", math: "50 + 5", result: "55M" },
      { label: "New EPS", math: "112 ÷ 55", result: "C$2.036" },
      { label: "Change", math: "2.036 ÷ 2.00 − 1", result: "+1.8%, accretive" }
    ], note: "Shares are issued at the buyer's own price, not the target's." },
    { type: "p", html: "Now the shortcut interviewers want. The target's <b>earnings yield</b> answers: how many cents of yearly profit does each dollar spent buy? It is earnings ÷ price: 12 ÷ 200 = <span class=\"num\">6%</span>. Compare it with the after-tax cost of the money used, also per dollar. If the target earns more per dollar than the money costs, the deal is accretive." },
    { type: "example", title: "The shortcut: target yield versus cost of money", lines: [
      { label: "Target's earnings yield", math: "12 ÷ 200", result: "6%" },
      { label: "Cash, after tax", math: "4% × (1 − 25%)", result: "3%" },
      { label: "Debt, after tax", math: "7% × (1 − 25%)", result: "5.25%" },
      { label: "Shares: BigCo's earnings yield", math: "1 ÷ 20", result: "5%" }
    ], note: "All three are below 6%, so all three cases are accretive, and in the same order as the EPS results: cash (+6.0%), shares (+1.8%), debt (+1.5%)." },
    { type: "why", title: "Why do new shares “cost” 1 ÷ P/E?", html: "Each BigCo share carries C$2 of yearly earnings. BigCo issues 5M new shares, so the new holders now share in 5M × C$2 = <span class=\"num\">10</span> of yearly earnings. Giving up 10 of earnings to raise 200 is a cost of 10 ÷ 200 = 5%, which is the same as EPS ÷ price = 2 ÷ 40 = 1 ÷ P/E." },
    { type: "why", title: "Why does this one comparison decide it?", html: "EPS rises if the earnings the deal adds (the target's 12) are bigger than the earnings it gives up: 6 of lost interest, 10.5 of new interest, or 10 handed to new shareholders. Divide both sides by the 200 paid and you are comparing 6% with 3%, 5.25% or 5%. Same test, written as rates." },
    { type: "p", html: "For an all-share deal there is an even quicker version, the <b>P/E rule</b>: if the buyer's P/E is higher than the P/E it pays for the target, the deal is accretive. BigCo trades at 20 times earnings and pays 200 ÷ 12 = <span class=\"num\">16.7</span> times the target's. 20 is above 16.7, so accretive. It is the same comparison flipped upside down: 1 ÷ 20 = 5% is below 1 ÷ 16.7 = 6%. It only works when the deal is paid entirely in shares, with no synergies or other adjustments." },
    { type: "tool", id: "accretion", caption: "Change the price, the mix of cash, debt and shares, and synergies, and watch BigCo's EPS." },
    { type: "quiz", q: "A buyer with a P/E of 25 pays entirely in its own shares for a target priced at 15 times its earnings. Accretive or dilutive?", options: ["Accretive", "Dilutive", "Can't tell"], a: 0, why: "Its shares cost it 1 ÷ 25 = 4% of earnings per dollar; the target yields 1 ÷ 15 = 6.7%. Buying 6.7% earnings with 4% money raises EPS." }
  ],
  skeleton: [
    "Define: does the deal raise (accretive) or lower (dilutive) the buyer's EPS?",
    "Combined net income = both companies' profit minus the after-tax cost of paying (lost interest on cash, new interest on debt), plus synergies.",
    "Divide by the new share count, including any shares issued.",
    "Shortcut: target's earnings yield versus after-tax cost of the money; shares cost the buyer's own earnings yield, 1 ÷ P/E.",
    "All-share deal: buyer's P/E above the P/E paid means accretive."
  ],
  say: [
    "Accretion or dilution is whether a deal raises or lowers the buyer's earnings per share.",
    "To work it out, I add the two companies' net income, subtract the after-tax cost of paying, so interest the cash would have earned or interest on new debt, add any after-tax synergies, and divide by the new share count including any shares issued.",
    "The quick test is to compare the target's earnings yield, its net income over the price paid, with the after-tax cost of the money. For example, a target earning 12 bought for 200 yields 6%. Cash at 4% costs 3% after tax, debt at 7% costs 5.25%, and new shares cost the buyer's own earnings yield, 1 over its P/E, so 5% at a P/E of 20. All are below 6%, so it's accretive. For an all-share deal, that becomes: buyer's P/E above the P/E paid means accretive."
  ],
  followUps: [
    { ask: "Is an accretive deal always a good deal?", say: "No. EPS is a one-year accounting measure. A buyer with a high P/E can overpay and still be accretive because its shares are cheap currency. Value is created only if the business is worth more than the price, which is a DCF question, and the market may lower the buyer's P/E if it thinks the deal is poor." },
    { ask: "Suppose BigCo traded at C$20, a P/E of 10. Same all-share deal?", say: "Now it issues 200 ÷ 20 = 10M shares, so EPS is 112 ÷ 60 = C$1.87, about 6.7% dilutive, because its 10% earnings yield is above the target's 6%. To break even it needs net income of 2.00 × 60 = 120, so 8 more after tax, which is about 10.7 of pre-tax synergies. That figure is called the break-even synergies." },
    { ask: "Can you use the P/E rule if part of the price is cash or debt?", say: "No. Then you compare the target's yield with the weighted cost of the mix: for example half shares at 5% and half debt at 5.25% is about 5.1%, still below 6%, so accretive." }
  ],
  traps: [
    "Using the P/E rule on a cash or debt deal: it only applies when the whole price is paid in shares.",
    "Using pre-tax interest: 7% debt costs 5.25% after tax, and 4% cash costs 3%.",
    "Issuing the new shares at the target's share price instead of the buyer's."
  ],
  terms: [
    { term: "Net income", def: "Profit left for shareholders after all costs, interest and tax." },
    { term: "EPS (earnings per share)", def: "Net income divided by the number of shares: how much profit each share earns." },
    { term: "P/E (price-to-earnings ratio)", def: "Share price ÷ EPS: how many dollars investors pay for each dollar of yearly earnings." },
    { term: "Accretive / dilutive", def: "A deal is accretive if it raises the buyer's EPS and dilutive if it lowers it." },
    { term: "Earnings yield", def: "Earnings ÷ price, or 1 ÷ P/E: how many cents of yearly profit each dollar of price buys." },
    { term: "Opportunity cost", def: "What you give up by using money one way instead of another, for example the interest cash would have earned." },
    { term: "Break-even synergies", def: "The pre-tax synergies needed to bring the buyer's EPS back to where it was without the deal." }
  ],
  checks: [
    { label: "BigCo EPS", expr: "100/50", expect: 2 },
    { label: "BigCo P/E", expr: "40/2", expect: 20 },
    { label: "Combined profit before cost of paying", expr: "100+12", expect: 112 },
    { label: "Cash: interest given up", expr: "200*0.04", expect: 8 },
    { label: "Cash: after tax", expr: "8*(1-0.25)", expect: 6 },
    { label: "Cash: combined net income", expr: "100+12-6", expect: 106 },
    { label: "Cash: EPS", expr: "106/50", expect: 2.12 },
    { label: "Cash: change %", expr: "(2.12/2-1)*100", expect: 6.0 },
    { label: "Debt: interest", expr: "200*0.07", expect: 14 },
    { label: "Debt: after tax", expr: "14*(1-0.25)", expect: 10.5 },
    { label: "Debt: tax saved", expr: "14*0.25", expect: 3.5 },
    { label: "Debt: combined net income", expr: "100+12-10.5", expect: 101.5 },
    { label: "Debt: EPS", expr: "101.5/50", expect: 2.03 },
    { label: "Debt: change %", expr: "(2.03/2-1)*100", expect: 1.5 },
    { label: "Shares: new shares", expr: "200/40", expect: 5 },
    { label: "Shares: share count", expr: "50+5", expect: 55 },
    { label: "Shares: EPS", expr: "112/55", expect: 2.036 },
    { label: "Shares: change %", expr: "(112/55/2-1)*100", expect: 1.8, tol: 0.05 },
    { label: "Target earnings yield %", expr: "12/200*100", expect: 6 },
    { label: "Cash cost after tax %", expr: "4*(1-0.25)", expect: 3 },
    { label: "Debt cost after tax %", expr: "7*(1-0.25)", expect: 5.25 },
    { label: "Share cost % (1 / P/E)", expr: "1/20*100", expect: 5 },
    { label: "Earnings handed to new holders", expr: "5*2", expect: 10 },
    { label: "Same as a rate %", expr: "10/200*100", expect: 5 },
    { label: "P/E paid", expr: "200/12", expect: 16.7, tol: 0.05 },
    { label: "Quiz: buyer cost %", expr: "1/25*100", expect: 4 },
    { label: "Quiz: target yield %", expr: "1/15*100", expect: 6.7, tol: 0.05 },
    { label: "Follow-up: P/E at C$20", expr: "20/2", expect: 10 },
    { label: "Follow-up: shares at C$20", expr: "200/20", expect: 10 },
    { label: "Follow-up: share count at C$20", expr: "50+10", expect: 60 },
    { label: "Follow-up: EPS", expr: "112/60", expect: 1.87, tol: 0.01 },
    { label: "Follow-up: dilution %", expr: "(112/60/2-1)*100", expect: -6.7, tol: 0.05 },
    { label: "Follow-up: BigCo yield at P/E 10 %", expr: "1/10*100", expect: 10 },
    { label: "Follow-up: break-even net income", expr: "2*60", expect: 120 },
    { label: "Follow-up: after-tax gap", expr: "120-112", expect: 8 },
    { label: "Follow-up: pre-tax synergies", expr: "8/(1-0.25)", expect: 10.7, tol: 0.05 },
    { label: "Follow-up: half shares, half debt %", expr: "0.5*5+0.5*5.25", expect: 5.1, tol: 0.05 }
  ]
});

IBP.q({
  id: "ma-merger-model",
  topic: "ma",
  tier: 1,
  order: 520,
  ask: "Walk me through a basic merger model.",
  alsoAsked: ["How would you analyse an acquisition?", "How do you build an accretion/dilution model?"],
  testing: "Whether you can lay out the steps from two stand-alone companies to the combined EPS, in order, and name every adjustment.",
  prereq: ["ma-accretion-dilution"],
  learn: [
    { type: "p", html: "A <b>merger model</b> answers one question: after the deal, what will the combined company earn per share, compared with the buyer on its own? It is the accretion/dilution calculation done carefully, for the next few years rather than one, with every cost of the deal included." },
    { type: "steps", title: "The six steps", steps: [
      { title: "1. Project both companies on their own", html: "Forecast the buyer's and the target's income statements for the next three to five years, as if no deal happened. These are the <b>stand-alone</b> figures." },
      { title: "2. Set the price and how it is paid", html: "Decide the purchase price (usually the target's share price plus a premium) and the mix of cash, new debt and new shares. A <b>sources and uses</b> table checks that the money raised (sources) equals the money spent (uses: the price plus fees)." },
      { title: "3. Combine the income statements", html: "Add the two companies' revenue, costs and profit line by line." },
      { title: "4. Adjust for the deal", html: "Subtract interest lost on cash spent and interest on new debt. Add synergies. Subtract <b>amortization</b> (spreading an intangible asset's cost over its life as a yearly expense) on intangibles the buyer writes up to their current value, and the extra depreciation on any equipment written up. Tax-effect every one of these at 25%." },
      { title: "5. Divide by the new share count", html: "Combined net income ÷ (buyer's shares + any new shares issued) = the <b>pro forma</b> EPS, meaning EPS as if the deal had happened." },
      { title: "6. Compare", html: "Pro forma EPS versus the buyer's stand-alone EPS, year by year: accretive or dilutive, and by how much. Then test it against different prices, funding mixes and synergy levels." }
    ] },
    { type: "why", title: "Why project several years instead of using last year?", html: "Synergies usually take two or three years to arrive, and one-off costs land early. A deal can be dilutive in year 1 and accretive by year 3. Boards and investors want to see that path, not one snapshot." },
    { type: "why", title: "Why does amortization of written-up assets appear?", html: "When the buyer takes over the target, its accountants record the target's assets at <b>fair value</b>: what each would fetch if sold today, not what the target originally paid. Identifiable intangibles like customer lists and brands are written up and then amortized over their lives, which is a new yearly expense that lowers net income. Goodwill, the leftover, is not amortized (see the goodwill question)." },
    { type: "example", title: "BigCo pays half in shares, half in new debt; 4 of pre-tax synergies; 2 of new amortization", lines: [
      { label: "New shares (half the price at C$40)", math: "100 ÷ 40", result: "2.5M" },
      { label: "After-tax interest on 100 of debt", math: "100 × 7% × (1 − 25%)", result: "5.25" },
      { label: "After-tax synergies", math: "4 × (1 − 25%)", result: "3" },
      { label: "After-tax new amortization", math: "2 × (1 − 25%)", result: "1.5" },
      { label: "Combined net income", math: "100 + 12 − 5.25 + 3 − 1.5", result: "108.25" },
      { label: "Share count", math: "50 + 2.5", result: "52.5M" },
      { label: "Pro forma EPS", math: "108.25 ÷ 52.5", result: "C$2.062" },
      { label: "Change versus C$2.00", math: "2.062 ÷ 2.00 − 1", result: "+3.1%, accretive" }
    ], note: "Every adjustment is a pre-tax amount, so each is multiplied by (1 − 25%) before it reaches net income." },
    { type: "why", title: "Why tax-effect the synergies and the amortization?", html: "Both change pre-tax profit. A cost saving of 4 raises taxable profit by 4, so the company pays 1 more in tax and keeps 3. A new expense of 2 lowers tax by 0.5, so net income falls by 1.5." },
    { type: "p", html: "A full model also does the balance sheet: it records the target's assets at fair value, creates goodwill, adds the new debt and shares, and checks <b>credit statistics</b> (how much debt the combined company carries relative to its earnings). In an interview, mention this in one sentence after the EPS steps." },
    { type: "quiz", q: "Which of these does NOT reduce the combined company's net income?", options: ["Interest on the new debt", "Interest the spent cash no longer earns", "Cost synergies", "Amortization of written-up intangibles"], a: 2, why: "Cost synergies are savings, so they raise net income. The other three are costs of doing the deal." }
  ],
  skeleton: [
    "Project buyer and target on their own.",
    "Set the price and the mix of cash, debt and shares.",
    "Combine the income statements, then adjust: lost interest on cash, new interest, synergies, new amortization, all after tax.",
    "Divide by the new share count.",
    "Compare with the buyer's stand-alone EPS; test different prices, mixes and synergies; one line on the balance sheet (goodwill, new debt)."
  ],
  say: [
    "The goal is to see what the deal does to the buyer's earnings per share.",
    "First, I'd project both companies' income statements on their own for a few years. Second, I'd set the purchase price, usually the target's share price plus a premium, and how it's paid: cash, new debt or new shares. Third, I combine the two income statements. Fourth, I adjust for the deal: subtract the interest the cash would have earned and the interest on any new debt, add synergies, and subtract amortization on intangibles written up to fair value, all after tax. Fifth, I divide combined net income by the new share count, including shares issued. Finally, I compare that with the buyer's stand-alone EPS to see if it's accretive or dilutive, and test different prices, funding mixes and synergies. A full model also builds the combined balance sheet, with goodwill and the new debt."
  ],
  followUps: [
    { ask: "Why might a deal be dilutive?", say: "Because what the target earns doesn't cover what paying for it costs: the interest lost on cash, the interest on new debt, the extra shares and the new amortization together exceed the target's profit plus synergies. Paying a high price relative to the target's earnings is the usual cause." },
    { ask: "What changes if the target is private?", say: "The mechanics are the same. There's no market price, so the price comes from negotiation and valuation, and the seller is often an owner or a fund who may prefer cash." },
    { ask: "How are deal fees treated?", say: "Under IFRS, advisory and legal fees for the acquisition are expensed as they're incurred, not added to the price. Fees for arranging the debt are spread over the life of the loan as part of its interest cost, and fees for issuing new shares come straight out of equity. Because the advisory fees are one-offs, bankers usually show pro forma EPS without them." }
  ],
  traps: [
    "Forgetting to add the new shares to the share count.",
    "Adding synergies or new interest pre-tax instead of after tax.",
    "Forgetting the interest the spent cash used to earn."
  ],
  terms: [
    { term: "Merger model", def: "A model showing the combined company's EPS after a deal, compared with the buyer's EPS on its own." },
    { term: "Stand-alone", def: "A company's figures as if the deal did not happen." },
    { term: "Pro forma", def: "As if the deal had happened: the combined figures after all adjustments." },
    { term: "Sources and uses", def: "A table showing where the money for a deal comes from and where it goes; the two sides must be equal." },
    { term: "Amortization", def: "Spreading the cost of an intangible asset, such as a customer list, over its useful life as a yearly expense." },
    { term: "Fair value", def: "What an asset or liability would sell or settle for today between willing parties." },
    { term: "Credit statistics", def: "Ratios showing how much debt a company carries relative to its earnings or interest bill." }
  ],
  checks: [
    { label: "New shares", expr: "100/40", expect: 2.5 },
    { label: "After-tax interest", expr: "100*0.07*(1-0.25)", expect: 5.25 },
    { label: "After-tax synergies", expr: "4*(1-0.25)", expect: 3 },
    { label: "After-tax amortization", expr: "2*(1-0.25)", expect: 1.5 },
    { label: "Combined net income", expr: "100+12-5.25+3-1.5", expect: 108.25 },
    { label: "Share count", expr: "50+2.5", expect: 52.5 },
    { label: "Pro forma EPS", expr: "108.25/52.5", expect: 2.062 },
    { label: "Change %", expr: "(108.25/52.5/2-1)*100", expect: 3.1, tol: 0.05 },
    { label: "Tax on 4 of savings", expr: "4*0.25", expect: 1 },
    { label: "Tax saved on 2 of amortization", expr: "2*0.25", expect: 0.5 }
  ]
});

IBP.q({
  id: "ma-cash-stock-debt",
  topic: "ma",
  tier: 1,
  order: 530,
  ask: "Cash, debt or shares: how should a buyer pay, and which is cheapest?",
  alsoAsked: ["What's the cheapest way to fund an acquisition?", "What does the seller prefer, cash or stock?"],
  testing: "Whether you can rank the three currencies by after-tax cost, explain why, know when the ranking flips, and name what else decides the mix.",
  prereq: ["ma-accretion-dilution"],
  learn: [
    { type: "p", html: "The money or shares handed to the seller is called the <b>consideration</b>. To compare the three kinds fairly, measure each the same way: how much yearly net income does the buyer give up for each dollar it pays, after tax? That is the cost per dollar of each currency." },
    { type: "table", caption: "BigCo's cost per dollar of each currency", head: ["Currency", "Cost", "BigCo"], rows: [
      ["Cash on hand", "interest it stops earning × (1 − tax)", "4% × 0.75 = <span class=\"num\">3%</span>"],
      ["New debt", "interest rate × (1 − tax)", "7% × 0.75 = <span class=\"num\">5.25%</span>"],
      ["New shares", "buyer's earnings yield, 1 ÷ P/E", "1 ÷ 20 = <span class=\"num\">5%</span>"]
    ], note: "Earnings yield answers: how much yearly profit does each dollar of share price carry? Issuing shares hands that much profit to the new holders." },
    { type: "p", html: "The usual ranking you will hear is: <b>cash is cheapest, then debt, then shares</b>." },
    { type: "why", title: "Why is that the usual order?", html: "Cash sitting in a bank earns a low, safe rate, so giving it up costs little. Borrowed money costs more, because a lender is taking a risk and charges for it, but interest is tax-deductible, which cuts its cost by a quarter here. Shares are usually the most expensive because shareholders are paid last, after every lender, so they demand the highest return, and there is no tax deduction. For a buyer at a P/E of 12, for example, the earnings yield is 1 ÷ 12 = <span class=\"num\">8.3%</span>, well above after-tax debt at 5.25%." },
    { type: "p", html: "The honest nuance: the ranking depends on the numbers, above all the buyer's P/E. With BigCo's rates, shares cost less than after-tax debt once the P/E is above 1 ÷ 5.25% = <span class=\"num\">19</span>, and less than cash above 1 ÷ 3% = <span class=\"num\">33</span>. So BigCo, at a P/E of 20, already has shares (5%) slightly cheaper than debt (5.25%), which is why its all-share case beat its all-debt case on the accretion page (+1.8% versus +1.5%). A buyer whose shares trade at a very high P/E has a tiny earnings yield, so its shares can be the cheapest currency of all." },
    { type: "example", title: "If BigCo's shares traded at C$80 (P/E 40)", lines: [
      { label: "P/E", math: "80 ÷ 2.00", result: "40" },
      { label: "Cost of shares (earnings yield)", math: "1 ÷ 40", result: "2.5%, below cash's 3%" },
      { label: "New shares for 200", math: "200 ÷ 80", result: "2.5M" },
      { label: "New EPS", math: "112 ÷ 52.5", result: "C$2.133" },
      { label: "Change", math: "2.133 ÷ 2.00 − 1", result: "+6.7%, more than all cash's +6.0%" }
    ], note: "Highly valued shares buy a lot of the target per share issued, so they are cheap money." },
    { type: "why", title: "Why don't buyers just use the cheapest currency every time?", html: "Because EPS isn't the only thing at stake. Cash runs out; debt has limits, since lenders cap borrowing at a multiple of earnings and too much raises the risk of not being able to pay; and shares hand over ownership. The mix is a trade-off, not a formula." },
    { type: "steps", title: "What else decides the mix", steps: [
      { title: "Risk sharing", html: "Paying in shares makes the seller's owners part-owners of the combined company, so they share the risk if the deal disappoints. Useful when the buyer is unsure what the target is really worth." },
      { title: "Leverage limits", html: "<b>Leverage</b> is how much debt a company carries relative to its earnings. Lenders and credit ratings cap it, so a big deal usually can't be all debt." },
      { title: "The seller's tax", html: "Cash usually makes the seller pay tax on the gain now. Receiving the buyer's shares instead can often postpone that tax until the seller sells those new shares, if the deal is set up to qualify (in Canada, a tax-deferred share-for-share exchange, called a <b>rollover</b>). Sellers value that." },
      { title: "Control and dilution", html: "Issuing many shares gives the seller's owners a large stake and votes. On the Toronto Stock Exchange, a buyer that would issue more than 25% of its existing shares (counted before options and other dilution) to pay for an acquisition generally needs its own shareholders to approve the deal." },
      { title: "What the price signals", html: "Paying in shares can suggest management thinks its shares are fully priced; paying cash suggests confidence that the deal pays off." }
    ] },
    { type: "quiz", q: "A buyer trades at a P/E of 40, holds cash earning 4% and can borrow at 7% (tax 25%). Which currency costs it least per dollar?", options: ["Cash (3%)", "Debt (5.25%)", "Shares (2.5%)"], a: 2, why: "Its earnings yield is 1 ÷ 40 = 2.5%, below cash's after-tax 3%. High-P/E shares are cheap currency." }
  ],
  skeleton: [
    "Compare each currency's after-tax cost per dollar.",
    "Usual ranking: cash (lost interest after tax), then debt (interest after tax), then shares (buyer's earnings yield, 1 ÷ P/E).",
    "Nuance: it depends on the numbers; a high-P/E buyer's shares can be the cheapest.",
    "Beyond cost: risk sharing, leverage limits, seller's tax, control and dilution."
  ],
  say: [
    "I'd compare the after-tax cost of each per dollar spent.",
    "Cash is usually cheapest: you just lose the interest it was earning, after tax, so 4% interest at a 25% tax rate costs 3%. Debt is next: interest is deductible, so 7% debt costs 5.25%. Shares are usually the most expensive: their cost is the buyer's earnings yield, one over its P/E, which is usually higher than after-tax debt.",
    "But it depends on the numbers, so I'd always compare each one's after-tax cost. A buyer with a very high P/E has cheap shares: at a P/E of 40, shares cost 2.5%, cheaper even than cash.",
    "And cost isn't everything. Shares share the risk with the seller and can defer the seller's tax, but they dilute ownership. Debt is limited by how much the company can safely carry. So the mix is a trade-off."
  ],
  followUps: [
    { ask: "What does the seller usually prefer?", say: "Usually cash, because it's certain and doesn't depend on the buyer's share price. Sellers may prefer shares if they believe in the combined company and want the upside, or if receiving shares lets them defer tax on the gain." },
    { ask: "Why not fund every deal with debt, if it's usually cheaper than shares?", say: "Because each extra dollar of debt raises the risk of not meeting interest payments, lenders cap borrowing at a multiple of earnings, and too much debt can cost the company its credit rating and flexibility. Past a point, the risk outweighs the cheaper cost." }
  ],
  traps: [
    "Reciting “cash, debt, stock” without saying the answer depends on the numbers, above all the buyer's P/E.",
    "Treating shares as free because there is no interest: new holders take a share of every future dollar of profit.",
    "Forgetting the tax deduction on interest."
  ],
  terms: [
    { term: "Consideration", def: "What the buyer hands over to the seller: cash, shares, or a mix." },
    { term: "Earnings yield", def: "Earnings ÷ share price, or 1 ÷ P/E: the yearly profit each dollar of share price carries, and so the cost of paying in shares." },
    { term: "After-tax cost of debt", def: "Interest rate × (1 − tax rate): interest is deductible, so the real cost is lower than the rate." },
    { term: "Leverage", def: "How much debt a company carries relative to its earnings, usually measured as debt ÷ EBITDA: roughly how many years of operating profit would repay it. \"Levered\" means funded partly with debt; \"unlevered\", as if there were none." },
    { term: "Dilution (of ownership)", def: "Existing shareholders owning a smaller percentage because new shares were issued." }
  ],
  checks: [
    { label: "Cash cost %", expr: "4*0.75", expect: 3 },
    { label: "Debt cost %", expr: "7*0.75", expect: 5.25 },
    { label: "Share cost %", expr: "1/20*100", expect: 5 },
    { label: "P/E 12 yield %", expr: "1/12*100", expect: 8.3, tol: 0.05 },
    { label: "P/E where shares match after-tax debt", expr: "1/0.0525", expect: 19, tol: 0.1 },
    { label: "P/E where shares match after-tax cash", expr: "1/0.03", expect: 33, tol: 0.4 },
    { label: "Accretion page: all shares %", expr: "(112/55/2-1)*100", expect: 1.8, tol: 0.05 },
    { label: "Accretion page: all debt %", expr: "(101.5/50/2-1)*100", expect: 1.5 },
    { label: "High P/E", expr: "80/2", expect: 40 },
    { label: "High P/E yield %", expr: "1/40*100", expect: 2.5 },
    { label: "New shares at C$80", expr: "200/80", expect: 2.5 },
    { label: "Share count", expr: "50+2.5", expect: 52.5 },
    { label: "New EPS", expr: "112/52.5", expect: 2.133 },
    { label: "Change %", expr: "(112/52.5/2-1)*100", expect: 6.7, tol: 0.05 },
    { label: "All-cash change %", expr: "(106/50/2-1)*100", expect: 6.0 }
  ]
});

IBP.q({
  id: "ma-synergies",
  topic: "ma",
  tier: 1,
  order: 540,
  ask: "What are synergies, and which kind do you trust more?",
  alsoAsked: ["Cost synergies or revenue synergies: which are more reliable?", "How do you value synergies?"],
  testing: "Whether you can define both kinds with examples, explain why cost synergies are trusted more, and link synergies to the premium a buyer can afford.",
  prereq: ["ma-why-buy"],
  learn: [
    { type: "p", html: "<b>Synergies</b> answer: how much more profit will the two companies make together than apart? They are the reason a buyer can pay more than the target is worth on its own. There are two kinds." },
    { type: "table", caption: "The two kinds", head: ["Kind", "Where it comes from", "Examples"], rows: [
      ["Cost synergies", "Doing the same work once instead of twice", "One head office; closing overlapping sites; one set of IT systems; bigger purchasing discounts"],
      ["Revenue synergies", "Selling more together", "Selling the target's product to the buyer's customers; entering new regions; better pricing"]
    ] },
    { type: "why", title: "Why are cost synergies trusted more?", html: "They are mostly in the buyer's own hands and can be counted in advance: you know the rent on the office you will close and the salaries of the duplicate roles. Revenue synergies depend on customers choosing to buy more, and on competitors not reacting, so they are less certain and slower. Lenders and investors often give revenue synergies little or no credit." },
    { type: "why", title: "Why does a revenue synergy add less profit than it sounds?", html: "Costs come in two kinds. A <b>fixed cost</b> does not change with how much is sold, such as head-office rent; a <b>variable cost</b> rises with each sale, such as materials. Cost synergies mostly remove duplicated fixed costs, so each dollar saved reaches profit; extra sales bring their own variable costs. If the combined company sells 10 more at a 30% <b>margin</b> (the share of each sales dollar left as profit), profit rises by 10 × 30% = <span class=\"num\">3</span>, not 10. (Treating every cost behind that margin as variable is the cautious simplification.) A cost saving of 10 adds the full 10 to pre-tax profit." },
    { type: "p", html: "Synergies are also what justify paying a <b>premium</b>, the amount paid above the target's market value. To compare the two, turn yearly savings into a lump-sum value. A simple way treats them as a <b>perpetuity</b>, a payment that continues forever, which is worth the yearly amount ÷ the discount rate (the yearly return investors require)." },
    { type: "example", title: "Is the premium covered? Target worth 160 on the market, BigCo pays 200", lines: [
      { label: "Premium paid", math: "200 − 160", result: "40 (25%)" },
      { label: "Expected cost savings, after tax", math: "6 × (1 − 25%)", result: "4.5 a year" },
      { label: "Value of savings at a 10% discount rate", math: "4.5 ÷ 10%", result: "45" },
      { label: "Value kept by BigCo's shareholders", math: "45 − 40", result: "5" }
    ], note: "Dividing by 10% is the same as applying a multiple of 10 to the after-tax savings." },
    { type: "why", title: "Why must synergies exceed the premium?", html: "The target's shareholders already receive the premium in full on closing day. The buyer only gets it back through synergies over the following years. If the synergies are worth less than the premium, the buyer has handed the seller more value than the deal creates." },
    { type: "p", html: "Be realistic in practice: synergies usually phase in over two or three years, there are one-off <b>costs to achieve</b> them (severance, closing sites, merging systems), and buyers often deliver less than they announced. Each of those lowers the true value below the simple 45." },
    { type: "quiz", q: "A deal is expected to add 10 of extra revenue at a 30% margin. How much does pre-tax profit rise?", options: ["10", "3", "7"], a: 1, why: "Only the margin reaches profit: 10 × 30% = 3. The other 7 is the cost of making those sales." }
  ],
  skeleton: [
    "Synergies: extra profit together versus apart; they justify the premium.",
    "Cost synergies: one head office, merged systems, purchasing; revenue synergies: cross-selling, new markets, pricing.",
    "Trust cost more: in the buyer's control and countable; revenue depends on customers and competitors, and only the margin reaches profit.",
    "Value: after-tax savings capitalized, and compared with the premium."
  ],
  say: [
    "Synergies are the extra profit two companies make together compared with apart, and they're what let a buyer pay a premium.",
    "There are two kinds. Cost synergies come from doing things once instead of twice: one head office, merged systems, better purchasing terms. Revenue synergies come from selling more: cross-selling the target's products to the buyer's customers, or entering new markets.",
    "I'd trust cost synergies more, because they're in the buyer's control and you can count them in advance. Revenue synergies depend on customers and competitors, and only the margin on extra sales reaches profit.",
    "To check a premium, I'd value the after-tax savings, for example 6 a year pre-tax is 4.5 after tax, worth about 45 at a 10% discount rate, and make sure that exceeds the premium."
  ],
  followUps: [
    { ask: "How do synergies enter a merger model?", say: "As a pre-tax increase in profit, phased in over two or three years, minus the one-off costs to achieve them. After tax they're added to combined net income. Cost synergies reduce operating costs; revenue synergies add revenue and the costs that come with it." },
    { ask: "What are dis-synergies?", say: "Losses caused by the deal: customers who leave because they don't want to depend on one supplier, key staff who quit, or disruption while systems are merged." }
  ],
  traps: [
    "Adding revenue synergies straight to profit instead of applying the margin.",
    "Forgetting tax and the one-off costs to achieve the savings.",
    "Treating announced synergies as certain."
  ],
  terms: [
    { term: "Synergies", def: "Extra profit the combined company makes that the two would not make separately." },
    { term: "Cost synergies", def: "Savings from doing the same work once instead of twice." },
    { term: "Revenue synergies", def: "Extra sales from selling more together, such as cross-selling." },
    { term: "Margin", def: "The share of each sales dollar left as profit after costs." },
    { term: "Perpetuity", def: "A payment that continues forever; worth the yearly amount ÷ the discount rate (the yearly return investors require)." },
    { term: "Fixed cost", def: "A cost that does not change with how much is sold, such as head-office rent." },
    { term: "Variable cost", def: "A cost that rises with each sale, such as materials." },
    { term: "Costs to achieve", def: "One-off costs of capturing synergies, such as severance or closing a site." }
  ],
  checks: [
    { label: "Revenue synergy profit", expr: "10*0.30", expect: 3 },
    { label: "Premium paid", expr: "200-160", expect: 40 },
    { label: "Premium %", expr: "(200/160-1)*100", expect: 25 },
    { label: "After-tax savings", expr: "6*(1-0.25)", expect: 4.5 },
    { label: "Value of savings", expr: "4.5/0.10", expect: 45 },
    { label: "Value kept", expr: "45-40", expect: 5 },
    { label: "Cost of revenue synergy", expr: "10-3", expect: 7 }
  ]
});

IBP.q({
  id: "ma-goodwill",
  topic: "ma",
  tier: 1,
  order: 550,
  ask: "What is goodwill and how is it created in a deal?",
  alsoAsked: ["What's a goodwill impairment?", "Why isn't goodwill amortized?"],
  testing: "Whether you can build goodwill from a purchase price and the target's assets at fair value, say what it represents, and know it is tested for impairment rather than amortized.",
  prereq: ["ma-merger-model"],
  learn: [
    { type: "p", html: "BigCo pays C$200M for a target. To record the deal, its accountants list everything the target owns and owes at <b>fair value</b>: what each item would fetch if sold today between willing parties, not what the target paid for it years ago." },
    { type: "p", html: "They count only <b>identifiable</b> items: things that can be named, separated and valued on their own. That includes intangibles like a customer list, a brand or a patent, not just cash and equipment." },
    { type: "example", title: "What BigCo gets for its 200", lines: [
      { label: "Cash, receivables, inventory", math: "10 + 20 + 20", result: "50" },
      { label: "Plus equipment and a customer list", math: "50 + 60 + 40", result: "150 of assets" },
      { label: "Less liabilities the target owes", math: "150 − 30", result: "120 of identifiable net assets" },
      { label: "Goodwill", math: "200 − 120", result: "80" }
    ], note: "Goodwill = price paid − fair value of identifiable net assets. In a real deal, writing assets up to fair value usually also creates a deferred tax liability (tax the company expects to pay later because its books now value the assets above their tax value), which lowers net assets and so raises goodwill; the purchase price allocation question works through it." },
    { type: "why", title: "Why pay 80 more than everything you can list?", html: "Because a working business is worth more than its parts. The price also pays for things accounting can't separate and value one by one: the target's reputation, its trained workforce, the way its people and systems work together, the synergies BigCo expects, and control of the business. Goodwill is the bucket for all of that, and sometimes for overpaying." },
    { type: "p", html: "Goodwill sits on BigCo's <b>consolidated</b> balance sheet (the one that combines BigCo and everything it owns) as a long-term asset. Under IFRS (the accounting rules Canadian public companies use) and US GAAP for public companies, it is <b>not amortized</b>: there is no yearly charge spreading it out. Instead it is tested for <b>impairment</b> at least once a year and whenever there is a sign of trouble." },
    { type: "why", title: "Why test instead of amortize?", html: "Goodwill has no predictable useful life: a reputation does not wear out on a schedule the way a machine does. The rule-makers decided a yearly check on whether the acquired business is still worth what was paid tells investors more than an arbitrary write-off schedule." },
    { type: "p", html: "<b>Impairment</b> answers: is the acquired business still worth at least what is on the books? If not, goodwill is written down and the loss goes through the income statement. Under IFRS, a goodwill impairment can never be reversed later." },
    { type: "example", title: "Check that the balance sheet balances", lines: [
      { label: "BigCo pays cash", math: "", result: "−200" },
      { label: "BigCo records the assets and goodwill, less the liabilities it takes on", math: "150 + 80 − 30", result: "+200" },
      { label: "Net change in BigCo's equity", math: "−200 + 200", result: "0" }
    ], note: "Goodwill is the plug that makes what BigCo gives up equal what it records." },
    { type: "quiz", q: "Under IFRS, what happens to goodwill each year?", options: ["It is amortized over 10 years", "It is tested for impairment and written down only if the business is worth less", "It is revalued upward when the business does well"], a: 1, why: "Goodwill is not amortized; it is tested at least yearly and only ever written down, never back up." }
  ],
  skeleton: [
    "Goodwill = price paid − fair value of the target's identifiable net assets.",
    "Example: pay 200 for net assets worth 120, goodwill 80.",
    "It's what you pay for things you can't list separately: reputation, workforce, synergies, control.",
    "On the buyer's balance sheet; not amortized under IFRS or US GAAP; tested for impairment at least yearly."
  ],
  say: [
    "Goodwill is created when a buyer pays more than the fair value of the target's identifiable net assets.",
    "You list everything the target owns at what it's worth today, including intangibles like customer lists and brands, and subtract what it owes. If you pay 200 and those net assets are worth 120, the other 80 is goodwill.",
    "It represents what you're paying for that can't be separated and valued on its own: reputation, the workforce, how the business works as a whole, expected synergies.",
    "It sits on the buyer's balance sheet as an asset. Under IFRS and US GAAP it isn't amortized. Instead it's tested for impairment at least once a year, and if the business is worth less than you paid, you write it down."
  ],
  followUps: [
    { ask: "What does a 30 goodwill impairment do to the statements?", say: "I'd state my tax assumption first. The standard walk treats it like any write-down at 25%: pre-tax income falls 30 and net income falls 22.5. On the cash flow statement you add back the 30 because it's non-cash, so cash rises 7.5 from the lower tax. Balance sheet: goodwill down 30, cash up 7.5, retained earnings down 22.5, so it balances. In practice a goodwill impairment usually doesn't reduce the tax bill, and then net income falls the full 30, cash doesn't change, and goodwill and retained earnings both fall 30." },
    { ask: "Can goodwill be negative?", say: "If a buyer pays less than the fair value of the net assets, that's a bargain purchase. Under IFRS the buyer first rechecks its numbers, and any remaining difference is recorded as a gain in the income statement, not as negative goodwill." }
  ],
  traps: [
    "Saying goodwill is amortized: under IFRS and US GAAP for public companies it is only tested for impairment.",
    "Computing goodwill as price minus book value, skipping the step that restates assets to fair value.",
    "Saying an impairment reduces cash: it is a non-cash charge."
  ],
  terms: [
    { term: "Goodwill", def: "The part of a purchase price above the fair value of the target's identifiable net assets: reputation, workforce, synergies and control." },
    { term: "Fair value", def: "What an asset would fetch, or a liability would cost to settle, if sold today between willing parties." },
    { term: "Identifiable net assets", def: "Everything the target owns that can be separately named and valued, including intangibles, minus what it owes." },
    { term: "Consolidated balance sheet", def: "A balance sheet that combines a parent company and all the companies it controls." },
    { term: "Impairment", def: "A write-down when an asset is worth less than its value on the books; the loss goes through the income statement." },
    { term: "IFRS", def: "International Financial Reporting Standards, the accounting rules Canadian public companies follow." }
  ],
  checks: [
    { label: "Current assets", expr: "10+20+20", expect: 50 },
    { label: "Total assets", expr: "50+60+40", expect: 150 },
    { label: "Identifiable net assets", expr: "150-30", expect: 120 },
    { label: "Goodwill", expr: "200-120", expect: 80 },
    { label: "Recorded side", expr: "150+80-30", expect: 200 },
    { label: "Net equity change", expr: "-200+200", expect: 0 },
    { label: "Impairment if deductible: net income", expr: "30*(1-0.25)", expect: 22.5 },
    { label: "Impairment if deductible: assets change", expr: "-30+7.5", expect: -22.5 },
    { label: "Impairment if deductible: tax saving", expr: "30*0.25", expect: 7.5 }
  ]
});

IBP.q({
  id: "ma-walk-deal",
  topic: "ma",
  tier: 1,
  order: 551,
  ask: "Tell me about a recent deal you followed.",
  alsoAsked: ["Walk me through a deal you like.", "What multiple did that deal trade at, and was it a good price?"],
  testing: "Whether you follow the market, can describe a deal crisply with its numbers, and can form your own view using the technical ideas (multiple, premium, how it was paid).",
  prereq: ["ma-why-buy", "ma-synergies"],
  learn: [
    { type: "p", html: "This is half behavioural, half technical. The interviewer wants to hear that you follow deals, that you can describe one in under two minutes with real numbers, and that you have an opinion. Use the same six beats every time." },
    { type: "steps", title: "The structure of a good answer", steps: [
      { title: "1. Who", html: "The buyer and the target (or the company raising money): what they do and roughly how big they are." },
      { title: "2. What and when", html: "The type of deal and the date: an acquisition, a merger, or a financing such as a share offering." },
      { title: "3. Price and payment", html: "The size, and what was paid with (cash, shares or a mix), or, for a financing, what security was sold and at what price versus the market." },
      { title: "4. Why", html: "The stated reason: growth, cost savings, a new product or market." },
      { title: "5. Valuation", html: "The multiple paid, for example enterprise value ÷ EBITDA (what the whole business cost relative to its yearly operating cash profit), and the premium over the share price before the deal was announced." },
      { title: "6. Your view", html: "Was it a sensible price, and what is the main risk? One clear opinion with a reason." }
    ] },
    { type: "why", title: "Why does the interviewer ask this?", html: "It tests genuine interest in the job, and it lets them probe your technicals on something real: “Was that multiple high?” “Was it accretive?” “Why pay in shares?” A summary with no numbers suggests you read a headline; numbers and a view suggest you think like a banker." },
    { type: "example", title: "Clearly invented illustration (do not use in the interview)", lines: [
      { label: "Who", math: "Maple Ridge Systems (invented) buys Lakeview Data (invented), a listed small-cap software firm", result: "" },
      { label: "Offer per share vs price before announcement", math: "C$1.50 vs C$1.20", result: "25% premium" },
      { label: "Equity value: 40M shares × C$1.50", math: "40 × 1.50", result: "C$60M" },
      { label: "Enterprise value: plus C$6M net debt", math: "60 + 6", result: "C$66M" },
      { label: "Multiple: on C$6M of EBITDA", math: "66 ÷ 6", result: "11.0x" },
      { label: "Payment: 60% cash, 40% buyer shares", math: "60 × 60% ; 60 × 40%", result: "C$36M ; C$24M" }
    ], note: "Enterprise value is what the whole business is worth to all its funders: the shareholders' value plus debt, minus cash." },
    { type: "p", html: "Spoken, the invented example's view might be: “11 times EBITDA looks full next to peers at around 9 times, but the buyer expects to cut a duplicate head office, and paying 40% in shares means Lakeview's holders share the risk if those savings don't come through.”" },
    { type: "p", html: "<b>Your homework tonight:</b> prepare one real public deal of your own. Ideally a small-cap Canadian deal from the last six to twelve months, in a sector the interviewer's firm covers. Read the announcement press release and the public filings (in Canada, on SEDAR+). Write down: the parties, the date, the size, what was paid with or what security was sold, the multiple, the reason, and your view. A financing works too: who raised, how much, what security (for example units of one share plus a warrant), the price versus the market, and what the money is for." },
    { type: "why", title: "Why a small Canadian deal in their sector?", html: "It shows you understand the firm's actual business, and it is a deal they may know well, which turns the question into a conversation. A huge headline deal from another country tells them little about your fit." },
    { type: "quiz", q: "“A software company bought a rival last spring because it wanted its technology. I think it's a good deal.” What is the biggest gap?", options: ["No price, payment or multiple", "Too short", "It names a sector"], a: 0, why: "Without the size, how it was paid and the multiple, there is nothing to judge, and the view has no reason behind it." }
  ],
  skeleton: [
    "Who: buyer and target, what they do, size.",
    "What, when, how much, and how it was paid (or what security was sold).",
    "Why: the stated rationale.",
    "Valuation: multiple paid and premium.",
    "My view: was the price sensible, and the main risk."
  ],
  say: [
    "(Model answer using an invented deal; replace it with your own.) One I followed was Maple Ridge buying Lakeview Data, a small listed software company, announced this spring.",
    "Maple Ridge offered C$1.50 a share, a 25% premium, so about C$60M for the equity and C$66M of enterprise value including debt. It paid 60% in cash and 40% in its own shares.",
    "The rationale was selling Lakeview's product to Maple Ridge's customers and cutting a duplicate head office.",
    "On valuation, that's about 11 times EBITDA, which looks full next to peers around 9 times. I think it's reasonable if the cost savings arrive, since those are in the buyer's control, and paying partly in shares means Lakeview's holders share the risk if they don't."
  ],
  followUps: [
    { ask: "Would you have paid that price?", say: "Answer with a reason, for example: only if the cost savings are worth more than the premium. Here the premium was about C$12M, so after-tax savings of about C$1.2M a year at a 10% rate would just cover it." },
    { ask: "Was it accretive?", say: "Use the shortcut: compare the target's earnings over the price paid with the after-tax cost of the cash and shares used. If you don't know the figures, say what you'd need and how you'd work it out." }
  ],
  traps: [
    "Giving no numbers: always know the size, how it was paid and the multiple.",
    "Describing a deal from work that isn't public: use only public deals.",
    "Picking a mega-deal far from what the firm does."
  ],
  terms: [
    { term: "Equity value", def: "What the shareholders' slice of the company is worth: share price × shares (strictly, diluted shares, which add the shares options would create). Working back from enterprise value: enterprise value minus net debt." },
    { term: "Enterprise value", def: "What the whole operating business is worth to everyone who funds it, lenders and shareholders together: equity value plus debt, minus cash." },
    { term: "EBITDA", def: "Answers: how much profit do the operations make before interest, tax, and depreciation and amortization (the yearly charges that spread the cost of past purchases)? A rough measure of the cash the operations produce, used to compare companies however they are financed." },
    { term: "Unaffected share price", def: "The share price before news or rumours of the deal moved it; premiums are measured from it." }
  ],
  checks: [
    { label: "Premium %", expr: "(1.50/1.20-1)*100", expect: 25 },
    { label: "Equity value", expr: "40*1.50", expect: 60 },
    { label: "Enterprise value", expr: "60+6", expect: 66 },
    { label: "EV/EBITDA", expr: "66/6", expect: 11 },
    { label: "Cash portion", expr: "60*0.60", expect: 36 },
    { label: "Share portion", expr: "60*0.40", expect: 24 },
    { label: "Premium in C$M", expr: "40*(1.50-1.20)", expect: 12 },
    { label: "Savings needed a year", expr: "12*0.10", expect: 1.2 }
  ]
});
// FILE-COMPLETE
