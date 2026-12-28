// Small-cap capital markets (Tier 2 likely and Tier 3 stretch; each lesson says which).
// How emerging and mid-market Canadian companies raise money: private placements, units and warrants,
// IPOs, follow-on sales, bought vs agency deals, who gets the money, the debt ladder, preferred shares,
// development-stage projects, going public, IFRS differences, and debt vs equity.
// All companies are fictional. Regulatory facts were checked against regulator, exchange, IFRS and
// professional-firm sources as of December 2026; where a rule is still changing the page says so.
// Loaded in the browser after app.js and under Node by test.js: only IBP.q() calls, no DOM use.

IBP.q({
  id: "cm-private-placement",
  topic: "cm",
  tier: 2,
  order: 600,
  ask: "What is a private placement and why would a small company choose one over a public offering?",
  alsoAsked: [
    "Walk me through a brokered private placement.",
    "Why do so many TSX Venture companies raise money through placements?"
  ],
  testing: "Whether you understand the main product a small dealer sells: what a placement is, why issuers use it, what it costs them, and how the dealer gets paid.",
  prereq: [],
  learn: [
    { type: "p", html: "Start with the default. In Canada, a company that sells new shares to the public must first file a <b>prospectus</b>: a long, regulator-reviewed disclosure document that answers the question <i>what exactly is the buyer getting, and what could go wrong?</i> Writing and clearing one takes months and costs lawyers' and auditors' fees that are heavy for a company raising C$5M." },
    { type: "p", html: "A <b>private placement</b> is selling new securities directly to a small group of investors who qualify for an <b>exemption</b> from the prospectus rule. The idea behind exemptions is that some buyers can protect themselves without the full document. The most used one is the <b>accredited investor</b> exemption: it covers institutions and wealthier individuals, for example a person with more than C$1M of financial assets, or income above C$200,000 (C$300,000 with a spouse) in each of the last two years, or net assets of at least C$5M." },
    { type: "why", title: "Why would a small company pick this over a public offering?", html: "Three reasons. <b>Speed</b>: weeks instead of months. <b>Cost</b>: no full prospectus. <b>Certainty</b>: the dealer can sound out a handful of known buyers before anything is announced, so the company is not exposed to the market for months while a prospectus is reviewed." },
    { type: "steps", title: "The trade-offs the investor and issuer accept", steps: [
      { title: "Hold period", html: "Shares bought under the common exemptions, such as the accredited investor exemption, cannot be resold for <b>four months and a day</b> after the deal closes. That assumes the company is already public; a private company's shares stay locked until it goes public and the four months pass. The buyer is locked in, so they want something in return." },
      { title: "Discount to market", html: "That something is usually a lower price than the shares trade at today, and often a warrant on top (next lesson). The discount is a real cost to existing shareholders." },
      { title: "Narrower investor pool", html: "Only qualified buyers can participate, so the deal size is limited by who the dealer knows." },
      { title: "The LIFE exception", html: "Since 2022, a listed company can also use the <b>listed issuer financing exemption</b> (LIFE): sell to anyone, including ordinary retail investors, with a short offering document, and the shares carry <b>no hold period</b>. The size is capped because buyers rely on the company's existing public filings instead of a reviewed prospectus. The national rule allows the greater of C$5M or 10% of market value, up to C$10M in 12 months, and a deal cannot raise the share count by more than 50%. Since May 2025 regulators have allowed the greater of C$25M or 20%, up to C$50M, through temporary orders (in Ontario now a local rule), and a July 2026 proposal would write the higher limit into the national rule." }
    ]},
    { type: "why", title: "Why does the hold period exist?", html: "Without it, a company could sell shares privately to a friendly buyer who flips them straight into the public market the next day, which would be a public offering with no prospectus. The four months make sure the exempt buyer really is investing, not acting as a pipe to the public." },
    { type: "p", html: "<b>Brokered vs non-brokered.</b> In a <b>brokered</b> placement a dealer acts as the company's <b>agent</b>: it finds the investors and is paid a success fee. In a <b>non-brokered</b> placement the company sells itself, sometimes paying a <b>finder's fee</b> to dealers who bring in buyers. A larger deal can have one <b>sole agent</b> or a <b>syndicate</b>: a lead agent plus other dealers who each sell a slice to their own clients and share the fee." },
    { type: "example", title: "How the dealer is paid (illustrative terms)", lines: [
      { label: "Units sold", math: "10,000,000 × C$0.50", result: "C$5.00M gross" },
      { label: "Cash commission at 6% (assumed)", math: "5.00 × 0.06", result: "C$0.30M" },
      { label: "Company receives", math: "5.00 − 0.30", result: "C$4.70M" },
      { label: "Broker warrants at 6% of units (assumed)", math: "10,000,000 × 0.06", result: "600,000 warrants" },
      { label: "Discount if stock trades at C$0.60", math: "1 − 0.50 ÷ 0.60", result: "16.67%" }
    ], note: "Broker warrants are the dealer's own right to buy shares later, usually at the deal price. About 6% cash plus broker warrants on about 6% of the units sold is a common small-cap package; recent deals show roughly 6 to 7%, sometimes lower for buyers the company brings in itself. Treat these as illustrations, not a market quote." },
    { type: "quiz", q: "An investor buys shares in an accredited investor placement by a listed company. When can they sell?", options: ["Immediately", "After four months and a day", "Only after a prospectus is filed"], a: 1, why: "Most exempt purchases carry the four-month restricted period. LIFE is the main exception: those shares are free to trade at once." }
  ],
  skeleton: [
    "Definition: new securities sold to qualified investors under a prospectus exemption.",
    "Why: faster, cheaper, more certain than a prospectus offering.",
    "Cost: four-month hold, so a discount and often warrants; smaller buyer pool.",
    "Mechanics: brokered (agent paid cash commission plus broker warrants) or non-brokered; sole agent or syndicate.",
    "Exception: LIFE lets listed issuers sell free-trading shares to anyone, up to a cap."
  ],
  say: [
    "A private placement is when a company sells new shares or units directly to a limited group of investors who qualify for a prospectus exemption, usually accredited investors, so it doesn't need a full prospectus.",
    "A small company picks it because it's faster, cheaper and more certain: the dealer can line up known buyers in weeks without months of regulatory review. The trade-off is that the buyers usually can't resell for four months, so the deal prices at a discount and often comes with warrants, and the pool of buyers is narrower.",
    "In a brokered placement the dealer acts as agent and earns a cash commission on the money raised plus broker warrants. And for listed companies there's now LIFE, which allows free-trading shares sold to anyone, up to a size cap."
  ],
  followUps: [
    { ask: "What's the difference between an agent and an underwriter?", say: "An agent only promises to try to sell the securities and takes no risk if buyers don't show up. An underwriter commits to buy them itself, so it carries the risk of not reselling them." },
    { ask: "Why would an issuer use LIFE instead?", say: "Investors get shares they can sell immediately, so the company can price closer to market and reach retail investors. The limits are the size and dilution caps, and eligibility: it has to be a listed reporting company that's up to date on its filings and expects to have enough money for the next 12 months." }
  ],
  traps: [
    "Saying private placement shares are free-trading: true only under LIFE; most exemptions carry a four-month hold.",
    "Calling the dealer an underwriter in an agency deal: an agent takes no purchase risk."
  ],
  terms: [
    { term: "Prospectus", def: "The full disclosure document a company must file before selling securities to the public; it answers what the buyer is getting and what could go wrong." },
    { term: "Prospectus exemption", def: "A rule that lets a company sell securities without a prospectus to buyers judged able to protect themselves, such as accredited investors." },
    { term: "Accredited investor", def: "An institution or a wealthier individual who qualifies to buy exempt securities, for example someone with over C$1M of financial assets." },
    { term: "Hold period", def: "The time an exempt buyer must wait before reselling; four months and a day for most placements by public companies." },
    { term: "LIFE", def: "The listed issuer financing exemption: lets a listed company raise a capped amount from anyone using a short document, with no hold period." },
    { term: "Broker warrants", def: "Warrants the company gives the dealer as part of its fee, letting it buy shares later, usually at the deal price." }
  ],
  checks: [
    { label: "Gross proceeds", expr: "10*0.50", expect: 5.0 },
    { label: "Cash commission", expr: "5.00*0.06", expect: 0.30 },
    { label: "Net to company", expr: "5.00-0.30", expect: 4.70 },
    { label: "Broker warrants", expr: "10000000*0.06", expect: 600000 },
    { label: "Discount to C$0.60", expr: "(1-0.50/0.60)*100", expect: 16.67 }
  ]
});

IBP.q({
  id: "cm-units-warrants",
  topic: "cm",
  tier: 2,
  order: 610,
  ask: "A company sells units of one share and half a warrant. What is the investor buying and what does it do to dilution?",
  alsoAsked: [
    "Why do small-cap financings attach warrants?",
    "How do you count warrants in the share count?"
  ],
  testing: "Whether you can explain a unit and warrant in plain terms and do the dilution arithmetic now and on exercise.",
  prereq: ["ev-diluted-shares"],
  learn: [
    { type: "p", html: "A <b>warrant</b> answers the question <i>can I buy more later at today's agreed price?</i> It is the right, not the obligation, to buy one new share from the company at a fixed <b>exercise price</b> before an expiry date, often two to five years out. If the stock rises above the exercise price, the holder pays the company and gets a share worth more than they paid." },
    { type: "p", html: "A <b>unit</b> is a bundle sold for one price: here one common share plus <b>half a warrant</b>. Two units give the investor two shares and one whole warrant. After closing, the share and the warrant usually trade or are held separately." },
    { type: "why", title: "Why would a company give away warrants?", html: "Because the buyer is taking risk on a small, thinly traded company and is often locked up for four months. The warrant is a <b>sweetener</b>: free upside that makes the investor accept a price closer to today's market price. The company pays for it later, in extra shares, instead of now, in a deeper discount. A bonus: if the stock does well, exercised warrants bring in a second round of cash." },
    { type: "example", title: "Worked example: 10M units at C$0.50, half a warrant at C$0.75, 40M shares before", lines: [
      { label: "Shares issued now", math: "10M units × 1 share", result: "10M" },
      { label: "Warrants issued", math: "10M × 0.5", result: "5M" },
      { label: "Cash now", math: "10M × C$0.50", result: "C$5.00M" },
      { label: "Shares after closing", math: "40 + 10", result: "50M" },
      { label: "New investors own", math: "10 ÷ 50", result: "20.00%" },
      { label: "Cash if all warrants exercised", math: "5M × C$0.75", result: "C$3.75M" },
      { label: "Shares after exercise", math: "50 + 5", result: "55M" },
      { label: "Unit investors then own", math: "15 ÷ 55", result: "27.27%" },
      { label: "Original holders then own", math: "40 ÷ 55", result: "72.73%" }
    ], note: "Original holders go from 100% to 80% at closing, and to 72.73% if every warrant is exercised." },
    { type: "why", title: "Why don't we always count all 5M warrants as dilution?", html: "Because they only get exercised if it pays: when the share price is above C$0.75. For valuation you use the <b>treasury stock method</b>: assume in-the-money warrants are exercised and the company uses the cash to buy back shares at today's price, so only the net new shares count." },
    { type: "example", title: "Treasury stock method on the 5M warrants", lines: [
      { label: "Share price C$1.00: exercise cash", math: "5M × 0.75", result: "C$3.75M" },
      { label: "Shares bought back", math: "3.75 ÷ 1.00", result: "3.75M" },
      { label: "Net new shares", math: "5 − 3.75", result: "1.25M" },
      { label: "Diluted shares", math: "50 + 1.25", result: "51.25M" },
      { label: "Share price C$0.60", math: "below C$0.75 exercise price", result: "0 net new" }
    ], note: "For ownership tables, show the fully diluted count (55M) too; that is the worst case." },
    { type: "p", html: "One more cost: a big block of warrants at C$0.75 can act as a ceiling. As the stock nears C$0.75, holders may exercise and sell, so traders call it <b>overhang</b>. Exchanges also set rules, such as a maximum term and an exercise price no lower than the market price." },
    { type: "quiz", q: "Stock at C$0.60, warrants struck at C$0.75. How many net new shares does the treasury stock method add?", options: ["5M", "1.25M", "None"], a: 2, why: "The warrants are out of the money: nobody pays C$0.75 for a share worth C$0.60." }
  ],
  skeleton: [
    "Unit = one share plus half a warrant; warrant = right to buy a share later at a fixed price.",
    "Why: sweetener that lets the deal price closer to market; possible second round of cash.",
    "Dilution now: 10M new on 40M, investors own 20%.",
    "Dilution later: on exercise 55M shares, investors 27.27%, plus C$3.75M cash.",
    "Valuation: treasury stock method counts only in-the-money net shares."
  ],
  say: [
    "The investor gets a share today plus half a warrant, which is the right to buy another share later at a fixed price, usually above today's. Two units make one whole warrant.",
    "Companies add warrants as a sweetener: the buyer is taking small-cap risk and a hold period, so instead of a deeper discount, the company gives upside. If the stock rises, the warrants bring in more cash.",
    "On dilution, say 10 million units at 50 cents on 40 million existing shares: today that's 10 million new shares, so investors own 20%. If all 5 million warrants get exercised at 75 cents, the company gets another C$3.75 million and the count goes to 55 million. For valuation I'd only count in-the-money warrants, net of the buyback, using the treasury stock method."
  ],
  followUps: [
    { ask: "How would you value the warrant itself?", say: "As an option: share price, exercise price, time to expiry, volatility and interest rates, usually with an option-pricing model like Black-Scholes. Longer life and higher volatility make it worth more." },
    { ask: "What is a broker warrant?", say: "A warrant the company gives the dealer as part of its fee, usually exercisable at the deal price. It goes in the diluted count like any other warrant." }
  ],
  traps: [
    "Saying warrants are free to the issuer: they cost future dilution, and holders only exercise when the exercise price is below the share price.",
    "Counting half a warrant per unit as half a share of dilution today: nothing is issued until exercise."
  ],
  terms: [
    { term: "Warrant", def: "The right to buy a new share from the company at a fixed price before a set date." },
    { term: "Unit", def: "A bundle sold for one price, typically one share plus a whole or partial warrant." },
    { term: "Exercise price", def: "The fixed price a warrant holder pays the company for each share." },
    { term: "Treasury stock method", def: "Counts in-the-money options and warrants as net new shares, assuming the exercise cash buys back shares at today's price." },
    { term: "Overhang", def: "A large block of potential shares, such as warrants, that can weigh on the stock price near their exercise price." }
  ],
  checks: [
    { label: "Warrants issued (M)", expr: "10*0.5", expect: 5 },
    { label: "Cash now (C$M)", expr: "10*0.50", expect: 5.0 },
    { label: "Shares after closing", expr: "40+10", expect: 50 },
    { label: "Investors own after closing %", expr: "10/50*100", expect: 20.0 },
    { label: "Warrant cash (C$M)", expr: "5*0.75", expect: 3.75 },
    { label: "Shares after exercise", expr: "50+5", expect: 55 },
    { label: "Investors own after exercise %", expr: "15/55*100", expect: 27.27 },
    { label: "Original holders after exercise %", expr: "40/55*100", expect: 72.73 },
    { label: "Original holders after closing %", expr: "40/50*100", expect: 80 },
    { label: "TSM buyback (M)", expr: "3.75/1.00", expect: 3.75 },
    { label: "TSM net new (M)", expr: "5-3.75", expect: 1.25 },
    { label: "TSM diluted shares", expr: "50+1.25", expect: 51.25 }
  ]
});

