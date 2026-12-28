// Venture rounds and cap tables (docs/SPEC.md section 5). One made-up company, SproutCo, runs through
// every lesson with the numbers fixed there. All Tier 2.

IBP.q({
  id: "vc-cap-table",
  topic: "vc",
  tier: 2,
  order: 700,
  ask: "Walk me through a cap table.",
  alsoAsked: ["How does ownership change from founding to Series A?", "What does fully diluted ownership mean?"],
  testing: "Whether you can follow who owns a young company through each round, and say where every share and every price came from.",
  prereq: [],
  learn: [
    { type: "p", html: "A <b>cap table</b> (short for capitalization table) answers one question: <i>who owns this company, and how much of it?</i> It is only a list. Each owner gets a row: how many shares they hold, and what slice of all the shares that is. It matters because every time a company raises money, new shares are created and everybody's slice changes. We'll follow one made-up food start-up, <b>SproutCo</b>, and let one thing happen at a time." },

    { type: "p", html: "<b>Step 1. Two founders start the company.</b> They give themselves 8 million shares, 4 million each. Why 8 million? No reason: they picked it. If they had picked 800 shares, 400 each, they would still own half each. The count means nothing by itself. Only the slice does." },
    { type: "p", html: "What is SproutCo worth on that day? <b>Nobody can say yet.</b> The founders are working on it at night and on weekends. No one has put money in, so no one has had to agree on a price. On a real cap table, the value column is simply blank at this stage." },

    { type: "p", html: "<b>Step 2. Someone wants to put money in.</b> SproutCo needs C$3 million to hire people and launch. An investor is interested. Because this is the first serious outside money, it is called the <b>seed round</b>. The two sides have to agree on two things: how much cash goes in, and how big a slice the investor gets for it. The founders want to give up as little as possible. The investor wants as much as possible, because most young companies fail. After some bargaining they settle: <b>C$3 million for 20%</b>." },
    { type: "why", title: "Why does that deal say the company is \"worth\" C$12 million?", html: "Because the price is hidden inside the deal. If 20% costs C$3 million, then all of it costs 3 ÷ 20% = <span class=\"num\">C$15 million</span>. But C$3 million of that is the investor's own cash, sitting in the bank. Take it out and what the founders already had is priced at 15 − 3 = <span class=\"num\">C$12 million</span>.<br><br>So yes, it is just a valuation, and nobody worked it out from profits, because SproutCo has none. It is a price that two sides were willing to sign. Bankers and lawyers usually say the same deal the other way round: \"C$3 million at a C$12 million pre-money\"." },
    { type: "example", title: "The two values in every round", lines: [
      { label: "Cash the investor puts in (agreed)", math: "", result: "C$3M" },
      { label: "Slice the investor gets for it (agreed)", math: "", result: "20%" },
      { label: "<b>Post-money valuation</b>: the whole company once the cash is in it", math: "3 ÷ 20%", result: "C$15M" },
      { label: "<b>Pre-money valuation</b>: the company just before the cash arrives", math: "15 − 3", result: "C$12M" }
    ], note: "\"Money\" in these names means the new investor's cash: before it, and after it." },

    { type: "p", html: "<b>Step 3. The investor adds a condition.</b> SproutCo will have to hire good people and can't pay big salaries, so it will offer them a piece of the company instead. Those shares have to come from somebody. The investor says: <i>set them aside now, before my cash comes in, so they come out of your slice and not mine.</i> That block of shares, reserved for people who mostly haven't been hired yet, is the <b>option pool</b>. Its size is bargained over too. Here they agree on 20% of the company as it stands before the investment." },
    { type: "why", title: "Why is the pool 2 million shares, and not 20% of 8 million?", html: "20% of 8 million is 1.6 million. Try it: 8 + 1.6 = 9.6 million shares in total, and 1.6 ÷ 9.6 is only <span class=\"num\">16.7%</span>. It falls short because adding shares makes the total bigger too.<br><br>So work backwards. If the pool must end up with 20%, the founders' 8 million shares must be the other 80%. If 8 million is 80%, then 100% is 8 ÷ 80% = <span class=\"num\">10 million</span>. The pool is the difference: 10 − 8 = <span class=\"num\">2 million</span>. Check: 2 ÷ 10 = 20%." },
    { type: "p", html: "Notice that nobody paid for those 2 million shares. No cash came in. The founders went from 100% to 80% of the same company, and that is the real cost of the investor's condition." },

    { type: "p", html: "<b>Step 4. The cash arrives.</b> Now we can work out the price of one share, and so how many new shares the C$3 million buys." },
    { type: "example", title: "From a valuation to a share count", lines: [
      { label: "Shares that exist just before the cash arrives: the founders' 8M plus the 2M set aside for staff", math: "8M + 2M", result: "10M" },
      { label: "What both sides agreed those shares are worth together (the pre-money)", math: "", result: "C$12M" },
      { label: "So one share costs", math: "C$12M ÷ 10M", result: "C$1.20" },
      { label: "New shares created for the investor", math: "C$3M ÷ C$1.20", result: "2.5M" },
      { label: "All shares now", math: "10M + 2.5M", result: "12.5M" },
      { label: "Check: the investor's slice", math: "2.5M ÷ 12.5M", result: "20%" }
    ], note: "The check lands on the 20% they bargained for in step 2. If it doesn't, something went wrong on the way." },
    { type: "table", caption: "SproutCo's cap table after the seed round", head: ["Owner", "Shares", "Slice", "Worth"], rows: [
      ["Founders", "8M", "64%", "C$9.6M"],
      ["Option pool", "2M", "16%", "C$2.4M"],
      ["Seed investor", "2.5M", "20%", "C$3.0M"],
      ["<b>Total</b>", "<b>12.5M</b>", "<b>100%</b>", "<b>C$15M</b>"]
    ], note: "Slice = shares ÷ 12.5M. Worth = slice × the C$15M post-money. The founders' C$9.6M is paper money: there is no one to sell these shares to today. Counting the pool as if it had already been handed out is called <b>fully diluted</b>, and it is how investors always count." },

    { type: "p", html: "<b>Step 5. Two years later, a bigger round.</b> SproutCo has customers and some revenue. The question investors ask has changed from <i>does this idea work?</i> to <i>how big can it get, and how much cash does that take?</i> This next round is called the <b>Series A</b>. New bargaining, same two things to settle: <b>C$10 million for 20%</b>. To keep it simple, nobody asks for a bigger pool this time." },
    { type: "example", title: "Series A: exactly the same steps", lines: [
      { label: "Post-money: if 20% costs C$10M, all of it costs", math: "10 ÷ 20%", result: "C$50M" },
      { label: "Pre-money: take the new cash back out", math: "50 − 10", result: "C$40M" },
      { label: "Price of one share: pre-money ÷ the 12.5M shares that already exist", math: "C$40M ÷ 12.5M", result: "C$3.20" },
      { label: "New shares for the Series A investor", math: "C$10M ÷ C$3.20", result: "3.125M" },
      { label: "All shares now", math: "12.5M + 3.125M", result: "15.625M" }
    ] },
    { type: "bars", caption: "Who owns SproutCo", rows: [
      { label: "At the start: 8M shares", parts: [{ name: "Founders", value: 100, show: "100%" }] },
      { label: "After the seed round: 12.5M shares", parts: [{ name: "Founders", value: 64, show: "64%" }, { name: "Pool", value: 16, show: "16%" }, { name: "Seed", value: 20, show: "20%" }] },
      { label: "After Series A: 15.625M shares", parts: [{ name: "Founders", value: 51.2, show: "51.2%" }, { name: "Pool", value: 12.8, show: "12.8%" }, { name: "Seed", value: 16, show: "16%" }, { name: "Series A", value: 20, show: "20%" }] }
    ], note: "The new investor takes 20%, so everyone who didn't buy keeps 80% of the slice they had. Founders: 64% × 80% = 51.2%." },

    { type: "why", title: "Why did the founders' slice shrink, and did they lose money?", html: "They still hold the same 8 million shares. The total went up, so their slice went down. That is <b>dilution</b>. Now look at dollars:<br><br>Just before the cash: 64% × C$40M = <span class=\"num\">C$25.6M</span>.<br>Just after: 51.2% × C$50M = <span class=\"num\">C$25.6M</span>.<br><br>Not a dollar lost. They own a smaller piece of a company that now has C$10 million more in the bank. Dilution takes money from you only when the new shares are sold for less than they are worth, or given away, as the pool was." },
    { type: "p", html: "<b>Another way to see it</b>, if you know enterprise value. New cash raises the company's equity value by 10 and its cash by 10, so the value of the business itself (enterprise value) hasn't moved. Nothing about SproutCo's products got better in the minute the cash landed. So nobody who already owned it can have become richer or poorer in that minute." },
    { type: "quiz", q: ["A later investor, Series B, puts in C$20 million at a C$80 million pre-money.", "The founders own 51.2% before the round. What do they own after it?"], options: ["51.2%: they didn't sell anything", "40.96%", "31.2%"], a: 1, why: "Post-money is 80 + 20 = 100, so the new investor gets 20 ÷ 100 = 20%. Everyone else keeps 80% of what they had: 51.2% × 80% = 40.96%. (31.2% comes from subtracting 20 from 51.2. The 20% comes out of everyone's slice in proportion, not only the founders'.)" }
  ],
  skeleton: [
    "A cap table lists each owner, their shares and their slice.",
    "Founders split the first shares; there is no value until someone puts money in.",
    "Each round agrees cash for a slice. Post-money = cash ÷ slice; pre-money = post-money − cash.",
    "Share price = pre-money ÷ all shares before the cash, option pool included. New shares = cash ÷ price.",
    "Everyone who doesn't buy is diluted in proportion: a smaller slice, but the same dollar value right after the round."
  ],
  say: [
    "A cap table shows who owns a company and how much, and I'd build it one round at a time.",
    "Say two founders hold 8 million shares. An investor agrees to put in 3 million dollars for 20%, which prices the whole company at 15 million after the money, so 12 million before it. The investor also wants an option pool set aside first, so 2 million shares are added for future staff. That's 10 million shares worth 12 million, or $1.20 each, and the 3 million buys 2.5 million new shares.",
    "Now the founders own 64%, the pool 16% and the investor 20%. The next round works the same way: a new investor taking 20% leaves everyone else with 80% of what they had. Their slice shrinks, but right after the round it's worth the same in dollars, because the company has the new cash."
  ],
  followUps: [
    { ask: "What does \"fully diluted\" mean?", say: "It counts every share that could exist, not only the ones already issued: the option pool, warrants and anything that converts into shares. Investors price a round on that count, so they know the slice they buy won't shrink when those are used." },
    { ask: "If the founders' stake is worth C$9.6 million after the seed round, are they rich?", say: "Only on paper. It's their slice times a price one investor agreed to. There's no market for the shares, and later investors usually get paid first if the company is sold cheaply." }
  ],
  traps: [
    "Dividing the pre-money by the founders' shares only. The pool counts too, which is why the price is C$1.20 and not C$1.50.",
    "Subtracting the new investor's 20% from the founders alone. Everyone who doesn't buy is scaled down by the same 80%."
  ],
  terms: [
    { term: "Cap table", def: "The list of who owns a company: each owner, how many shares they hold, and what slice of all the shares that is." },
    { term: "Option pool", def: "Shares set aside for employees, most of whom haven't been hired yet. Created before a round, it comes out of the existing owners' slice." },
    { term: "Fully diluted", def: "Counting every share that could exist, including the option pool and anything that can turn into shares." },
    { term: "Dilution", def: "Your slice getting smaller because new shares were created. It costs you money only if those shares were sold too cheaply or given away." },
    { term: "Seed round", def: "The first serious outside money, usually before the company has much revenue. The next rounds are called Series A, B, C and so on." }
  ],
  checks: [
    { label: "Seed post-money", expr: "3/0.20", expect: 15 },
    { label: "Seed pre-money", expr: "3/0.20-3", expect: 12 },
    { label: "Wrong pool: 1.6 of 9.6", expr: "1.6/9.6*100", expect: 16.67 },
    { label: "Shares with the pool", expr: "8/0.80", expect: 10 },
    { label: "Pool", expr: "8/0.80-8", expect: 2 },
    { label: "Seed price", expr: "12/10", expect: 1.2 },
    { label: "Seed new shares", expr: "3/1.2", expect: 2.5 },
    { label: "Seed slice", expr: "2.5/12.5*100", expect: 20 },
    { label: "Founders after seed", expr: "8/12.5*100", expect: 64 },
    { label: "Pool after seed", expr: "2/12.5*100", expect: 16 },
    { label: "Founders' worth after seed", expr: "0.64*15", expect: 9.6 },
    { label: "Pool's worth after seed", expr: "0.16*15", expect: 2.4 },
    { label: "Series A post-money", expr: "10/0.20", expect: 50 },
    { label: "Series A price", expr: "40/12.5", expect: 3.2 },
    { label: "Series A new shares", expr: "10/3.2", expect: 3.125 },
    { label: "Shares after Series A", expr: "12.5+3.125", expect: 15.625 },
    { label: "Founders after Series A", expr: "8/15.625*100", expect: 51.2 },
    { label: "Pool after Series A", expr: "2/15.625*100", expect: 12.8 },
    { label: "Seed after Series A", expr: "2.5/15.625*100", expect: 16 },
    { label: "Founders' dollars just before", expr: "0.64*40", expect: 25.6 },
    { label: "Founders' dollars just after", expr: "0.512*50", expect: 25.6 },
    { label: "Founders after Series B", expr: "51.2*0.8", expect: 40.96 },
    { label: "Price without the pool", expr: "12/8", expect: 1.5 }
  ]
});

