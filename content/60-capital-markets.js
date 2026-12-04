// Tier 3 (stretch): small-cap capital markets.
// Ten questions on how emerging and mid-market Canadian companies raise money: private placements,
// units and warrants, pre/post-money, bought vs agency deals, the debt ladder, preferred shares,
// valuing and financing a development-stage project, going public, IFRS differences, and debt vs equity.
// All companies are fictional. Regulatory facts were checked against regulator, exchange, IFRS and
// professional-firm sources as of December 2026; where a rule is still changing the page says so.
// Loaded in the browser after app.js and under Node by test.js: only IBP.q() calls, no DOM use.

IBP.q({
  id: "cm-private-placement",
  topic: "cm",
  tier: 3,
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
  tier: 3,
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
  id: "cm-pre-post-money",
  topic: "cm",
  tier: 3,
  order: 620,
  ask: "Pre-money versus post-money: a company raises C$5M at a C$20M pre-money. What does the investor own?",
  alsoAsked: [
    "What's the difference between pre-money and post-money valuation?",
    "If I invest C$10M at a C$40M post-money, what percentage do I get?"
  ],
  testing: "Whether you can do ownership arithmetic quickly and know which number to divide by.",
  prereq: [],
  learn: [
    { type: "p", html: "<b>Pre-money</b> answers: <i>what is the company's equity worth just before the new cash arrives?</i> <b>Post-money</b> answers: <i>what is it worth just after?</i> Since the new cash now sits in the company, post-money = pre-money + new money." },
    { type: "example", title: "C$5M raised at C$20M pre-money, 10M shares before", lines: [
      { label: "Post-money", math: "20 + 5", result: "C$25M" },
      { label: "Investor ownership", math: "5 ÷ 25", result: "20%" },
      { label: "Price per share", math: "C$20M ÷ 10M shares", result: "C$2.00" },
      { label: "New shares issued", math: "C$5M ÷ C$2.00", result: "2.5M" },
      { label: "Check: new ÷ total", math: "2.5 ÷ 12.5", result: "20%" }
    ], note: "The price per share always comes from the pre-money divided by the shares that exist before the round." },
    { type: "why", title: "Why divide by post-money and not pre-money?", html: "Because the investor owns a slice of the company <i>including</i> their own cash. Dividing 5 by 20 (25%) pretends the C$5M sits outside the company. A house worth C$20M plus C$5M of your cash in the safe is a C$25M pile; your C$5M is one fifth of it." },
    { type: "quiz", q: "C$10M invested at a C$40M <b>post</b>-money. What does the investor own?", options: ["20%", "25%", "33%"], a: 1, why: "Post-money is given directly: 10 ÷ 40 = 25%. At a C$40M pre-money it would be 10 ÷ 50 = 20%." },
    { type: "steps", title: "Two follow-ups interviewers add", steps: [
      { title: "Option pool in the pre-money", html: "An <b>option pool</b> is a block of shares set aside for future employee stock options. If the investor insists the pool is created <i>before</i> the round (inside the pre-money), the investor still gets 20% and the existing owners absorb the pool. With a pool equal to 10% of the post-money: investor 20%, pool 10%, founders 70% instead of 80%." },
      { title: "A second round dilutes everyone", html: "Next round raises C$10M at a C$40M pre-money: post-money C$50M, new investor 20%. Everyone before is scaled by 80%: the first investor's 20% becomes 16%." }
    ]},
    { type: "why", title: "Why does the pool placement matter so much?", html: "Whoever owns shares when the pool is created pays for it. Putting it in the pre-money quietly lowers the real price per share the founders get, even though the headline pre-money is unchanged." }
  ],
  skeleton: [
    "Pre-money is value before the cash; post-money = pre-money + new money.",
    "Ownership = new money ÷ post-money: 5 ÷ 25 = 20%.",
    "Share price = pre-money ÷ existing shares: C$2.00; 2.5M new shares.",
    "Option pool in the pre-money and later rounds dilute existing holders."
  ],
  say: [
    "Pre-money is what the company is worth before the new cash comes in, and post-money is pre-money plus the new money. So C$5 million at a C$20 million pre-money gives a C$25 million post-money, and the investor owns 5 over 25, which is 20%.",
    "You divide by post-money because the investor owns a share of a company that now includes their own cash.",
    "To get the share price, divide the pre-money by the existing shares: with 10 million shares, that's C$2.00, so the company issues 2.5 million new shares, which is 20% of 12.5 million. If the investor makes the company create an option pool before the round, the founders absorb that dilution, not the investor."
  ],
  followUps: [
    { ask: "A second round raises C$10M at C$40M pre. What does the first investor own now?", say: "Post-money is C$50 million, so the new investor gets 20% and everyone else is scaled by 80%. The first investor goes from 20% to 16%." }
  ],
  traps: [
    "Dividing the investment by the pre-money (5 ÷ 20 = 25%).",
    "Pricing shares off the post-money, which overstates the price per share."
  ],
  terms: [
    { term: "Pre-money valuation", def: "The equity value of a company just before new money is invested." },
    { term: "Post-money valuation", def: "Pre-money plus the new money; the equity value right after the round." },
    { term: "Option pool", def: "Shares reserved for future employee stock options; whoever owns shares when it is created bears its dilution." }
  ],
  checks: [
    { label: "Post-money", expr: "20+5", expect: 25 },
    { label: "Investor ownership %", expr: "5/25*100", expect: 20 },
    { label: "Price per share", expr: "20/10", expect: 2.0 },
    { label: "New shares (M)", expr: "5/2.00", expect: 2.5 },
    { label: "Check ownership %", expr: "2.5/12.5*100", expect: 20 },
    { label: "Wrong way %", expr: "5/20*100", expect: 25 },
    { label: "Post-money given %", expr: "10/40*100", expect: 25 },
    { label: "Pre-money 40 %", expr: "10/(40+10)*100", expect: 20 },
    { label: "Founders with pool %", expr: "100-20-10", expect: 70 },
    { label: "Founders without pool %", expr: "100-20", expect: 80 },
    { label: "Second round post-money", expr: "40+10", expect: 50 },
    { label: "First investor after round 2 %", expr: "20*(1-10/50)", expect: 16 }
  ]
});