IBP.q({
  id: "cm-bought-vs-agency",
  topic: "cm",
  tier: 2,
  order: 630,
  ask: "Bought deal versus best-efforts (agency) offering: who carries the risk and how is the dealer paid?",
  alsoAsked: [
    "What is a bought deal?",
    "Why would an issuer pay more for a bought deal?"
  ],
  testing: "Whether you know who is exposed if buyers don't show up or the stock falls, and why small issuers mostly raise on an agency basis.",
  prereq: ["cm-private-placement"],
  learn: [
    { type: "p", html: "Every offering has one central question: <i>if the market doesn't want all the shares at this price, who is left holding them?</i> The two structures give opposite answers." },
    { type: "table", caption: "Who carries the risk", head: ["", "Bought deal", "Best-efforts (agency)"], rows: [
      ["Dealer's promise", "Buys all shares at a fixed price", "Tries to sell"],
      ["If demand is weak", "Dealer holds the shares", "Issuer raises less"],
      ["If stock falls", "Dealer loses", "Deal may shrink or die"],
      ["Typical issuer", "Larger, liquid", "Small, early stage"]
    ], note: "The underwriting fee pays the dealer for carrying that risk. On small deals the headline percentage is often close to an agency commission; the difference is whose capital is at risk." },
    { type: "p", html: "In a <b>bought deal</b>, one or more <b>underwriters</b> (dealers that commit their own balance sheet) agree, before any marketing, to buy the entire offering at a fixed price and then resell it. Under the Canadian short-form prospectus rules, a true bought deal agreement has <b>no market-out clause</b>; the issuer announces it by news release and must file a preliminary short-form prospectus within four business days. Underwriters often get an <b>over-allotment option</b>: the right to buy up to 15% more from the issuer if demand is strong (in a prospectus offering it can run for at most 60 days after closing). Dealers also use the term <b>bought deal private placement</b> for a placement they underwrite on the same firm basis." },
    { type: "why", title: "Why do issuers like a bought deal?", html: "<b>Certainty and speed.</b> The money is committed the day it is announced, so a sudden drop in the share price is the dealer's problem, not the company's. A company funding a construction project cannot afford to announce a raise and then come up short." },
    { type: "example", title: "Illustrative risk in numbers", lines: [
      { label: "Bought deal size", math: "5M shares × C$2.00", result: "C$10.0M" },
      { label: "Fee at 6% (assumed)", math: "10.0 × 0.06", result: "C$0.60M" },
      { label: "Stock drops to C$1.80: loss on resale", math: "5M × (2.00 − 1.80)", result: "C$1.00M" },
      { label: "Dealer net", math: "0.60 − 1.00", result: "−C$0.40M" },
      { label: "Over-allotment at 15%", math: "10.0 × 0.15", result: "C$1.5M more" },
      { label: "Agency deal: target C$10M, sells 6.5M", math: "issuer bears the shortfall", result: "C$6.5M raised" }
    ], note: "Illustrative: 6% is in line with recent small-cap deals, but fees vary deal by deal." },
    { type: "p", html: "In a <b>best-efforts</b> or <b>agency</b> deal the dealer acts as agent: it markets the deal, takes orders and earns a commission only on what it sells, usually plus broker warrants. Most small-cap raises, including most brokered private placements, are done this way, because dealers are rarely willing to commit their own capital to a small, thinly traded stock. In between is the <b>overnight marketed deal</b>: announced after the market closes, marketed to investors overnight, then priced with the underwriting agreement signed the next day. The dealers commit only after seeing the orders, so they take much less risk than in a bought deal." },
    { type: "why", title: "Why does the market-out matter?", html: "A <b>market-out clause</b> would let the dealer walk away if markets turn. Removing it is what moves the risk to the dealer. The nuance: in stressed markets (early COVID-19 in 2020, for example) dealers moved away from bought deals and insisted on market-outs or best-efforts terms, but a deal with a market-out is no longer a bought deal by definition." },
    { type: "quiz", q: "The day after a bought deal is announced, the stock falls 10%. Who absorbs it?", options: ["The issuer", "The underwriters", "The investors who already subscribed"], a: 1, why: "The underwriters committed to buy at a fixed price with no market-out, so they must resell at a lower price or hold the shares." }
  ],
  skeleton: [
    "Bought deal: underwriters buy the whole issue at a fixed price, no market-out; dealer takes the risk.",
    "Issuer gets certainty and speed; dealer gets an underwriting fee and usually an over-allotment option.",
    "Agency: dealer only tries to sell; issuer bears a short raise; paid commission plus broker warrants.",
    "Small issuers mostly go agency; overnight marketed deals sit in between.",
    "Nuance: in stressed markets dealers want market-outs, but then it isn't a bought deal."
  ],
  say: [
    "The difference is who's left holding the shares if demand is weak.",
    "In a bought deal, the underwriters commit up front to buy the whole offering at a fixed price, with no market-out, and then resell it. The issuer gets certainty and speed; the dealers take the risk that the stock falls, and are paid an underwriting fee, usually with an over-allotment option for up to 15% more.",
    "In a best-efforts or agency deal, the dealer just tries to sell and earns a commission, often plus broker warrants, on what it places. If it comes up short, the issuer raises less. That's the norm for small companies, because dealers rarely commit capital to a thinly traded stock. One nuance: in rough markets dealers push for market-outs, but then it's technically not a bought deal anymore."
  ],
  followUps: [
    { ask: "What is an overnight marketed deal?", say: "As I understand it, the deal is announced after the close, the dealers market it overnight, and they fix the price and sign the underwriting agreement the next day, once they've seen the orders. So unlike a bought deal, they don't commit before knowing demand." }
  ],
  traps: [
    "Saying a bought deal has a market-out clause.",
    "Assuming a small dealer underwrites its placements: most small-cap raises are agency."
  ],
  terms: [
    { term: "Underwriter", def: "A dealer that commits to buy an offering itself and resell it, so it carries the risk of unsold securities." },
    { term: "Bought deal", def: "An offering where underwriters agree to buy all the securities at a fixed price before marketing, with no market-out clause." },
    { term: "Best-efforts (agency) offering", def: "The dealer only promises to try to sell; the issuer bears the risk of raising less." },
    { term: "Market-out clause", def: "A contract term letting the dealer cancel if market conditions turn; its absence defines a bought deal." },
    { term: "Over-allotment option", def: "The underwriters' right to buy up to 15% more securities from the issuer to cover extra demand; in a prospectus offering it lasts at most 60 days after closing." }
  ],
  checks: [
    { label: "Bought deal size", expr: "5*2.00", expect: 10.0 },
    { label: "Fee", expr: "10.0*0.06", expect: 0.60 },
    { label: "Resale loss", expr: "5*(2.00-1.80)", expect: 1.00 },
    { label: "Dealer net", expr: "0.60-1.00", expect: -0.40 },
    { label: "Over-allotment", expr: "10.0*0.15", expect: 1.5 },
    { label: "Stock drop %", expr: "(1-1.80/2.00)*100", expect: 10 }
  ]
});

IBP.q({
  id: "cm-debt-basics",
  topic: "cm",
  tier: 3,
  order: 640,
  ask: "Senior secured debt, mezzanine and convertibles: how do they rank and what does each cost the company?",
  alsoAsked: [
    "Walk me through the capital structure from safest to riskiest.",
    "What is a covenant?"
  ],
  testing: "Whether you can build the ranking from first principles and link risk to cost, with a basic credit ratio.",
  prereq: [],
  learn: [
    { type: "p", html: "Start with one question: <i>if the company fails and its assets are sold, who gets paid first?</i> The order of repayment is the <b>ranking</b> (or priority). Whoever is paid first is safest, so they accept the lowest return. Whoever is paid last takes the most risk and demands the most. That single idea produces the whole ladder." },
    { type: "table", caption: "The ladder, safest first", head: ["Instrument", "Paid", "Cost to company"], rows: [
      ["Senior secured debt", "First, from pledged assets", "Lowest"],
      ["Unsecured / subordinated debt", "After secured", "Higher"],
      ["Mezzanine", "After senior debt", "High; often plus warrants"],
      ["Convertible debenture", "As debt, usually junior", "Low coupon plus dilution"],
      ["Preferred shares", "After all debt", "Fixed dividend, not deductible"],
      ["Common shares", "Last: whatever is left", "Highest"]
    ], note: "Mezzanine and convertible debentures are usually forms of subordinated debt, so their exact order depends on their contracts. The broad order (secured debt, other debt, preferred, common) is what interviewers test; exact rates move with markets." },
    { type: "p", html: "<b>Secured</b> means the lender holds a legal claim on specific assets, such as equipment, a plant or contracted receivables, and can take and sell them if the borrower defaults. <b>Unsecured</b> lenders only have a general claim. <b>Subordinated</b> means the lender has agreed in writing to be paid after another lender." },
    { type: "p", html: "A <b>covenant</b> is a promise in the loan agreement that the borrower must keep, such as keeping debt below a set multiple of EBITDA or not paying dividends. EBITDA here answers: <i>how much cash-like profit do operations produce before lenders, tax and accounting write-offs?</i> Breaking a covenant lets the lender demand repayment or renegotiate." },
    { type: "why", title: "Why does each rung cost what it does?", html: "<b>Senior secured</b> lenders have collateral and come first, so they charge the least. <b>Mezzanine</b> sits just above equity: if things go wrong it is often wiped out, so it charges more and usually adds warrants or a conversion feature for upside. A <b>convertible debenture</b> is a bond the holder can swap for shares at a set price; the holder accepts a lower interest rate because the conversion option is worth something, so the company pays partly in future dilution. Interest on debt is generally tax-deductible (within limits), which cuts its true cost; dividends on preferred and common shares are not." },
    { type: "example", title: "One-line credit check: EBITDA C$4M, C$10M of debt at 9%", lines: [
      { label: "Annual interest", math: "10 × 0.09", result: "C$0.9M" },
      { label: "Interest coverage", math: "4 ÷ 0.9", result: "4.44x" },
      { label: "Leverage (debt ÷ EBITDA)", math: "10 ÷ 4", result: "2.5x" },
      { label: "After-tax interest at 25%", math: "0.9 × (1 − 0.25)", result: "C$0.675M" }
    ], note: "Coverage asks: how many times over can operating profit pay the interest? Leverage asks: how many years of EBITDA would repay the debt?" },
    { type: "quiz", q: "Which investor accepts the lowest return?", options: ["Mezzanine lender", "Senior secured lender", "Preferred shareholder"], a: 1, why: "Paid first and backed by collateral, so least risk and lowest required return." }
  ],
  skeleton: [
    "Rank = who's paid first in a failure; first paid accepts the lowest return.",
    "Ladder: senior secured, unsecured/subordinated, mezzanine, convertibles, preferred, common.",
    "Secured = claim on specific assets; covenant = promise the lender can enforce.",
    "Cost rises down the ladder; debt interest is tax-deductible, dividends aren't.",
    "Quick test: coverage 4.44x and leverage 2.5x on C$10M debt and C$4M EBITDA."
  ],
  say: [
    "I'd build it from who gets paid first if the company fails, because the first in line takes the least risk and accepts the lowest return.",
    "Senior secured lenders come first and have a claim on specific assets, so they're cheapest. Then unsecured or subordinated debt, then mezzanine, which sits just above equity and charges a high rate, often with warrants. Convertible debentures pay a lower coupon because the holder can convert into shares, so part of the cost is dilution. Then preferred shares, and common equity last, which is the most expensive.",
    "Lenders protect themselves with covenants, like a maximum debt to EBITDA. For example, C$10 million at 9% against C$4 million of EBITDA is 4.4 times interest coverage and 2.5 times leverage."
  ],
  followUps: [
    { ask: "Why is equity more expensive than debt if it has no required payment?", say: "Because shareholders are paid last and only get what's left, so they demand the highest expected return. And interest is tax-deductible, which lowers debt's cost further." }
  ],
  traps: [
    "Calling convertibles cheap without mentioning the dilution cost.",
    "Ranking preferred shares ahead of any debt."
  ],
  terms: [
    { term: "Senior secured debt", def: "A loan paid first and backed by a claim on specific assets the lender can seize on default." },
    { term: "Subordinated debt", def: "Debt whose lender has agreed to be repaid after another lender." },
    { term: "Mezzanine", def: "Debt that ranks just above equity, priced high and often with warrants for upside." },
    { term: "Convertible debenture", def: "A loan (bond) paying interest that the holder can convert into shares at a set price; in exchange it pays a lower interest rate (coupon)." },
    { term: "Covenant", def: "A promise in a loan agreement, such as a maximum debt-to-EBITDA, that lets the lender act if broken." },
    { term: "Interest coverage", def: "EBITDA (or operating profit) divided by interest: how many times over the company can pay its interest." }
  ],
  checks: [
    { label: "Interest", expr: "10*0.09", expect: 0.9 },
    { label: "Coverage", expr: "4/0.9", expect: 4.44 },
    { label: "Leverage", expr: "10/4", expect: 2.5 },
    { label: "After-tax interest", expr: "0.9*(1-0.25)", expect: 0.675, tol: 0.001 }
  ]
});