IBP.q({
  id: "vc-down-round",
  topic: "vc",
  tier: 2,
  order: 760,
  ask: "What happens to everyone in a down round?",
  alsoAsked: ["What is anti-dilution protection?", "Full ratchet or weighted average: what is the difference?"],
  testing: "Whether you can work out who loses what when a company raises money at a lower price, and who pays for one investor's protection.",
  prereq: ["vc-cap-table", "vc-liquidation-preference"],
  learn: [
    { type: "p", html: "Few young companies go up in a straight line. Many go up, fall back, and go up again. A <b>down round</b> is what happens when the money runs short during one of the falls: the company sells new shares at a <b>lower price per share than last time</b>. Everyone who already owns shares is hurt, but not equally. We'll see who gets hurt, who asked for protection, and who pays for it." },

    { type: "p", html: "<b>Step 1. SproutCo needs cash at a bad moment.</b> After its Series A round there are 15.625 million shares: 8 million held by the founders, 2 million set aside for staff (the pool), 2.5 million held by the seed investor and 3.125 million by the Series A investor. That last investor paid C$10 million, or C$3.20 a share. Then a big grocery chain drops the product, growth stalls, and there are five months of cash left." },
    { type: "p", html: "One new investor is still interested. The founders want last round's price. She says the growth that price was based on is gone, and she's the only one offering. They settle on <b>C$8 million at a C$25 million pre-money</b> (the value of the company just before her cash). That number is bargained, and this time she holds the stronger hand." },
    { type: "example", title: "The price of the new round", lines: [
      { label: "New price: pre-money ÷ all the shares that already exist", math: "C$25M ÷ 15.625M", result: "C$1.60" },
      { label: "Compared with what the Series A investor paid", math: "1.60 ÷ 3.20", result: "half" },
      { label: "New shares her cash buys", math: "C$8M ÷ C$1.60", result: "5M" },
      { label: "All shares now", math: "15.625M + 5M", result: "20.625M" },
      { label: "Her slice", math: "5M ÷ 20.625M", result: "24.2%" }
    ] },
    { type: "why", title: "Why would the founders ever say yes?", html: "Because the other choice isn't C$3.20. It's an empty bank account in five months, and then their shares are worth nothing. A smaller slice at a lower price, in a company that is still alive, beats that. They'd first look at spending less, or at a small loan from the investors they already have, to buy time." },

    { type: "p", html: "<b>Step 2. What it does to each owner.</b> Nobody sold a share. Each of the old owners holds exactly what they held yesterday." },
    { type: "table", caption: "Before and after the down round", head: ["Owner", "Slice before", "Slice after", "Worth (C$M)"], rows: [
      ["Founders", "51.2%", "38.8%", "25.6 → 12.8"],
      ["Option pool", "12.8%", "9.7%", "6.4 → 3.2"],
      ["Seed investor", "16%", "12.1%", "8.0 → 4.0"],
      ["Series A investor", "20%", "15.2%", "10.0 → 5.0"],
      ["New investor", "none", "24.2%", "8.0"]
    ], note: "Worth = shares × price: C$3.20 before, C$1.60 after. The founders: 8M × 1.60 = C$12.8M." },
    { type: "why", title: "Why are there two separate losses in that table?", html: "<b>The price.</b> Every share is now priced at half. The new cash didn't cause that. The business had already lost the value, and the round is only where somebody finally said so.<br><br><b>The slice.</b> At C$3.20, raising C$8 million would have taken 2.5 million new shares. At C$1.60 it takes 5 million. Half the price means twice as many new shares for the same cash, so everyone's slice shrinks more. That is the lasting damage, because it stays even if the company recovers." },
    { type: "example", title: "Years later SproutCo recovers and is sold for C$100M (a figure picked to test this)", lines: [
      { label: "Series A's slice if the C$8M had been raised at C$3.20", math: "3.125M ÷ 18.125M", result: "17.2%" },
      { label: "Its share of the sale, and the multiple of the C$10M it put in", math: "17.2% × 100", result: "C$17.2M, 1.7x" },
      { label: "Series A's slice after the real down round", math: "3.125M ÷ 20.625M", result: "15.2%" },
      { label: "Its share of the sale, and the multiple", math: "15.2% × 100", result: "C$15.2M, 1.5x" }
    ], note: "At that price every investor does better taking its slice than its money back. The gap looks small. Repeat it across many companies in one fund, with no huge winner to cover it, and it matters." },

    { type: "p", html: "<b>Step 3. Doesn't the Series A investor already have protection?</b> It holds preferred shares with a 1x <b>liquidation preference</b>: if SproutCo is sold cheaply or shut down, it gets its C$10 million back before the founders and staff get anything. People often assume that covers a down round too." },
    { type: "why", title: "Why doesn't the preference help here?", html: "Because nothing is being sold or shut. A preference decides who is paid first when money comes <i>out</i> of the company. In a down round money goes <i>in</i>. The Series A investor keeps its claim to C$10 million, and still watches its slice go from 20% to 15.2%. The preference guards the dollars it put in. It says nothing about how many cheap shares the company may sell to someone else.<br><br>The new investor will also want a preference of her own, and she may ask to be paid ahead of the older ones." },
    { type: "p", html: "So the Series A investor asked for a second clause, back when it invested and everyone was hopeful: <i>if you ever sell shares below my price, treat me as if I had paid less too.</i> That is <b>anti-dilution protection</b>. It works through the <b>conversion price</b>. Preferred shares can be swapped for common shares, and the number you get is the cash you invested ÷ the conversion price. At first that is 10 ÷ 3.20 = 3.125 million common, one for one. In a down round the clause lowers the conversion price. The number of preferred shares doesn't change, but each one now turns into more common. Those extra shares are free." },
    { type: "p", html: "How far does the conversion price fall? That depends on which version they signed. We'll keep one thing simple: the new investor still pays C$1.60 and gets 5 million shares, whatever happens to the others. In a real deal she'd count the free shares before setting her price, which would push it below C$1.60." },

    { type: "p", html: "<b>Step 4. The harsh version: full ratchet.</b> The old conversion price is thrown away and replaced by the new, lower one." },
    { type: "example", title: "Full ratchet", lines: [
      { label: "Series A's conversion price: simply the new price", math: "C$3.20 becomes", result: "C$1.60" },
      { label: "Common shares its C$10M now converts into", math: "10 ÷ 1.60", result: "6.25M" },
      { label: "Free extra shares", math: "6.25M − 3.125M", result: "3.125M" },
      { label: "All shares now", math: "20.625M + 3.125M", result: "23.75M" },
      { label: "Series A's slice", math: "6.25M ÷ 23.75M", result: "26.3%" }
    ], note: "It owned 20% before the bad news. Now it owns more." },
    { type: "why", title: "Why is that seen as too aggressive?", html: "Because it doesn't care how many cheap shares were sold. Suppose SproutCo had sold only C$160,000 of shares at C$1.60. That is 100,000 shares, hardly any dilution at all. A full ratchet would still cut the conversion price in half and hand Series A 3.125 million free shares." },

    { type: "p", html: "<b>Step 5. The usual version: broad-based weighted average.</b> Here the conversion price drops only to the <b>average price</b> of the shares, old and new, so a small cheap sale moves it a little and a large one moves it more. \"Broad-based\" means the count takes in everything that could be a share, the staff pool included." },
    { type: "example", title: "Broad-based weighted average", lines: [
      { label: "All shares that existed before, valued at Series A's price", math: "15.625M × C$3.20", result: "C$50M" },
      { label: "Add the new investor's cash", math: "50 + 8", result: "C$58M" },
      { label: "Divide by all shares, old and new, to get the average: the new conversion price", math: "58 ÷ 20.625M", result: "C$2.81" },
      { label: "Common shares Series A's C$10M now converts into", math: "10 ÷ 2.81", result: "3.56M" },
      { label: "Free extra shares", math: "3.56M − 3.125M", result: "0.43M" },
      { label: "Series A's slice of all 21.06M shares", math: "3.56M ÷ 21.06M", result: "16.9%" }
    ], note: "On the tiny C$160,000 sale from step 4, the average would barely move: (50 + 0.16) ÷ 15.725M = C$3.19." },
    { type: "p", html: "<b>Another way to see it</b>, closer to how the contract puts it: at the old price, C$8 million would have bought 2.5 million shares. It really bought 5 million. So multiply the old price by (15.625 + 2.5) ÷ (15.625 + 5), and you get 3.20 × 18.125 ÷ 20.625 = C$2.81 again." },

    { type: "p", html: "<b>Step 6. Who pays for the protection?</b> No new cash came in for those free shares, so they come out of everybody else's slice." },
    { type: "bars", caption: "Who owns SproutCo", rows: [
      { label: "Before the down round", parts: [{ name: "Founders", value: 51.2, show: "51.2%" }, { name: "Pool", value: 12.8, show: "12.8%" }, { name: "Seed", value: 16, show: "16%" }, { name: "Series A", value: 20, show: "20%" }] },
      { label: "After, with no protection", parts: [{ name: "Founders", value: 38.8, show: "38.8%" }, { name: "Pool", value: 9.7, show: "9.7%" }, { name: "Seed", value: 12.1, show: "12.1%" }, { name: "Series A", value: 15.2, show: "15.2%" }, { name: "New", value: 24.2, show: "24.2%" }] },
      { label: "After, with weighted average", parts: [{ name: "Founders", value: 38, show: "38.0%" }, { name: "Pool", value: 9.5, show: "9.5%" }, { name: "Seed", value: 11.9, show: "11.9%" }, { name: "Series A", value: 16.9, show: "16.9%" }, { name: "New", value: 23.7, show: "23.7%" }] },
      { label: "After, with full ratchet", parts: [{ name: "Founders", value: 33.7, show: "33.7%" }, { name: "Pool", value: 8.4, show: "8.4%" }, { name: "Seed", value: 10.5, show: "10.5%" }, { name: "Series A", value: 26.3, show: "26.3%" }, { name: "New", value: 21.1, show: "21.1%" }] }
    ], note: "The seed investor gets nothing extra even if it has the same clause. It paid C$1.20, and C$1.60 is still above that, so its clause isn't triggered." },
    { type: "why", title: "Why doesn't every investor insist on full ratchet?", html: "Look at who loses in the last row: the founders and the staff, who have to turn the company around, and the new investor, whose cash is keeping it alive. Take too much from the first group and they stop caring or leave. Take too much from the new investor and she walks away. With no clause, Series A is the clear loser. With full ratchet it's the clear winner. Weighted average lands in between, which is why it's the one you usually see." },
    { type: "quiz", q: ["SproutCo raises only C$4 million in the down round, still at C$1.60 a share, so it sells 2.5 million new shares.", "Series A has broad-based weighted average protection.", "What is its new conversion price?"], options: ["C$1.60", "C$2.40", "C$2.98", "C$3.20"], a: 2, why: "Old shares at the old price, plus the new cash, over all shares: (50 + 4) ÷ (15.625 + 2.5) = C$2.98. (C$1.60 is full ratchet. C$2.40 is a plain average of 3.20 and 1.60, which forgets that far fewer shares were sold at the low price. C$3.20 is no protection at all.) Less cheap stock was sold than in the example, so the price falls less than to C$2.81." }
  ],
  skeleton: [
    "A down round sells new shares below the last round's price, because the cash is needed.",
    "Two losses: each share is priced lower, and the same cash takes more new shares, so slices shrink more.",
    "A liquidation preference doesn't help: it only works when the company is sold or shut.",
    "Anti-dilution lowers the conversion price: full ratchet to the new price, weighted average to the average price.",
    "The free shares come from everyone else: founders, staff, unprotected investors, the new investor."
  ],
  say: [
    "A down round is when a company raises money at a lower share price than last time, usually because growth slipped and cash is short.",
    "Existing owners lose twice. Each share is priced lower, and the same cash now takes more new shares, so their slice shrinks more. A liquidation preference doesn't help, because it only applies when the company is sold or shut.",
    "That's why investors ask for anti-dilution protection, which lowers the price at which their preferred shares convert to common. Say Series A paid $3.20 and the new price is $1.60. Under full ratchet they convert at 1.60, so they get twice the shares, however small the new round is. Under a broad-based weighted average it only drops to the average price, say 2.81.",
    "Those extra shares are free, so founders, staff and the new investor pay for them. That's why weighted average is the usual compromise."
  ],
  followUps: [
    { ask: "What is narrow-based weighted average?", say: "The same formula with fewer shares in the count, for example leaving out options nobody has used yet. Fewer old shares at the old price means the average falls a little further. In this example it would be about $2.77 instead of $2.81, so slightly better for the protected investor. You have to read the definition in the contract." },
    { ask: "What is pay-to-play?", say: "A term that says existing investors keep their protection only if they put money into the new round. If they don't join, they lose some rights, and often their preferred shares become common. The company gets something back for the protection it gave." },
    { ask: "Would the new investor accept the extra shares?", say: "Not without a fight. She'd ask for the free shares to be counted before her price is set, or make the round conditional on the older investors giving up some or all of the adjustment." }
  ],
  traps: [
    "Saying the liquidation preference protects against a down round. It only applies when the company is sold or wound up.",
    "Comparing valuations instead of share prices. The test is the price per share against what the earlier investor paid, which is why Series A is protected here and the seed investor isn't.",
    "Saying the protected investor receives more preferred shares. The number of preferred stays the same, and each converts into more common."
  ],
  terms: [
    { term: "Down round", def: "A round where new shares are sold at a lower price than in the last round." },
    { term: "Anti-dilution protection", def: "A clause that gives an earlier investor more common shares if the company later sells shares below the price that investor paid." },
    { term: "Conversion price", def: "The price used to swap preferred shares for common: cash invested ÷ conversion price = common shares received. Lower it and the investor gets more." },
    { term: "Full ratchet", def: "Anti-dilution that resets the conversion price all the way down to the new price, however few shares were sold." },
    { term: "Broad-based weighted average", def: "Anti-dilution that resets the conversion price to the average price of all shares, old and new, counting options too." }
  ],
  checks: [
    { label: "Shares after Series A", expr: "8+2+2.5+3.125", expect: 15.625 },
    { label: "New price", expr: "25/15.625", expect: 1.6 },
    { label: "New over old price", expr: "1.6/3.2", expect: 0.5 },
    { label: "New shares", expr: "8/1.6", expect: 5 },
    { label: "All shares after", expr: "15.625+5", expect: 20.625 },
    { label: "New investor's slice", expr: "5/20.625*100", expect: 24.24 },
    { label: "Founders after", expr: "8/20.625*100", expect: 38.79 },
    { label: "Pool after", expr: "2/20.625*100", expect: 9.7 },
    { label: "Seed after", expr: "2.5/20.625*100", expect: 12.12 },
    { label: "Series A after", expr: "3.125/20.625*100", expect: 15.15 },
    { label: "Founders before", expr: "8/15.625*100", expect: 51.2 },
    { label: "Pool before", expr: "2/15.625*100", expect: 12.8 },
    { label: "Seed before", expr: "2.5/15.625*100", expect: 16 },
    { label: "Series A before", expr: "3.125/15.625*100", expect: 20 },
    { label: "Founders' worth before", expr: "8*3.2", expect: 25.6 },
    { label: "Founders' worth after", expr: "8*1.6", expect: 12.8 },
    { label: "Pool's worth before", expr: "2*3.2", expect: 6.4 },
    { label: "Pool's worth after", expr: "2*1.6", expect: 3.2 },
    { label: "Seed's worth before", expr: "2.5*3.2", expect: 8 },
    { label: "Seed's worth after", expr: "2.5*1.6", expect: 4 },
    { label: "Series A's worth before", expr: "3.125*3.2", expect: 10 },
    { label: "Series A's worth after", expr: "3.125*1.6", expect: 5 },
    { label: "New investor's worth", expr: "5*1.6", expect: 8 },
    { label: "New shares at the old price", expr: "8/3.2", expect: 2.5 },
    { label: "Shares if raised at the old price", expr: "15.625+2.5", expect: 18.125 },
    { label: "Series A if raised at the old price", expr: "3.125/18.125*100", expect: 17.24 },
    { label: "Multiple if raised at the old price", expr: "3.125/18.125*100/10", expect: 1.72 },
    { label: "Multiple after the down round", expr: "3.125/20.625*100/10", expect: 1.52 },
    { label: "Original conversion", expr: "10/3.2", expect: 3.125 },
    { label: "Full ratchet shares", expr: "10/1.6", expect: 6.25 },
    { label: "Full ratchet free shares", expr: "6.25-3.125", expect: 3.125 },
    { label: "Full ratchet total", expr: "20.625+3.125", expect: 23.75 },
    { label: "Full ratchet: Series A", expr: "6.25/23.75*100", expect: 26.32 },
    { label: "Full ratchet: founders", expr: "8/23.75*100", expect: 33.68 },
    { label: "Full ratchet: pool", expr: "2/23.75*100", expect: 8.42 },
    { label: "Full ratchet: seed", expr: "2.5/23.75*100", expect: 10.53 },
    { label: "Full ratchet: new investor", expr: "5/23.75*100", expect: 21.05 },
    { label: "Tiny sale: shares", expr: "160000/1.6", expect: 100000 },
    { label: "Tiny sale: weighted average", expr: "(50+0.16)/15.725", expect: 3.19 },
    { label: "Old shares at the old price", expr: "15.625*3.2", expect: 50 },
    { label: "Weighted average price", expr: "(50+8)/20.625", expect: 2.81 },
    { label: "Weighted average price, contract form", expr: "3.2*18.125/20.625", expect: 2.81 },
    { label: "Weighted average shares", expr: "10/(58/20.625)", expect: 3.56 },
    { label: "Weighted average free shares", expr: "10/(58/20.625)-3.125", expect: 0.43 },
    { label: "Weighted average total", expr: "17.5+10/(58/20.625)", expect: 21.06 },
    { label: "Weighted average: Series A", expr: "10/(58/20.625)/(17.5+10/(58/20.625))*100", expect: 16.89 },
    { label: "Weighted average: founders", expr: "8/(17.5+10/(58/20.625))*100", expect: 37.99 },
    { label: "Weighted average: pool", expr: "2/(17.5+10/(58/20.625))*100", expect: 9.5 },
    { label: "Weighted average: seed", expr: "2.5/(17.5+10/(58/20.625))*100", expect: 11.87 },
    { label: "Weighted average: new investor", expr: "5/(17.5+10/(58/20.625))*100", expect: 23.75 },
    { label: "Quiz: new shares", expr: "4/1.6", expect: 2.5 },
    { label: "Quiz: weighted average", expr: "(50+4)/18.125", expect: 2.98 },
    { label: "Quiz: plain average", expr: "(3.2+1.6)/2", expect: 2.4 },
    { label: "Follow-up: narrow-based price", expr: "((15.625-2)*3.2+8)/(15.625-2+5)", expect: 2.77 }
  ]
});