IBP.q({
  id: "cm-bought-vs-agency",
  topic: "cm",
  tier: 3,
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
  tier: 3,
  order: 690,
  ask: "A growing company needs C$10M. How do you decide between debt and equity?",
  alsoAsked: [
    "When should a company raise debt instead of equity?",
    "A client wants to raise money. How would you advise them?"
  ],
  testing: "Whether you can run a structured decision out loud and back it with coverage, leverage and dilution numbers.",
  prereq: ["cm-debt-basics", "cm-private-placement"],
  learn: [
    { type: "p", html: "Debt is cheaper (lenders take less risk and interest is tax-deductible) but it must be paid no matter what. Equity never has to be paid back but gives away part of the company forever. The decision turns on whether the company can safely carry fixed payments." },
    { type: "steps", title: "The framework, in the order you'd say it", steps: [
      { title: "Can cash flow service debt?", html: "Check <b>interest coverage</b> (EBITDA ÷ interest) and <b>leverage</b> (debt ÷ EBITDA). Steady, positive cash flow supports debt; a loss-maker can't pay interest." },
      { title: "What can secure it?", html: "Equipment, receivables or contracted revenue give lenders collateral and lower the rate." },
      { title: "How much dilution?", html: "At today's share price (minus a discount), how much of the company must be sold? A depressed share price makes equity expensive." },
      { title: "Covenants and flexibility", html: "Debt brings promises that limit what the company can do. A volatile business needs room." },
      { title: "Use of proceeds, stage and markets", html: "Funding a predictable asset suits debt; funding exploration or research suits equity. Also: what are investors and lenders willing to do right now?" }
    ]},
    { type: "example", title: "EBITDA C$4M, needs C$10M; share price C$2.00, 20M shares", lines: [
      { label: "Debt: interest at 10% (assumed)", math: "10 × 0.10", result: "C$1.0M a year" },
      { label: "After tax at 25%", math: "1.0 × 0.75", result: "C$0.75M" },
      { label: "Coverage", math: "4 ÷ 1.0", result: "4.0x" },
      { label: "Leverage (no existing debt)", math: "10 ÷ 4", result: "2.5x" },
      { label: "Equity: price at 10% discount (assumed)", math: "2.00 × 0.90", result: "C$1.80" },
      { label: "New shares", math: "10 ÷ 1.80", result: "5.56M" },
      { label: "Share of company sold", math: "5.56 ÷ (20 + 5.56)", result: "21.74%" }
    ], note: "Market value of equity before the raise: 20M × C$2.00 = C$40M." },
    { type: "why", title: "Why would you lean to debt here?", html: "Coverage of 4x and leverage of 2.5x are generally manageable for a company with steady EBITDA, and the debt costs C$0.75M a year after tax, versus permanently giving up about 22% of every future dollar of profit. If EBITDA were volatile or negative, or the money were for something speculative, the answer would flip to equity, perhaps with warrants or a convertible as a middle path." },
    { type: "quiz", q: "Same company, but EBITDA is −C$1M. Which is realistic?", options: ["C$10M senior loan", "Equity, possibly units with warrants"], a: 1, why: "With negative EBITDA there is nothing to pay interest from, so lenders won't lend on cash flow." }
  ],
  skeleton: [
    "Can cash flow service it: coverage 4.0x, leverage 2.5x.",
    "Collateral and use of proceeds.",
    "Dilution: equity sells about 22% at a 10% discount.",
    "Covenants, flexibility, market conditions, stage.",
    "Recommendation with the key risk."
  ],
  say: [
    "I'd start with whether the cash flows can carry debt. With C$4 million of EBITDA, C$10 million at around 10% is C$1 million of interest: four times coverage and 2.5 times leverage, which is manageable if EBITDA is stable.",
    "Then I'd look at what assets could secure it, what the money is for, and what covenants would come with it. On the equity side, at a C$2.00 share price and a 10% discount, they'd issue about 5.6 million shares, roughly 22% of the company, permanently.",
    "So for a steady business I'd lean to secured debt, which costs about C$750,000 a year after tax. If cash flows were volatile or the money funds something speculative, I'd go equity, or a convertible in between."
  ],
  followUps: [
    { ask: "What's a middle option?", say: "A convertible debenture or units with warrants. The convertible pays a lower coupon and mainly dilutes if the stock rises above the conversion price; it suits a company that can cover some interest but not a full senior loan." }
  ],
  traps: [
    "Jumping to one instrument without asking about cash flow and use of proceeds.",
    "Saying equity is free because it has no interest: it is the most expensive capital."
  ],
  terms: [
    { term: "Interest coverage", def: "EBITDA divided by interest: how many times over profit covers interest." },
    { term: "Leverage", def: "How much debt a company carries relative to its earnings, usually measured as debt ÷ EBITDA: roughly how many years of operating profit would repay it. \"Levered\" means funded partly with debt; \"unlevered\", as if there were none." },
    { term: "Dilution", def: "The fall in existing owners' percentage when new shares are issued." },
    { term: "Use of proceeds", def: "What the money raised will be spent on; it shapes which kind of capital fits." }
  ],
  checks: [
    { label: "Interest", expr: "10*0.10", expect: 1.0 },
    { label: "After-tax interest", expr: "1.0*0.75", expect: 0.75 },
    { label: "Coverage", expr: "4/1.0", expect: 4.0 },
    { label: "Leverage", expr: "10/4", expect: 2.5 },
    { label: "Issue price", expr: "2.00*0.90", expect: 1.80 },
    { label: "New shares (M)", expr: "10/1.80", expect: 5.56 },
    { label: "Share sold %", expr: "(10/1.80)/(20+10/1.80)*100", expect: 21.74 },
    { label: "Market value", expr: "20*2.00", expect: 40 }
  ]
});
// FILE-COMPLETE