IBP.q({
  id: "cm-preferred",
  topic: "cm",
  tier: 3,
  order: 650,
  ask: "What are preferred shares and why would a company issue them instead of common shares or debt?",
  alsoAsked: [
    "Is preferred stock debt or equity?",
    "Why would an investor buy preferred shares?"
  ],
  testing: "Whether you can place preferred shares between debt and common equity and explain the trade-offs on both sides.",
  prereq: ["cm-debt-basics"],
  learn: [
    { type: "p", html: "<b>Preferred shares</b> are shares that answer the investor's question <i>can I get a steady payout and be paid before common shareholders, without lending?</i> They usually pay a <b>fixed dividend</b> (say 8% of the amount invested), rank <b>ahead of common shares</b> but <b>behind all debt</b>, and usually carry <b>no vote</b>." },
    { type: "why", title: "Why would a company issue preferred instead of common shares?", html: "No loss of control and less dilution of the common shareholders' upside: the preferred holder gets a fixed return, not a growing slice of the company, and usually cannot vote." },
    { type: "why", title: "Why instead of debt?", html: "A missed dividend is not a default. Debt interest must be paid or the lender can enforce; a preferred dividend can usually be skipped (if <b>cumulative</b>, it piles up and must be paid before common shareholders get anything). Because there is often no maturity and no hard claim, rating agencies and lenders often give preferred shares partial or full <b>equity credit</b> (they count some or all of it as equity, not debt), depending on terms such as permanence and the right to skip dividends. That can leave room to borrow. The accounting also follows the terms: under IFRS, preferred shares the company must redeem, or that holders can force it to redeem, are recorded as a liability." },
    { type: "p", html: "Investors buy them for steadier income than common shares and a higher yield than the company's debt, with priority over common holders in a sale or wind-up. Two common features: <b>convertible</b> preferred can be swapped into common shares at a set price, which gives upside; <b>redeemable</b> preferred can be bought back by the company at a set price, which lets it refinance later." },
    { type: "example", title: "Cost compared with debt: C$10M at 8%, tax 25%", lines: [
      { label: "Preferred dividend (not deductible)", math: "10 × 0.08", result: "C$0.80M" },
      { label: "Debt interest before tax", math: "10 × 0.08", result: "C$0.80M" },
      { label: "Debt interest after tax", math: "0.80 × (1 − 0.25)", result: "C$0.60M" },
      { label: "Debt rate with the same after-tax cost as 8% preferred", math: "8% ÷ 0.75", result: "10.67%" },
      { label: "Convertible at C$2.00: shares on conversion", math: "C$10M ÷ C$2.00", result: "5M" }
    ], note: "We use 25% for round numbers; combined Canadian corporate rates are roughly 26 to 27%, and interviewers accept 25% or whatever rate they give." },
    { type: "why", title: "Why is preferred more expensive than debt at the same headline rate?", html: "Interest is a tax-deductible expense, so the government effectively pays a quarter of it. Dividends are paid out of after-tax profit, so the company bears all of it. Preferred also usually carries a higher rate than senior debt because it ranks behind it." },
    { type: "quiz", q: "A company with a tight debt covenant needs capital but its founders won't give up control. Best fit?", options: ["More senior debt", "Common shares", "Preferred shares"], a: 2, why: "Preferred adds no debt, often gets at least partial equity credit, and usually has no vote." }
  ],
  skeleton: [
    "Fixed dividend, ahead of common, behind debt, usually no vote.",
    "Versus common: no loss of control, less dilution of upside.",
    "Versus debt: skipped dividend isn't a default; often gets partial or full equity credit, depending on terms.",
    "Investors: steadier yield plus priority; convertible for upside, redeemable for the company.",
    "Cost: 8% dividend costs C$0.80M vs C$0.60M after-tax for 8% debt."
  ],
  say: [
    "Preferred shares sit between debt and common equity. They usually pay a fixed dividend, rank ahead of common shareholders but behind all lenders, and usually don't vote.",
    "Versus common shares, the company doesn't give up control or a growing share of the upside. Versus debt, missing a dividend isn't a default, there's often no maturity, and lenders and rating agencies often give it at least partial equity credit, depending on its terms, so it can protect borrowing capacity.",
    "The catch is cost: dividends aren't tax-deductible. At 8% on C$10 million, preferred costs C$800,000 a year, whereas 8% debt costs C$600,000 after tax. Investors like the steady yield and priority over common, and a conversion feature adds upside."
  ],
  followUps: [
    { ask: "Where do preferred shares go in the enterprise value bridge?", say: "You add them, like debt, because preferred holders have a claim that ranks ahead of common shareholders. Equity value belongs to common holders only." }
  ],
  traps: [
    "Saying preferred dividends are tax-deductible.",
    "Ranking preferred ahead of debt."
  ],
  terms: [
    { term: "Preferred shares", def: "Shares with a fixed dividend and priority over common shares, ranking behind all debt and usually without a vote." },
    { term: "Cumulative dividend", def: "A skipped preferred dividend that accumulates and must be paid before common shareholders get dividends." },
    { term: "Convertible preferred", def: "Preferred shares the holder can swap into common shares at a set price." },
    { term: "Redeemable preferred", def: "Preferred shares the company can buy back at a set price." },
    { term: "Equity credit", def: "How much of a hybrid security, such as preferred shares, a rating agency or lender counts as equity rather than debt; it depends on the security's terms." }
  ],
  checks: [
    { label: "Preferred dividend", expr: "10*0.08", expect: 0.80 },
    { label: "Debt interest after tax", expr: "0.80*(1-0.25)", expect: 0.60 },
    { label: "Pre-tax equivalent %", expr: "8/0.75", expect: 10.67 },
    { label: "Conversion shares (M)", expr: "10/2.00", expect: 5 }
  ]
});

IBP.q({
  id: "cm-pre-revenue",
  topic: "cm",
  tier: 3,
  order: 660,
  ask: "How would you value and finance a development-stage company with contracted but not yet earned revenue?",
  alsoAsked: [
    "How do you value a project that has an offtake agreement but isn't built yet?",
    "When can a pre-revenue company take on debt?"
  ],
  testing: "Whether you can value future contracted cash flows with risk handled honestly, and match the financing to the stage of risk.",
  prereq: ["val-unprofitable"],
  learn: [
    { type: "p", html: "Picture a fictional company, HydroCo, building a plant. It has no revenue yet, but it has an <b>offtake agreement</b>: a buyer has signed a contract to purchase the plant's future output at an agreed price for ten years. That contract answers the question <i>who will buy this, and at what price?</i>, which is the biggest unknown for most early companies. What remains unknown is whether the plant gets permitted, built on budget and works." },
    { type: "steps", title: "Valuing it", steps: [
      { title: "Project the contracted cash flows", html: "Use the contract's volume and price, minus operating costs, taxes and the remaining construction spending, to build cash flows per year once the plant runs." },
      { title: "Discount and risk-adjust", html: "Discount them to today (a DCF). Then account for the risk that the plant never runs, in one of two accepted ways: multiply by the probability of clearing each hurdle (permitting, construction, technology), or keep the success-case cash flows and use a higher discount rate. Use one or the other for a given risk, not both at full strength." },
      { title: "Cross-check with peers", html: "Look at what comparable companies at the same stage (permitted, under construction, operating) raised money at or were bought for. Value steps up at each milestone." }
    ]},
    { type: "example", title: "Probability-weighting (illustrative; the first three inputs are assumed)", lines: [
      { label: "Value if the plant runs (DCF of contracted cash flows)", math: "assumed input", result: "C$60M" },
      { label: "Chance of permits", math: "assumed input", result: "80%" },
      { label: "Chance of building and working, once permitted", math: "assumed input", result: "75%" },
      { label: "Combined chance of success", math: "0.80 × 0.75", result: "60%" },
      { label: "Risk-adjusted value", math: "60 × 0.60", result: "C$36M" },
      { label: "Value after permits arrive", math: "60 × 0.75", result: "C$45M" }
    ], note: "This assumes nothing is recovered on failure. Milestones like a permit lift value because one risk drops out." },
    { type: "why", title: "Why pick one method, and when does each fit?", html: "Both answer the same question: how much is the chance of failure worth today? Probability-weighting suits all-or-nothing hurdles like a permit, and it shows the client how much value each milestone unlocks. A higher discount rate is simpler and widely used, but it shrinks distant cash flows much more than near ones, which may not match when the risk actually falls. Applying both at full strength to the same risk counts it twice and undervalues the project." },
    { type: "p", html: "<b>Financing follows risk.</b> Early, with no cash flow to pay interest, the money has to be <b>equity</b>: shareholders accept that they may lose it all. Once permits and contracts are in hand and construction is underway or done, lenders can provide <b>project or asset-backed debt</b>: loans repaid from the project's contracted cash flows and secured on the plant itself. In between sit <b>royalties and streams</b>: an investor pays cash now for a slice of future revenue or output, which issues no new shares and needs no fixed interest payments." },
    { type: "why", title: "Why can't the company just borrow on day one?", html: "Lenders get a fixed return and no upside, so they cannot accept a meaningful chance of losing everything. Until a permit, a credible builder and a signed buyer remove most of the risk, the only capital priced for that risk is equity." },
    { type: "quiz", q: "Which milestone most directly makes the project bankable for lenders?", options: ["A new CEO", "Permits plus a signed offtake contract", "A higher share price"], a: 1, why: "Lenders need confidence the plant can be built and that its output has a committed buyer; those two make the cash flows predictable." }
  ],
  skeleton: [
    "Offtake contract fixes price and volume; remaining risks are permits, construction, technology.",
    "Value: DCF of contracted cash flows, risk-adjusted by probabilities or a higher discount rate (not both): C$60M × 60% = C$36M.",
    "Cross-check with peers' raises and deals at the same stage.",
    "Finance: equity early, royalties or streams in between, project debt once de-risked."
  ],
  say: [
    "I'd value the project, not the current income statement. The offtake contract tells me price and volume, so I'd build a DCF of the contracted cash flows once the plant runs, then adjust for the risk it never runs, either by probability-weighting the permitting and construction hurdles or with a higher discount rate, but not both for the same risk.",
    "For example, if it's worth C$60 million operating, and I assume an 80% chance of permits and 75% chance of building it, the probability-weighted value is C$36 million. Then I'd cross-check against what peers at the same stage raised at.",
    "On financing: early on it has to be equity, because there's no cash flow to pay interest. Royalties or streams can bridge the gap, and once permits and contracts de-risk it, project debt secured on the asset becomes available and is much cheaper than equity."
  ],
  followUps: [
    { ask: "Why not use an EV/EBITDA multiple?", say: "There's no EBITDA yet, so the multiple is meaningless. The value is in future contracted cash flows, which a risked DCF captures directly." },
    { ask: "What is a stream?", say: "An investor pays cash up front for the right to buy a share of future output at a low fixed price. The company gets non-dilutive capital, but gives away part of its future revenue." }
  ],
  traps: [
    "Valuing it as if success were certain: the full C$60M ignores the risk of never operating.",
    "Proposing a large bank loan before permits and contracts are in place."
  ],
  terms: [
    { term: "Offtake agreement", def: "A contract where a buyer commits to purchase a project's future output at agreed terms." },
    { term: "Risk-adjusted (probability-weighted) value", def: "The value if things work, multiplied by the chance that they do." },
    { term: "Project debt", def: "A loan repaid from one project's cash flows and secured on that project's assets." },
    { term: "Royalty or stream", def: "Cash paid now for a share of future revenue or output; no new shares and no fixed interest payments." }
  ],
  checks: [
    { label: "Combined probability %", expr: "0.80*0.75*100", expect: 60 },
    { label: "Risk-adjusted value", expr: "60*0.80*0.75", expect: 36 },
    { label: "Value after permits", expr: "60*0.75", expect: 45 }
  ]
});