IBP.q({
  id: "vc-exit-waterfall",
  topic: "vc",
  tier: 2,
  order: 730,
  ask: "A company with three rounds is sold. Who gets what?",
  alsoAsked: ["Walk me through an exit waterfall.", "What does pari passu mean for liquidation preferences?", "Why might founders get nothing when their company is sold for C$20 million?"],
  testing: "Whether you can work down the line of investors, decide who converts at each price, and re-share what is left correctly.",
  prereq: ["vc-cap-table", "vc-liquidation-preference"],
  learn: [
    { type: "p", html: "SproutCo has now raised three times. Each round was a bargain of cash for a slice: C$3 million in the seed round, C$10 million in the Series A, and now a <b>Series B</b> of <b>C$20 million for 20%</b>. That prices the company at 20 ÷ 20% = C$100 million with the cash in it, so C$80 million before. Divide by the 15.625 million shares that existed and one share costs C$5.12, so the C$20 million buys 3.906 million new shares." },
    { type: "p", html: "Each of the three investors holds preferred shares with a <b>1x non-participating liquidation preference</b>. That means: when the company is sold, the investor either takes back the cash it put in, before the founders and staff get anything, or converts into common shares and takes its slice. Whichever is more, never both." },
    { type: "table", caption: "Who holds what on the day SproutCo is sold", head: ["Owner", "Shares", "Slice", "Money-back right"], rows: [
      ["Series B", "3.906M", "20%", "C$20M"],
      ["Series A", "3.125M", "16%", "C$10M"],
      ["Seed investor", "2.5M", "12.8%", "C$3M"],
      ["Founders", "8M", "40.96%", "None"],
      ["Staff pool", "2M", "10.24%", "None"],
      ["<b>Total</b>", "<b>19.531M</b>", "<b>100%</b>", "<b>C$33M</b>"]
    ], note: "Slice = shares ÷ 19.531M. We count the whole pool as handed out and ignore what staff pay to use their options. Every sale price below is what is left for shareholders after lenders and fees." },

    { type: "p", html: "With one investor, there was one question: <i>money back, or slice?</i> With three there is a second: <b>who stands first in line?</b> The contracts say so, and there are two common answers." },
    { type: "p", html: "<b>Senior: newest first.</b> Series B is paid in full before Series A gets a dollar, then Series A before the seed investor. Common holders come last. The newest investor put in cash when the company needed it, and could ask for this.<br><br><b>Pari passu</b> (\"on an equal footing\"): the investors stand side by side. If there isn't enough for all of them, they share what there is in proportion to their preferences." },
    { type: "p", html: "Neither can be assumed. One 2025 review of Canadian venture deals found the new round ranked ahead of every earlier one in only about one deal in five. So ask. Sharing out the price in this order is called the <b>exit waterfall</b>: money goes in at the top, and each level is filled before any reaches the level below." },

    { type: "p", html: "<b>A low price: C$22 million.</b> Would anyone convert? Series B's 20% would be C$4.4 million, against C$20 million back. Series A's 16% would be 3.52, against 10. The seed investor's 12.8% would be 2.82, against 3. Nobody converts. They want 33 between them and there is only 22, so the ranking matters." },
    { type: "table", caption: "C$22M shared out both ways (C$ millions)", head: ["Investor", "Wants back", "Newest first", "Equal footing"], rows: [
      ["Series B", "20", "20.00", "13.33"],
      ["Series A", "10", "2.00", "6.67"],
      ["Seed", "3", "0", "2.00"],
      ["Founders and staff", "None", "0", "0"]
    ], note: "Newest first: B takes 20, A gets the 2 that is left, and the money has run out. Equal footing: 22 ÷ 33 = two thirds, so each investor gets two thirds of its preference." },
    { type: "p", html: "Look at the last row. The founders own 41% of SproutCo on the cap table, it was sold for C$22 million, and they get nothing. And notice when ranking matters: <b>only when the price is below the total of the preferences</b>, here C$33 million. At any price above that, everyone who wants their money back gets all of it, and the order makes no difference. So we can drop it from here on." },

    { type: "p", html: "<b>A middling price: C$40 million.</b> Series B: 20% of 40 is 8, less than 20, so it keeps its preferred shares. Series A: 16% of 40 is 6.4, less than 10, so it keeps too. Now the seed investor. Its 12.8% of 40 is C$5.12 million, well above its C$3 million. So it converts, right? <b>Wrong, and this is where most people slip.</b>" },
    { type: "why", title: "Why is 12.8% of C$40 million the wrong sum for the seed investor?", html: "Because 12.8% is its slice when <i>everybody</i> shares <i>everything</i>. That isn't what is happening. Series B and Series A chose money back, and that changes two things.<br><br><b>The pot is smaller.</b> Their C$30 million comes off the top, so only C$10 million is left to share.<br><br><b>The slice is bigger.</b> They took cash instead of a slice, so their shares drop out of the count. Only the founders', the staff's and the seed investor's shares divide what is left." },
    { type: "example", title: "C$40M: what the seed investor would really get by converting", lines: [
      { label: "Taken off the top by Series B and Series A", math: "20 + 10", result: "C$30M" },
      { label: "Left to share", math: "40 − 30", result: "C$10M" },
      { label: "Shares taking part: founders' 8M, staff's 2M, seed's 2.5M", math: "8 + 2 + 2.5", result: "12.5M" },
      { label: "The seed investor's slice of what is left", math: "2.5 ÷ 12.5", result: "20%" },
      { label: "What it would get by converting", math: "20% × 10", result: "C$2M" },
      { label: "What it gets by keeping its preferred shares", math: "", result: "C$3M" }
    ], note: "So it keeps. All three take their money back: 33 in total. The C$7M left goes to the 8M founder shares and 2M staff shares: C$5.6M and C$1.4M." },

    { type: "p", html: "<b>A better price: C$60 million.</b> Series B: 20% of 60 is 12, still less than 20. Series A: 16% of 60 is 9.6, still less than 10. Both keep, and C$30 million comes off the top again. But now C$30 million is left. The seed investor's 20% of that is <b>C$6 million</b>, more than 3, so this time it converts. The founders get 8 ÷ 12.5 = 64% of the 30, which is C$19.2 million, and the staff get C$4.8 million." },
    { type: "p", html: "Always go back and check that nobody would now change their mind. If Series A converted too, only Series B's 20 would come off the top. Series A would have 3.125 of the 15.625 million shares taking part, which is 20%, and 20% of the 40 left is C$8 million. That is less than 10, so it stays put." },

    { type: "p", html: "<b>A great price: C$150 million.</b> Series B's 20% is C$30 million, more than 20. Series A's 16% is C$24 million, more than 10. The seed investor's 12.8% is C$19.2 million, more than 3. All three convert, nothing comes off the top, and the slices on the cap table are finally the real ones." },
    { type: "bars", caption: "Who gets the money", rows: [
      { label: "Sold for C$22M (newest first)", parts: [{ name: "Series B", value: 20, show: "C$20M" }, { name: "Series A", value: 2, show: "C$2M" }] },
      { label: "Sold for C$40M", parts: [{ name: "Series B", value: 20, show: "C$20M" }, { name: "Series A", value: 10, show: "C$10M" }, { name: "Seed", value: 3, show: "C$3M" }, { name: "Founders", value: 5.6, show: "C$5.6M" }, { name: "Staff", value: 1.4, show: "C$1.4M" }] },
      { label: "Sold for C$60M", parts: [{ name: "Series B", value: 20, show: "C$20M" }, { name: "Series A", value: 10, show: "C$10M" }, { name: "Seed", value: 6, show: "C$6M" }, { name: "Founders", value: 19.2, show: "C$19.2M" }, { name: "Staff", value: 4.8, show: "C$4.8M" }] },
      { label: "Sold for C$150M", parts: [{ name: "Series B", value: 30, show: "C$30M" }, { name: "Series A", value: 24, show: "C$24M" }, { name: "Seed", value: 19.2, show: "C$19.2M" }, { name: "Founders", value: 61.44, show: "C$61.44M" }, { name: "Staff", value: 15.36, show: "C$15.36M" }] }
    ], note: "The founders go from 0% of the price, to 14%, to 32%, to the 40.96% the cap table shows." },

    { type: "p", html: "<b>Another way to see it: compare share prices.</b> The seed investor paid C$1.20 a share, Series A paid C$3.20 and Series B paid C$5.12. Converting makes sense only when one common share fetches more than you paid for yours. So the investor who paid least converts first, and the one who paid most converts last." },
    { type: "example", title: "The sale price at which each investor starts to convert", lines: [
      { label: "Seed: 30 off the top for B and A, plus 12.5M shares (founders, staff, seed) at C$1.20 each", math: "30 + 12.5 × 1.20", result: "C$45M" },
      { label: "Series A: 20 off the top for B, plus 15.625M shares (founders, staff, seed, Series A) at C$3.20 each", math: "20 + 15.625 × 3.20", result: "C$70M" },
      { label: "Series B: nothing off the top, all 19.531M shares at C$5.12 each", math: "19.531 × 5.12", result: "C$100M" }
    ], note: "Test it at C$60M: a common share gets 30 ÷ 12.5M = C$2.40. That beats 1.20 but not 3.20, so the seed investor converts and Series A doesn't." },
    { type: "why", title: "Why not just use preference ÷ slice for each investor?", html: "That shortcut gives 3 ÷ 12.8% = C$23.4 million for the seed investor and 10 ÷ 16% = C$62.5 million for Series A. Both are too low. It assumes everyone else has converted too, and at those prices they haven't. It is right only for the last one to convert, Series B: 20 ÷ 20% = C$100 million. Use it for a first guess, then check what the others do." },
    { type: "quiz", q: ["SproutCo is sold for C$80 million.", "Series B keeps its preferred shares and takes C$20 million. The seed investor converts.", "What should Series A do, and what does it get?"], options: ["Keep its preferred shares and get C$10M", "Convert and get C$12.8M", "Convert and get C$12M"], a: 2, why: "After Series B's 20, C$60M is left. Series A would hold 3.125 of the 15.625M shares taking part, which is 20%, so converting gives 20% × 60 = C$12M. That beats its C$10M liquidation preference. The C$12.8M answer is 16% × 80, which forgets that Series B is paid first and that its shares then drop out of the count." }
  ],
  skeleton: [
    "List each investor's preference and slice, and ask who ranks first: newest first, or pari passu.",
    "Price below total preferences (C$33M): nobody converts, ranking decides, common gets nothing.",
    "Above that: each investor compares its preference with its slice of what is left, after the others' choices.",
    "When someone keeps preferred, take their money off the top and take their shares out of the count.",
    "At a high price everyone converts and the cap table slices are the real ones."
  ],
  say: [
    "I'd need two things first: each investor's liquidation preference and slice, and who ranks ahead of whom.",
    "Say the preferences are C$3 million for the seed, 10 for Series A and 20 for Series B, so 33 in all. If the company sells for 22, nobody converts. If the newest round is senior, Series B takes 20, Series A gets 2, and the seed, founders and staff get nothing. If they rank equally, each gets two thirds of its preference.",
    "Above 33, ranking stops mattering and each investor decides whether to convert. When one keeps its preferred shares, I take its money off the top and its shares out of the count, then re-share the rest. At 60 million, Series A and B keep their preference and the seed investor converts. At 150 million everyone converts, and people simply get their percentages."
  ],
  followUps: [
    { ask: "SproutCo sells for C$50M. Does it matter whether Series B is senior or pari passu?", say: "No. The preferences total 33, and 50 covers all of them, so everyone who wants their money back gets it in full. Ranking only matters when there isn't enough to go round." },
    { ask: "What if the company also owes a bank C$5M?", say: "The bank comes first, ahead of every shareholder. A C$45 million price leaves C$40 million for shareholders, and the waterfall starts from there." }
  ],
  traps: [
    "Multiplying a cap table slice by the full sale price when someone else has kept their preferred shares.",
    "Taking an investor's money off the top but still counting its shares in the split. It gets one or the other.",
    "Assuming the newest round always ranks first. It is a negotiated term, and equal ranking is common."
  ],
  terms: [
    { term: "Exit waterfall", def: "The order in which the price of a company is shared out when it is sold: each level is paid before any money reaches the next." },
    { term: "Senior", def: "Paid first. A senior liquidation preference is paid in full before the ones below it get anything." },
    { term: "Pari passu", def: "On an equal footing. If there isn't enough for everyone, investors share it in proportion to their preferences." }
  ],
  checks: [
    { label: "Series B post-money", expr: "20/0.20", expect: 100 },
    { label: "Series B pre-money", expr: "20/0.20-20", expect: 80 },
    { label: "Series B price", expr: "80/15.625", expect: 5.12 },
    { label: "Series B new shares", expr: "20/5.12", expect: 3.906 },
    { label: "All shares", expr: "15.625+3.90625", expect: 19.531 },
    { label: "Series B slice %", expr: "3.90625/19.53125*100", expect: 20 },
    { label: "Series A slice %", expr: "3.125/19.53125*100", expect: 16 },
    { label: "Seed slice %", expr: "2.5/19.53125*100", expect: 12.8 },
    { label: "Founders' slice %", expr: "8/19.53125*100", expect: 40.96 },
    { label: "Staff slice %", expr: "2/19.53125*100", expect: 10.24 },
    { label: "Total preferences", expr: "3+10+20", expect: 33 },
    { label: "C$22M: B if converted", expr: "0.20*22", expect: 4.4 },
    { label: "C$22M: A if converted", expr: "0.16*22", expect: 3.52 },
    { label: "C$22M: seed if converted", expr: "0.128*22", expect: 2.82 },
    { label: "C$22M senior: A", expr: "Math.min(10,22-20)", expect: 2 },
    { label: "C$22M senior: seed", expr: "Math.min(3,22-20-2)", expect: 0 },
    { label: "C$22M equal: B", expr: "22*20/33", expect: 13.33 },
    { label: "C$22M equal: A", expr: "22*10/33", expect: 6.67 },
    { label: "C$22M equal: seed", expr: "22*3/33", expect: 2 },
    { label: "C$40M: B if converted, quick sum", expr: "0.20*40", expect: 8 },
    { label: "C$40M: A if converted, quick sum", expr: "0.16*40", expect: 6.4 },
    { label: "C$40M: seed, wrong sum", expr: "0.128*40", expect: 5.12 },
    { label: "C$40M: left after B and A", expr: "40-20-10", expect: 10 },
    { label: "Shares taking part with seed", expr: "8+2+2.5", expect: 12.5 },
    { label: "Seed's slice of what is left %", expr: "2.5/12.5*100", expect: 20 },
    { label: "C$40M: seed if converted", expr: "(40-30)*2.5/12.5", expect: 2 },
    { label: "C$40M: left for common", expr: "40-33", expect: 7 },
    { label: "C$40M: founders", expr: "7*8/10", expect: 5.6 },
    { label: "C$40M: staff", expr: "7*2/10", expect: 1.4 },
    { label: "C$60M: B if converted, quick sum", expr: "0.20*60", expect: 12 },
    { label: "C$60M: B if it alone switched (still under 20)", expr: "(60-10)*3.90625/(12.5+3.90625)", expect: 11.9 },
    { label: "C$60M: A if converted, quick sum", expr: "0.16*60", expect: 9.6 },
    { label: "C$60M: left after B and A", expr: "60-30", expect: 30 },
    { label: "C$60M: seed", expr: "30*2.5/12.5", expect: 6 },
    { label: "C$60M: founders' share of what is left %", expr: "8/12.5*100", expect: 64 },
    { label: "C$60M: founders", expr: "30*8/12.5", expect: 19.2 },
    { label: "C$60M: staff", expr: "30*2/12.5", expect: 4.8 },
    { label: "C$60M: A if it switched", expr: "(60-20)*3.125/15.625", expect: 8 },
    { label: "C$150M: B", expr: "0.20*150", expect: 30 },
    { label: "C$150M: A", expr: "0.16*150", expect: 24 },
    { label: "C$150M: seed", expr: "0.128*150", expect: 19.2 },
    { label: "C$150M: founders", expr: "0.4096*150", expect: 61.44 },
    { label: "C$150M: staff", expr: "0.1024*150", expect: 15.36 },
    { label: "Founders' part of C$40M %", expr: "5.6/40*100", expect: 14 },
    { label: "Founders' part of C$60M %", expr: "19.2/60*100", expect: 32 },
    { label: "Seed price", expr: "3/2.5", expect: 1.2 },
    { label: "Series A price", expr: "10/3.125", expect: 3.2 },
    { label: "Seed converts above", expr: "30+12.5*1.2", expect: 45 },
    { label: "Series A converts above", expr: "20+15.625*3.2", expect: 70 },
    { label: "Series B converts above", expr: "19.53125*5.12", expect: 100 },
    { label: "Seed part of the sum", expr: "12.5*1.2", expect: 15 },
    { label: "Series A part of the sum", expr: "15.625*3.2", expect: 50 },
    { label: "C$60M: per common share", expr: "30/12.5", expect: 2.4 },
    { label: "Shortcut: seed", expr: "3/0.128", expect: 23.4, tol: 0.05 },
    { label: "Shortcut: A", expr: "10/0.16", expect: 62.5 },
    { label: "Shortcut: B", expr: "20/0.20", expect: 100 },
    { label: "Quiz: left after B", expr: "80-20", expect: 60 },
    { label: "Quiz: A converts", expr: "60*3.125/15.625", expect: 12 },
    { label: "Quiz: wrong sum", expr: "0.16*80", expect: 12.8 },
    { label: "Quiz: B if it switched (under 20)", expr: "0.20*80", expect: 16 },
    { label: "Follow-up: after the bank", expr: "45-5", expect: 40 }
  ]
});

