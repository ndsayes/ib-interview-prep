// Topic definitions: the eight sections every question belongs to.
// Each topic has an id (used in question ids and the `topic` field), a display title, a short label for
// filter chips, the range of `order` numbers its questions use (so the learning path stays in sequence),
// and one line saying what the section covers.
// The order of the calls is the order topics appear in filters and lists, so Foundations comes first.
// This file is loaded in the browser after app.js and under Node by test.js, so it only calls IBP.topic().

// Foundations (docs/FOUNDATIONS.md): ideas the interview questions assume, not interview questions. Its
// lessons are tier 0 and only tier 0, and they never appear in Mock.
IBP.topic({
  id: "fnd",
  title: "Foundations",
  short: "Foundations",
  range: [0, 99],
  blurb: "The ideas the questions take for granted: what a company is, why the two sides balance, profit versus cash."
});

IBP.topic({
  id: "acct",
  title: "Accounting",
  short: "Accounting",
  range: [100, 199],
  blurb: "The three statements, how they link, and how one event moves through all of them."
});

IBP.topic({
  id: "ev",
  title: "Enterprise value",
  short: "EV",
  range: [200, 299],
  blurb: "What a whole business is worth versus what the shareholders own, and the bridge between them."
});

IBP.topic({
  id: "val",
  title: "Valuation methods",
  short: "Valuation",
  range: [300, 399],
  blurb: "Comparable companies, precedent deals and the discounted cash flow, and when each fits."
});

IBP.topic({
  id: "dcf",
  title: "Discounted cash flow",
  short: "DCF",
  range: [400, 499],
  blurb: "From revenue to free cash flow, the discount rate, the terminal value and a share price."
});

IBP.topic({
  id: "ma",
  title: "Mergers and acquisitions",
  short: "M&A",
  range: [500, 599],
  blurb: "Why companies buy each other, how a deal is paid for, and what it does to earnings."
});

IBP.topic({
  id: "cm",
  title: "Capital markets",
  short: "Cap markets",
  range: [600, 699],
  blurb: "How smaller companies raise money: placements, units and warrants, debt, and going public."
});

IBP.topic({
  id: "vc",
  title: "Venture rounds and cap tables",
  short: "Venture",
  range: [700, 799],
  blurb: "Who owns a young company, what each new round does to them, and who gets paid when it is sold."
});
// FILE-COMPLETE