IBP.q({
  id: "cm-go-public",
  topic: "cm",
  tier: 3,
  order: 670,
  ask: "IPO versus reverse takeover: how does a small Canadian company go public?",
  alsoAsked: [
    "What is a capital pool company?",
    "Why do so many small companies list through an RTO?"
  ],
  testing: "Whether you know the three Canadian routes to a listing and why small companies often avoid a traditional IPO.",
  prereq: ["cm-private-placement"],
  learn: [
    { type: "p", html: "Going public answers the question <i>how can our shares trade on an exchange so we can raise money from the public and give investors a way out?</i> In Canada there are three common routes." },
    { type: "steps", title: "The three routes", steps: [
      { title: "IPO", html: "An <b>initial public offering</b>: the company files a full prospectus, dealers market new shares to investors, and the shares list on an exchange. It usually takes several months, and the price depends on market mood at the moment of pricing." },
      { title: "Reverse takeover (RTO)", html: "A private company merges into a company that is already listed, often a <b>shell</b> with few or no operations. The private company's owners receive so many new shares that they end up controlling the combined company, so in substance the private company has taken over the public one, in reverse." },
      { title: "Capital pool company (CPC)", html: "A TSX Venture Exchange program: founders put in seed money, the company raises a small amount in its own IPO and lists as a shell holding only cash, then looks for a business to acquire. That acquisition, the <b>qualifying transaction</b>, is effectively an RTO of the shell by the operating business." }
    ]},
    { type: "why", title: "Why do small companies often choose an RTO?", html: "It is a negotiated merger, not a public sale of shares, so the listing itself is less exposed to the market's mood on one pricing day, and it is often faster and cheaper. The trade-offs: you inherit whatever is inside the shell (do diligence on its liabilities), the combined company must still meet the exchange's listing requirements, and you still need money, so an RTO usually comes with a <b>concurrent financing</b>, often a private placement. That financing still depends on investor appetite, so market risk is reduced, not removed." },
    { type: "example", title: "RTO ownership (fictional)", lines: [
      { label: "Private company value", math: "given", result: "C$40M" },
      { label: "Listed shell value", math: "given", result: "C$5M" },
      { label: "Private owners' share", math: "40 ÷ (40 + 5)", result: "88.89%" },
      { label: "Add C$10M concurrent placement: total", math: "40 + 5 + 10", result: "C$55M" },
      { label: "Private owners after placement", math: "40 ÷ 55", result: "72.73%" },
      { label: "Shell holders after", math: "5 ÷ 55", result: "9.09%" },
      { label: "New investors", math: "10 ÷ 55", result: "18.18%" }
    ], note: "Same logic as pre/post-money: each party owns its contribution divided by the total, assuming all issue at the same price." },
    { type: "table", caption: "Canadian exchanges in one line", head: ["Exchange", "Who lists there"], rows: [
      ["TSX", "Senior board: larger, established companies"],
      ["TSX Venture", "Early-stage and junior companies; the CPC program is one common route on"],
      ["CSE", "Canadian Securities Exchange: another venue for smaller, early-stage issuers"]
    ], note: "TMX's listing pages say TSX companies are covered by four analysts on average, TSX Venture companies by one." },
    { type: "quiz", q: "In an RTO, who ends up controlling the combined company?", options: ["The shell's shareholders", "The private company's shareholders", "The dealer"], a: 1, why: "That is why it is called a reverse takeover: the listed company is the legal buyer, but the private company's owners get control." }
  ],
  skeleton: [
    "IPO: full prospectus, marketed sale of new shares, exposed to pricing-day markets.",
    "RTO: private company merges into a listed shell; its owners get control.",
    "CPC: TSX Venture shell with cash; its qualifying transaction is effectively an RTO.",
    "Why RTO: often faster and cheaper, less pricing-day risk; but inherit shell liabilities, and the concurrent financing still depends on markets.",
    "Exchanges: TSX senior, TSX Venture junior, CSE another venue for small issuers."
  ],
  say: [
    "There are three main routes. An IPO, where you file a full prospectus and dealers sell new shares to the public, which takes months and depends on markets on pricing day.",
    "A reverse takeover, where the private company merges into an already-listed shell and its owners end up controlling the combined company. And the capital pool company route on the TSX Venture, where a shell holding only cash lists first and then does a qualifying transaction, which is basically an RTO.",
    "Small companies often prefer an RTO because it's a negotiated deal, so it's usually faster, cheaper and less exposed to one pricing day. But you inherit the shell's history, still have to meet listing requirements, and usually pair it with a concurrent private placement to raise money, which still depends on markets."
  ],
  followUps: [
    { ask: "Which exchange would you pick for a C$30M pre-revenue company?", say: "Most likely the TSX Venture, which is built for early-stage companies and has the CPC route, or possibly the CSE, which also serves smaller issuers. The TSX's listing requirements usually suit larger, more established companies." }
  ],
  traps: [
    "Saying an RTO avoids disclosure: the resulting company still files a detailed disclosure document (close to prospectus level on the TSX Venture) and needs exchange approval.",
    "Forgetting that an RTO raises no money by itself."
  ],
  terms: [
    { term: "IPO", def: "A company's first sale of shares to the public under a prospectus, together with a listing." },
    { term: "Reverse takeover (RTO)", def: "A private company merges into a listed company and its owners end up in control, so it becomes public without its own IPO." },
    { term: "Shell", def: "A listed company with few or no operations, valued mostly for its listing." },
    { term: "Capital pool company (CPC)", def: "A TSX Venture shell that lists holding only cash, then acquires an operating business." },
    { term: "Qualifying transaction", def: "The acquisition that turns a CPC into an operating company; effectively an RTO." },
    { term: "Concurrent financing", def: "A capital raise, often a private placement, closed at the same time as an RTO or qualifying transaction." }
  ],
  checks: [
    { label: "Private owners %", expr: "40/(40+5)*100", expect: 88.89 },
    { label: "Total with placement", expr: "40+5+10", expect: 55 },
    { label: "Private owners after %", expr: "40/55*100", expect: 72.73 },
    { label: "Shell holders after %", expr: "5/55*100", expect: 9.09 },
    { label: "New investors %", expr: "10/55*100", expect: 18.18 }
  ]
});

IBP.q({
  id: "cm-ifrs",
  topic: "cm",
  tier: 3,
  order: 680,
  ask: "What changes under IFRS that matters for these answers? (leases and EBITDA, where interest sits in the cash flow statement, capitalized development costs)",
  alsoAsked: [
    "How does IFRS 16 affect EBITDA and EV/EBITDA?",
    "What IFRS vs US GAAP differences matter for Canadian companies?"
  ],
  testing: "Whether you can adjust a valuation answer for the accounting rules Canadian public companies actually use.",
  prereq: [],
  learn: [
    { type: "p", html: "Most Canadian public companies report under <b>IFRS</b>, the international accounting rulebook (some that are also registered with the US SEC use US GAAP), while US peers use <b>US GAAP</b>. The same business can show different EBITDA or cash flow under each. EBITDA answers: <i>how much cash-like profit do operations throw off before lenders, tax and write-offs?</i> Four differences change interview answers." },
    { type: "steps", title: "The four differences", steps: [
      { title: "1. Leases go on the balance sheet (IFRS 16)", html: "Under IFRS 16, a company renting an office records a <b>lease liability</b> (the present value of future rent, treated like a loan) and a matching asset. Rent disappears from operating costs; it is replaced by <b>depreciation</b> of the asset and <b>interest</b> on the liability, both below EBITDA. So EBITDA rises. US GAAP keeps the cost of most leases (operating leases) as a single operating expense, so EBITDA does not get this lift." },
      { title: "2. Interest in the cash flow statement", html: "Under current IFRS a company may put interest paid in <b>operating</b> or <b>financing</b> cash flow (US GAAP: operating). Choosing financing makes cash from operations look bigger. IFRS 18, for reporting periods starting on or after 1 January 2027, removes the choice for most companies: interest and dividends paid go to financing, received go to investing." },
      { title: "3. Development costs are capitalized once tests are met (IAS 38)", html: "Research is always expensed, but <b>development</b> costs must be recorded as an asset (required, not optional, though the tests take judgment) once a company can show, among other tests, that the product is technically feasible, it intends and is able to finish and use or sell it, it will likely earn money, and the cost can be measured reliably. US GAAP generally expenses research and development." },
      { title: "4. No LIFO", html: "IFRS does not allow the last-in, first-out inventory method; US GAAP does. Small point, but it explains differences in cost of goods sold against US peers." }
    ]},
    { type: "example", title: "Leases: rent of C$2M a year, lease liability C$15M (about ten years of rent left, discounted)", lines: [
      { label: "EBITDA with rent as an expense", math: "assumed", result: "C$20M" },
      { label: "EBITDA under IFRS 16", math: "20 + 2", result: "C$22M" },
      { label: "EV excluding leases", math: "assumed", result: "C$150M" },
      { label: "EV including lease liability", math: "150 + 15", result: "C$165M" },
      { label: "Consistent: leases in both", math: "165 ÷ 22", result: "7.50x" },
      { label: "Consistent: leases in neither", math: "150 ÷ 20", result: "7.50x" },
      { label: "Mixed (wrong): EV without leases ÷ IFRS 16 EBITDA", math: "150 ÷ 22", result: "6.82x" }
    ], note: "Both consistent versions give 7.50x here because the lease liability (7.5 times rent) happens to carry the same multiple as the rest of the business. With real numbers they usually differ a little, since a lease liability is a discounted sum of the remaining rent, not a market price; that gap is normal. The mixed number is the error." },
    { type: "why", title: "Why must the lease treatment match on both sides?", html: "A multiple compares a value to the profit that value pays for. If EBITDA no longer pays rent, the lessors are being treated like lenders, so their claim (the lease liability) must be in enterprise value. Put leases in EBITDA but not in EV and the company looks cheap for no real reason." },
    { type: "example", title: "Interest and development costs", lines: [
      { label: "Cash from operations, interest of C$2M in operating", math: "given", result: "C$10M" },
      { label: "Same company, interest in financing", math: "10 + 2", result: "C$12M" },
      { label: "C$5M development capitalized: EBITDA higher by", math: "not expensed", result: "C$5M" },
      { label: "Amortized over 5 years", math: "5 ÷ 5", result: "C$1M a year" }
    ], note: "Total cash is identical in every case; only the labels and the timing of expense change." },
    { type: "why", title: "Why does capitalizing development matter to a banker?", html: "It moves cost out of today's EBITDA into amortization later, so an IFRS company can show higher EBITDA than a US peer that spent the same cash. When comparing, check the cash flow statement for capitalized development spending." },
    { type: "quiz", q: "You divide EV excluding leases by IFRS 16 EBITDA. The multiple is:", options: ["Too low", "Too high", "Correct"], a: 0, why: "The numerator is missing the lease liability while the denominator already excludes rent, so the company looks cheaper than it is." }
  ],
  skeleton: [
    "Leases: IFRS 16 moves rent below EBITDA, so EBITDA rises; put lease liabilities in EV to match.",
    "Interest paid: operating or financing today; financing for most companies from 2027 under IFRS 18.",
    "Development costs: must be capitalized once criteria are met, lifting EBITDA.",
    "No LIFO under IFRS.",
    "Rule: keep numerator and denominator on the same basis."
  ],
  say: [
    "Three main things, plus a small one. First, leases: under IFRS 16 rent comes off operating costs and becomes depreciation and interest, so EBITDA goes up. If I use that EBITDA, I add lease liabilities to enterprise value so the multiple stays consistent; mixing bases makes the company look cheap.",
    "Second, interest paid can currently sit in operating or financing cash flow, so cash from operations may look higher than a US peer's. From 2027, IFRS 18 puts it in financing for most companies.",
    "Third, development costs get capitalized once a project meets the feasibility tests, which also lifts EBITDA. And smaller point, LIFO isn't allowed. All of these matter when comparing a Canadian company with US GAAP peers."
  ],
  followUps: [
    { ask: "Does IFRS 16 change cash flow?", say: "No, the cash paid is the same. It just moves: the principal part of lease payments shows up in financing, so cash from operations looks higher." }
  ],
  traps: [
    "Comparing IFRS and US GAAP EV/EBITDA multiples without adjusting for leases.",
    "Thinking the accounting changes cash: only the classification and timing change."
  ],
  terms: [
    { term: "IFRS", def: "The international accounting standards most Canadian public companies report under." },
    { term: "IFRS 16", def: "The lease standard (a lease is a contract to rent an asset, such as a building or equipment, for years) that puts nearly all leases on the balance sheet as an asset and a lease liability." },
    { term: "Lease liability", def: "The present value of future lease payments, treated like a loan." },
    { term: "IFRS 18", def: "A new presentation standard effective for reporting periods starting on or after 1 January 2027 that, among other things, fixes where interest and dividends go in the cash flow statement." },
    { term: "Capitalize", def: "Record a cost as an asset and expense it gradually, instead of expensing it all now." }
  ],
  checks: [
    { label: "IFRS 16 EBITDA", expr: "20+2", expect: 22 },
    { label: "EV with leases", expr: "150+15", expect: 165 },
    { label: "Lease-inclusive multiple", expr: "165/22", expect: 7.50 },
    { label: "Lease-exclusive multiple", expr: "150/20", expect: 7.50 },
    { label: "Mixed multiple", expr: "150/22", expect: 6.82 },
    { label: "Lease liability as multiple of rent", expr: "15/2", expect: 7.5 },
    { label: "Plausibility: PV of 10 years of C$2M rent at 5.5%", expr: "2*(1-Math.pow(1.055,-10))/0.055", expect: 15.08, tol: 0.01 },    { label: "CFO with interest in financing", expr: "10+2", expect: 12 },
    { label: "Annual amortization", expr: "5/5", expect: 1 }
  ]
});