IBP.q({
  id: "vc-liquidation-preference",
  topic: "vc",
  tier: 2,
  order: 720,
  ask: "What is a liquidation preference, and when does the investor give it up?",
  alsoAsked: ["What does \"1x non-participating\" mean?", "At what sale price does a venture investor convert to common shares?"],
  testing: "Whether you know the investor chooses between its money back and its slice, and can find the price where the choice flips.",
  prereq: ["vc-cap-table"],
  learn: [
    { type: "p", html: "Start with SproutCo just after its seed round. The investor put in C$3 million, and the bargain was 20% of the company. The founders hold 64% and the pool for staff 16%. Six months later the launch flops, and a rival offers <b>C$4 million</b> for the whole company, mostly for the cash still in its bank account. Everyone wants to take it. <b>Who gets what?</b>" },
    { type: "example", title: "If C$4M were simply split by ownership", lines: [
      { label: "The investor, who has just put in C$3M", math: "20% × 4", result: "C$0.80M" },
      { label: "The founders, who put in no cash", math: "64% × 4", result: "C$2.56M" },
      { label: "The staff pool", math: "16% × 4", result: "C$0.64M" }
    ] },
    { type: "p", html: "That would be absurd. The investor wired C$3 million half a year ago, much of the price is that very cash, and the founders would walk away with most of it. So before putting money in, investors ask for a term: <i>if the company is sold, we get our money back before the founders and staff get anything.</i> That is a <b>liquidation preference</b>. A <b>1x</b> preference means one times what they put in: here 1 × 3 = C$3 million." },
    { type: "p", html: "Run the C$4 million sale again with that term. The investor takes 3. The C$1 million left goes to the founders and staff, who hold 8 million and 2 million shares: C$0.8 million and C$0.2 million." },
    { type: "why", title: "Why is it called \"liquidation\" if the company is being sold, not shut down?", html: "Because these contracts define the word widely. It normally covers a sale of the company, a sale of all its assets, and a wind-up after failure. In every one of those, money comes in once and has to be shared out. (Lenders come first in all of them. The sale prices here are what is left for shareholders.)<br><br>Going public is usually treated differently: the investor's special shares normally turn into ordinary ones automatically, so the preference ends." },

    { type: "p", html: "<b>How does the investor get this right?</b> By holding a different kind of share. The founders and staff hold <b>common shares</b>: plain ownership. The investor holds <b>preferred shares</b>, which come with extra rights, and the preference is the main one. The investor may also <b>convert</b> whenever it likes: hand in its preferred shares and receive common shares instead, usually one for one. After that it is an ordinary owner. The 20% slice is real, but the right to be paid first is gone." },
    { type: "why", title: "Why isn't this the kind of preferred share that pays a dividend?", html: "Same name, different thing. The preferred shares a large public company issues are bought for income: they pay a fixed dividend every year. That kind has its own lesson, on why companies issue preferred shares.<br><br>In venture, a dividend is possible on paper and rarely paid. Nobody backs a start-up for income. These are closer to common shares with some extra protection attached." },

    { type: "p", html: "<b>So on the day of a sale, the investor has a choice:</b> keep the preferred shares and take its C$3 million, or convert and take 20% of the price. One or the other, never both. That \"never both\" is what <b>non-participating</b> means: once it has its money back, it takes no part in sharing out the rest. It does the sum both ways and picks the bigger one. Try a bad, a middling and a great price:" },
    { type: "table", caption: "The investor's choice at each sale price", head: ["Company sold for", "Keep preferred", "Convert: 20%", "It picks"], rows: [
      ["C$2M (disaster)", "2.0 (all there is)", "0.4", "Keep: 2.0"],
      ["C$10M (middling)", "3.0", "2.0", "Keep: 3.0"],
      ["C$15M", "3.0", "3.0", "Same either way"],
      ["C$50M (great)", "3.0", "10.0", "Convert: 10.0"]
    ], note: "C$ millions. A preference is a place in the line, not a guarantee. At C$2M the investor takes everything and is still C$1M short." },
    { type: "bars", caption: "Who gets the money", rows: [
      { label: "Sold for C$2M", parts: [{ name: "Investor", value: 2, show: "C$2M" }] },
      { label: "Sold for C$10M", parts: [{ name: "Investor", value: 3, show: "C$3M" }, { name: "Founders", value: 5.6, show: "C$5.6M" }, { name: "Staff", value: 1.4, show: "C$1.4M" }] },
      { label: "Sold for C$50M", parts: [{ name: "Investor", value: 10, show: "C$10M" }, { name: "Founders", value: 32, show: "C$32M" }, { name: "Staff", value: 8, show: "C$8M" }] }
    ], note: "At C$10M the investor keeps its preferred shares, so the other C$7M is split between 8M founder shares and 2M staff shares. At C$50M it has converted, and everyone gets their cap table slice: 20%, 64% and 16%." },
    { type: "why", title: "Why would an investor give up a right it bargained for?", html: "Because the right is a fixed amount and the slice isn't. The preference pays C$3 million whether SproutCo sells for C$10 million or C$500 million. The 20% grows with the price. The preference is there for the bad days. On a good day it is the smaller number, so the investor lets it go." },

    { type: "p", html: "<b>Where exactly does the choice flip?</b> At the price where 20% of the company is worth exactly C$3 million. This is the <b>conversion threshold</b>: the preference divided by the slice." },
    { type: "example", title: "Finding and testing the conversion threshold", lines: [
      { label: "Preference ÷ the investor's slice", math: "C$3M ÷ 20%", result: "C$15M" },
      { label: "Just below, at C$14M: converting gives less than 3, so keep", math: "20% × 14", result: "C$2.8M" },
      { label: "Just above, at C$16M: converting gives more than 3, so convert", math: "20% × 16", result: "C$3.2M" }
    ] },
    { type: "p", html: "<b>Another way to see it:</b> C$15 million is also the post-money of the seed round, the price at which the investor bought in. That is no accident. Below it, the investor's slice is worth less than it paid, so it wants its money back. Above it, the slice is worth more than it paid, so it wants the slice." },
    { type: "p", html: "Two limits. The multiple can be higher: with a 2x preference the investor would take C$6 million first, and the threshold would double to 6 ÷ 20% = C$30 million. But 1x is the standard, and one 2025 review of Canadian venture deals found it in about 95% of them. Also, preference ÷ slice is exact only while there is one investor with a preference. With several, each one's choice changes what is left for the others. That is the next lesson." },
    { type: "quiz", q: ["Another start-up has one investor. It put in C$8 million for 25%, with a 1x non-participating preference.", "The company is sold for C$30 million.", "What does the investor take?"], options: ["C$7.5M", "C$8M", "C$13.5M"], a: 1, why: "The conversion threshold is 8 ÷ 25% = C$32M, and C$30M is below it. Converting would give 25% × 30 = C$7.5M, so the investor keeps its preferred shares and takes its C$8M liquidation preference. C$13.5M is 8 plus 25% of the other 22: that takes both, which non-participating shares don't allow." }
  ],
  skeleton: [
    "A right to get the money back before common shareholders when the company is sold or wound up. 1x = the amount invested.",
    "Why: without it, a cheap sale right after a round would hand the investor's cash to the founders.",
    "Non-participating: money back OR convert to common and take the slice, whichever is more.",
    "Threshold = preference ÷ slice: 3 ÷ 20% = C$15M.",
    "Below it, keep the preferred. Above it, convert."
  ],
  say: [
    "A liquidation preference lets an investor take its money back before the common shareholders get anything when the company is sold or wound up. It protects the investor when a company sells cheaply soon after a round.",
    "The usual version is 1x non-participating. 1x means the amount it put in, and non-participating means it has to choose: take that money, or convert into common shares and take its percentage.",
    "Say it put in C$3 million for 20%. If the company sells for 10 million, 20% is only 2, so it keeps the preferred and takes 3. At 50 million, 20% is 10, so it converts and gives up the preference. The switch comes at the preference divided by ownership: 3 over 20%, or 15 million. With several investors you have to work through them together, because each choice affects the others."
  ],
  followUps: [
    { ask: "What changes with a 2x preference?", say: "The investor gets twice its money before anyone else, so C$6 million on a C$3 million investment. It also waits longer to convert: 6 over 20% is a C$30 million sale, not 15." },
    { ask: "Does the preference apply if the company goes public?", say: "Usually not. The preferred shares normally convert to common automatically when the company lists, so the investor just holds its slice of a public company." }
  ],
  traps: [
    "Adding the two together. A non-participating investor gets its money back or its slice, never both.",
    "Treating the preference as guaranteed. If the company sells for C$2 million, a C$3 million preference pays 2.",
    "Mixing it up with dividend-paying preferred shares. Venture preferred is about who is paid first in a sale."
  ],
  terms: [
    { term: "Liquidation preference", def: "An investor's right to get a set amount back before common shareholders get anything when the company is sold or wound up. 1x means the amount it put in." },
    { term: "Common shares", def: "Plain ownership of the company, held by founders and staff. Paid last in a sale." },
    { term: "Preferred shares (venture)", def: "The shares venture investors hold: like common shares, with extra rights such as being paid first in a sale. They rarely pay a dividend." },
    { term: "Convert", def: "To swap preferred shares for common shares, usually one for one. The holder gives up its preference and gets a plain slice." },
    { term: "Non-participating", def: "The investor takes its preference or its slice, whichever is more, but not both." },
    { term: "Conversion threshold", def: "The sale price above which converting pays more: the preference divided by the investor's slice." }
  ],
  checks: [
    { label: "C$4M by ownership: investor", expr: "0.20*4", expect: 0.8 },
    { label: "C$4M by ownership: founders", expr: "0.64*4", expect: 2.56 },
    { label: "C$4M by ownership: staff", expr: "0.16*4", expect: 0.64 },
    { label: "1x preference", expr: "1*3", expect: 3 },
    { label: "C$4M with the preference: founders", expr: "(4-3)*8/10", expect: 0.8 },
    { label: "C$4M with the preference: staff", expr: "(4-3)*2/10", expect: 0.2 },
    { label: "C$2M: keep", expr: "Math.min(2,3)", expect: 2 },
    { label: "C$2M: convert", expr: "0.20*2", expect: 0.4 },
    { label: "C$2M: shortfall", expr: "3-2", expect: 1 },
    { label: "C$10M: convert", expr: "0.20*10", expect: 2 },
    { label: "C$15M: convert", expr: "0.20*15", expect: 3 },
    { label: "C$50M: convert", expr: "0.20*50", expect: 10 },
    { label: "C$10M: left for the others", expr: "10-3", expect: 7 },
    { label: "C$10M: founders", expr: "7*8/10", expect: 5.6 },
    { label: "C$10M: staff", expr: "7*2/10", expect: 1.4 },
    { label: "C$50M: founders", expr: "0.64*50", expect: 32 },
    { label: "C$50M: staff", expr: "0.16*50", expect: 8 },
    { label: "Threshold", expr: "3/0.20", expect: 15 },
    { label: "At C$14M", expr: "0.20*14", expect: 2.8 },
    { label: "At C$16M", expr: "0.20*16", expect: 3.2 },
    { label: "2x preference", expr: "2*3", expect: 6 },
    { label: "2x threshold", expr: "6/0.20", expect: 30 },
    { label: "Quiz threshold", expr: "8/0.25", expect: 32 },
    { label: "Quiz: convert", expr: "0.25*30", expect: 7.5 },
    { label: "Quiz: both", expr: "8+0.25*(30-8)", expect: 13.5 }
  ]
});

IBP.q({
  id: "vc-option-pool",
  topic: "vc",
  tier: 2,
  order: 710,
  ask: "Who pays for the option pool?",
  alsoAsked: ["Why does an investor want an option pool created before it invests?", "How does an option pool change the price per share?"],
  testing: "Whether you see that setting shares aside for staff costs somebody a slice, and that the timing decides who.",
  prereq: ["vc-cap-table", "vc-pre-post-money"],
  learn: [
    { type: "p", html: "A start-up can't match the salaries big companies pay. So it offers good people a chance to own part of the company. It usually does this with <b>options</b>: the right to buy a share later at a price fixed today. If the company grows, that right becomes valuable. The <b>option pool</b> is the block of shares set aside for this, mostly for people who haven't been hired yet." },
    { type: "p", html: "Options are also a reason to stay. They are typically earned over four years, which is called <b>vesting</b>: a quarter after the first year, then a little every month. Someone who leaves early loses the part they haven't earned yet. (Staff do pay the fixed price when they use an option. Most cap tables ignore that and count the whole pool as if it were already shares. So do we.)" },
    { type: "p", html: "<b>Who asks for a pool? Usually the new investor.</b> Its cash is there to build a team, and a team needs options. But those shares have to come out of somebody's slice, and the investor would like it to be somebody else's. So ask one question: <i>on the day the pool is created, who already owns shares and isn't getting any new ones?</i> Those people pay. The answer depends on whether the pool is created before the round, as part of it, or after it." },

    { type: "p", html: "<b>1. Before the round.</b> This is what happened in SproutCo's seed round. The founders held 8 million shares. The investor agreed to put in C$3 million for 20%, which made the pre-money C$12 million. It also asked for a pool of 20% of the company <i>before</i> its cash came in: 2 million shares. Here is what that condition did to the price." },
    { type: "example", title: "The seed round, with and without the pool", lines: [
      { label: "No pool: C$12M pre-money ÷ the founders' 8M shares", math: "C$12M ÷ 8M", result: "C$1.50" },
      { label: "Pool first: the same C$12M ÷ the founders' 8M plus the pool's 2M", math: "C$12M ÷ 10M", result: "C$1.20" },
      { label: "So the founders' own shares are priced at", math: "8M × C$1.20", result: "C$9.6M" },
      { label: "And the pool's shares, which nobody owns yet, at", math: "2M × C$1.20", result: "C$2.4M" }
    ], note: "9.6 + 2.4 = the C$12M in the headline." },
    { type: "why", title: "Why do people say the pool quietly lowers the founders' price?", html: "Because the headline doesn't move. It says C$12 million pre-money with or without the pool. But with the pool, C$2.4 million of that is empty seats for future staff, and only C$9.6 million is for what the founders hold. They end the round with 64% instead of 80%. The investor gets its 20% either way.<br><br>So a founder comparing two offers should compare the <b>price per share</b>, not the headline." },

    { type: "p", html: "<b>2. As part of the round.</b> Two years later comes the Series A. Before it, SproutCo has 12.5 million shares: founders 8, pool 2, seed investor 2.5. The Series A investor agrees to put in C$10 million for 20%, so the post-money is 10 ÷ 20% = C$50 million and the pre-money C$40 million. In the cap table lesson nobody touched the pool, and it ended up at 12.8%. This time the investor says: <i>you're about to hire a lot of people, so I want the pool to be 20% of the company once my cash is in.</i> The founders agree." },
    { type: "p", html: "Now two slices change at the same moment, the investor's and the pool's. The way through is to <b>start with the people whose share count does not change</b>: the founders and the seed investor. You know what slice they'll be left with, and you know how many shares they hold." },
    { type: "example", title: "Series A with a bigger pool", lines: [
      { label: "Slice left for the founders and the seed investor, after 20% for Series A and 20% for the pool", math: "100% − 20% − 20%", result: "60%" },
      { label: "Shares those two hold, before and after", math: "8M + 2.5M", result: "10.5M" },
      { label: "If 10.5M shares are 60%, all the shares are", math: "10.5M ÷ 60%", result: "17.5M" },
      { label: "Series A's shares", math: "20% × 17.5M", result: "3.5M" },
      { label: "The pool's shares", math: "20% × 17.5M", result: "3.5M" },
      { label: "The pool already had 2M, so new pool shares", math: "3.5M − 2M", result: "1.5M" },
      { label: "Price Series A pays for one share", math: "C$10M ÷ 3.5M", result: "C$2.86" },
      { label: "Check: C$40M pre-money ÷ the 12.5M old shares plus 1.5M new pool shares", math: "C$40M ÷ 14M", result: "C$2.86" }
    ] },
    { type: "why", title: "Why leave the pool's old 2 million shares out of the 10.5 million?", html: "Because the pool's count is about to change, and you can't build on a number that is still moving. The founders' 8 million and the seed investor's 2.5 million stay put, so they are the solid ground. Work out the total from them, then see how many shares the pool is short." },
    { type: "p", html: "Who paid? With the pool left alone, the Series A price was C$3.20 a share, so the founders' 8 million shares were worth C$25.6 million. At C$2.86 (C$2.857 before rounding) they are worth C$22.86 million. The founders gave up about <b>C$2.74 million</b> of value to people who mostly haven't been hired, and the seed investor lost some too. The Series A investor has exactly 20% either way." },

    { type: "p", html: "<b>3. After the round.</b> Suppose instead that Series A closes with the pool left alone, at 15.625 million shares. The next month the company raises the pool to 20%. Now the Series A investor is just another existing owner. Three holders stand still this time: 8 + 2.5 + 3.125 = 13.625 million shares, and they must be the other 80%. The total becomes 13.625 ÷ 80% = 17.03 million, and Series A's 3.125 million shares are now only <b>18.35%</b>." },
    { type: "bars", caption: "SproutCo after a Series A of C$10M for 20%", rows: [
      { label: "Pool left alone", parts: [{ name: "Founders", value: 51.2, show: "51.2%" }, { name: "Pool", value: 12.8, show: "12.8%" }, { name: "Seed", value: 16, show: "16%" }, { name: "Series A", value: 20, show: "20%" }] },
      { label: "Pool raised to 20% as part of the round", parts: [{ name: "Founders", value: 45.71, show: "45.71%" }, { name: "Pool", value: 20, show: "20%" }, { name: "Seed", value: 14.29, show: "14.29%" }, { name: "Series A", value: 20, show: "20%" }] },
      { label: "Pool raised to 20% after the round", parts: [{ name: "Founders", value: 46.97, show: "46.97%" }, { name: "Pool", value: 20, show: "20%" }, { name: "Seed", value: 14.68, show: "14.68%" }, { name: "Series A", value: 18.35, show: "18.35%" }] }
    ], note: "Only in the last row does the new investor help to pay. That is why it asks for the pool up front." },
    { type: "table", caption: "Who pays, by timing", head: ["Pool created", "Who pays", "New investor", "Pool"], rows: [
      ["Before (seed round)", "Founders only", "Keeps its full 20%", "20%, then diluted to 16%"],
      ["As part (Series A)", "Founders and seed investor", "Keeps its full 20%", "A full 20% after the round"],
      ["After", "Everyone, Series A too", "Falls to 18.35%", "A full 20%"]
    ], note: "In the first row the pool itself is diluted when the cash arrives: 20% × 80% = 16%." },
    { type: "p", html: "On a <b>term sheet</b> (the short list of main terms agreed before the contracts are drafted) you may read something like \"pool equal to 20% of the post-money, included in the pre-money\". That is case 2: measured after the cash, paid for by the people who were there before it." },
    { type: "quiz", q: ["An investor puts in C$5 million at a C$20 million pre-money, so it gets 20%.", "The founders own all 10 million existing shares.", "The pool must be 10% of the company after the round, and the investor keeps its full 20%.", "What do the founders own after the round?"], options: ["80%", "72%", "70%"], a: 2, why: "The pool is created as part of the round, so take both slices off: 100 − 20 − 10 = 70%. All shares are then 10M ÷ 70% = 14.29M. The 80% answer forgets the pool. The 72% answer is 90% × 80%: a pool made before the round, which the investor's cash then dilutes to 8%, short of the 10% they agreed." }
  ],
  skeleton: [
    "The pool is shares set aside for staff, and the new investor usually asks for it.",
    "Whoever already owns shares and isn't getting new ones pays for it.",
    "Before the round: the existing owners pay, and the share price drops though the headline pre-money doesn't.",
    "As part of the round: fixed holders' shares ÷ (1 − investor % − pool %) = all shares.",
    "After the round: everyone pays, the new investor included."
  ],
  say: [
    "Whoever already owns shares when the pool is created, and isn't getting new ones. That's why the new investor wants it done before or as part of its round: the founders and earlier investors absorb it.",
    "Take a C$12 million pre-money with 8 million founder shares. With no pool, that's C$1.50 a share. If the investor makes them add a 2 million share pool first, it's C$1.20. The headline is the same, but the founders' own stake is priced at 9.6 million, not 12.",
    "If the pool is enlarged as part of the round, I start from the holders whose share count doesn't change. If the investor gets 20% and the pool 20%, they keep 60%, so I divide their shares by 60% to get the total. If the pool is created after the round, the new investor is diluted too."
  ],
  followUps: [
    { ask: "How can the founders push back on a big pool?", say: "With a hiring plan. If they can show they only need 10% for the people they'll hire before the next round, a 20% pool makes them pay early for shares nobody will use. Or they can accept the pool and ask for a higher pre-money, since that's where its cost sits." },
    { ask: "What happens to the options of someone who leaves?", say: "The part they haven't earned disappears, and everyone else's slice goes up a little. For the part they have earned, they usually get a short window, often 30 to 90 days, to pay the fixed price and take the shares." }
  ],
  traps: [
    "Dividing the pre-money by the founders' shares only. The new pool counts, so the price is C$1.20 and not C$1.50.",
    "Building the total from the old pool's shares when the pool is being enlarged. Use only the holders whose count doesn't change.",
    "Saying the investor's cash pays for the pool. It buys 20% either way."
  ],
  terms: [
    { term: "Option", def: "The right to buy a share later at a price fixed today. Staff are given options so that they gain if the company grows." },
    { term: "Option pool", def: "Shares set aside for employees, most of whom haven't been hired yet. The people who already own shares when it is created pay for it with part of their slice." },
    { term: "Vesting", def: "Earning options over time, typically four years. Someone who leaves early loses the part not yet earned." },
    { term: "Term sheet", def: "The short list of main terms agreed before the full contracts are drafted." }
  ],
  checks: [
    { label: "Seed pre-money", expr: "3/0.20-3", expect: 12 },
    { label: "Price with no pool", expr: "12/8", expect: 1.5 },
    { label: "Price with the pool", expr: "12/10", expect: 1.2 },
    { label: "Founders' shares priced at", expr: "8*1.2", expect: 9.6 },
    { label: "Pool priced at", expr: "2*1.2", expect: 2.4 },
    { label: "Founders after seed, with the pool %", expr: "8/12.5*100", expect: 64 },
    { label: "Founders after seed, no pool %", expr: "8/(8+3/1.5)*100", expect: 80 },
    { label: "Series A post-money", expr: "10/0.20", expect: 50 },
    { label: "Series A pre-money", expr: "10/0.20-10", expect: 40 },
    { label: "Pool left alone %", expr: "2/15.625*100", expect: 12.8 },
    { label: "Slice left %", expr: "100-20-20", expect: 60 },
    { label: "Fixed holders (M)", expr: "8+2.5", expect: 10.5 },
    { label: "All shares, part of the round", expr: "10.5/0.60", expect: 17.5 },
    { label: "Series A shares, and pool shares", expr: "0.20*17.5", expect: 3.5 },
    { label: "New pool shares", expr: "3.5-2", expect: 1.5 },
    { label: "Price with the bigger pool", expr: "10/3.5", expect: 2.86 },
    { label: "Price check", expr: "40/(12.5+1.5)", expect: 2.86 },
    { label: "Series A price, pool left alone", expr: "40/12.5", expect: 3.2 },
    { label: "Founders' value, pool left alone", expr: "8*3.2", expect: 25.6 },
    { label: "Founders' value, bigger pool", expr: "8*10/3.5", expect: 22.86 },
    { label: "Value the founders gave up", expr: "8*3.2-8*10/3.5", expect: 2.74 },
    { label: "Founders, part of the round %", expr: "8/17.5*100", expect: 45.71 },
    { label: "Seed, part of the round %", expr: "2.5/17.5*100", expect: 14.29 },
    { label: "Shares after Series A, pool left alone", expr: "12.5+3.125", expect: 15.625 },
    { label: "Fixed holders, pool after the round", expr: "8+2.5+3.125", expect: 13.625 },
    { label: "All shares, pool after the round", expr: "13.625/0.80", expect: 17.03 },
    { label: "Series A, pool after the round %", expr: "3.125/(13.625/0.80)*100", expect: 18.35 },
    { label: "Founders, pool after the round %", expr: "8/(13.625/0.80)*100", expect: 46.97 },
    { label: "Seed, pool after the round %", expr: "2.5/(13.625/0.80)*100", expect: 14.68 },
    { label: "Founders, pool left alone %", expr: "8/15.625*100", expect: 51.2 },
    { label: "Seed, pool left alone %", expr: "2.5/15.625*100", expect: 16 },
    { label: "Seed-round pool after the cash %", expr: "20*0.8", expect: 16 },
    { label: "Quiz: investor's slice %", expr: "5/(20+5)*100", expect: 20 },
    { label: "Quiz: founders %", expr: "100-20-10", expect: 70 },
    { label: "Quiz: all shares", expr: "10/0.70", expect: 14.29 },
    { label: "Quiz: pool made before the round, founders %", expr: "90*0.8", expect: 72 },
    { label: "Quiz: pool made before the round, pool %", expr: "10*0.8", expect: 8 }
  ]
});

