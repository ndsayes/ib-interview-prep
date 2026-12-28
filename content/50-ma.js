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
  testing: "Whether you start from the real reason (what you get is worth more than what you pay), can say where the extra value comes from, and know that the premium has to be earned back.",
  prereq: [],
  learn: [
    { type: "p", html: "The short answer: <b>because the buyer thinks the company is worth more than its owner is asking for it.</b> Growth, cost savings, new markets and the rest of the usual list are reasons <i>why</i> it might be worth more. So we'll build the short answer first, with one small deal, and only then go through the list." },

    { type: "p", html: "<b>Step 1. A business is for sale.</b> A bakery chain hears that a neighbourhood bakery is for sale. The company being bought is called the <b>target</b>. We are given two facts. The bakery makes its owner <span class=\"num\">C$200,000</span> of cash a year after tax, and to keep the sums simple it will do that every year. And the owner is asking <span class=\"num\">C$2.5 million</span>. For now that is just the price he wants. We'll see below how he got to it." },
    { type: "p", html: "<b>Step 2. What else could the chain do with the money?</b> It doesn't have to buy anything. It could <i>build</i> instead: rent a new shop, hire bakers, win customers one by one. From experience, it expects new shops of its own to earn about <span class=\"num\">10%</span> a year on the money spent. So 10% is the return this deal has to beat. The finance name for it is the <b>discount rate</b>: what your money could earn elsewhere at about the same risk." },
    { type: "p", html: "<b>Step 3. What would the bakery earn for this buyer?</b> More than it earns today. The chain has a central kitchen with ovens standing idle. It can bake this bakery's bread there, close the bakery's own kitchen, and save what it estimates at <span class=\"num\">C$100,000</span> a year after tax. Extra profit that appears only because two businesses are put together is called <b>synergy</b>." },
    { type: "example", title: "What you get against what you pay", lines: [
      { label: "Cash the bakery makes in a year on its own (given)", math: "", result: "C$200,000" },
      { label: "Extra cash a year from using the chain's kitchen (the chain's estimate)", math: "", result: "C$100,000" },
      { label: "Cash a year the chain expects in all", math: "200,000 + 100,000", result: "C$300,000" },
      { label: "<b>What that is worth to the chain</b>: the price at which 300,000 a year is exactly a 10% return", math: "300,000 ÷ 10%", result: "C$3.0M" },
      { label: "<b>What it pays</b>: the owner's asking price", math: "", result: "C$2.5M" },
      { label: "Worth more than the price by", math: "3.0 − 2.5", result: "C$0.5M" }
    ], note: "Dividing by the rate works here because the cash is the same every year. For a real company, whose cash changes, bankers do a longer version of the same sum (a DCF, or discounted cash flow) and check it against what similar companies sell for." },
    { type: "p", html: "<b>Another way to see it.</b> Ask what return the price gives you. Pay C$2.5 million, collect C$300,000 a year, and you earn 300,000 ÷ 2,500,000 = <span class=\"num\">12%</span> a year. The money would earn only 10% in the chain's own new shops. Both tests always agree: if you get more value than you pay for, you also earn more than your money could earn elsewhere. For a deal, that yearly return is called the <b>IRR</b> (internal rate of return)." },
    { type: "table", caption: "The same bakery at three prices", head: ["Price", "Worth to the chain", "Return a year", "So"], rows: [
      ["C$2.5M", "C$3.0M", "12%", "Buy"],
      ["C$3.0M", "C$3.0M", "10%", "No better than building"],
      ["C$4.0M", "C$3.0M", "7.5%", "Walk away"]
    ], note: "Return = C$300,000 ÷ price. Nothing about the bakery changed from row to row. A good company at the wrong price is a bad deal." },

    { type: "why", title: "Why would the owner sell for C$2.5 million if it is worth C$3 million?", html: "Because it isn't worth C$3 million <i>to him</i>. He has no central kitchen. His bakery makes 200,000 a year, and at the same 10% that is worth 200,000 ÷ 10% = <span class=\"num\">C$2.0 million</span>. A company has no single true value. It is worth different amounts to different people, depending on what each expects to earn from it.<br><br>So why doesn't he ask for C$2.0 million? Because then he would be no better off than if he kept the bakery, and he'd have no reason to sell. He wants C$0.5 million on top. That extra is the <b>premium</b>: what the buyer pays above the value of the company on its own, here 0.5 ÷ 2.0 = <span class=\"num\">25%</span>. Listed companies are the same. Their shareholders can already sell at the market price, so a buyer who wants the whole company nearly always has to offer more." },
    { type: "bars", caption: "Who gets the C$3.0M the bakery is worth to the chain", rows: [
      { label: "If the price is C$2.5M", parts: [{ name: "Owner: bakery as it is", value: 2, show: "C$2.0M" }, { name: "Owner: premium", value: 0.5, show: "C$0.5M" }, { name: "Chain's gain", value: 0.5, show: "C$0.5M" }] },
      { label: "If he pushes the price to C$3.0M", parts: [{ name: "Owner: bakery as it is", value: 2, show: "C$2.0M" }, { name: "Owner: premium", value: 1, show: "C$1.0M" }] }
    ], note: "The savings are worth 3.0 − 2.0 = C$1.0M. Bargaining over the price is bargaining over who gets that C$1.0M." },
    { type: "p", html: "<b>Now take the savings away.</b> The chain pays C$2.5 million, and then the kitchen plan fails. It collects only 200,000 a year: 200,000 ÷ 2,500,000 = <span class=\"num\">8%</span>, less than the 10% it could have had by building. The C$0.5 million premium has simply moved from the buyer's owners to the seller. Many disappointing deals go wrong this way: the seller got the premium on closing day, and the savings came late or not at all." },

    { type: "p", html: "<b>Step 4. Now the list.</b> Each reason below is really a claim about where the extra money will come from. So there is one question to put to all of them: <i>how does this make the target worth more to this buyer than the price?</i>" },
    { type: "table", caption: "The usual reasons, and what has to be true", head: ["Reason", "Where the extra comes from"], rows: [
      ["Cut costs", "One head office instead of two, bigger orders from suppliers"],
      ["New region or new customers", "Shops, staff and customers from day one, not after years of building"],
      ["New product or technology", "Skips years of development"],
      ["Buy a rival (consolidation)", "More volume and less pressure on prices. Competition regulators look hardest at these"],
      ["Buy a supplier or a sales channel", "Keeps the profit that used to go to someone else, and secures supply or sales"],
      ["The target is cheap", "The market prices it below what the buyer thinks it will earn"],
      ["Spare cash", "A business can earn more than a bank account"],
      ["Defence", "Nothing new: it protects profit a growing rival would have taken"],
      ["Spread the risk (diversify)", "Steadier profit. Weak, because investors can simply own shares in both"]
    ], note: "Small listed companies often add one more: becoming big enough for larger investors and research analysts to pay attention." },
    { type: "p", html: "There is also a reason you won't read in the press release: office politics. Running a bigger company brings managers more pay and more power, so some of them push for deals that are good for them. That does nothing for the buyer's shareholders." },
    { type: "why", title: "Why not answer \"to increase earnings per share\"?", html: "Earnings per share (profit divided by the number of shares) <i>measures</i> what a deal does to the buyer's results. It isn't a reason to do one. A deal can raise earnings per share and still cost more than the company is worth. The next lesson shows how." },
    { type: "quiz", q: ["A buyer expects a target to bring in C$30M a year, savings included, the same every year. It can earn 10% on its money elsewhere.", "The asking price is C$400M. The CEO says: \"It gets us into a new region.\" What should the buyer do?"], options: ["Buy: a new region is a strong strategic reason", "Bid lower or walk away: it is worth C$300M to this buyer", "Buy: C$30M a year is extra profit"], a: 1, why: "Worth to the buyer: 30 ÷ 10% = C$300M, less than the price. As a return: 30 ÷ 400 = 7.5%, less than the 10% it can earn elsewhere. The new region is a real reason, but its benefit is already inside the C$30M. And extra profit isn't enough by itself: the question is what you paid to get it." }
  ],
  skeleton: [
    "Core reason: the target is worth more to the buyer than the price. Same thing: it earns more than the money could elsewhere.",
    "Growth: customers, regions, products or technology, faster than building.",
    "Profitability: cutting duplicated costs, buying a rival.",
    "Financial: the target is cheap, or there is spare cash.",
    "Test: the seller wants a premium, so the extra value has to be bigger than the premium."
  ],
  say: [
    "The basic reason is that the buyer thinks the company is worth more than it has to pay. Put another way, the deal should earn a better return than the same money could earn elsewhere, including building the business itself.",
    "I'd group where that extra value comes from into three. Growth: new customers, regions, products or technology, faster than building them. Profitability: cutting duplicated costs, or buying a competitor. And financial: the target looks cheap, or the buyer has spare cash.",
    "The catch is that the seller wants a premium. If a business is worth 2 million on its own and the buyer pays 2.5 million, the savings and growth have to be worth more than that extra half million. If they aren't, the value has just moved to the seller."
  ],
  followUps: [
    { ask: "How would the buyer decide what the target is worth?", say: "The same way you'd value any company: a DCF, what similar listed companies trade at, and what buyers paid in similar deals. Then add the value of the savings only this buyer can make. That total is the most it should pay, not what it should offer." },
    { ask: "Why do so many acquisitions fail?", say: "Three usual causes: the buyer overpaid, the synergies didn't show up or cost more to achieve than planned, and integration went badly, meaning systems, people and culture didn't fit and key staff or customers left." },
    { ask: "What's the difference between a horizontal and a vertical deal?", say: "Horizontal is buying a competitor at the same stage of the business, mostly for scale and cost savings. Vertical is buying a supplier or a customer, to secure supply or distribution and capture the profit that used to go to them." }
  ],
  traps: [
    "Reciting a list of motives and never mentioning the price. A good company at the wrong price is a bad deal.",
    "Leading with \"it raises EPS\": that measures a deal, it isn't a reason for one.",
    "Forgetting that the seller gets the premium on closing day, while the buyer has to earn it back over years."
  ],
  terms: [
    { term: "Target", def: "The company being bought in an acquisition." },
    { term: "Discount rate", def: "The yearly return your money could earn elsewhere at about the same risk, so the return a deal has to beat." },
    { term: "IRR (internal rate of return)", def: "The yearly return a deal earns on the price paid. You buy when it is above the discount rate." },
    { term: "Premium", def: "What the buyer pays above the value of the target on its own. For a listed company, above its market price." },
    { term: "Synergies", def: "Extra profit the combined company makes that the two would not make separately, from cost savings or extra sales." },
    { term: "Horizontal and vertical deals", def: "Horizontal: buying a competitor. Vertical: buying a supplier or a customer." }
  ],
  checks: [
    { label: "Cash a year the chain expects", expr: "200000+100000", expect: 300000 },
    { label: "Worth to the chain (C$M)", expr: "300000/0.10/1e6", expect: 3 },
    { label: "Worth more than the price by (C$M)", expr: "3.0-2.5", expect: 0.5 },
    { label: "Return at 2.5M (%)", expr: "300000/2500000*100", expect: 12 },
    { label: "Return at 3.0M (%)", expr: "300000/3000000*100", expect: 10 },
    { label: "Return at 4.0M (%)", expr: "300000/4000000*100", expect: 7.5 },
    { label: "Worth to the owner (C$M)", expr: "200000/0.10/1e6", expect: 2 },
    { label: "Premium (C$M)", expr: "2.5-2.0", expect: 0.5 },
    { label: "Premium (%)", expr: "0.5/2.0*100", expect: 25 },
    { label: "Premium if the price is 3.0M", expr: "3.0-2.0", expect: 1 },
    { label: "What the savings are worth (C$M)", expr: "100000/0.10/1e6", expect: 1 },
    { label: "Return if the savings fail (%)", expr: "200000/2500000*100", expect: 8 },
    { label: "Quiz: worth to the buyer", expr: "30/0.10", expect: 300 },
    { label: "Quiz: return (%)", expr: "30/400*100", expect: 7.5 }
  ]
});