IBP.q({
  id: "cm-debt-vs-equity-raise",
  topic: "cm",
  tier: 2,
  order: 690,
  ask: "A growing company needs C$10M. How do you decide between debt and equity?",
  alsoAsked: [
    "When should a company raise debt instead of equity?",
    "A client wants to raise money. How would you advise them?"
  ],
  testing: "Whether you can run a structured decision out loud and back it with coverage, leverage and dilution numbers.",
  prereq: ["cm-debt-basics", "cm-private-placement"],
  learn: [
    { type: "p", html: "Take a made-up company, <b>BoxCo</b>, which makes cardboard packaging. It earns C$4 million a year of <b>EBITDA</b> (roughly the cash its operations make before interest and tax). It has no debt. Its 20 million shares trade at C$2.20. It wants to spend C$10 million on a second production line, which should lift that C$4 million to 7. It doesn't have the cash, so somebody else must put it in. There are two kinds of somebody." },
    { type: "table", caption: "The two offers on BoxCo's desk", head: ["", "A lender", "New shareholders"], rows: [
      ["What they give", "C$10M", "C$10M"],
      ["What they ask for", "10% a year, and the C$10M back in 5 years", "Shares at C$2.00"],
      ["What that comes to", "10 × 10% = C$1M a year", "10 ÷ 2.00 = 5M new shares"],
      ["What they own", "Nothing", "5M of 25M shares: 20%"]
    ], note: "Both prices were bargained over. The lender wanted more than 10%, BoxCo less. The shareholders wanted a discount for taking a big block at once, so C$2.00 is about 9% below the C$2.20 market price." },
    { type: "p", html: "Money from a lender is <b>debt</b>. Its cost is fixed: C$1 million, every year, whatever happens. Money from shareholders is <b>equity</b>. It comes with no bill at all. BoxCo can pay them <b>dividends</b> if it likes, but it never has to, and it never has to give the C$10 million back." },
    { type: "why", title: "Why isn't equity simply free money, then?", html: "It does look like a wonderful deal: C$10 million arrives and nothing is ever due. But look at who owns BoxCo now. The old owners had all of it. They now have 20M ÷ 25M = <span class=\"num\">80%</span>. One dollar in five of everything BoxCo will ever earn, or be sold for, belongs to someone else. That is what equity costs. You don't see it on any invoice, which is why people miss it." },

    { type: "p", html: "<b>So which one costs more?</b> That depends on how things turn out. Try three different years. In each, look at what is left for the <i>old</i> owners." },
    { type: "table", caption: "What the old owners keep in a year (C$ millions)", head: ["Cash BoxCo makes", "With the loan", "With the new shares"], rows: [
      ["Bad year: 0.5", "0.5 − 1 = <b>−0.5</b>", "80% × 0.5 = <b>0.4</b>"],
      ["Middling year: 5", "5 − 1 = <b>4.0</b>", "80% × 5 = <b>4.0</b>"],
      ["Great year: 12", "12 − 1 = <b>11.0</b>", "80% × 12 = <b>9.6</b>"]
    ], note: "Before tax, which takes a quarter of either result. At 5 the two are equal, because 20% of 5 is exactly the C$1M of interest." },
    { type: "p", html: "In the great year, the lender still gets only 1, and the old owners keep all the growth. The new shareholders would have taken 2.4. In the bad year, the shareholders simply get less. The lender doesn't. BoxCo is C$0.5 million short, and if it can't find it, the lender can take the company's assets. That's a <b>default</b>. So the choice comes down to one sentence: <b>interest stays the same when the business grows, and it also stays the same when the business shrinks.</b>" },
    { type: "why", title: "Why do people say debt is the cheaper of the two?", html: "Stand in the investor's shoes. A lender is paid first and knows the amount in advance, so a modest return is fine. A shareholder is paid last, maybe nothing. They only sign up because the shares might double. If they expect more, the company is giving up more.<br><br>Tax widens the gap. Interest is taken off profit before tax, so at a 25% rate each C$1M of interest saves C$0.25M of tax. The loan really costs <span class=\"num\">C$0.75M</span> a year. A dividend saves no tax." },

    { type: "p", html: "If debt is cheaper, you'd use it whenever you safely can. So don't start with a list. Start with one question: <b>in a bad year, could this company still pay the lender?</b> These sums test it. Use the profit BoxCo makes <i>today</i>, not the profit it hopes for." },
    { type: "example", title: "Can BoxCo carry C$10M of debt?", lines: [
      { label: "<b>Interest coverage</b>: how many times over does today's EBITDA pay the interest?", math: "4 ÷ 1", result: "4.0x" },
      { label: "<b>Leverage</b>: how many years of today's EBITDA would equal the debt?", math: "10 ÷ 4", result: "2.5x" },
      { label: "How far could EBITDA fall before it no longer covers the interest?", math: "1 − 1 ÷ 4", result: "75%" },
      { label: "Cash left each year after interest and tax", math: "(4 − 1) × 75%", result: "C$2.25M" },
      { label: "Five years of that, against the C$10M to repay", math: "2.25 × 5", result: "C$11.25M" }
    ], note: "This leaves out spending to keep the machines running, which a lender would count. Even so, the loan doesn't depend on the new line working." },
    { type: "p", html: "Four times coverage is usually comfortable for a business with steady customers. For one whose profit swings wildly it might not be. So look at the past five years, not only the last one." },

    { type: "p", html: "<b>Then ask what the money is for, and what the lender can hold on to.</b> A production line making boxes for known customers is easy to lend against: the cash is predictable, and the machines are worth something if it all goes wrong. A lender with a claim on assets like that (<b>collateral</b>) charges less. Research, or drilling for minerals, is the opposite. It may produce nothing for years, and there is nothing to sell. That kind of spending is paid for with equity." },
    { type: "p", html: "<b>Ask what promises come attached.</b> Loans carry <b>covenants</b>: rules BoxCo must keep, such as staying under a set level of debt to EBITDA, or not paying dividends. Break one and the lender can demand its money back early. Shareholders set fewer rules, but they do vote." },
    { type: "p", html: "<b>Ask what the shares fetch today.</b> For debt, the share price barely matters, because the question is whether BoxCo can pay. For equity it matters a great deal." },
    { type: "table", caption: "The same C$10M at three share prices", head: ["New shares sold at", "Shares needed", "Slice given up"], rows: [
      ["C$1.00", "10M", "10 ÷ 30 = 33.3%"],
      ["C$2.00", "5M", "5 ÷ 25 = 20%"],
      ["C$4.00", "2.5M", "2.5 ÷ 22.5 = 11.1%"]
    ], note: "So companies like to sell shares when theirs are priced high compared with similar companies. The cash is the same, and the slice is smaller." },

    { type: "p", html: "<b>What would you tell BoxCo?</b> Borrow, secured on the machines. Coverage is 4 times, the spending is predictable, and the loan doesn't need the new line to succeed. If the line does work and BoxCo makes C$7 million, the old owners keep 7 − 1 = 6 with the loan and 80% × 7 = 5.6 with the shares. And the loan ends in five years. The new shareholders never leave." },
    { type: "p", html: "Now change one fact at a time. If profit were jumpy, or the lender demanded very tight covenants, you could do <b>half and half</b>: C$5 million of each cuts the interest to C$0.5 million and the slice given up to 2.5 ÷ 22.5 = 11.1%. Or you could use a <b>convertible debenture</b>, a loan the lender can swap for shares, which carries a lower interest rate. And if BoxCo were losing money, debt would be off the table." },
    { type: "quiz", q: ["Same company, but EBITDA is minus C$1 million. It still needs C$10 million.", "Which is realistic?"], options: ["The same loan: interest is only C$1 million", "A loan at a higher rate, to pay the lender for the extra risk", "New shares, perhaps with warrants attached"], a: 2, why: "Interest has to be paid from cash the business makes, and there isn't any: interest coverage is negative. So the first option fails in year one. A higher rate makes it worse, because the bill gets bigger. Shareholders can wait for their return, and warrants (rights to buy more shares later at a set price) help pay them for the risk." }
  ],
  skeleton: [
    "First question: in a bad year, could it still pay the lender? Coverage 4.0x, leverage 2.5x.",
    "What is the money for, and what can secure the loan?",
    "Covenants and flexibility.",
    "Cost of equity: at C$2.00 a share it gives up 20% of everything, for good.",
    "Recommend one, and say what would change your mind."
  ],
  say: [
    "I'd start with whether the company could still pay a lender in a bad year. With 4 million of EBITDA, 10 million at 10% costs 1 million a year. That's four times coverage and 2.5 times leverage, which is manageable if profit is steady.",
    "Then I'd ask what the money is for, what could secure the loan, and what covenants come with it. Against that, equity has no required payments, but it isn't free. At 2 dollars a share they'd issue 5 million shares and give up 20% of the company for good.",
    "So for a steady business buying equipment, I'd lean to secured debt, at about 750,000 a year after tax. If profits were volatile, or the money was for something speculative, I'd go with equity, or a mix or a convertible in between."
  ],
  followUps: [
    { ask: "What's a middle option?", say: "Part debt and part equity, or a convertible debenture. A convertible pays a lower interest rate and mostly dilutes the owners if the shares rise above the conversion price. It suits a company that can cover some interest, but not a full loan." },
    { ask: "If debt is cheaper, why not fund everything with it?", say: "Because each extra dollar of debt makes a bad year more dangerous. Lenders see that and charge more, and shareholders want a higher return too, because they stand behind a bigger pile of debt. Past some point, adding debt raises the total cost of money instead of lowering it." },
    { ask: "Does the state of the market matter?", say: "Yes. If interest rates are low and lenders are keen, debt looks better. If the company's shares trade at a high multiple compared with its peers, equity gets cheaper, because it sells fewer shares for the same cash. And sometimes only one of the two is on offer." }
  ],
  traps: [
    "Naming an instrument before asking about cash flow and what the money is for.",
    "Saying equity is free because it carries no interest. It is the most expensive money there is: it takes a share of everything, for good.",
    "Testing the loan on the profit the new project is supposed to bring, instead of the profit the company makes today."
  ],
  terms: [
    { term: "Interest coverage", def: "EBITDA divided by interest: how many times over profit pays the interest." },
    { term: "Leverage", def: "How much debt a company carries relative to its earnings, usually measured as debt ÷ EBITDA: roughly how many years of operating profit would repay it. \"Levered\" means funded partly with debt; \"unlevered\", as if there were none." },
    { term: "Dilution", def: "The fall in existing owners' percentage when new shares are issued." },
    { term: "Default", def: "Failing to pay a lender what is due, or breaking the loan's terms. The lender can then demand all its money or take the assets that secure the loan." },
    { term: "Collateral", def: "Assets a lender can take and sell if the borrower doesn't pay." },
    { term: "Use of proceeds", def: "What the money raised will be spent on. It shapes which kind of money fits." }
  ],
  checks: [
    { label: "Interest", expr: "10*0.10", expect: 1.0 },
    { label: "New shares", expr: "10/2.00", expect: 5 },
    { label: "Shares after", expr: "20+5", expect: 25 },
    { label: "Slice given up", expr: "5/25*100", expect: 20 },
    { label: "Old owners' slice", expr: "20/25*100", expect: 80 },
    { label: "Discount %", expr: "(2.20-2.00)/2.20*100", expect: 9.09 },
    { label: "Bad year, loan", expr: "0.5-1", expect: -0.5 },
    { label: "Bad year, shares", expr: "0.8*0.5", expect: 0.4 },
    { label: "Middling year, loan", expr: "5-1", expect: 4 },
    { label: "Middling year, shares", expr: "0.8*5", expect: 4 },
    { label: "Great year, loan", expr: "12-1", expect: 11 },
    { label: "Great year, shares", expr: "0.8*12", expect: 9.6 },
    { label: "New shareholders in a middling year", expr: "0.2*5", expect: 1 },
    { label: "New shareholders in a great year", expr: "0.2*12", expect: 2.4 },
    { label: "Tax saved on interest", expr: "1*0.25", expect: 0.25 },
    { label: "After-tax interest", expr: "1.0*0.75", expect: 0.75 },
    { label: "Coverage", expr: "4/1.0", expect: 4.0 },
    { label: "Leverage", expr: "10/4", expect: 2.5 },
    { label: "Room for EBITDA to fall %", expr: "(1-1/4)*100", expect: 75 },
    { label: "Cash after interest and tax", expr: "(4-1)*0.75", expect: 2.25 },
    { label: "Five years of it", expr: "2.25*5", expect: 11.25 },
    { label: "Shares at C$1", expr: "10/1", expect: 10 },
    { label: "Slice at C$1", expr: "10/30*100", expect: 33.33, tol: 0.04 },
    { label: "Shares at C$4", expr: "10/4", expect: 2.5 },
    { label: "Slice at C$4", expr: "2.5/22.5*100", expect: 11.1, tol: 0.05 },
    { label: "Plan works, loan", expr: "7-1", expect: 6 },
    { label: "Plan works, shares", expr: "0.8*7", expect: 5.6 },
    { label: "Half and half: interest", expr: "5*0.10", expect: 0.5 },
    { label: "Half and half: new shares", expr: "5/2", expect: 2.5 },
    { label: "Half and half: slice", expr: "2.5/22.5*100", expect: 11.1, tol: 0.05 }
  ]
});