IBP.q({
  id: "vc-participating",
  topic: "vc",
  tier: 2,
  order: 740,
  ask: "What is participating preferred?",
  alsoAsked: ["What is the \"double dip\" in a venture deal?", "Would you rather take a higher valuation or cleaner terms?", "What does a 3x participation cap do?"],
  testing: "Whether you can show what the term costs the founders at different sale prices, and weigh it against a headline valuation.",
  prereq: ["vc-liquidation-preference", "vc-exit-waterfall"],
  learn: [
    { type: "p", html: "Go back to SproutCo just after its Series A. The investor put in C$10 million for 20%. The seed investor holds 16%, the founders 51.2% and the staff pool 12.8%. With a normal 1x <b>non-participating</b> preference, the Series A investor has a choice when the company is sold: take its C$10 million back, or convert to common shares and take 20%. One or the other." },
    { type: "p", html: "<b>Participating preferred</b> takes away the \"or\". The investor keeps its preferred shares and gets its money back first. Then it <i>also</i> takes its 20% of whatever is left, side by side with the common holders. That is why people call it the <b>double dip</b>: one dip for the money, a second for the slice. The investor is protected if things go badly and still shares in the gains if they go well." },
    { type: "example", title: "SproutCo is sold for C$40M", lines: [
      { label: "Normal shares: take the C$10M back, because converting pays less", math: "20% × 40 = 8", result: "C$10M" },
      { label: "Participating, first dip: money back", math: "", result: "C$10M" },
      { label: "What is left to share", math: "40 − 10", result: "C$30M" },
      { label: "Participating, second dip: its slice of what is left", math: "20% × 30", result: "C$6M" },
      { label: "Participating, in total", math: "10 + 6", result: "C$16M" }
    ], note: "The extra C$6M comes out of everyone else's pocket. The founders would have shared the C$30M with only the staff and the seed investor: 64% of it, or C$19.2M. Now they get 51.2% of it: C$15.36M." },
    { type: "table", caption: "What the Series A investor gets (C$ millions)", head: ["Sold for", "Normal", "Participating", "Extra"], rows: [
      ["C$10M (disaster)", "10", "10", "0"],
      ["C$40M (middling)", "10", "16", "6"],
      ["C$100M (good)", "20", "28", "8"],
      ["C$300M (great)", "60", "68", "8"]
    ], note: "Normal is the larger of 10 and 20% of the price. Participating is 10, plus 20% of the price after that 10. In a disaster the first dip takes everything, so there is nothing left to dip into again. (We assume Series A is paid ahead of the seed investor. If they ranked equally, they would split that C$10M in proportion to what each put in.)" },
    { type: "why", title: "Why would this investor never convert?", html: "Compare the two. Converting gives 20% of the whole price. Staying gives C$10 million, plus 20% of the price except for that C$10 million. So staying is always ahead by 10 − 20% × 10 = <span class=\"num\">C$8 million</span>, however high the price goes. With no limit on the double dip, there is no price at which giving it up makes sense." },

    { type: "p", html: "<b>So founders ask for a cap.</b> Without one, the term leans so far toward the investor that hardly any founder would sign it. A <b>participation cap</b> limits the total. With a 3x cap, both dips together can't pass 3 × 10 = C$30 million. The first C$10 million counts toward that: it isn't 30 on top of 10. (Read the definition. The cap is usually a multiple of the preference, but some contracts use the cash invested. With a 1x preference the two are the same.)" },
    { type: "p", html: "Now there is a reason to convert again. An investor who converts has no cap, so at a high enough price a plain 20% is worth more than the capped C$30 million." },
    { type: "table", caption: "With a 3x cap (C$ millions)", head: ["Sold for", "Stay, capped at 30", "Convert: 20%", "It gets"], rows: [
      ["C$40M", "16", "8", "16"],
      ["C$110M", "30", "22", "30"],
      ["C$130M", "30 (34 without the cap)", "26", "30"],
      ["C$150M", "30", "30", "30"],
      ["C$200M", "30", "40", "40, by converting"]
    ], note: "The cap is reached at C$110M: 10 + 20% × 100 = 30. Converting catches up at C$150M: 30 ÷ 20%." },
    { type: "p", html: "Look at the flat stretch. Between C$110 million and C$150 million this investor gets C$30 million whatever happens, so it has little reason to hold out for a better offer. The founders very much do." },

    { type: "p", html: "<b>When does the term show up?</b> Three situations.<br><br><b>The company is desperate.</b> It runs out of cash in a few months, and the investor can impose the term simply because it can.<br><br><b>Late rounds.</b> A late investor may be content with two or three times its money, so a capped double dip suits it.<br><br><b>As a bargaining chip.</b> The founders want a bigger valuation to announce, and offer this in exchange.<br><br>In a healthy early round it is rare. One 2025 review found it in about 3% of Canadian venture deals." },
    { type: "why", title: "Why is it so dangerous to agree to it early?", html: "Because the next investor reads the last investor's contract and asks for the same. If Series A has a double dip, Series B will want one, and then Series C. Every one of them comes out of the founders' and staff's money. It can even hurt the Series A investor that started it, if the newer investors rank ahead and take both their dips first." },

    { type: "p", html: "<b>The trade: a higher price for worse terms.</b> Suppose SproutCo's founders don't like the C$40 million pre-money and want a bigger number. The investor says: fine, <b>C$70 million pre-money</b> for the same C$10 million, but the shares are participating, with no cap. The post-money is then 70 + 10 = C$80 million, so the investor owns 10 ÷ 80 = 12.5%, not 20%. The headline is far better. Is the deal?" },
    { type: "table", caption: "What the investor gets from each deal (C$ millions)", head: ["Sold for", "Deal 1: 20%, normal", "Deal 2: 12.5%, double dip", "Better for the investor"], rows: [
      ["C$10M", "10", "10", "Same"],
      ["C$40M", "10", "10 + 3.75 = 13.75", "Deal 2"],
      ["C$100M", "20", "10 + 11.25 = 21.25", "Deal 2, just"],
      ["C$300M", "60", "10 + 36.25 = 46.25", "Deal 1, by a lot"]
    ], note: "Second dip in deal 2 = 12.5% of the price after the first C$10M. The two deals cross at a price of about C$117M." },
    { type: "p", html: "The higher valuation has <b>offset</b> the generous term. The investor gained the double dip but paid for it with a smaller slice. In the middle it comes out a little ahead. In a great outcome it is well behind." },
    { type: "why", title: "Why might the investor still prefer the lower price and plain terms?", html: "Because a Series A investor is hunting for something like 10 times its money, here C$100 million. With 20%, SproutCo has to sell for 100 ÷ 20% = C$500 million. With 12.5% and a double dip, it has to sell for C$730 million: 10 first, then 12.5% of the other 720 is 90. (We ignore later rounds, which would shrink both slices.) Next to that, a bit more in a middling sale doesn't count for much. Early on, the slice matters more than the protection." },
    { type: "p", html: "The founders should turn it round. In deal 2 they hold 56%, not 51.2%. In a C$300 million sale they do get more: C$162.4 million against C$153.6 million. But in a C$40 million sale they get C$16.8 million against C$19.2 million. They swapped money in the ordinary outcomes for a number to announce, which is usually shortsighted." },
    { type: "quiz", q: ["An investor put C$5 million into a company for 25%.", "Its shares are 1x participating preferred with no cap, and it is the only investor.", "The company is sold for C$25 million.", "What does the investor get?"], options: ["C$6.25M", "C$10M", "C$11.25M"], a: 1, why: "Participating preferred takes both. First dip: C$5M back. That leaves 20. Second dip: 25% × 20 = C$5M. Total C$10M. The C$6.25M answer is 25% × 25, what a normal investor would get by converting. The C$11.25M answer takes 25% of the whole C$25M, but the second dip is a slice only of what is left after the first." }
  ],
  skeleton: [
    "Money back first AND a slice of what is left: the double dip.",
    "At a C$40M sale, a 10 preference with 20% gives 10 + 20% × 30 = 16, against 10 for normal shares.",
    "A cap (often 2x or 3x) limits the total. Above some price the investor converts instead.",
    "Shows up when the company is desperate, in late rounds, or in exchange for a higher valuation.",
    "A higher headline price can offset it: compare the payouts at several sale prices."
  ],
  say: [
    "Participating preferred lets an investor take its money back first and then also share in what's left, as if it had converted. People call it the double dip. With normal, non-participating shares, it has to pick one.",
    "Say it put in C$10 million for 20% and the company sells for 40. A normal investor takes 10. A participating one takes 10, plus 20% of the other 30, so 16. The extra 6 comes from the founders, staff and earlier investors. That's why founders ask for a cap, often two or three times the money.",
    "You see it when a company is desperate for cash, in late rounds, or in exchange for a higher valuation. That trade needs checking at several sale prices: a better headline can still leave the founders with less in an ordinary outcome."
  ],
  followUps: [
    { ask: "What if the preference is 2x and participating?", say: "The first dip doubles. On C$10 million invested for 20%, the investor takes 20 first. At a C$40 million sale it then takes 20% of the remaining 20, which is 4, so 24 of the 40. It also gets twice its money back in a bad sale, as long as the price covers it." },
    { ask: "A founder is offered a high valuation with participating shares, or a lower one with plain terms. What do you tell them?", say: "Put both through a low, a middling and a great sale price and compare what the founders take home. The high headline only wins if the company sells for a lot, and later investors will ask for the same term." }
  ],
  traps: [
    "Taking the slice from the whole sale price. The second dip is a slice of what is left after the first.",
    "Adding the cap on top of the preference. A 3x cap covers both dips together.",
    "Judging a deal by its headline valuation without looking at the terms attached."
  ],
  terms: [
    { term: "Participating preferred", def: "Preferred shares that get their money back first and then also take their slice of whatever is left." },
    { term: "Double dip", def: "The everyday name for participating preferred: the investor is paid twice from the same sale, once as preferred and once as if it held common shares." },
    { term: "Participation cap", def: "A limit on what participating shares can take in total, such as 3x the preference. Above a high enough price the investor converts to common shares instead." }
  ],
  checks: [
    { label: "C$40M: convert", expr: "0.20*40", expect: 8 },
    { label: "C$40M: left after the first dip", expr: "40-10", expect: 30 },
    { label: "C$40M: second dip", expr: "0.20*30", expect: 6 },
    { label: "C$40M: participating", expr: "10+0.20*(40-10)", expect: 16 },
    { label: "C$40M: founders' share of the rest, normal %", expr: "8/12.5*100", expect: 64 },
    { label: "C$40M: founders, normal", expr: "30*8/12.5", expect: 19.2 },
    { label: "C$40M: founders, participating", expr: "0.512*30", expect: 15.36 },
    { label: "C$40M: seed converts either way (more than 3)", expr: "0.16*30", expect: 4.8 },
    { label: "C$100M: normal", expr: "Math.max(10,0.20*100)", expect: 20 },
    { label: "C$100M: participating", expr: "10+0.20*(100-10)", expect: 28 },
    { label: "C$300M: normal", expr: "Math.max(10,0.20*300)", expect: 60 },
    { label: "C$300M: participating", expr: "10+0.20*(300-10)", expect: 68 },
    { label: "Constant lead over converting", expr: "10-0.20*10", expect: 8 },
    { label: "3x cap", expr: "3*10", expect: 30 },
    { label: "Price where the cap is reached", expr: "10+(30-10)/0.20", expect: 110 },
    { label: "C$110M: convert", expr: "0.20*110", expect: 22 },
    { label: "C$130M: without the cap", expr: "10+0.20*(130-10)", expect: 34 },
    { label: "C$130M: convert", expr: "0.20*130", expect: 26 },
    { label: "Price where converting catches up", expr: "30/0.20", expect: 150 },
    { label: "C$200M: convert", expr: "0.20*200", expect: 40 },
    { label: "Deal 2 post-money", expr: "70+10", expect: 80 },
    { label: "Deal 2 slice %", expr: "10/80*100", expect: 12.5 },
    { label: "Deal 2 second dip at C$40M", expr: "0.125*30", expect: 3.75 },
    { label: "Deal 2 at C$40M", expr: "10+0.125*30", expect: 13.75 },
    { label: "Deal 2 second dip at C$100M", expr: "0.125*90", expect: 11.25 },
    { label: "Deal 2 at C$100M", expr: "10+0.125*90", expect: 21.25 },
    { label: "Deal 2 second dip at C$300M", expr: "0.125*290", expect: 36.25 },
    { label: "Deal 2 at C$300M", expr: "10+0.125*290", expect: 46.25 },
    { label: "Where the deals cross", expr: "(10-0.125*10)/(0.20-0.125)", expect: 117, tol: 0.5 },
    { label: "10x target", expr: "10*10", expect: 100 },
    { label: "Deal 1 sale price for 10x", expr: "100/0.20", expect: 500 },
    { label: "Deal 2 sale price for 10x", expr: "10+90/0.125", expect: 730 },
    { label: "Founders in deal 2 %", expr: "64*(1-0.125)", expect: 56 },
    { label: "Founders at C$300M, deal 1", expr: "0.512*300", expect: 153.6 },
    { label: "Founders at C$300M, deal 2", expr: "0.56*(300-10)", expect: 162.4 },
    { label: "Founders at C$40M, deal 2", expr: "0.56*(40-10)", expect: 16.8 },
    { label: "Quiz: second dip", expr: "0.25*(25-5)", expect: 5 },
    { label: "Quiz: total", expr: "5+0.25*(25-5)", expect: 10 },
    { label: "Quiz: normal", expr: "0.25*25", expect: 6.25 },
    { label: "Quiz: slice of the whole price", expr: "5+0.25*25", expect: 11.25 },
    { label: "2x participating at C$40M", expr: "20+0.20*(40-20)", expect: 24 }
  ]
});