IBP.q({
  id: "ma-accretion-dilution",
  topic: "ma",
  tier: 1,
  order: 510,
  ask: "What is accretion/dilution, and how do you tell if a deal is accretive?",
  alsoAsked: ["A buyer at a P/E of 25 buys a target at 15 times earnings, all in stock. Accretive or dilutive?", "How can you tell quickly whether a deal raises the buyer's EPS?"],
  testing: "Whether you can say what each way of paying costs the buyer, rebuild the combined EPS, and use the quick test (what the target yields against what the money costs) knowing why it works and when the P/E version is allowed.",
  prereq: ["ma-why-buy", "fnd-number-check"],
  learn: [
    { type: "p", html: "<b>BigCo is about to buy a company.</b> The company being bought, the <b>target</b>, will earn C$12M of net income next year (given). Net income is the profit left for shareholders after every cost, interest and tax. The price is <span class=\"num\">C$200M</span>. Where does that come from? The stock market values the target at C$160M, its shareholders wanted something extra to give up their shares, and the two sides settled on 40 more, a premium of 40 ÷ 160 = 25%." },
    { type: "p", html: "BigCo itself earns net income of C$100M and has 50 million shares (given). So each share carries 100 ÷ 50 = <span class=\"num\">C$2.00</span> of profit a year. That is its <b>EPS</b>, earnings per share. BigCo's shareholders have one question: <i>after this deal, will each of my shares carry more than C$2.00, or less?</i> If more, the deal is <b>accretive</b>. If less, it is <b>dilutive</b>." },
    { type: "why", title: "Why look at EPS and not just total profit?", html: "Because total profit goes up almost any time you buy a profitable company. That tells you nothing about what you gave up to buy it. EPS is the one simple figure that catches every cost of paying: interest the buyer stops earning, interest it starts paying, and new shares it hands out. Many boards won't approve a deal that lowers it. And investors often price a share as a multiple of its EPS, so a lower EPS can mean a lower share price." },

    { type: "p", html: "Whatever BigCo pays with, the two companies together earn 100 + 12 = <span class=\"num\">C$112M</span> before the cost of paying. There are three ways to pay: cash, debt or shares. We'll take them one at a time and ask what each one costs. Tax is 25% (given)." },

    { type: "p", html: "<b>Way 1. Cash.</b> The simplest and quickest: the C$200M is already in BigCo's bank, so there is no outside investor to go and find. But it was earning 4% interest there (given), and once it is spent that interest stops." },
    { type: "example", title: "Paying C$200M in cash (C$ millions)", lines: [
      { label: "Interest a year that the cash stops earning", math: "200 × 4%", result: "8" },
      { label: "What losing it does to net income: that interest was taxed, so only the after-tax part is lost", math: "8 × (1 − 25%)", result: "6" },
      { label: "Combined net income: BigCo + target − lost interest", math: "100 + 12 − 6", result: "106" },
      { label: "New EPS: still 50M shares", math: "106 ÷ 50", result: "C$2.12" },
      { label: "Change from C$2.00", math: "2.12 ÷ 2.00 − 1", result: "+6.0%, accretive" }
    ] },
    { type: "why", title: "Why count lost interest as a cost? Isn't it only a missed opportunity?", html: "It is an <b>opportunity cost</b> (what you give up by using money one way and not another), but here it is also a real drop in profit. BigCo's C$100M for next year already includes the interest on that cash. Spend the cash and the interest never arrives, so the C$100M won't be reached." },

    { type: "p", html: "<b>Way 2. Debt.</b> BigCo keeps its cash and borrows the C$200M. It has to go out and find lenders, and they charge 7% (given), more than a bank pays on cash, because a lender can lose money and a bank deposit is nearly safe." },
    { type: "example", title: "Paying C$200M with new debt (C$ millions)", lines: [
      { label: "New interest a year", math: "200 × 7%", result: "14" },
      { label: "After tax: interest is deducted before tax, so part of it comes back as lower tax", math: "14 × (1 − 25%)", result: "10.5" },
      { label: "Combined net income: BigCo + target − new interest", math: "100 + 12 − 10.5", result: "101.5" },
      { label: "New EPS: still 50M shares", math: "101.5 ÷ 50", result: "C$2.03" },
      { label: "Change from C$2.00", math: "2.03 ÷ 2.00 − 1", result: "+1.5%, accretive" }
    ] },

    { type: "p", html: "<b>Way 3. Shares.</b> BigCo creates new shares and hands them to the target's owners. Its shares trade at C$40 (given), so C$200M takes 200 ÷ 40 = <span class=\"num\">5 million</span> new ones. No interest is lost and none is paid, so it looks free. It isn't. Those new owners now get a part of BigCo's profit." },
    { type: "example", title: "Paying C$200M with new shares (C$ millions)", lines: [
      { label: "Combined net income: nothing lost, nothing paid", math: "100 + 12", result: "112" },
      { label: "Shares sharing it: the old 50M plus the new 5M", math: "50 + 5", result: "55M" },
      { label: "New EPS", math: "112 ÷ 55", result: "C$2.036" },
      { label: "Change from C$2.00", math: "2.036 ÷ 2.00 − 1", result: "+1.8%, accretive" },
      { label: "<b>What the shares cost</b>: profit those 5M shares must carry just to keep EPS at C$2.00", math: "5M × C$2.00", result: "10 a year" }
    ], note: "That last row is the cost of paying in shares: C$10M a year of profit handed to new owners. Per dollar raised it is 10 ÷ 200 = 5%." },
    { type: "why", title: "Why is the cost of shares only 5%? Shareholders usually want more than that", html: "They do, and when you value a company you use the return they want. Here the question is narrower: what does this deal do to next year's income statement? A C$40 share carries C$2.00 of profit, so for every dollar of shares it hands out, BigCo gives away 2.00 ÷ 40 = 5 cents of yearly profit. That is BigCo's <b>earnings yield</b>: earnings ÷ price." },

    { type: "p", html: "<b>Now the quick test.</b> Put each cost next to the dollars it raised, and do the same for what BigCo gets. It pays C$200M and gets C$12M a year: 12 ÷ 200 = <span class=\"num\">6%</span>. That is the <b>target's yield at the purchase price</b>." },
    { type: "table", caption: "What BigCo gets, and what the money costs (after tax)", head: ["", "C$M a year", "Per dollar", "New EPS"], rows: [
      ["<b>Gets: target's profit</b>", "12", "6%", ""],
      ["Costs: cash", "6", "3%", "C$2.12"],
      ["Costs: debt", "10.5", "5.25%", "C$2.03"],
      ["Costs: shares", "10", "5%", "C$2.036"]
    ], note: "Per dollar: 4% × (1 − 25%) = 3%; 7% × (1 − 25%) = 5.25%; 2 ÷ 40 = 5%. The usual order is cash, then debt, then shares. BigCo's shares beat its debt only because investors pay a high price for each dollar of its profit." },
    { type: "p", html: "<b>If you get more per dollar than you pay per dollar, the deal is accretive.</b> If you pay more than you get, it is dilutive. If they're equal, EPS doesn't move. All three costs are under 6%, so all three deals are accretive. It works because it is the same comparison as before (is 12 bigger than 6, 10.5 or 10?), with both sides divided by the C$200M." },

    { type: "why", title: "Why would a buyer ever pay with anything but cash?", html: "Because it runs out. A company needs a minimum amount of cash to operate, and lenders will only go so far. So most deals are a mix, and then you compare the target's yield with the <b>weighted</b> cost: each cost times its share of the price.<br><br>Say BigCo needs half of its C$200M to run the business. It pays with the other C$100M, and pays the rest of the price in shares. Weighted cost: 50% × 3% + 50% × 5% = <span class=\"num\">4%</span>. Below 6%, so accretive. The long way agrees: 112 − 3 of lost interest = 109, shared by 50 + 2.5 = 52.5M shares, is C$2.076." },

    { type: "p", html: "<b>Now change one thing: the price.</b> Keep the deal all in shares, and let the target's owners push BigCo higher. The target still earns 12 and BigCo's shares still cost 5%. But the same 12 is bought with more and more dollars, so the yield keeps falling." },
    { type: "table", caption: "The same target, all in shares, at four prices", head: ["Price (C$M)", "Target's yield", "Cost of shares", "New EPS"], rows: [
      ["160: no premium", "7.5%", "5%", "C$2.074"],
      ["200: 25% premium", "6%", "5%", "C$2.036"],
      ["240: 50% premium", "5%", "5%", "C$2.000"],
      ["280: 75% premium", "4.3%", "5%", "C$1.965"]
    ], note: "Yield = 12 ÷ price. New shares = price ÷ 40, so 4M, 5M, 6M and 7M. EPS = 112 ÷ all shares. At 240 yield and cost are equal, and EPS doesn't move. Above that, the deal is dilutive." },

    { type: "p", html: "<b>The shortcut for an all-share deal: compare P/Es.</b> The <b>P/E</b> (price-to-earnings ratio) says how many dollars investors pay for each dollar of yearly profit. BigCo's is 40 ÷ 2.00 = <span class=\"num\">20</span>. At C$200M it pays 200 ÷ 12 = <span class=\"num\">16.7</span> times the target's profit. The rule: <b>if the buyer's P/E is higher than the P/E it pays, the deal is accretive.</b> It is the quick test turned upside down, because 1 ÷ 20 = 5% is what BigCo's shares cost and 1 ÷ 16.7 = 6% is what the target yields." },
    { type: "why", title: "Why does the P/E rule work only when the whole price is paid in shares?", html: "Because the buyer's P/E is the cost of its <i>shares</i>. If no shares are issued, it has nothing to do with the deal. Try it. Suppose BigCo traded at C$20, a P/E of 10. The rule compares 10 with 16.7 and says dilutive. But pay in cash and EPS is still C$2.12, accretive, because the cash still costs 3%.<br><br>So three conditions: all shares, the P/E at the price actually paid (premium included), and no synergies or other adjustments. Otherwise go back to yield against weighted cost." },
    { type: "tool", id: "accretion", caption: "Change the price, the mix of cash, debt and shares, and synergies, and watch BigCo's EPS." },
    { type: "quiz", q: ["A buyer trades at a P/E of 12. It buys a target at 20 times earnings and pays entirely in cash.", "The cash was earning 4%. Tax is 25%. No synergies. Accretive or dilutive?"], options: ["Dilutive: its P/E of 12 is below the 20 it pays", "Accretive: the target yields 5% and the cash costs 3%", "Dilutive: 20 times earnings is too expensive"], a: 1, why: "It is a cash deal, so the P/E rule doesn't apply. Target's yield: 1 ÷ 20 = 5%. Cost of the cash after tax: 4% × 0.75 = 3%. It gets more per dollar than it gives up, so EPS rises. Whether 20 times is a sensible price is a real question, but a different one: EPS doesn't answer it." }
  ],
  skeleton: [
    "Define: does the deal raise (accretive) or lower (dilutive) the buyer's EPS?",
    "Each way of paying has a cost: cash loses interest, debt adds interest (both after tax), shares hand part of the profit to new owners.",
    "Combined net income ÷ new share count, compared with the old EPS.",
    "Quick test: target's yield (net income ÷ price) against the weighted after-tax cost of the money. A higher price lowers the yield.",
    "All-share deals only: buyer's P/E above the P/E paid means accretive."
  ],
  say: [
    "Accretion or dilution is whether a deal raises or lowers the buyer's earnings per share.",
    "To work it out, I add the two companies' net income, subtract the after-tax cost of paying, so interest the cash would have earned or interest on new debt, add any after-tax synergies, and divide by the new share count.",
    "The quick test is what you get per dollar against what you pay. A target earning 12, bought for 200, yields 6%. Cash earning 4% costs 3% after tax, debt at 7% costs 5.25%, and shares cost the buyer's own earnings yield, so 5% at a P/E of 20. All are below 6%, so it's accretive. Pay a higher price and the yield falls, so the deal moves towards dilution.",
    "If it's all shares, you can just compare P/Es: buyer's P/E above the P/E paid means accretive."
  ],
  followUps: [
    { ask: "Is an accretive deal always a good deal?", say: "No. EPS is a one-year accounting measure. A buyer with a high P/E, or with cash earning very little, can overpay and still be accretive. Value is created only if the business is worth more than the price, which is a valuation question, and the market may lower the buyer's P/E if it thinks the deal is poor." },
    { ask: "Suppose BigCo traded at C$20, a P/E of 10. Same all-share deal. What synergies would it need to break even?", say: "It issues 200 ÷ 20 = 10M shares, so EPS is 112 ÷ 60 = C$1.87, about 6.7% dilutive. To get back to C$2.00 it needs 2.00 × 60 = 120 of net income, so 8 more after tax, or about 10.7 before tax. Then I'd ask if that's plausible. The target's whole pre-tax profit is 12 ÷ 0.75 = 16, so the savings would have to equal two-thirds of it. That's a stretch." },
    { ask: "What if the market dislikes the deal and BigCo's shares fall before it closes?", say: "The price for the target doesn't change, so BigCo has to issue more shares, and the deal gets more dilutive. Say investors think the 40 premium is wasted. That's C$40M ÷ 50M shares, or 80 cents off each, so C$39.20. BigCo now issues 5.10M shares, not 5M, and EPS slips from C$2.036 to about C$2.033." }
  ],
  traps: [
    "Using the P/E rule on a cash or debt deal: it applies only when the whole price is paid in shares.",
    "Using pre-tax interest: 7% debt costs 5.25% after tax, and 4% cash costs 3%.",
    "Using the wrong price. The target's yield uses the price paid, premium included (12 ÷ 200, not 12 ÷ 160). New shares are issued at the buyer's own share price, not the target's."
  ],
  terms: [
    { term: "Net income", def: "Profit left for shareholders after all costs, interest and tax." },
    { term: "EPS (earnings per share)", def: "Net income divided by the number of shares: how much profit each share carries." },
    { term: "P/E (price-to-earnings ratio)", def: "Share price ÷ EPS: how many dollars investors pay for each dollar of yearly profit." },
    { term: "Accretive / dilutive", def: "A deal is accretive if it raises the buyer's EPS and dilutive if it lowers it." },
    { term: "Earnings yield", def: "Earnings ÷ price, or 1 ÷ P/E: how many cents of yearly profit each dollar of price buys." },
    { term: "Target's yield at the purchase price", def: "The target's net income ÷ the price paid for its shares, premium included. What the buyer gets per dollar." },
    { term: "Weighted cost of the money", def: "The after-tax cost of cash, debt and shares, each times its share of the price. What the buyer gives up per dollar." },
    { term: "Opportunity cost", def: "What you give up by using money one way and not another, for example the interest cash would have earned." },
    { term: "Break-even synergies", def: "The pre-tax synergies needed to bring the buyer's EPS back to where it was without the deal." }
  ],
  checks: [
    { label: "Premium", expr: "200-160", expect: 40 },
    { label: "Premium %", expr: "40/160*100", expect: 25 },
    { label: "BigCo EPS", expr: "100/50", expect: 2 },
    { label: "Combined profit before cost of paying", expr: "100+12", expect: 112 },
    { label: "Cash: interest given up", expr: "200*0.04", expect: 8 },
    { label: "Cash: after tax", expr: "8*(1-0.25)", expect: 6 },
    { label: "Cash: combined net income", expr: "100+12-6", expect: 106 },
    { label: "Cash: EPS", expr: "106/50", expect: 2.12 },
    { label: "Cash: change %", expr: "(2.12/2-1)*100", expect: 6.0 },
    { label: "Debt: interest", expr: "200*0.07", expect: 14 },
    { label: "Debt: after tax", expr: "14*(1-0.25)", expect: 10.5 },
    { label: "Debt: combined net income", expr: "100+12-10.5", expect: 101.5 },
    { label: "Debt: EPS", expr: "101.5/50", expect: 2.03 },
    { label: "Debt: change %", expr: "(2.03/2-1)*100", expect: 1.5 },
    { label: "Shares: new shares", expr: "200/40", expect: 5 },
    { label: "Shares: share count", expr: "50+5", expect: 55 },
    { label: "Shares: EPS", expr: "112/55", expect: 2.036, tol: 0.0005 },
    { label: "Shares: change %", expr: "(112/55/2-1)*100", expect: 1.8, tol: 0.05 },
    { label: "Profit the new shares must carry", expr: "5*2", expect: 10 },
    { label: "Same per dollar %", expr: "10/200*100", expect: 5 },
    { label: "Cents of profit per dollar of BigCo shares", expr: "2/40*100", expect: 5 },
    { label: "Target's yield %", expr: "12/200*100", expect: 6 },
    { label: "Cash cost after tax %", expr: "4*(1-0.25)", expect: 3 },
    { label: "Debt cost after tax %", expr: "7*(1-0.25)", expect: 5.25 },
    { label: "Mix: weighted cost %", expr: "0.5*3+0.5*5", expect: 4 },
    { label: "Mix: after-tax lost interest", expr: "100*0.04*0.75", expect: 3 },
    { label: "Mix: new shares", expr: "100/40", expect: 2.5 },
    { label: "Mix: net income", expr: "112-3", expect: 109 },
    { label: "Mix: EPS", expr: "109/52.5", expect: 2.076, tol: 0.0005 },
    { label: "Price 160: yield %", expr: "12/160*100", expect: 7.5 },
    { label: "Price 160: shares", expr: "160/40", expect: 4 },
    { label: "Price 160: EPS", expr: "112/54", expect: 2.074, tol: 0.0005 },
    { label: "Price 240: premium %", expr: "(240/160-1)*100", expect: 50 },
    { label: "Price 240: yield %", expr: "12/240*100", expect: 5 },
    { label: "Price 240: shares", expr: "240/40", expect: 6 },
    { label: "Price 240: EPS", expr: "112/56", expect: 2 },
    { label: "Price 280: premium %", expr: "(280/160-1)*100", expect: 75 },
    { label: "Price 280: yield %", expr: "12/280*100", expect: 4.3, tol: 0.05 },
    { label: "Price 280: shares", expr: "280/40", expect: 7 },
    { label: "Price 280: EPS", expr: "112/57", expect: 1.965, tol: 0.0005 },
    { label: "BigCo P/E", expr: "40/2", expect: 20 },
    { label: "P/E paid", expr: "200/12", expect: 16.7, tol: 0.05 },
    { label: "1 / 20 as a %", expr: "1/20*100", expect: 5 },
    { label: "1 / 16.7 as a %", expr: "1/16.7*100", expect: 6, tol: 0.02 },
    { label: "BigCo P/E at C$20", expr: "20/2", expect: 10 },
    { label: "Quiz: target's yield %", expr: "1/20*100", expect: 5 },
    { label: "Quiz: cost of cash %", expr: "4*0.75", expect: 3 },
    { label: "Follow-up: shares at C$20", expr: "200/20", expect: 10 },
    { label: "Follow-up: share count at C$20", expr: "50+10", expect: 60 },
    { label: "Follow-up: EPS", expr: "112/60", expect: 1.87, tol: 0.005 },
    { label: "Follow-up: dilution %", expr: "(112/60/2-1)*100", expect: -6.7, tol: 0.05 },
    { label: "Follow-up: break-even net income", expr: "2*60", expect: 120 },
    { label: "Follow-up: after-tax gap", expr: "120-112", expect: 8 },
    { label: "Follow-up: pre-tax synergies", expr: "8/(1-0.25)", expect: 10.7, tol: 0.05 },
    { label: "Follow-up: target's pre-tax profit", expr: "12/0.75", expect: 16 },
    { label: "Follow-up: synergies as a share of it", expr: "8/0.75/16", expect: 0.667, tol: 0.001 },
    { label: "Follow-up: fall per share", expr: "40/50", expect: 0.8 },
    { label: "Follow-up: BigCo's lower price", expr: "40-0.8", expect: 39.2 },
    { label: "Follow-up: shares at C$39.20", expr: "200/39.2", expect: 5.10, tol: 0.005 },
    { label: "Follow-up: EPS after the fall", expr: "112/(50+200/39.2)", expect: 2.033, tol: 0.0005 }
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