IBP.q({
  id: "cm-follow-on",
  topic: "cm",
  tier: 2,
  order: 626,
  ask: "A listed company sells new shares below the market price. What happens to the price and the owners?",
  alsoAsked: ["What is a follow-on offering?", "A company with 40 million shares at C$5 sells 10 million at C$4.50. Where should the shares trade?", "Why would anyone sell shares at a discount?"],
  testing: "Whether you can work out the new price, separate a smaller slice from a real loss, and say who pays for the discount.",
  prereq: ["ev-raise-debt", "cm-ipo"],
  learn: [
    { type: "p", html: "When a company that is already on the stock exchange sells more shares, it's called a <b>follow-on offering</b>. It is simpler than an IPO in one big way: nobody has to guess what the company is worth. The market prints a price every day. So you only need three questions. <i>Why is it selling? How far below the market price? How many shares?</i>" },
    { type: "p", html: "Take a made-up company, <b>LanternCo</b>, which makes camping lights. It has 40 million shares trading at C$5, so all of them together are worth 40M × 5 = <span class=\"num\">C$200M</span>. That is its <b>equity value</b>. It has C$10M of cash and C$30M of debt." },

    { type: "p", html: "<b>Question 1. Why is it selling?</b> LanternCo wants C$45M to build a second plant. That's a reason buyers can live with: their cash turns into something that earns. Repaying debt is another common one. Sometimes the company isn't raising anything at all. A big early owner simply wants to sell a block of shares, and then the cash goes to that owner. (The lesson on primary and secondary shares covers that.) Here, every share sold is new." },

    { type: "p", html: "<b>Question 2. How far below the market price?</b> LanternCo and its dealer settle on 10 million new shares at C$4.50. The market price is C$5, so the <b>discount</b> is 0.50 ÷ 5 = <span class=\"num\">10%</span>. LanternCo wanted less of a discount. The buyers wanted more. C$4.50 is where the dealer found enough of them." },
    { type: "why", title: "Why would anyone sell at C$4.50 when the market pays C$5?", html: "Because the market pays C$5 for a few shares, not for 10 million at once. Say 100,000 LanternCo shares trade on a normal day. Then 10 million is 100 days of trading. Push that many through the exchange and the price sinks long before you're done.<br><br>So the dealer goes to a handful of big funds and asks each to take a large block in one go. They could buy at C$5 on the exchange any afternoon, so at C$5 they have no reason to say yes, and they carry the risk that the price drops afterwards. The discount is what they're paid for taking it. It's usually smaller than in an IPO, often somewhere between 2 and 10%, because here there is already a market price and a public track record to lean on." },

    { type: "p", html: "<b>So where should the price settle?</b> Don't guess. Count what is in the company after the deal, then share it over all the shares." },
    { type: "example", title: "The price after the deal", lines: [
      { label: "What the 40M old shares were worth", math: "40M × 5.00", result: "C$200M" },
      { label: "New cash from the 10M new shares", math: "10M × 4.50", result: "C$45M" },
      { label: "Everything the shareholders now own together", math: "200 + 45", result: "C$245M" },
      { label: "All shares now", math: "40M + 10M", result: "50M" },
      { label: "Price each share should settle near", math: "245 ÷ 50M", result: "C$4.90" }
    ], note: "Fees are left out to keep the sums clean. They'd pull the price down a little more." },
    { type: "why", title: "Why doesn't the price just stay at C$5?", html: "Because 50 million shares at C$5 would add up to C$250M, and there is only C$245M in there. Nobody put in the missing C$5M. It's the discount: 10M shares × C$0.50." },

    { type: "bars", caption: "Who owns LanternCo", rows: [
      { label: "Before: 40M shares", parts: [{ name: "Old holders", value: 100, show: "100%" }] },
      { label: "After: 50M shares", parts: [{ name: "Old holders", value: 80, show: "80%" }, { name: "New holders", value: 20, show: "20%" }] }
    ], note: "10M ÷ 50M = 20%. Always divide by the shares that exist after the deal." },
    { type: "table", caption: "Who gained and who paid", head: ["", "Before", "After", "Change"], rows: [
      ["Old holders: 40M shares", "C$200M", "40M × 4.90 = C$196M", "−C$4M"],
      ["New holders: 10M shares", "C$45M in cash", "10M × 4.90 = C$49M", "+C$4M"]
    ], note: "One side's loss is the other side's gain. No value was made or destroyed." },
    { type: "why", title: "Why did the old holders lose C$4M if the discount was C$5M?", html: "Because the new holders are owners too. The company gave away C$5M in total. The old holders own 80% of the company, so 80% of that falls on them: <span class=\"num\">C$4M</span>. The new holders bear the other 20%, or C$1M, on shares they bought C$5M too cheaply. That leaves them C$4M ahead." },
    { type: "p", html: "Keep two things apart here. Going from 100% to 80% is <b>dilution</b>: a smaller slice. On its own it cost the old holders nothing, because the company has C$45M more in the bank. The C$4M loss comes only from the <b>discount</b>." },
    { type: "table", caption: "Test it at both ends: the same 10M shares at other prices", head: ["Sold at", "Cash in", "Price settles near", "Old holders"], rows: [
      ["C$5.00", "C$50M", "250 ÷ 50M = C$5.00", "Lose nothing"],
      ["C$4.50", "C$45M", "245 ÷ 50M = C$4.90", "Lose C$4M"],
      ["C$3.50", "C$35M", "235 ÷ 50M = C$4.70", "Lose C$12M"]
    ], note: "Their slice falls to 80% in every row. Only the discount changes what they lose. At C$3.50: 40M × (5.00 − 4.70) = C$12M." },
    { type: "p", html: "An old holder can also protect themselves by buying in. Say you hold 4M shares, 10% of the company, and buy 10% of the new ones: 1M shares for C$4.5M. Before, you had 20 of shares and 4.5 of cash, which is 24.5. After, you have 5M × 4.90 = <span class=\"num\">C$24.5M</span>. You lost on the old shares exactly what you gained on the new ones. The cost falls on the holders who don't take part." },

    { type: "p", html: "<b>What about the business itself?</b> <b>Enterprise value</b> is what the operations are worth, no matter how they're paid for. You get it by adding debt to the equity value and taking off cash." },
    { type: "table", caption: "Only the funding moved (C$ millions)", head: ["", "Before", "After"], rows: [
      ["All the shares (equity value)", "200", "245"],
      ["Plus debt", "30", "30"],
      ["Less cash", "10", "10 + 45 = 55"],
      ["<b>The business (enterprise value)</b>", "<b>220</b>", "<b>220</b>"]
    ], note: "Equity value and cash both rise by 45, so they cancel. The lights still sell as they did yesterday." },
    { type: "p", html: "<b>Another way to see the discount</b> is to ask what multiple the new investors are really paying. LanternCo's operations make C$20M of <b>EBITDA</b> a year (roughly their cash profit before interest and tax). At the market price, the business costs 220 ÷ 20 = <span class=\"num\">11 times</span> that. Suppose similar listed companies trade at 10 times. A fund could fairly ask why it should pay more here. Now price all 50M shares at C$4.50: 225 + 30 − 55 = 200, and 200 ÷ 20 = <span class=\"num\">10 times</span>. The discount brings LanternCo in line with the others. When a company trades above its peers, the dealer needs either a bigger discount or a very good growth story." },

    { type: "p", html: "<b>Question 3. How many shares?</b> Too few and big funds won't bother, because they can't buy enough to matter. Too many and the old owners' slice shrinks badly. For larger companies, 1 to 10% of the market value is typical. LanternCo's deal is 45 ÷ 200 = 22.5%, which is big. Small companies often do need that much." },
    { type: "p", html: "The two questions are tied together. To raise the same C$45M, LanternCo needs 9M new shares at C$5, 10M at C$4.50, and 12.5M at C$3.60. A deeper discount means more new shares for the same cash." },
    { type: "why", title: "Why might the shares not land on C$4.90 in real life?", html: "Because the deal is also news. If buyers like the reason, the price can hold at C$5 or rise. If they think \"the managers are selling because the shares are too expensive\", or \"they're running out of cash\", it can fall below C$4.50. C$4.90 is what the arithmetic alone does. Say that in the interview, then add that the reason for the sale can matter more." },

    { type: "quiz", q: ["A company has 20 million shares trading at C$10.", "It sells 5 million new shares at C$8.", "Where should the price settle, before fees?"], options: ["C$8.00", "C$9.00", "C$9.60", "C$10.00"], a: 2, why: "Add up what's there: 20M × 10 + 5M × 8 = C$240M, over 25M shares = C$9.60. C$8 is only the price of the new shares. C$9 is the plain average of 10 and 8, which ignores that there are four times as many old shares as new ones. C$10 would need C$250M, and nobody paid in the missing 10." }
  ],
  skeleton: [
    "Price: (old value + new cash) ÷ all shares = (200 + 45) ÷ 50M = C$4.90.",
    "Slice: new holders own 10M of 50M, 20%. Old holders drop to 80%.",
    "Who pays: old holders lose C$4M, new holders gain C$4M. It comes from the discount, not from the smaller slice.",
    "Equity value and cash both rise by 45. Enterprise value stays at 220.",
    "Why a discount: big blocks sold at once, and buyers carry the risk. The market's view of the reason can move the price more."
  ],
  say: [
    "Say a company has 40 million shares at 5 dollars, so it's worth 200 million, and it sells 10 million new shares at 4.50. That brings in 45 million. Now 245 million of value is spread over 50 million shares, so the price should settle around 4.90.",
    "The new holders own 20%. They paid 45 million for something worth 49, and the old holders lose that same 4 million. The loss comes from the discount, not from the smaller slice. At 5 dollars nobody would have lost anything.",
    "Equity value and cash both go up by 45, so enterprise value doesn't change. Companies accept a discount because they're asking a few big funds to take a large block at once. In practice, the price also reacts to why the company is raising the money."
  ],
  followUps: [
    { ask: "What if the shares sold belonged to an existing owner?", say: "Then it's a secondary sale. The owner gets the cash, not the company. No new shares are created, so nobody else's slice changes and there's no new cash in the company. The other holders don't pay for the discount. The seller does." },
    { ask: "Does selling shares lower earnings per share?", say: "Usually, at first. The same profit is spread over more shares until the money starts to earn something. In this case the share count goes up 25%, so profit has to grow 25% for earnings per share to get back to where it was." },
    { ask: "Why not borrow the 45 million instead?", say: "Debt is normally cheaper and doesn't dilute anyone, but the interest has to be paid in bad years too. This company already owes 30 million, so I'd check whether its cash flow could carry 75 before suggesting it." }
  ],
  traps: [
    "Saying the price drops to the offer price. It settles between the two, much closer to the old price when the deal is small.",
    "Blaming dilution for the loss. The slice shrinks at any price. Money is lost only because the new shares were sold below what they were worth.",
    "Dividing the new shares by the old ones: 10 ÷ 40 is 25%, but the new holders own 10 ÷ 50 = 20%."
  ],
  terms: [
    { term: "Follow-on offering", def: "A sale of shares by a company that is already listed on a stock exchange." },
    { term: "Discount to market", def: "How far below the current market price new shares are sold, as a percentage of the market price." },
    { term: "Dilution", def: "Your slice getting smaller because new shares were created. It costs you money only if those shares were sold for less than they were worth." },
    { term: "Block", def: "A large number of shares sold in one go, usually to big funds, instead of a little at a time on the exchange." }
  ],
  checks: [
    { label: "Old equity value", expr: "40*5", expect: 200 },
    { label: "Discount %", expr: "(5-4.5)/5*100", expect: 10 },
    { label: "Days of trading", expr: "10/0.1", expect: 100 },
    { label: "New cash", expr: "10*4.5", expect: 45 },
    { label: "Value after", expr: "200+45", expect: 245 },
    { label: "Shares after", expr: "40+10", expect: 50 },
    { label: "Price after", expr: "(40*5+10*4.5)/50", expect: 4.9 },
    { label: "Value if the price stayed at 5", expr: "50*5", expect: 250 },
    { label: "Total discount", expr: "10*0.5", expect: 5 },
    { label: "New holders' slice", expr: "10/50*100", expect: 20 },
    { label: "Old holders' slice", expr: "40/50*100", expect: 80 },
    { label: "Old holders after", expr: "40*4.9", expect: 196 },
    { label: "Old holders' loss", expr: "40*4.9-200", expect: -4 },
    { label: "New holders after", expr: "10*4.9", expect: 49 },
    { label: "New holders' gain", expr: "49-45", expect: 4 },
    { label: "Old holders' part of the discount", expr: "5*0.8", expect: 4 },
    { label: "New holders' part of the discount", expr: "5*0.2", expect: 1 },
    { label: "At C$5.00: cash", expr: "10*5", expect: 50 },
    { label: "At C$5.00: price", expr: "(200+50)/50", expect: 5 },
    { label: "At C$3.50: cash", expr: "10*3.5", expect: 35 },
    { label: "At C$3.50: value", expr: "200+35", expect: 235 },
    { label: "At C$3.50: price", expr: "235/50", expect: 4.7 },
    { label: "At C$3.50: loss", expr: "40*(5-4.7)", expect: 12 },
    { label: "Your 10%: share count", expr: "40*0.1", expect: 4 },
    { label: "Your 10%: cost of new shares", expr: "1*4.5", expect: 4.5 },
    { label: "Your 10%: before", expr: "4*5+4.5", expect: 24.5 },
    { label: "Your 10%: after", expr: "5*4.9", expect: 24.5 },
    { label: "Cash after", expr: "10+45", expect: 55 },
    { label: "Enterprise value before", expr: "200+30-10", expect: 220 },
    { label: "Enterprise value after", expr: "245+30-55", expect: 220 },
    { label: "Multiple at market", expr: "220/20", expect: 11 },
    { label: "Equity at the offer price", expr: "50*4.5", expect: 225 },
    { label: "Business at the offer price", expr: "225+30-55", expect: 200 },
    { label: "Multiple at the offer price", expr: "200/20", expect: 10 },
    { label: "Deal size %", expr: "45/200*100", expect: 22.5 },
    { label: "Shares needed at C$5", expr: "45/5", expect: 9 },
    { label: "Shares needed at C$3.60", expr: "45/3.6", expect: 12.5 },
    { label: "Quiz value", expr: "20*10+5*8", expect: 240 },
    { label: "Quiz price", expr: "240/25", expect: 9.6 },
    { label: "Quiz wrong: plain average", expr: "(10+8)/2", expect: 9 },
    { label: "Quiz value at C$10", expr: "25*10", expect: 250 },
    { label: "Share count growth %", expr: "10/40*100", expect: 25 },
    { label: "Debt if it borrowed", expr: "30+45", expect: 75 }
  ]
});