IBP.q({
  id: "vc-pre-post-money",
  topic: "vc",
  tier: 2,
  order: 705,
  ask: "Pre-money versus post-money: a company raises C$5M at a C$20M pre-money. What does the investor own?",
  alsoAsked: ["What's the difference between pre-money and post-money valuation?", "If I invest C$10M at a C$40M post-money, what percentage do I get?", "Where does a start-up's pre-money valuation come from?"],
  testing: "Whether you can do ownership arithmetic quickly, know which number to divide by, and know that the price itself was bargained over.",
  prereq: ["vc-cap-table"],
  learn: [
    { type: "p", html: "The interviewer has handed you two numbers. <b>C$5 million</b> is the cash a new investor is putting in. <b>C$20 million</b> is what the founders and that investor have agreed the company is worth just before the cash arrives: the <b>pre-money valuation</b>. The \"money\" in the name is the new investor's cash. Add it, and you have the <b>post-money valuation</b>: what the company is worth just after." },

    { type: "p", html: "<b>First, where would a C$20 million pre-money come from?</b> Nobody can look it up. A young company has little or no profit, so there is nothing solid to calculate from. It is a price, settled by bargaining, like the price of a house. But each side brings arguments. Say this company sells C$5 million of product a year, and has no debt and hardly any cash of its own." },
    { type: "example", title: "Argument 1: what similar companies are worth", lines: [
      { label: "The founders open high: \"we're growing far faster than the others, so price us at 5 times our yearly revenue\"", math: "5 × C$5M", result: "C$25M" },
      { label: "The investor opens low: \"companies like you on the stock market are valued at about 3 times their yearly revenue\"", math: "3 × C$5M", result: "C$15M" },
      { label: "Where they shake hands: 4 times revenue", math: "4 × C$5M", result: "C$20M" }
    ], note: "Even the 5 and the 3 are opinions. A lot of start-up valuation is guesswork, and both sides know it." },
    { type: "p", html: "The investor has a second argument, and it runs <b>backwards from the day the company is sold</b>. Most of the young companies it backs will return very little, so each one has to have a chance of paying back many times the cash. Here it wants a chance at <b>10 times</b> its money." },
    { type: "example", title: "Argument 2: working back from the sale", lines: [
      { label: "What the investor puts in", math: "", result: "C$5M" },
      { label: "What it wants back if things go well (its own target)", math: "10 × C$5M", result: "C$50M" },
      { label: "What it guesses the whole company could be sold for in about five years", math: "", result: "C$250M" },
      { label: "So the slice it needs", math: "50 ÷ 250", result: "20%" },
      { label: "The most the whole company can cost today, with the cash in it", math: "C$5M ÷ 20%", result: "C$25M" },
      { label: "Take its own cash back out: the highest pre-money it can accept", math: "25 − 5", result: "C$20M" }
    ], note: "Later rounds will shrink that 20%, so a careful investor would push for a price below this." },
    { type: "why", title: "Why would the founders get a higher number from the same sums?", html: "Because they put in a rosier guess. If they believe the company will sell for C$400 million, then C$50 million is only 50 ÷ 400 = <span class=\"num\">12.5%</span> of it. For 12.5%, C$5 million prices the whole company at 5 ÷ 12.5% = <span class=\"num\">C$40 million</span> after the cash, so C$35 million before.<br><br>So when an asking price looks too high, ask <i>what would sales have to be for this to make sense?</i> The disagreement is usually in the forecast, not in the arithmetic." },

    { type: "p", html: "<b>Now the question itself.</b> The price is settled at C$20 million pre-money, so the rest is arithmetic. To get as far as a share count you need one more fact: say <b>10 million shares</b> exist before the round." },
    { type: "example", title: "C$5M raised at a C$20M pre-money", lines: [
      { label: "Post-money: the agreed C$20M plus the new cash", math: "20 + 5", result: "C$25M" },
      { label: "<b>The investor's slice</b>: its cash ÷ the post-money", math: "5 ÷ 25", result: "20%" },
      { label: "Price of one share: pre-money ÷ the shares that already exist", math: "C$20M ÷ 10M", result: "C$2.00" },
      { label: "New shares the cash buys", math: "C$5M ÷ C$2.00", result: "2.5M" },
      { label: "Check: new shares ÷ all shares now", math: "2.5M ÷ 12.5M", result: "20%" }
    ], note: "The slice uses the post-money. The share price uses the pre-money, because it covers only the shares that were there before the cash." },
    { type: "why", title: "Why divide by the post-money and not the pre-money?", html: "Because the investor owns a slice of a company that now has the investor's own cash inside it. Think of a house worth C$20 million with your C$5 million sitting in its safe. The whole pile is worth C$25 million, and you put in 5 of the 25: one fifth.<br><br>Dividing by the pre-money gives 5 ÷ 20 = 25%. That pretends the C$5 million is still outside the company." },
    { type: "p", html: "<b>Another way to see it:</b> look at the people who were already there. If the new investor ends up with 20%, they must be left with the other 80%. They still hold their 10 million shares. So 10 million shares is now 80% of the total, and the total is 10 ÷ 80% = <b>12.5 million</b>. The extra 2.5 million are the investor's. You reach the same answer without ever working out a share price." },

    { type: "p", html: "<b>What if the interviewer gives you the post-money instead?</b> Then the cash is already counted. Don't add it again. Divide straight away, and subtract if you need the pre-money. One word changes the answer:" },
    { type: "table", caption: "C$10M invested \"at C$40M\"", head: ["", "If C$40M is pre-money", "If C$40M is post-money"], rows: [
      ["Before the cash", "C$40M", "40 − 10 = C$30M"],
      ["After the cash", "40 + 10 = C$50M", "C$40M"],
      ["Investor's slice", "10 ÷ 50 = 20%", "10 ÷ 40 = 25%"]
    ], note: "If someone only says \"ten at forty\", ask which one they mean. The founders keep 80% in one case and 75% in the other." },
    { type: "quiz", q: ["An investor puts C$6 million into a company at a C$24 million post-money valuation.", "What slice does it get, and what was the pre-money?"], options: ["20%, and a pre-money of C$24M", "33%, and a pre-money of C$18M", "25%, and a pre-money of C$18M"], a: 2, why: "A post-money valuation already includes the new cash. Slice = 6 ÷ 24 = 25%. Pre-money = 24 − 6 = C$18M. The 20% answer adds the cash a second time: 6 ÷ 30. The 33% answer divides by the pre-money: 6 ÷ 18." }
  ],
  skeleton: [
    "Pre-money is the agreed value just before the cash. Post-money = pre-money + the cash.",
    "Slice = cash ÷ post-money: 5 ÷ 25 = 20%.",
    "Share price = pre-money ÷ existing shares: C$20M ÷ 10M = C$2.00, so 2.5M new shares.",
    "If you're given the post-money, don't add the cash again.",
    "The pre-money itself is bargained over: comparable companies, forecasts, and the return the investor needs."
  ],
  say: [
    "Twenty percent. Pre-money is what the two sides agree the company is worth just before the cash comes in, and post-money is that plus the cash. So 20 plus 5 is C$25 million, and the investor owns 5 over 25.",
    "You divide by the post-money because the investor's own cash is now inside the company it owns a piece of. If there were 10 million shares before, each one costs C$2.00, the 5 million buys 2.5 million new shares, and that's 20% of 12.5 million.",
    "If you'd told me C$20 million was the post-money, the cash would already be in it, so it would be 5 over 20, or 25%. And the pre-money isn't calculated from profits. It's negotiated, using what similar companies are worth and what return the investor needs."
  ],
  followUps: [
    { ask: "A second round raises C$10M at a C$40M pre-money. What does the first investor own now?", say: "Post-money is C$50 million, so the new investor gets 20% and everyone who doesn't buy keeps 80% of what they had. The first investor goes from 20% to 16%." },
    { ask: "Is a pre-money valuation an equity value or an enterprise value?", say: "An equity value: it's the price of all the shares. The round raises equity value by the cash that comes in, but it raises cash by the same amount, so enterprise value, the value of the business itself, doesn't move." }
  ],
  traps: [
    "Dividing the investment by the pre-money: 5 ÷ 20 = 25%.",
    "Pricing shares off the post-money: 25 ÷ 10 = C$2.50 is too high, because the 10 million old shares don't include the new cash.",
    "Adding the cash again when the number you were given is already a post-money."
  ],
  terms: [
    { term: "Pre-money valuation", def: "What the founders and the new investor agree all the shares are worth just before the new cash arrives. A negotiated price." },
    { term: "Post-money valuation", def: "The pre-money plus the new cash: what all the shares are worth right after the round. The investor's slice is its cash divided by this." }
  ],
  checks: [
    { label: "Founders' opening price", expr: "5*5", expect: 25 },
    { label: "Investor's opening price", expr: "3*5", expect: 15 },
    { label: "Agreed price at 4x", expr: "4*5", expect: 20 },
    { label: "Target proceeds", expr: "10*5", expect: 50 },
    { label: "Slice needed at a 250 sale %", expr: "50/250*100", expect: 20 },
    { label: "Highest post-money", expr: "5/0.20", expect: 25 },
    { label: "Highest pre-money", expr: "5/0.20-5", expect: 20 },
    { label: "Slice needed at a 400 sale %", expr: "50/400*100", expect: 12.5 },
    { label: "Post-money at a 400 sale", expr: "5/0.125", expect: 40 },
    { label: "Pre-money at a 400 sale", expr: "5/0.125-5", expect: 35 },
    { label: "Post-money", expr: "20+5", expect: 25 },
    { label: "Investor's slice %", expr: "5/25*100", expect: 20 },
    { label: "Price per share", expr: "20/10", expect: 2 },
    { label: "New shares (M)", expr: "5/2.00", expect: 2.5 },
    { label: "Check slice %", expr: "2.5/12.5*100", expect: 20 },
    { label: "Wrong way %", expr: "5/20*100", expect: 25 },
    { label: "Total shares from the 80%", expr: "10/0.80", expect: 12.5 },
    { label: "C$40M as pre: post-money", expr: "40+10", expect: 50 },
    { label: "C$40M as pre: slice %", expr: "10/50*100", expect: 20 },
    { label: "C$40M as post: pre-money", expr: "40-10", expect: 30 },
    { label: "C$40M as post: slice %", expr: "10/40*100", expect: 25 },
    { label: "Founders keep if post %", expr: "100-25", expect: 75 },
    { label: "Quiz slice %", expr: "6/24*100", expect: 25 },
    { label: "Quiz pre-money", expr: "24-6", expect: 18 },
    { label: "Quiz: cash added twice %", expr: "6/(24+6)*100", expect: 20 },
    { label: "Quiz: divided by pre-money %", expr: "6/18*100", expect: 33.33 },
    { label: "First investor after round 2 %", expr: "20*(1-10/50)", expect: 16 },
    { label: "Shares priced off the post-money", expr: "25/10", expect: 2.5 }
  ]
});

IBP.q({
  id: "vc-runway",
  topic: "vc",
  tier: 2,
  order: 770,
  ask: "How long will the cash last, and how much should the company raise?",
  alsoAsked: ["What is burn rate, and what is runway?", "How does a venture investor decide what price it can pay?"],
  testing: "Whether you can tie a company's cash, its spending and its next milestone to the size and price of a round.",
  prereq: ["vc-cap-table", "vc-pre-post-money"],
  learn: [
    { type: "p", html: "A young company spends more than it earns, on purpose: it's building something before customers pay for it. So the first thing anyone asks isn't how much profit it makes. It's <i>when does the money run out?</i> The answer, in months, is its <b>runway</b>. We'll start with SproutCo on the day after its seed round, with C$3 million just landed in the bank." },

    { type: "p", html: "<b>Step 1. Divide the cash by what disappears each month.</b> SproutCo pays out C$130,000 a month for salaries, rent, ingredients and ads. Its first customers pay it C$30,000 a month. (Both figures are given.) Everything it pays out is its <b>gross burn</b>. What the bank account really loses, after the customers' money, is its <b>net burn</b>." },
    { type: "example", title: "SproutCo's runway after the seed round", lines: [
      { label: "Paid out each month (gross burn)", math: "", result: "C$130,000" },
      { label: "Cash from customers each month", math: "", result: "C$30,000" },
      { label: "What the bank account loses each month (net burn)", math: "130,000 − 30,000", result: "C$100,000" },
      { label: "Runway: cash ÷ net burn", math: "C$3.0M ÷ C$100,000", result: "30 months" }
    ] },
    { type: "why", title: "Why look at gross burn if net burn gives the answer?", html: "Because the customers' C$30,000 isn't guaranteed. If they all left, the cash would last 3.0M ÷ 130,000 = <span class=\"num\">23 months</span>, not 30. Net burn says how long the money lasts if things carry on. Gross burn says how much spending there is to cover if they don't." },
    { type: "p", html: "One doubt you should have: burn won't stay at C$100,000. SproutCo will hire, and spending will climb. So cash ÷ burn is the quick answer. For a real decision, take the company's plan and add up the cash going out month by month, which is what we'll do in step 3." },

    { type: "p", html: "<b>Step 2. When to start raising.</b> Not in month 30. Finding an investor, letting them check the company and signing the papers takes months. SproutCo allows six. It also wants six months of cash left on the day the new money arrives, in case the round is slow." },
    { type: "example", title: "Working back from the day the cash runs out", lines: [
      { label: "Bank account is empty", math: "", result: "Month 30" },
      { label: "Take off six months of spare cash: the round should close by", math: "30 − 6", result: "Month 24" },
      { label: "Take off six months to find and sign an investor: start by", math: "24 − 6", result: "Month 18" },
      { label: "Cash still in the bank at month 24", math: "3.0 − 24 × 0.1", result: "C$0.6M" }
    ], note: "Month 24 is when the Series A round closed in the cap table lesson: two years after the seed." },
    { type: "why", title: "Why does the spare cash matter so much?", html: "Because the investor can count months too. If SproutCo has six weeks of money left, the investor only has to wait, and the founders will sign almost anything. A company that can walk away gets a better price. One that can't is how a <b>down round</b> happens (selling shares below the last round's price)." },

    { type: "p", html: "<b>Step 3. How much to raise.</b> The tempting question is <i>how much can we get?</i> A better one: <i>what must be true before the next investor will pay a higher price, and what does it cost to get there?</i> The thing that must be true is the <b>milestone</b>. For SproutCo at its Series A, it's being sold in grocery stores in three provinces, with customers who keep coming back. The founders think that takes two years." },
    { type: "example", title: "Where the C$10M Series A comes from", lines: [
      { label: "Operating loss in year 1, from the company's own plan", math: "", result: "C$3.0M" },
      { label: "Operating loss in year 2, from the same plan", math: "", result: "C$4.0M" },
      { label: "Freezers, equipment and stock for the shelves, which the plan left out", math: "", result: "C$1.6M" },
      { label: "Cushion: six more months at year 2's pace", math: "4.0 × 6 ÷ 12", result: "C$2.0M" },
      { label: "Cash needed", math: "3.0 + 4.0 + 1.6 + 2.0", result: "C$10.6M" },
      { label: "Less the cash still in the bank", math: "10.6 − 0.6", result: "C$10M" }
    ], note: "The first three figures are given. The cushion is there because milestones are usually late." },
    { type: "why", title: "Why not take the company's plan as it is?", html: "Because plans tend to be hopeful in the same places. Two to check:<br><br><b>Keeping customers.</b> The plan counts the cost of winning new customers, but not what it costs to keep the old ones, or to replace those who quietly stop ordering.<br><br><b>Things that aren't yearly expenses.</b> Equipment and stock take cash today, but they don't show up in full in this year's operating loss.<br><br>Then compare with bigger, older companies in the same business. If they barely make a profit, a tiny one that promises good profits in year five while still growing fast needs a second look, and probably more cash." },
    { type: "why", title: "Why not raise twice as much and stop worrying?", html: "Because the shares are sold at today's price, before the milestone has pushed it up. At the agreed C$40 million pre-money (the company's value just before the cash), C$10 million buys 10 ÷ 50 = 20%. C$20 million would buy 20 ÷ 60 = <span class=\"num\">33.3%</span>.<br><br>If SproutCo waits and reaches the milestone, its next round is agreed at a C$80 million pre-money. Over 15.625 million shares that is C$5.12 each instead of C$3.20, so the second C$10 million costs 1.95 million shares rather than 3.125 million. But raise too little and it runs dry <i>before</i> the milestone, with nothing new to show. So: enough to reach the next milestone, plus a cushion." },

    { type: "p", html: "<b>Step 4. The question changes with the stage.</b> As a company proves itself there is less that can go wrong, so investors expect less for the risk they take." },
    { type: "table", caption: "What investors ask at each stage", head: ["Stage", "The question", "Cash is for", "Return aimed for"], rows: [
      ["Seed", "Does the idea work?", "Building it, first customers", "The highest: most will fail"],
      ["Series A", "How big can it get?", "Team and customers", "About 10x to 15x"],
      ["Later rounds", "How much could we still lose?", "Growing what already works", "About 2x to 3x"]
    ], note: "10x means getting back ten times the cash put in, over roughly five years. Rough targets for tech and consumer start-ups, not rules. In later rounds, investors also lean more on protective terms, and on profit and cash flow rather than revenue when they set a price." },
    { type: "why", title: "Why would anyone need ten times their money?", html: "Because most of their other investments won't pay. Say a fund writes ten cheques of C$1 million. Six come back as nothing, three return just the C$1 million, and one returns 10x. The fund gets 0 + 3 + 10 = C$13 million back on C$10 million, only <span class=\"num\">1.3x</span> overall. The winner has to pay for the losers, and nobody knows in advance which one it will be." },

    { type: "p", html: "<b>Step 5. Working backwards to a price.</b> So how does the Series A investor decide it can live with a C$40 million pre-money? It starts at the end, with the day SproutCo is sold, and works back to today." },
    { type: "example", title: "From the return it needs to the price it can pay", lines: [
      { label: "What it needs back: 10x its C$10M", math: "10 × 10", result: "C$100M" },
      { label: "Its guess at SproutCo's yearly revenue in five years", math: "", result: "C$250M" },
      { label: "What buyers pay for similar food companies, per dollar of revenue (also a guess)", math: "", result: "2.5x" },
      { label: "So SproutCo might be sold for", math: "250 × 2.5", result: "C$625M" },
      { label: "Slice it must hold on that day", math: "100 ÷ 625", result: "16%" },
      { label: "Slice it must buy today, if a later round takes 20% and leaves it 80% of what it had", math: "16% ÷ 80%", result: "20%" },
      { label: "Most the whole company can be priced at, with the cash in it (post-money)", math: "10 ÷ 20%", result: "C$50M" },
      { label: "Take the C$10M back out (pre-money)", math: "50 − 10", result: "C$40M" }
    ], note: "This is guesswork, and investors know it. The point is the order of magnitude: is 10x possible, or is it really 2x?" },
    { type: "p", html: "Now change one thing. The investor believes only half the revenue, C$125 million. The sale is then 125 × 2.5 = C$312.5 million, so it needs 32% on that day and 32% ÷ 80% = 40% today. The post-money falls to 10 ÷ 40% = C$25 million, and the pre-money to <b>C$15 million</b>. Same cheque, same target, less than half the price. When a founder and an investor argue about today's price, they are really arguing about year five." },

    { type: "p", html: "<b>Step 6. Why life sciences is different.</b> The runway sum is the same, but three things around it change. <b>First, the cash.</b> A drug company may have no revenue for 10 to 15 years, so its net burn is its gross burn. A food or software start-up mostly raises money to grow something that already works. A drug company can spend hundreds of millions just to find out <i>whether</i> it works." },
    { type: "p", html: "<b>Second, the value moves in jumps.</b> It tends to stay close to the total cash put in until a clinical trial succeeds, and then it leaps. So the milestone is a trial result, and the runway has to reach past it. Take a drug company with C$60 million that spends C$2.5 million a month: 60 ÷ 2.5 = 24 months. If results are due in month 18, it has six months to raise money on good news. If the trial slips to month 26, the cash is gone two months before the one event that would lift the price." },
    { type: "p", html: "<b>Third, the outcome is close to all or nothing.</b> The drug works or it doesn't. So the investor weighs both cases. Say there's a 30% chance it works and the stake is worth 5x, and a 70% chance it doesn't and the stake is worth 0.5x: 30% × 5 + 70% × 0.5 = <span class=\"num\">1.85x</span>. If the investor needs 2x, that falls short. No contract term can make a failed drug valuable. What can change is the price: pay less today, own more of the good case. If a lower price makes the good case 6x, the sum is 1.8 + 0.35 = <span class=\"num\">2.15x</span>. In baseball terms, these investors would take a likely double over a small chance of a home run." },
    { type: "quiz", q: ["A company has C$2.4 million in the bank.", "It pays out C$200,000 a month and customers pay it C$80,000 a month.", "A round takes six months to close, and it wants six months of cash left when the money lands.", "When is the latest it should start raising?"], options: ["Now", "In 8 months", "In 14 months", "In 20 months"], a: 1, why: "Net burn is 200,000 − 80,000 = C$120,000, so runway is 2.4M ÷ 120,000 = 20 months. Take off six months of spare cash and six to close: 20 − 12 = month 8. (\"Now\" uses gross burn, which gives 12 months. Month 14 forgets the spare cash. Month 20 is the day the bank account is empty.)" }
  ],
  skeleton: [
    "Runway = cash ÷ net burn. Net burn is cash paid out less cash from customers.",
    "Start raising about a year before the cash runs out: months to close, plus months to spare.",
    "Raise enough to reach the next milestone, plus a cushion. More sells too much at today's price; less stops short.",
    "Investors work backwards: return needed, likely sale value, slice needed, later dilution, price today.",
    "Life sciences: no revenue for years, far more cash, and value that jumps on trial results."
  ],
  say: [
    "I'd start with runway: cash divided by net burn, which is what's paid out each month less what customers pay in. Three million in the bank and a net burn of 100,000 a month is 30 months. I'd start raising around month 18, because a round can take six months and you want six in hand, not an empty account.",
    "For the amount, I'd ask what the company must prove before the next investor pays a higher price, cost that out, check what the plan has missed, and add a cushion. Raising more sells too many shares at today's price. Raising less risks a down round.",
    "The investor works backwards: the return it needs, a likely sale price, and the slice that takes after later dilution. That gives the price today.",
    "In life sciences the milestone is a trial result, so the cash has to last past it."
  ],
  followUps: [
    { ask: "The company has nine months of cash left. What would you tell it?", say: "Start now, and buy time while you do it: slow the hiring, cut what doesn't lead to the milestone, and ask the existing investors for a small bridge, which is money to get to the next round. Every month added is worth something in the negotiation." },
    { ask: "What makes the price an investor can pay go down?", say: "A lower sale value, a higher return target, or more rounds to come. The last one is easy to miss: if two later rounds each take 20%, you keep only 64% of your slice, so you need to buy more today to end up in the same place." },
    { ask: "How would you price a drug company with no revenue?", say: "Usually with a long cash flow forecast, 15 or 20 years, weighted by the chance of getting through each trial. Revenue multiples don't work when there isn't any revenue." }
  ],
  traps: [
    "Dividing cash by gross burn and calling it runway. Take off what customers pay in first.",
    "Starting to raise when the cash is nearly gone. The investor can wait and the company can't.",
    "Working back to a price and forgetting later rounds. The slice bought today is not the slice held on the day of the sale."
  ],
  terms: [
    { term: "Runway", def: "How many months a company can keep going before its cash runs out: cash ÷ net burn." },
    { term: "Gross burn", def: "All the cash a company pays out in a month." },
    { term: "Net burn", def: "How much the bank account falls in a month: cash paid out less cash received from customers." },
    { term: "Milestone", def: "The thing a company must prove before the next investor will pay a higher price, such as repeat customers or a successful trial." }
  ],
  checks: [
    { label: "Net burn", expr: "130000-30000", expect: 100000 },
    { label: "Runway", expr: "3000000/100000", expect: 30 },
    { label: "Runway on gross burn", expr: "3000000/130000", expect: 23.08 },
    { label: "Close by month", expr: "30-6", expect: 24 },
    { label: "Start by month", expr: "24-6", expect: 18 },
    { label: "Cash at month 24", expr: "3-24*0.1", expect: 0.6 },
    { label: "Cushion", expr: "4*6/12", expect: 2 },
    { label: "Cash needed", expr: "3+4+1.6+2", expect: 10.6 },
    { label: "Amount to raise", expr: "10.6-0.6", expect: 10 },
    { label: "Slice for 10", expr: "10/(40+10)*100", expect: 20 },
    { label: "Slice for 20", expr: "20/(40+20)*100", expect: 33.33 },
    { label: "Series B price", expr: "80/15.625", expect: 5.12 },
    { label: "Shares for 10 at the Series B price", expr: "10/5.12", expect: 1.95 },
    { label: "Shares for 10 at the Series A price", expr: "10/3.2", expect: 3.125 },
    { label: "Fund: cash back", expr: "6*0+3*1+1*10", expect: 13 },
    { label: "Fund: multiple", expr: "13/10", expect: 1.3 },
    { label: "Needed back", expr: "10*10", expect: 100 },
    { label: "Sale value", expr: "250*2.5", expect: 625 },
    { label: "Slice at the sale", expr: "100/625*100", expect: 16 },
    { label: "Slice today", expr: "16/0.8", expect: 20 },
    { label: "Post-money it can pay", expr: "10/0.2", expect: 50 },
    { label: "Pre-money it can pay", expr: "50-10", expect: 40 },
    { label: "Half revenue: sale value", expr: "125*2.5", expect: 312.5 },
    { label: "Half revenue: slice at the sale", expr: "100/312.5*100", expect: 32 },
    { label: "Half revenue: slice today", expr: "32/0.8", expect: 40 },
    { label: "Half revenue: post-money", expr: "10/0.4", expect: 25 },
    { label: "Half revenue: pre-money", expr: "25-10", expect: 15 },
    { label: "Drug company runway", expr: "60/2.5", expect: 24 },
    { label: "Months to raise after results", expr: "24-18", expect: 6 },
    { label: "Months short if the trial slips", expr: "26-24", expect: 2 },
    { label: "Weighted return", expr: "0.3*5+0.7*0.5", expect: 1.85 },
    { label: "Weighted return at a lower price", expr: "0.3*6+0.7*0.5", expect: 2.15 },
    { label: "Good case part", expr: "0.3*6", expect: 1.8 },
    { label: "Bad case part", expr: "0.7*0.5", expect: 0.35 },
    { label: "Quiz: net burn", expr: "200000-80000", expect: 120000 },
    { label: "Quiz: runway", expr: "2400000/120000", expect: 20 },
    { label: "Quiz: start month", expr: "20-12", expect: 8 },
    { label: "Quiz: gross burn runway", expr: "2400000/200000", expect: 12 },
    { label: "Quiz: forgot the spare cash", expr: "20-6", expect: 14 },
    { label: "Follow-up: two later rounds", expr: "0.8*0.8*100", expect: 64 }
  ]
});