IBP.q({
  id: "cm-ipo",
  topic: "cm",
  tier: 2,
  order: 622,
  ask: "Walk me through an IPO.",
  alsoAsked: ["How is the price of an IPO set?", "Why are IPOs priced at a discount?", "Should this company go public or sell itself?"],
  testing: "Whether you can explain who does what, where the share price comes from, and who gains and who pays when the shares jump on the first day.",
  prereq: ["ev-bridge", "val-comps", "vc-pre-post-money"],
  learn: [
    { type: "p", html: "An <b>IPO</b> (initial public offering) is the first time a company sells its shares to the public. From that day, anyone can buy or sell them on a stock exchange. People often ask how you value a company \"in an IPO\", as if there were a special method. There isn't. You value it the usual ways: what similar companies trade at, what past buyers paid, what its future cash is worth today." },
    { type: "p", html: "What an IPO adds is three other questions. <i>How much cash comes in? How much cheaper than full value should the first shares be? And who owns what afterwards?</i> We'll answer them for one made-up company, <b>PaddleCo</b>, which makes canoes. Its owners hold 15 million shares. It has C$5 million in the bank and no debt." },

    { type: "p", html: "<b>Step 1. Why go public at all?</b> PaddleCo needs C$50 million for a second factory. A loan that size would be a heavy fixed bill, so the owners decide to sell new shares instead. A stock exchange listing gives them the widest pool of buyers. It also gives the shares a daily price, which makes the next raise easier and lets the early owners sell one day." },
    { type: "p", html: "The price of all that: large fees, results that competitors can read, and new co-owners who can sell the moment they're unhappy." },

    { type: "table", caption: "Step 2. Who does what", head: ["Who", "Their job"], rows: [
      ["PaddleCo's managers and board", "Decide how much to raise, tell the story, approve the price"],
      ["Investment dealers (the <b>underwriters</b>)", "Advise on value, find the investors, usually buy the shares and resell them"],
      ["Lawyers and auditors", "Write and check the disclosure document and the accounts"],
      ["Regulators and the stock exchange", "Review the document and the listing. They don't judge the price"],
      ["Investors", "Mostly large funds. Say how many shares they want, at what price"]
    ] },
    { type: "steps", title: "Step 3. The road to the first trading day, in Canada", steps: [
      { title: "Pick the dealers", html: "Several dealers pitch for the job, each with a value for PaddleCo. Read those with care: a dealer who wants to be hired has every reason to show a rosy number." },
      { title: "Write the prospectus", html: "A <b>prospectus</b> is the legal document that tells buyers what they're getting and what could go wrong. The dealers and lawyers check every claim in it. That checking is called <b>due diligence</b>." },
      { title: "File a first version", html: "The <b>preliminary prospectus</b> goes to the securities regulators, who send back questions. It doesn't have a final price in it yet." },
      { title: "Go on the road show", html: "While the regulators' questions are being answered, the managers and dealers meet investors for two or three weeks. The dealers write down who wants how many shares, and at what price. That list is the <b>order book</b>." },
      { title: "Set the price", html: "The company and the dealers agree the price and the number of shares, and the dealers sign the <b>underwriting agreement</b>, their promise to buy the shares." },
      { title: "Close and trade", html: "The final prospectus, now with the price in it, is filed and cleared. The investors pay, the shares are issued, and trading begins. From start to finish, expect at least three months." }
    ] },

    { type: "p", html: "<b>Step 4. What should PaddleCo be worth once its shares trade?</b> Start from similar companies that are already listed. Suppose buyers pay 10 times next year's <b>EBITDA</b> for them (roughly the operations' cash profit, before lenders and the tax office take their share). PaddleCo expects C$20 million of EBITDA next year. Both numbers are given here." },
    { type: "example", title: "Full value: what the shares should be worth when they trade", lines: [
      { label: "The business itself (<b>enterprise value</b>): 10 times next year's EBITDA", math: "10 × 20", result: "C$200M" },
      { label: "Cash PaddleCo already has, and no debt", math: "", result: "C$5M" },
      { label: "New money raised (what the factory plan needs)", math: "", result: "C$50M" },
      { label: "Dealers' commission, agreed at 6% of the money raised", math: "50 × 6%", result: "C$3M" },
      { label: "Lawyers, auditors and filing fees (given)", math: "", result: "C$2M" },
      { label: "New cash that really reaches the bank", math: "50 − 3 − 2", result: "C$45M" },
      { label: "All the shares together (<b>equity value</b>), new cash included", math: "200 + 5 + 45", result: "C$250M" }
    ], note: "In Canada the commission is commonly 4 to 7% of the money raised. Very large deals pay a smaller percentage." },
    { type: "why", title: "Why does the IPO raise the equity value but not the enterprise value?", html: "Because the only thing that changed is the bank balance. Before the IPO the shares were worth 200 + 5 = <span class=\"num\">C$205M</span>. After it, 250. The extra 45 is the new cash. The canoe business earns what it earned the day before, so it's still worth 200, unless the market decides that 10 times was wrong." },

    { type: "p", html: "<b>Step 5. The discount.</b> You'd expect the new investors to pay full value. They don't. They are asked to buy before the shares have ever traded, with no market price to check against and no certainty that anyone will want them next week. For taking that risk they ask for a lower price. This is the <b>IPO discount</b>, and it is usually about 10 to 20%. PaddleCo is little known, so both sides settle at 20%." },
    { type: "example", title: "From full value to the price of one share", lines: [
      { label: "Full value, once the shares trade", math: "", result: "C$250M" },
      { label: "Value the IPO investors pay by, after the 20% discount", math: "250 × 80%", result: "C$200M" },
      { label: "Take off the new investors' own cash: what the 15M old shares are priced at", math: "200 − 50", result: "C$150M" },
      { label: "Price of one share: divide by the 15M shares that already exist", math: "150 ÷ 15M", result: "C$10.00" },
      { label: "New shares PaddleCo must create to raise C$50M", math: "50 ÷ 10", result: "5M" },
      { label: "All shares after the IPO", math: "15M + 5M", result: "20M" },
      { label: "Price if the discount disappears once trading starts", math: "250 ÷ 20M", result: "C$12.50" }
    ], note: "Bankers call the C$200M the value \"at pricing\" and the C$250M the value \"at trading\". One has the discount in it. The other assumes the discount goes away." },
    { type: "why", title: "Why take the C$50M off before dividing by 15 million?", html: "Because the C$200M already counts the money the new investors are about to bring. That money belongs with their new shares, which don't exist yet. The 15 million old shares stand for everything else. As in any funding round, 200 is the value after the money and 150 the value before it." },
    { type: "p", html: "<b>Another way to see it</b> is to run the sum backwards from the price. Say you're offered shares at C$10. On its own, that tells you nothing. So multiply: 20 million shares × C$10 = C$200M. Take off the 5 + 45 of cash, and you're paying C$150M for the business, or 150 ÷ 20 = <span class=\"num\">7.5 times</span> its EBITDA. Similar listed companies cost 10 times. Now you can see the discount. No serious investor buys on a share price alone. They want to know which multiple it stands for." },

    { type: "p", html: "<b>Step 6. The order book.</b> So far the price is a theory. The road show tests it. The dealers do the same sums at about 9 and 11 times EBITDA, which gives a <b>price range</b> of C$9 to C$11, and ask investors how much they'd take at each price. Suppose the book for the 5 million shares looks like this." },
    { type: "table", caption: "How many shares do investors want?", head: ["At this price", "Shares wanted", "Enough for 5M?"], rows: [
      ["C$11", "3M", "No: 2M left over"],
      ["C$10", "9M", "Yes, 1.8 times"],
      ["C$9", "14M", "Yes, 2.8 times"]
    ], note: "Orders grow as the price falls. At C$10 the deal is \"oversubscribed\": more shares wanted than there are." },
    { type: "p", html: "PaddleCo wants the highest price that still sells every share. The dealers want more orders than shares, so that investors who got fewer than they asked for go and buy the rest once trading starts. C$10 gives both sides enough, and they sign." },
    { type: "why", title: "Why would PaddleCo's own bankers want a discount?", html: "Three reasons, and only the first two help PaddleCo. A low enough price makes sure the deal gets done. A price that rises afterwards keeps the new shareholders happy, which matters if PaddleCo sells more shares later. The third reason is their own: once they sign, unsold shares are the dealers' problem, and the funds buying are clients they'll call again next month. So the owners should push back." },

    { type: "bars", caption: "Step 7. Who owns PaddleCo", rows: [
      { label: "Before the IPO: 15M shares", parts: [{ name: "Old owners", value: 100, show: "100%" }] },
      { label: "After the IPO: 20M shares", parts: [{ name: "Old owners", value: 75, show: "75%" }, { name: "New investors", value: 25, show: "25%" }] }
    ], note: "5M ÷ 20M = 25%. Selling 20 to 25% of the company is common, and some companies sell nearer 10%." },
    { type: "example", title: "What did the IPO cost the old owners?", lines: [
      { label: "Their shares before the IPO: business 200 plus cash 5", math: "200 + 5", result: "C$205M" },
      { label: "Their 15M shares once they trade at C$12.50", math: "15M × 12.50", result: "C$187.5M" },
      { label: "Gone", math: "205 − 187.5", result: "C$17.5M" },
      { label: "Part that went in fees", math: "3 + 2", result: "C$5M" },
      { label: "Part that went to the new investors, who paid C$10 for a C$12.50 share", math: "5M × (12.50 − 10)", result: "C$12.5M" }
    ], note: "That last line is called money left on the table. A first-day jump makes happy headlines, but the old owners paid for it." },
    { type: "p", html: "<b>Where does the money go?</b> Here every share sold is a new one, so all the cash goes to PaddleCo. 5 of the 50 goes out again in fees. The other 45, plus the 5 it already had, pays for the C$50M factory. The old owners get nothing in their own pockets. If one of them had sold some of their own shares in the IPO, that part of the cash would be theirs (the lesson on primary and secondary shares). And they can't just sell the week after. The dealers normally make them promise not to, usually for 180 days. That promise is a <b>lock-up</b>." },

    { type: "p", html: "<b>Step 8. Would selling the whole company be better?</b> Suppose a larger rival offers 12 times EBITDA for all of PaddleCo. That's 12 × 20 = 240, plus the 5 of cash: <span class=\"num\">C$245M</span>. It can pay more than the stock market does because it gets control and can cut costs that the two companies share." },
    { type: "table", caption: "The owners' choice", head: ["", "IPO", "Sell it all"], rows: [
      ["What they have after", "Shares worth C$187.5M", "C$245M in cash"],
      ["Can they spend it?", "Not yet: locked up", "Yes, at closing"],
      ["Do they still run it?", "Yes, with 75%", "No"],
      ["If PaddleCo doubles later", "They gain", "The buyer gains"]
    ] },
    { type: "p", html: "So ask one question: <i>do the owners want money for the company, or money out of it?</i> If they believe in the growth and want to keep running it, an IPO fits. If they want to retire, if the company is too small to interest big funds, or if a buyer can save a lot of cost, a sale is usually better. Preparing both at once and taking the better offer is called a <b>dual-track process</b>. A small company that mainly wants the listing has a third road, the reverse takeover, in its own lesson." },

    { type: "quiz", q: ["A company has 20 million shares. In its IPO it sells 5 million new ones at C$8.", "On the first day the shares trade at C$10.", "What slice do the IPO investors own?"], options: ["25%", "20%", "16%"], a: 1, why: "Ownership is shares held over all shares after the deal: 5 ÷ (20 + 5) = 20%. 25% is 5 ÷ 20, which forgets that the new shares are part of the total. 16% is the C$40M they paid over the C$250M trading value. That mixes two prices: they bought at C$8, so compare 40 with 25M × 8 = 200, which is 20% again." }
  ],
  skeleton: [
    "Why: raise cash without debt, get a daily price for the shares. Cost: fees, disclosure, outside owners.",
    "Steps: hire dealers, file a preliminary prospectus, road show and order book, price, final prospectus, trade.",
    "Price: value it the usual way, add the new cash, take off a 10 to 20% discount, take off the money raised, divide by the old shares.",
    "After: equity value rises by the new cash, enterprise value doesn't. New investors own new shares ÷ all shares.",
    "Sell instead if the owners want cash out or a buyer pays more for control."
  ],
  say: [
    "An IPO is a company's first sale of shares to the public. It hires dealers, files a preliminary prospectus, and while the regulators review it, management meets investors and the dealers build an order book. Then they agree a price, file the final prospectus and the shares start trading.",
    "You don't value the company in a special way. Say comparables put the shares at 250 million, including the new cash. IPO investors want maybe 10 to 20% off, because there's no market price yet. At 20% off that's 200. Take off the 50 million being raised, divide by the 15 million existing shares, and you get 10 dollars.",
    "Enterprise value doesn't change; equity value rises by the cash raised. The old owners go from 100 to 75%, and they bear the discount. If they'd rather cash out, or a buyer will pay for control, I'd look at a sale."
  ],
  followUps: [
    { ask: "The shares jump 25% on the first day. Was it a good IPO?", say: "Good for the new investors, not so good for the old owners. The company sold at 10 what the market values at 12.50, so on 5 million shares it left 12.5 million on the table. A small rise is healthy, because it keeps the new shareholders on side. A big one says the price was too low." },
    { ask: "Is an IPO different from a reverse takeover?", say: "Yes. In an IPO the company sells new shares to the public and lists. In a reverse takeover it merges into a company that's already listed, and its owners end up in control. That can be quicker, but it raises no money by itself." },
    { ask: "What if the road show goes badly?", say: "The company can lower the price, sell fewer shares, or pull the deal and wait. That's the main risk of an IPO: you do months of work and pay much of the cost before you know the price." }
  ],
  traps: [
    "Dividing the value after the discount by the old shares without first taking off the money being raised.",
    "Saying the IPO made the business more valuable. Cash went up, so equity value went up. Enterprise value didn't.",
    "Calling the first-day jump a free gain. The owners from before the IPO paid for it."
  ],
  terms: [
    { term: "IPO", def: "Initial public offering: the first time a company sells its shares to the public and lists them on a stock exchange." },
    { term: "Underwriter", def: "An investment dealer that agrees to buy the shares in an offering and resell them, so unsold shares are its problem." },
    { term: "Preliminary prospectus", def: "The first version of the disclosure document, filed with the regulators and shown to investors before the final price is set." },
    { term: "Road show", def: "Two or three weeks of meetings where a company's managers and dealers present to possible investors." },
    { term: "Order book", def: "The dealers' list of who wants how many shares, and at what price. It is used to set the final price." },
    { term: "IPO discount", def: "How far below its expected trading value a share is sold in an IPO, usually 10 to 20%, to pay investors for buying before there is a market price." },
    { term: "Money left on the table", def: "The gap between the IPO price and the first trading price, times the shares sold. The old owners gave it to the new ones." },
    { term: "Lock-up", def: "A promise by the existing owners not to sell their shares for a set time after the IPO, usually 180 days." },
    { term: "Dual-track process", def: "Preparing an IPO and a sale of the company at the same time, then taking the better one." }
  ],
  checks: [
    { label: "Enterprise value", expr: "10*20", expect: 200 },
    { label: "Commission", expr: "50*0.06", expect: 3 },
    { label: "Net cash to the company", expr: "50-3-2", expect: 45 },
    { label: "Cash for the factory", expr: "45+5", expect: 50 },
    { label: "Equity value at trading", expr: "200+5+45", expect: 250 },
    { label: "Equity value before the IPO", expr: "200+5", expect: 205 },
    { label: "Equity value at pricing", expr: "250*0.8", expect: 200 },
    { label: "Old shares priced at", expr: "200-50", expect: 150 },
    { label: "IPO price", expr: "150/15", expect: 10 },
    { label: "New shares", expr: "50/10", expect: 5 },
    { label: "Shares after", expr: "15+5", expect: 20 },
    { label: "Trading price", expr: "250/20", expect: 12.5 },
    { label: "EV the IPO investors pay", expr: "20*10-5-45", expect: 150 },
    { label: "Multiple the IPO investors pay", expr: "150/20", expect: 7.5 },
    { label: "Price at about 9x", expr: "((9.0625*20+50)*0.8-50)/15", expect: 9 },
    { label: "Price at about 11x", expr: "((10.9375*20+50)*0.8-50)/15", expect: 11 },
    { label: "Left over at C$11", expr: "5-3", expect: 2 },
    { label: "Cover at C$10", expr: "9/5", expect: 1.8 },
    { label: "Cover at C$9", expr: "14/5", expect: 2.8 },
    { label: "New investors' slice", expr: "5/20*100", expect: 25 },
    { label: "Old owners' slice", expr: "15/20*100", expect: 75 },
    { label: "Old owners after", expr: "15*12.5", expect: 187.5 },
    { label: "Old owners' cost", expr: "205-187.5", expect: 17.5 },
    { label: "Fees", expr: "3+2", expect: 5 },
    { label: "Left on the table", expr: "5*(12.5-10)", expect: 12.5 },
    { label: "Cost adds up", expr: "5+12.5", expect: 17.5 },
    { label: "First-day jump %", expr: "(12.5/10-1)*100", expect: 25 },
    { label: "Sale value of the business", expr: "12*20", expect: 240 },
    { label: "Sale value of the shares", expr: "240+5", expect: 245 },
    { label: "Quiz slice", expr: "5/25*100", expect: 20 },
    { label: "Quiz wrong: old shares only", expr: "5/20*100", expect: 25 },
    { label: "Quiz money paid", expr: "5*8", expect: 40 },
    { label: "Quiz trading value", expr: "25*10", expect: 250 },
    { label: "Quiz wrong: trading value", expr: "40/250*100", expect: 16 },
    { label: "Quiz pricing value", expr: "25*8", expect: 200 },
    { label: "Quiz slice by value", expr: "40/200*100", expect: 20 }
  ]
});

IBP.q({
  id: "cm-primary-secondary",
  topic: "cm",
  tier: 2,
  order: 635,
  ask: "Who gets the money, the company or the sellers?",
  alsoAsked: ["What is the difference between primary and secondary shares?", "What is an over-allotment option, or greenshoe, and what is it for?"],
  testing: "Whether you can follow the cash and the share count through an offering, and explain the over-allotment option as a fix for a real problem.",
  prereq: ["cm-ipo", "cm-bought-vs-agency"],
  learn: [
    { type: "p", html: "When you read that a company \"raised C$60 million\", stop and ask one thing: <i>who handed over the shares?</i> Whoever hands over the shares gets the cash. If the company creates new shares and sells them, the money is the company's. If an owner sells shares they already hold, the money is theirs, and the company sees none of it." },
    { type: "p", html: "Take <b>PaddleCo</b>, a made-up canoe maker about to sell shares to the public for the first time (an <b>IPO</b>). It has 15 million shares: the founders hold 12 million and an early investor holds 3 million. PaddleCo needs C$50 million for a factory. The price agreed with the new investors is C$10 a share, so it must create 50 ÷ 10 = 5 million new shares. In the IPO lesson that was the whole deal. Here is one change: the early investor put money in years ago, wants some of it back, and asks to sell 1 million of their own shares at the same time. PaddleCo agrees." },
    { type: "table", caption: "One deal, two kinds of shares", head: ["", "Primary shares", "Secondary shares"], rows: [
      ["What they are", "New shares, created for the deal", "Old shares an owner already held"],
      ["In this deal", "5M", "1M"],
      ["Who gets the cash", "PaddleCo: 5M × 10 = C$50M", "The early investor: 1M × 10 = C$10M"],
      ["Total share count", "Goes up", "Doesn't move"]
    ], note: "Before fees. The buyers can't tell the two apart: they get the same shares at the same price." },
    { type: "example", title: "Count the shares, and be careful which ones you add", lines: [
      { label: "Shares sold in the whole deal: 5M new + 1M old", math: "5M + 1M", result: "6M" },
      { label: "Size of the deal, the number in the headline", math: "6M × 10", result: "C$60M" },
      { label: "Cash that reaches PaddleCo: the new shares only", math: "5M × 10", result: "C$50M" },
      { label: "Shares that exist afterwards: add the new shares only", math: "15M + 5M", result: "20M" },
      { label: "Slice the new investors own: every share they bought", math: "6M ÷ 20M", result: "30%" }
    ], note: "The usual slip is to add all 6M and get 21M. The 1M old shares were already in the 15M." },
    { type: "bars", caption: "Who owns PaddleCo", rows: [
      { label: "Before: 15M shares", parts: [{ name: "Founders", value: 80, show: "80%" }, { name: "Early investor", value: 20, show: "20%" }] },
      { label: "After: 20M shares", parts: [{ name: "Founders", value: 60, show: "60%" }, { name: "Early investor", value: 10, show: "10%" }, { name: "New investors", value: 30, show: "30%" }] }
    ], note: "The founders still hold 12M shares: 12 ÷ 20 = 60%. The early investor kept 2M: 2 ÷ 20 = 10%." },
    { type: "why", title: "Why did the founders drop from 80% to 60%?", html: "Only because of the 5 million new shares. Try the deal without the early investor's sale: the founders still have 12M out of 20M, which is 60%. A secondary sale just moves shares from one pocket to another. It brings the company no cash and dilutes nobody." },
    { type: "why", title: "Why do the new investors care who is selling?", html: "Because the two sales say different things. Primary money goes to work: here it builds a factory they'll own a piece of. Secondary money leaves with the seller, so buyers ask, <i>if this company has such a future, why is someone who knows it well getting out?</i><br><br>Often the answer is innocent. An early fund has to give its own investors their money back, or an owner holds a block far too big to sell bit by bit on the exchange. But if most of an offering is secondary, expect the question." },

    { type: "p", html: "<b>Now the over-allotment option.</b> Forget its name and start with the problem. The dealers have placed 6 million shares at C$10. On the first few days, some buyers sell again quickly. If more people sell than buy, the price slips under C$10, new shareholders get nervous, and more of them sell. Somebody should be standing there buying. The natural candidates are the dealers. But if they buy shares they have no use for, they're stuck with them." },
    { type: "p", html: "The way out is to <b>sell more shares than there are</b>. If the dealers start out owing shares, they'll need to buy some anyway. Here is how that works, one move at a time." },
    { type: "steps", title: "The over-allotment, move by move", steps: [
      { title: "Sell 15% too many", html: "There are 6M shares in the deal, but the dealers sell 6.9M. The extra is 15% × 6M = 0.9M. Canadian rules cap the option at 15% of the deal, and dealers usually ask for all of it. Selling the extra shares is the <b>over-allotment</b>." },
      { title: "Borrow the missing shares", html: "The buyers of all 6.9M expect their shares at closing. So the dealers borrow 0.9M from a large holder, and promise to return them. They've collected 0.9M × 10 = <b>C$9M</b> for those shares, and they owe 0.9M shares back. Owing shares like this is called being <b>short</b>." },
      { title: "If the price falls to C$9: buy in the market", html: "The dealers buy 0.9M shares on the exchange, which costs 0.9M × 9 = C$8.1M. They return them and are 9 − 8.1 = C$0.9M ahead. More importantly, their buying was the support the price needed." },
      { title: "If the price rises to C$12: a problem", html: "No support is needed, but the dealers still owe 0.9M shares. On the exchange those now cost 0.9M × 12 = C$10.8M. They collected only 9, so they'd lose C$1.8M for doing the company a favour. No dealer would oversell on those terms." },
      { title: "The option solves it", html: "So before the deal, PaddleCo gives the dealers a right: <i>you may buy up to 0.9M extra shares from us at C$10.</i> That right is the <b>over-allotment option</b>. They pay PaddleCo C$9M, exactly what they collected, get 0.9M new shares, and return what they borrowed. No loss." }
    ] },
    { type: "table", caption: "Three endings (C$ millions, before fees)", head: ["Price afterwards", "Dealers buy the 0.9M from", "Dealers' result", "Extra cash for PaddleCo"], rows: [
      ["Falls to C$9", "The market", "9 − 8.1 = +0.9", "0"],
      ["Stays at C$10", "Either one", "9 − 9 = 0", "0 or 9"],
      ["Rises to C$12", "PaddleCo", "9 − 9 = 0", "9"]
    ], note: "So the option is used when the price is up, and left unused when it's down." },
    { type: "p", html: "<b>Another way to see it</b>, from the company's side: it's a way to sell more when demand is strong. You planned to sell 100 shares, buyers want more, and you can sell 115. If demand is weak, you sell the 100 you planned. Both descriptions are true. The first explains why the dealers want it. The second explains what it does for the company." },
    { type: "why", title: "Why would PaddleCo agree to this?", html: "It gets a buyer for its shares in the shaky first days, and C$9M more if things go well. The cost: when the price is C$12, it is selling 0.9M shares at C$10, which gives away 0.9M × 2 = <span class=\"num\">C$1.8M</span> of value. That is the C$1.8M the dealers didn't lose. PaddleCo's owners carry it instead." },
    { type: "example", title: "If the option is used in full, all with new shares", lines: [
      { label: "Shares that exist: the 20M plus the 0.9M extra", math: "20M + 0.9M", result: "20.9M" },
      { label: "Cash for PaddleCo", math: "50 + 9", result: "C$59M" },
      { label: "Cash for the early investor: no change", math: "", result: "C$10M" },
      { label: "New investors' slice", math: "6.9M ÷ 20.9M", result: "33.0%" }
    ], note: "The extra shares can also come from a selling owner, or from both. Then only the new ones among them add to the share count and to the company's cash." },
    { type: "p", html: "<b>The rules in Canada.</b> In a prospectus offering, the option can cover at most 15% of the deal, can be used only to fill shares that were really oversold, and must end within 60 days of closing. Many deals set 30. Bankers often call it the <b>greenshoe</b>, after the shoe company whose offering first used one." },

    { type: "quiz", q: ["A listed company has 36 million shares.", "It announces a C$60 million offering at C$10: 4 million new shares, and 2 million sold by its founder.", "What does the company receive, and how many shares exist afterwards?"], options: ["C$60M, and 42M shares", "C$40M, and 42M shares", "C$40M, and 40M shares"], a: 2, why: "Only primary shares bring the company cash (4M × 10 = C$40M) and only primary shares add to the count (36 + 4 = 40M). The founder's 2M are secondary: the C$20M is the founder's, and those shares were already in the 36M. The first option treats the whole headline as company money. The second gets the cash right but counts the founder's shares twice." }
  ],
  skeleton: [
    "Ask who hands over the shares: they get the cash.",
    "Primary: new shares, cash to the company, share count up, others diluted.",
    "Secondary: an owner's old shares, cash to that owner, share count unchanged.",
    "Over-allotment: dealers sell up to 15% extra, so they owe shares.",
    "Price falls: they buy in the market, which supports it. Price rises: they use the option and buy from the company at the offer price."
  ],
  say: [
    "It depends on whose shares are being sold. Primary shares are new: the company gets the cash, the share count goes up and the existing owners are diluted. Secondary shares already belong to someone, so that owner gets the cash and the share count doesn't change. Many deals mix the two, so I'd never read the headline size as money raised by the company.",
    "The over-allotment option sits on top. The dealers sell up to 15% more shares than the deal has, so they start out owing shares. If the price falls, they buy those shares in the market, which supports the price. If it rises, buying in the market would lose them money, so they use the option and buy new shares from the company at the offer price. The company then raises up to 15% more."
  ],
  followUps: [
    { ask: "The dealers use the over-allotment option in full. What does that tell you?", say: "That the shares traded at or above the offer price. If they'd traded below it, the dealers would have bought more cheaply in the market and let the option run out." },
    { ask: "Does a secondary sale change the company's enterprise value?", say: "No, and it doesn't change equity value either. The company gets no cash and issues no shares. One owner swaps shares for cash with another." },
    { ask: "Isn't every trade on the exchange a secondary sale?", say: "In a sense, yes. The secondary market is where investors trade existing shares with each other, and the company gets nothing from it. A secondary offering is the same idea in one large, organized sale. Some people also say \"secondary\" for any offering after the IPO, so I'd check which one they mean." }
  ],
  traps: [
    "Treating the headline size as the company's cash. Only the primary part is.",
    "Adding secondary shares to the share count. They were already in it.",
    "Saying the dealers use the over-allotment option to support a falling price. They support it by buying in the market. The option is for when the price rises."
  ],
  terms: [
    { term: "Primary shares", def: "New shares a company creates and sells. The company gets the cash, and the share count goes up." },
    { term: "Secondary shares", def: "Existing shares sold by an owner. The owner gets the cash, and the share count doesn't change." },
    { term: "Over-allotment", def: "The dealers selling more shares than the deal contains, so that they start out owing some." },
    { term: "Over-allotment option", def: "The underwriters' right to buy up to 15% more securities from the issuer, or from a selling owner, at the offer price to cover the shares they oversold. In a Canadian prospectus offering it lasts at most 60 days after closing. Also called the greenshoe." },
    { term: "Short", def: "Owing shares you've sold but don't have, so you must buy them later. You gain if the price falls and lose if it rises." }
  ],
  checks: [
    { label: "New shares for the factory", expr: "50/10", expect: 5 },
    { label: "Early investor's cash", expr: "1*10", expect: 10 },
    { label: "Shares sold", expr: "5+1", expect: 6 },
    { label: "Deal size", expr: "6*10", expect: 60 },
    { label: "Shares after", expr: "15+5", expect: 20 },
    { label: "Wrong count", expr: "15+6", expect: 21 },
    { label: "New investors' slice", expr: "6/20*100", expect: 30 },
    { label: "Founders before", expr: "12/15*100", expect: 80 },
    { label: "Early investor before", expr: "3/15*100", expect: 20 },
    { label: "Founders after", expr: "12/20*100", expect: 60 },
    { label: "Early investor's shares left", expr: "3-1", expect: 2 },
    { label: "Early investor after", expr: "2/20*100", expect: 10 },
    { label: "Extra shares", expr: "0.15*6", expect: 0.9 },
    { label: "Shares sold by the dealers", expr: "6+0.9", expect: 6.9 },
    { label: "Collected for the extra shares", expr: "0.9*10", expect: 9 },
    { label: "Cost at C$9", expr: "0.9*9", expect: 8.1 },
    { label: "Gain at C$9", expr: "9-8.1", expect: 0.9 },
    { label: "Cost at C$12", expr: "0.9*12", expect: 10.8 },
    { label: "Loss at C$12 without the option", expr: "10.8-9", expect: 1.8 },
    { label: "Value given up by PaddleCo", expr: "0.9*(12-10)", expect: 1.8 },
    { label: "Shares with the option used", expr: "20+0.9", expect: 20.9 },
    { label: "PaddleCo cash with the option used", expr: "50+9", expect: 59 },
    { label: "New investors with the option used", expr: "6.9/20.9*100", expect: 33.0, tol: 0.05 },
    { label: "100 plus 15%", expr: "100*1.15", expect: 115 },
    { label: "Quiz: company cash", expr: "4*10", expect: 40 },
    { label: "Quiz: founder's cash", expr: "2*10", expect: 20 },
    { label: "Quiz: deal size", expr: "6*10", expect: 60 },
    { label: "Quiz: shares after", expr: "36+4", expect: 40 },
    { label: "Quiz: wrong count", expr: "36+6", expect: 42 }
  ]
});
// FILE-COMPLETE