IBP.q({
  id: "vc-safe-notes",
  topic: "vc",
  tier: 2,
  order: 750,
  ask: "How do SAFEs and convertible notes turn into shares?",
  alsoAsked: ["What is a valuation cap?", "SAFE or convertible note: what is the difference?"],
  testing: "Whether you can turn a promise of future shares into an actual share count, and see who is diluted by it.",
  prereq: ["vc-cap-table", "vc-pre-post-money", "vc-option-pool"],
  learn: [
    { type: "p", html: "In a normal round, two sides argue over what the company is worth, settle on a number, and shares change hands that day. That is a <b>priced round</b>. A <b>SAFE</b> and a <b>convertible note</b> skip the argument: the investor hands over cash now and gets shares later, at the next round where somebody does agree a price. To see how, we'll change one thing in SproutCo's story: this time the founders took some money <i>before</i> their seed round." },

    { type: "p", html: "<b>Step 1. The founders need a little money, fast.</b> SproutCo is two people with a recipe. They need C$600,000 for a test kitchen and a first batch. An <b>angel investor</b> (a person putting her own money into very young companies) is willing. But what is SproutCo worth today? Any number would be a guess, and arguing over it would cost weeks and legal fees. So she says: <i>take the cash now, and when a bigger investor puts a price on the company, give me my shares then.</i> That promise is the SAFE. The letters stand for Simple Agreement for Future Equity." },
    { type: "why", title: "Why doesn't the cap table change on the day she pays?", html: "Because she has no shares yet. Before the SAFE, the founders hold 8 million shares and 100% of SproutCo. After it, they still hold 8 million shares and 100%. The company has C$600,000 more cash and the angel has a piece of paper.<br><br>This is what catches founders out. The dilution (everyone's slice shrinking because new shares appear) is already on its way, but the table doesn't show it." },

    { type: "p", html: "<b>Step 2. The seed round arrives and sets a price.</b> The seed investor asks for 2 million shares to be set aside for staff, and both sides agree on C$3 million at a C$12 million pre-money (the value of the company just before the new cash)." },
    { type: "example", title: "The seed price, and what the angel would get at that price", lines: [
      { label: "Shares that exist just before the seed cash: the founders' 8M plus the 2M set aside for staff", math: "8M + 2M", result: "10M" },
      { label: "Price of one share: pre-money ÷ those shares", math: "C$12M ÷ 10M", result: "C$1.20" },
      { label: "Shares the angel's C$600,000 buys at that price", math: "C$0.6M ÷ C$1.20", result: "0.5M" }
    ], note: "Turning her promise into shares is called <b>converting</b>." },
    { type: "p", html: "Would you accept that, if you were the angel? You paid when there was only a recipe. The seed investor paid once there was a product, and you both got the same price. So a SAFE usually promises the early investor a better price than the next one pays. There are two common ways: a <b>discount</b> and a <b>cap</b>." },

    { type: "p", html: "<b>Step 3. The discount.</b> Say the angel and the founders settled on 20%: she wanted more, they wanted less. Whatever the next investor pays per share, she pays 20% less." },
    { type: "example", title: "Converting with a 20% discount", lines: [
      { label: "Her price: the seed price less 20%", math: "C$1.20 × (1 − 20%)", result: "C$0.96" },
      { label: "Her shares", math: "C$0.6M ÷ C$0.96", result: "0.625M" },
      { label: "What those shares are worth at the seed price", math: "0.625M × C$1.20", result: "C$0.75M" },
      { label: "Compared with the cash she put in", math: "0.75 ÷ 0.6", result: "1.25x" }
    ] },
    { type: "why", title: "Why might a discount not be enough for her?", html: "Suppose SproutCo takes off and the seed round is priced at a C$30 million pre-money instead. One share costs 30 ÷ 10 = C$3.00, and with her discount she still pays C$2.40. The better the company does with her money, the fewer shares she gets. She helped make it valuable, then has to pay for that." },

    { type: "p", html: "<b>Step 4. The cap.</b> So she asks for a ceiling instead: <i>however high the seed valuation goes, my money converts as if the company were worth no more than C$6 million.</i> That ceiling is the <b>valuation cap</b>. The C$6 million is bargained like everything else. She wanted it lower, for more shares. The founders wanted it higher." },
    { type: "example", title: "Converting at a C$6M cap", lines: [
      { label: "Her price: the cap ÷ the same 10M shares the seed price uses", math: "C$6M ÷ 10M", result: "C$0.60" },
      { label: "Her shares", math: "C$0.6M ÷ C$0.60", result: "1.0M" },
      { label: "What those shares are worth at the seed price", math: "1.0M × C$1.20", result: "C$1.2M" },
      { label: "Compared with the cash she put in", math: "1.2 ÷ 0.6", result: "2.0x" }
    ], note: "Quick check: the C$12M pre-money is twice the C$6M cap, so she pays half the price." },
    { type: "why", title: "Why do people say a cap is really a price?", html: "The selling point of a SAFE was that nobody argues about value. Yet the two sides have just bargained over C$6 million. They did set a value for her deal, and only put off handing out the shares." },

    { type: "p", html: "<b>Step 5. Which one wins?</b> Most SAFEs carry one or the other. If hers has both, she doesn't add them together. She uses whichever gives the <b>lower price</b>, because a lower price means more shares. Which one is lower depends on how the seed round is priced:" },
    { type: "table", caption: "The angel's price per share at four seed valuations", head: ["Seed pre-money", "20% off the seed price", "C$6M cap", "She uses"], rows: [
      ["C$5M", "C$0.40", "C$0.60", "Discount"],
      ["C$7.5M", "C$0.60", "C$0.60", "Same"],
      ["C$12M", "C$0.96", "C$0.60", "Cap"],
      ["C$30M", "C$2.40", "C$0.60", "Cap"]
    ], note: "Seed price = pre-money ÷ 10M shares. The discount helps when the company has done only fairly well, the cap when it has done very well. A cap is a ceiling, not a floor: with a cap alone and a C$5M pre-money, she'd simply pay the seed price of C$0.50." },

    { type: "p", html: "<b>Step 6. Who gets diluted?</b> Go back to the C$12 million pre-money and give the angel her cap. The seed investor was told that C$3 million at C$12 million pre-money buys 3 ÷ 15 = 20%. Count the shares:" },
    { type: "example", title: "What the seed investor really gets", lines: [
      { label: "Founders and staff pool", math: "8M + 2M", result: "10M" },
      { label: "New shares for the angel, converting at the cap", math: "", result: "1.0M" },
      { label: "New shares for the seed investor", math: "C$3M ÷ C$1.20", result: "2.5M" },
      { label: "All shares after the round", math: "10M + 1.0M + 2.5M", result: "13.5M" },
      { label: "The seed investor's slice", math: "2.5M ÷ 13.5M", result: "18.5%" }
    ] },
    { type: "why", title: "Why is it 18.5% when the headline says 20%?", html: "The 20% assumes the seed investor is the only one getting new shares that day. But the angel's 1 million shares land at the same moment, worth C$1.2 million at the seed price. So the company after the round isn't 12 + 3 = 15. It is 12 + 3 + 1.2 = <span class=\"num\">C$16.2 million</span>, and 3 ÷ 16.2 = <span class=\"num\">18.5%</span>." },
    { type: "p", html: "Seed investors know this, so they fix it in the bargaining: <i>count the angel's shares as if they were already there before my cash.</i> Now the C$12 million has to cover 11 million shares, so one share costs 12 ÷ 11 = C$1.09. Their C$3 million buys 2.75 million shares out of 13.75 million, which is 20% again. The angel still has her 1 million. <b>Another way to get there</b> is to leave the count at 10 million and agree a lower pre-money, C$10.9 million. The price per share comes out the same." },
    { type: "bars", caption: "Who owns SproutCo after the seed round", rows: [
      { label: "No SAFE: 12.5M shares at C$1.20", parts: [{ name: "Founders", value: 64, show: "64%" }, { name: "Pool", value: 16, show: "16%" }, { name: "Seed", value: 20, show: "20%" }] },
      { label: "SAFE shares added on top: 13.5M shares at C$1.20", parts: [{ name: "Founders", value: 59.3, show: "59.3%" }, { name: "Pool", value: 14.8, show: "14.8%" }, { name: "Seed", value: 18.5, show: "18.5%" }, { name: "Angel", value: 7.4, show: "7.4%" }] },
      { label: "SAFE shares counted first: 13.75M shares at C$1.09", parts: [{ name: "Founders", value: 58.2, show: "58.2%" }, { name: "Pool", value: 14.5, show: "14.5%" }, { name: "Seed", value: 20, show: "20%" }, { name: "Angel", value: 7.3, show: "7.3%" }] }
    ], note: "In the middle row everyone makes room for the angel. In the last row the seed investor doesn't, so the founders and the pool do." },
    { type: "p", html: "<b>One clause to watch.</b> Seed shares usually carry a <b>liquidation preference</b>: if the company is sold cheaply, their holders get their money back before the founders get anything. If the contract words it as C$1.20 back per share, the angel's 1 million shares could claim C$1.2 million, though she paid only C$600,000. The usual fix is to give her a separate class with the same rights but a preference of C$0.60 a share, the price she really paid." },

    { type: "p", html: "<b>Step 7. The convertible note.</b> It converts the same way, with a cap, a discount or both. The difference is what it is until then: <b>real debt</b>, a loan that expects to be repaid in shares." },
    { type: "table", caption: "Until they convert", head: ["", "SAFE", "Convertible note"], rows: [
      ["Interest", "None", "Yes, usually added to what converts"],
      ["Due date", "None: the holder waits", "Yes: the holder can ask for the cash back"],
      ["If the company fails", "Behind everyone the company owes money to", "A lender's claim, ahead of all shareholders"]
    ], note: "The standard SAFE form ranks its holder beside the preferred shares and ahead of common. When a very young company shuts, there is usually nothing left by then." },
    { type: "p", html: "Put numbers on the interest. Say the angel had lent the same C$600,000 on a note at 10% (given), and the seed round came one year later. She is owed 600,000 + 60,000 = C$660,000. At the C$0.60 cap price that converts into 1.1 million shares, not 1 million. And if no round comes by the due date, SproutCo owes cash it doesn't have, so she can push for better terms." },
    { type: "why", title: "Why do many venture investors dislike these?", html: "One small SAFE is easy to follow. With five of them, signed on different terms, nobody knows who owns what until the priced round. So keep it to a limited amount on one set of terms, and before signing, build the cap table at three or four possible pre-money values so everyone sees what they'd end up with." },
    { type: "quiz", q: ["A SAFE for C$400,000 has a 20% discount and a C$5 million cap.", "The next round is priced at a C$10 million pre-money, on 10 million shares.", "How many shares does the SAFE holder get?"], options: ["0.4 million", "0.5 million", "0.8 million", "1.0 million"], a: 2, why: "The new price is 10 ÷ 10 = C$1.00. The discount gives C$0.80 and the cap gives 5 ÷ 10 = C$0.50. The holder uses the lower one: 0.4 ÷ 0.50 = 0.8 million shares. (0.4 million ignores both terms. 0.5 million uses the discount, which is the worse of the two. 1.0 million takes the discount off the cap price, but you use one or the other, never both.)" }
  ],
  skeleton: [
    "Cash now, shares later: both convert at the next priced round, so nobody owns new shares on signing day.",
    "Discount: a set percentage off the new price. Cap: a ceiling on the valuation used to convert.",
    "The holder uses whichever gives the lower price, so the most shares.",
    "Everyone else is diluted. The new investor's headline percentage is wrong unless the converting shares are counted first.",
    "A note is real debt: interest, a due date and a lender's claim. A SAFE has none of those."
  ],
  say: [
    "Both let a young company take cash now without agreeing on a price. The investor gets shares later, when the next round sets one, usually at a better price for coming in early.",
    "That's a discount or a cap. Say the round is priced at $1.20 a share, a $12 million pre-money on 10 million shares. A 20% discount means paying 96 cents. A $6 million cap means converting as if the company were worth only 6 million: 60 cents. With both, the holder takes the lower price.",
    "The catch is dilution. Those shares land at the same moment as the new investor's, so a headline 20% can turn out to be 18 or 19, unless they're counted in the pre-money first.",
    "A convertible note converts the same way, but until then it's real debt, with interest, a due date and a lender's claim if the company fails."
  ],
  followUps: [
    { ask: "What is the difference between a pre-money and a post-money cap?", say: "It's which shares you divide the cap by. With a pre-money cap you leave the SAFE's own shares out. With a post-money cap, the common standard form since 2018, you count them in, so the slice is simply the cash over the cap: $600,000 on a $6 million cap is 10% just before the new money. That's clearer for the investor and a bit more dilution for the founders." },
    { ask: "What happens to a SAFE if the company is sold before any priced round?", say: "It depends on the document. Under the standard form the holder gets the larger of their money back, or what they'd get if they'd converted at the cap. Lenders and other creditors are paid first." },
    { ask: "Why would a founder choose a SAFE over a note?", say: "No interest building up and no due date, so nobody can demand repayment if the next round is slow. An investor who wants more protection prefers the note for exactly those reasons." }
  ],
  traps: [
    "Applying the discount and the cap together. The holder uses whichever gives the lower price.",
    "Saying the SAFE holder owns part of the company from the day they pay. They own a promise until the priced round.",
    "Quoting cash ÷ (pre-money + cash) as the new investor's slice without asking what else converts that day."
  ],
  terms: [
    { term: "SAFE", def: "Simple Agreement for Future Equity: an investor pays cash now and gets shares when the next round sets a price. It isn't a loan: no interest and no due date." },
    { term: "Convertible note", def: "A loan to a young company that is meant to turn into shares at the next priced round. Until then it's real debt, with interest, a due date and a lender's claim." },
    { term: "Valuation cap", def: "The highest company value at which a SAFE or note converts. The higher the next round is priced above it, the bigger the holder's saving." },
    { term: "Conversion discount", def: "A percentage off the next round's share price, given to a SAFE or note holder for having invested earlier." },
    { term: "Priced round", def: "A round where both sides agree what the company is worth and shares are issued at that price on the day." },
    { term: "Angel investor", def: "A person who puts their own money into very young companies, usually before any fund will." }
  ],
  checks: [
    { label: "Shares before the seed cash", expr: "8+2", expect: 10 },
    { label: "Seed price", expr: "12/10", expect: 1.2 },
    { label: "Shares at the full seed price", expr: "0.6/1.2", expect: 0.5 },
    { label: "Discount price", expr: "1.2*(1-0.2)", expect: 0.96 },
    { label: "Discount shares", expr: "0.6/0.96", expect: 0.625, tol: 0.0005 },
    { label: "Discount shares' worth", expr: "0.625*1.2", expect: 0.75 },
    { label: "Discount multiple", expr: "0.75/0.6", expect: 1.25 },
    { label: "Price at a 30M pre-money", expr: "30/10", expect: 3 },
    { label: "Discount price at a 30M pre-money", expr: "30/10*0.8", expect: 2.4 },
    { label: "Cap price", expr: "6/10", expect: 0.6 },
    { label: "Cap shares", expr: "0.6/0.6", expect: 1 },
    { label: "Cap shares' worth", expr: "1*1.2", expect: 1.2 },
    { label: "Cap multiple", expr: "1.2/0.6", expect: 2 },
    { label: "Pre-money over cap", expr: "12/6", expect: 2 },
    { label: "Seed price at a 5M pre-money", expr: "5/10", expect: 0.5 },
    { label: "Discount price at a 5M pre-money", expr: "5/10*0.8", expect: 0.4 },
    { label: "Discount price at a 7.5M pre-money", expr: "7.5/10*0.8", expect: 0.6 },
    { label: "Headline slice", expr: "3/15*100", expect: 20 },
    { label: "Seed new shares", expr: "3/1.2", expect: 2.5 },
    { label: "All shares, SAFE on top", expr: "10+1+2.5", expect: 13.5 },
    { label: "Seed slice, SAFE on top", expr: "2.5/13.5*100", expect: 18.52 },
    { label: "Founders, SAFE on top", expr: "8/13.5*100", expect: 59.26 },
    { label: "Pool, SAFE on top", expr: "2/13.5*100", expect: 14.81 },
    { label: "Angel, SAFE on top", expr: "1/13.5*100", expect: 7.41 },
    { label: "Real post-money", expr: "13.5*1.2", expect: 16.2 },
    { label: "Real post-money in parts", expr: "12+3+1.2", expect: 16.2 },
    { label: "Seed slice from dollars", expr: "3/16.2*100", expect: 18.52 },
    { label: "Price with SAFE shares counted first", expr: "12/11", expect: 1.09 },
    { label: "Seed shares, SAFE counted first", expr: "3/(12/11)", expect: 2.75 },
    { label: "All shares, SAFE counted first", expr: "11+2.75", expect: 13.75 },
    { label: "Seed slice, SAFE counted first", expr: "2.75/13.75*100", expect: 20 },
    { label: "Equivalent lower pre-money", expr: "10*12/11", expect: 10.91 },
    { label: "Founders, SAFE counted first", expr: "8/13.75*100", expect: 58.18 },
    { label: "Pool, SAFE counted first", expr: "2/13.75*100", expect: 14.55 },
    { label: "Angel, SAFE counted first", expr: "1/13.75*100", expect: 7.27 },
    { label: "No SAFE: founders", expr: "8/12.5*100", expect: 64 },
    { label: "No SAFE: pool", expr: "2/12.5*100", expect: 16 },
    { label: "Preference if written per share", expr: "1*1.2", expect: 1.2 },
    { label: "Note interest", expr: "600000*0.10", expect: 60000 },
    { label: "Note plus interest", expr: "600000*1.10", expect: 660000 },
    { label: "Note shares", expr: "0.66/0.6", expect: 1.1 },
    { label: "Quiz: price", expr: "10/10", expect: 1 },
    { label: "Quiz: discount price", expr: "1*0.8", expect: 0.8 },
    { label: "Quiz: cap price", expr: "5/10", expect: 0.5 },
    { label: "Quiz: right answer", expr: "0.4/0.5", expect: 0.8 },
    { label: "Quiz: discount answer", expr: "0.4/0.8", expect: 0.5 },
    { label: "Quiz: both stacked", expr: "0.4/(0.5*0.8)", expect: 1 },
    { label: "Follow-up: post-money cap slice", expr: "0.6/6*100", expect: 10 }
  ]
});

IBP.q({
  id: "vc-walk-financing",
  topic: "vc",
  tier: 2,
  order: 780,
  ask: "Walk me through a financing you worked on.",
  alsoAsked: ["Tell me about a deal on your resume.", "What did you do on that deal?"],
  testing: "Whether you understand why a deal happened and what its terms did to price and ownership, and can say plainly what your part was.",
  prereq: ["vc-cap-table", "vc-liquidation-preference", "vc-down-round", "vc-runway"],
  learn: [
    { type: "p", html: "If a financing is on your resume, this question is coming, and it matters more than most technical ones. The interviewer is asking two things: <i>do you understand how a deal gets done, and did you help move it along?</i> They'll never know your deal as well as you do, so the questions stay fairly high-level. You don't need to memorize hundreds of figures. You need to know why the company raised the money, what the main terms did, and what you did." },
    { type: "p", html: "You start with an advantage and a gap. You already know the clauses. But show a lawyer a liquidation preference (who is paid first if the company is sold cheaply) and they think of the drafting. A banker thinks: <i>at what sale price does it change who gets the money?</i> This lesson turns the terms you know into the questions a banker asks about them. The example is SproutCo's Series A. SproutCo is invented, so use it for the shape and never as your own deal." },

    { type: "table", caption: "Two minutes, five parts", head: ["Part", "Time", "What to say"], rows: [
      ["1. The company", "15 seconds", "What it does, where, how big"],
      ["2. Why it raised", "20 seconds", "What the money was for, and why then"],
      ["3. The terms", "40 seconds", "Price, security, protections, what changed for the owners"],
      ["4. Your part", "30 seconds", "One thing you did, and what it changed"],
      ["5. The ending", "15 seconds", "Closed, still open or fell through, and your honest view"]
    ], note: "That is 250 to 300 words out loud. Write an outline of about 150 words, not a script." },

    { type: "p", html: "<b>Parts 1 and 2. The company and its reason.</b> SproutCo sells food products through its website and grocery stores. It has customers and some revenue. It needed C$10 million to pay for two years of growth and reach the point where a bigger investor would pay a higher price. Always give the reason before the terms, because the terms only make sense once we know what each side wanted." },
    { type: "p", html: "<b>Part 3. The terms, as a banker hears them.</b> Start with the price, because everything else hangs on it." },
    { type: "example", title: "Price and size", lines: [
      { label: "Agreed by the two sides: cash in, and the slice it buys", math: "", result: "C$10M for 20%" },
      { label: "Post-money: what that makes the whole company worth, new cash included", math: "10 ÷ 20%", result: "C$50M" },
      { label: "Pre-money: the company just before the cash", math: "50 − 10", result: "C$40M" },
      { label: "Price per share: pre-money ÷ the 12.5M shares that already existed, staff option pool included", math: "C$40M ÷ 12.5M", result: "C$3.20" },
      { label: "Compared with the C$1.20 the seed investor paid in the round before", math: "3.20 ÷ 1.20", result: "2.7x" }
    ], note: "The banker's question: is that a high price, and compared with what? Always say \"pre-money\" or \"post-money\". \"A C$40 million valuation\" on its own could mean either." },
    { type: "p", html: "<b>Security: what was sold.</b> Convertible preferred shares: shares with extra rights that can be swapped for common, the plain kind the founders hold. The banker's question: <i>what does this investor have that the founders don't?</i> The next four terms are the answer." },
    { type: "p", html: "<b>Liquidation preference.</b> In a cheap sale, Series A gets its C$10 million back before the founders and staff get anything (that is what 1x means). The banker's question: <i>at what sale price does it stop mattering?</i> Once 20% of the price is worth more than C$10 million, Series A would rather convert and take its slice: 10 ÷ 20% = <span class=\"num\">C$50 million</span>, if the others convert too. Below that, the clause decides who gets what." },
    { type: "p", html: "<b>Anti-dilution.</b> If SproutCo later sells shares for less than C$3.20, Series A's shares convert into more common shares, for free. The banker's question: <i>what would that cost the founders?</i> Suppose the next round raises C$8 million at half the price, C$1.60. With the usual version (weighted average) the founders end up with 38.0%. With the harshest one (full ratchet) they end up with 33.7%. The down round lesson works out both." },
    { type: "p", html: "<b>Pro rata right.</b> Series A may buy enough of the next round to keep its slice at 20%. It doesn't have to. The banker's question: <i>how much cash would that take?</i> If the next round is C$20 million, it's 20% × 20 = <span class=\"num\">C$4 million</span>. It also means only C$16 million of that round is left for new investors." },
    { type: "p", html: "<b>Board seat and vetoes.</b> Say Series A gets one of five board seats, and SproutCo needs its consent to sell the company, issue shares that rank ahead of it, or borrow above a set amount. The banker's question: <i>whose signature will the next deal need?</i> A bank hired to sell SproutCo would ask that in the first week." },
    { type: "p", html: "<b>Use of proceeds.</b> This is simply what the cash is for: here two years of operating losses, equipment and stock, and a cushion. The banker's question: <i>does it get the company to its next milestone, or will it be back asking for more before then?</i>" },
    { type: "bars", caption: "What changed for the existing owners", rows: [
      { label: "Before Series A: 12.5M shares", parts: [{ name: "Founders", value: 64, show: "64%" }, { name: "Pool", value: 16, show: "16%" }, { name: "Seed", value: 20, show: "20%" }] },
      { label: "After Series A: 15.625M shares", parts: [{ name: "Founders", value: 51.2, show: "51.2%" }, { name: "Pool", value: 12.8, show: "12.8%" }, { name: "Seed", value: 16, show: "16%" }, { name: "Series A", value: 20, show: "20%" }] }
    ], note: "Everyone keeps 80% of the slice they had. The founders' stake is worth the same just before and just after: 64% × 40 and 51.2% × 50 are both C$25.6M." },

    { type: "p", html: "<b>Part 4. Your part.</b> This is the part they remember. \"I drafted the agreements\" is true and useful, but every lawyer on every deal can say it. So ask yourself: <i>what would have gone differently if I hadn't been there?</i> Perhaps you found a mistake, settled a point that was holding up the deal, or got a term changed. It doesn't have to be a number. A term that made one side comfortable enough to sign counts." },
    { type: "p", html: "In our invented example: <i>The investor's first draft asked for a full ratchet. I was on the company's legal team. I put both versions into the cap table to show what each would do to the founders if the next round came in at half the price: 33.7% against 38.0%. The investor agreed to weighted average.</i> Notice the shape: what was on the table, what I did, what changed." },
    { type: "why", title: "Why not make your part sound bigger?", html: "Some interview advice says to talk as if you ran the whole deal, or to describe an early pitch as if it were a real transaction. Don't. The follow-up questions land exactly where you stretched, and they come from someone who does this for a living. Once one claim falls apart, they doubt the rest. A small part you can explain in depth beats a big one you can't." },
    { type: "table", caption: "Saying it straight", head: ["What happened", "Say", "Don't say"], rows: [
      ["You handled one agreement", "\"I handled the investors' rights agreement\"", "\"I ran the deal\""],
      ["You never saw the valuation work", "\"The price was set before I joined. I've worked through the math since\"", "\"I valued the company\""],
      ["It fell through", "\"It didn't close. The two sides couldn't agree on price\"", "\"It's still ongoing\""],
      ["It never got past a first pitch", "\"We prepared it and it never launched\"", "\"We were in talks with investors\""]
    ], note: "Working through the numbers afterwards is a very good idea. Just say that's when you did it." },
    { type: "why", title: "Why leave the client's name out?", html: "Because a lawyer's duty of confidentiality outlives the job. The law society rules in Canada generally cover everything learned about a client's business, even facts other people know, and say you generally shouldn't disclose that you were retained on a matter. Check the code in your own province.<br><br>So describe it without naming it: \"a consumer products start-up raising about C$10 million\". Round the figures, then ask whether someone could still guess the company. If they could, blur it more. If the deal was announced publicly, stick to the announced facts, and check with your firm before you link yourself to it." },
    { type: "p", html: "<b>Part 5. The ending, and your view.</b> Say where it stands, then give one opinion with a reason. For SproutCo: <i>it closed. I think the price was full for a company with little revenue, and only fair if the two-year plan holds. If it doesn't, the weighted average clause at least leaves the founders enough to keep going.</i>" },
    { type: "p", html: "<b>Getting ready.</b> Prepare two deals, and choose them by how much you did rather than how famous the company is. Refresh the facts, write the outline, list the follow-ups you'd expect, and practise out loud until it lands between one and two minutes. If you're asked for a number you don't remember, say so and offer to follow up with it if you're allowed to share it." },
    { type: "quiz", q: ["You were on the legal team. The interviewer asks: \"What did you do on the valuation?\"", "You did nothing on it. What is the best answer?"], options: [
      "\"I helped the team with the valuation.\"",
      "\"I wasn't part of it. The two sides had agreed the price. What I can explain is how it became a price per share, and what the terms did to each owner.\"",
      "\"I can't discuss that. It's confidential.\"",
      "\"I was only the lawyer, so I don't really know the numbers.\""
    ], a: 1, why: "It's honest about your part and moves to something you can explain in depth. \"I helped\" invites a follow-up you can't answer. Hiding behind confidentiality isn't true here: you can say what you did without giving anyone's figures. \"Only the lawyer\" is honest but throws away what you do know." }
  ],
  skeleton: [
    "The company, in one line, with no client name.",
    "Why it needed the money, and why then.",
    "Terms as a banker hears them: price, security, protections, control, what changed for the owners.",
    "My part: what was on the table, what I did, what changed.",
    "Where it ended, and one honest view with a reason."
  ],
  say: [
    "(Model answer using an invented deal. Replace every part with your own.) I was on the company's legal team for a Series A by a consumer food start-up. It had early revenue and needed about two years of cash to get into more stores.",
    "It raised 10 million at a 40 million pre-money, so the investor got 20%, in convertible preferred shares with a 1x preference, a board seat and pro rata rights. The founders went from 64% to about 51%.",
    "My part was the investor rights. The first draft asked for a full ratchet. I showed on the cap table what that would do to the founders if the next round came at half the price, and the investor agreed to a weighted average.",
    "It closed. I wasn't involved in setting the price. My view is that it was full, but fair if the growth plan holds."
  ],
  followUps: [
    { ask: "What would you have done differently?", say: "Pick one real thing. In the invented example: I'd have built the cap table on day one. We argued about the anti-dilution wording for a week, and it was settled in an hour once both sides could see the percentages." },
    { ask: "Who was the client?", say: "I can't name them, but I can describe the company and the deal in general terms, and I'm happy to go into detail on the structure and on what I did." },
    { ask: "As a lawyer, how would you add value on the financing side?", say: "I already know what the terms say and where negotiations get stuck. What I've been adding is the numbers: what each term does to price, ownership and who gets paid. That's why I built the math for the deals I worked on." }
  ],
  traps: [
    "Listing the documents you drafted. Say what the terms did and what you changed.",
    "Claiming work you didn't do, or calling a dead deal \"ongoing\". The next question will find it.",
    "Naming a client, or giving so many details that the interviewer can guess who it was."
  ],
  terms: [
    { term: "Pro rata right", def: "An investor's right, not a duty, to buy enough of the next round to keep the same slice of the company." },
    { term: "Veto (protective provision)", def: "A decision the company can't take without a certain investor's consent, such as selling the company or issuing shares that rank ahead." },
    { term: "Use of proceeds", def: "What the money raised will be spent on." },
    { term: "Convertible preferred shares", def: "Shares with extra rights, such as being paid first in a cheap sale, that can be swapped for common shares." }
  ],
  checks: [
    { label: "Seconds in total", expr: "15+20+40+30+15", expect: 120 },
    { label: "Post-money", expr: "10/0.2", expect: 50 },
    { label: "Pre-money", expr: "50-10", expect: 40 },
    { label: "Price per share", expr: "40/12.5", expect: 3.2 },
    { label: "Step up from the seed price", expr: "3.2/1.2", expect: 2.67 },
    { label: "Sale price where the preference stops mattering", expr: "10/0.2", expect: 50 },
    { label: "Lower round: half the price", expr: "3.2/2", expect: 1.6 },
    { label: "Founders, weighted average", expr: "8/(17.5+10/(58/20.625))*100", expect: 37.99 },
    { label: "Founders, full ratchet", expr: "8/23.75*100", expect: 33.68 },
    { label: "Cost of the pro rata right", expr: "0.2*20", expect: 4 },
    { label: "Left for new investors", expr: "20-4", expect: 16 },
    { label: "Shares after Series A", expr: "12.5+10/3.2", expect: 15.625 },
    { label: "Founders before", expr: "8/12.5*100", expect: 64 },
    { label: "Pool before", expr: "2/12.5*100", expect: 16 },
    { label: "Seed before", expr: "2.5/12.5*100", expect: 20 },
    { label: "Founders after", expr: "8/15.625*100", expect: 51.2 },
    { label: "Pool after", expr: "2/15.625*100", expect: 12.8 },
    { label: "Seed after", expr: "2.5/15.625*100", expect: 16 },
    { label: "Series A after", expr: "3.125/15.625*100", expect: 20 },
    { label: "Founders' dollars before", expr: "0.64*40", expect: 25.6 },
    { label: "Founders' dollars after", expr: "0.512*50", expect: 25.6 }
  ]
});
// FILE-COMPLETE
