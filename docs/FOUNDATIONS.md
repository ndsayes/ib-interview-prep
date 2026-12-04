# Foundations section: build spec

An addition to `docs/SPEC.md`. Where the two differ for Foundations lessons, this file wins. This
repository is public: no real company, bank, dealer, person or deal names, and nothing about any real
candidate, employer or interviewer. Regulators, exchanges, standard-setters and accounting standards may
be named.

## 1. What it is and why

A first section, placed before "Walk me through the three financial statements". The interview lessons
assume a layer of ideas they never build: what a company is, a level versus a flow, why the two sides of
a balance sheet are equal, when a sale or a cost "counts", what depreciation is, how profit differs from
cash. Foundations builds that layer so the logic of accounting feels inevitable rather than memorized.

Foundations lessons are ideas, not interview questions. They have their own section in Learn, appear in
Drill (as their own tier and topic), and never appear in Mock.

## 2. The five moves (every lesson, in this order)

1. **A plain question** (`ask`): the question a newcomer would actually ask, in everyday words.
2. **A prediction** (first `learn` block, type `predict`): he commits to an answer before being taught.
   One option is the common wrong idea, stated the way a newcomer would think it.
3. **The correction** (a `why` block right after): what is true, and why the wrong idea is tempting
   (usually the everyday meaning of a word). Name the everyday meaning, then the technical one.
4. **A small worked example** (`p`, `steps`, `example`, `table`): at most three or four new interacting
   ideas in the whole lesson; numbers that can be done in the head.
5. **A problem he answers himself** (type `try`, the last `learn` block; lesson 7 also has a `sort`
   block): a new situation, not a repeat of the example. He must produce the reasoning ("which two things
   changed, and why are the two sides still equal?"). The lesson ends with `say`: the idea in one breath.

**Fast path.** If he picks the right option in the prediction, the page offers to jump straight to the
`try` problem. So the prediction's right option must be reachable only by real understanding: write the
options as reasons, not as bare answers.

## 3. Schema

Same `IBP.q({...})` record as `docs/SPEC.md` section 3, with these differences:

| field | Foundations rule |
|---|---|
| `id` | starts with `fnd-` |
| `topic` | `"fnd"` |
| `tier` | `0` |
| `order` | 0 to 99, as assigned in section 5 |
| `title` | the lesson's short title, exactly as in section 5 (shown in lists and as the page heading, with `ask` beneath it; other lessons refer to it by this title) |
| `ask` | the plain question |
| `testing` | one sentence: why this idea has to come first (the page labels it "Why this comes first") |
| `learn` | first block `predict`; last block `try`; in between any of `why`, `p`, `steps`, `example`, `table`, `quiz`, `sort`, `tool` |
| `skeleton` | 2 to 4 beats |
| `say` | the idea in one breath: 25 to 80 words in total |
| `followUps` | 0 to 2 (optional) |
| `traps` | 1 to 3: the everyday meanings and wrong pictures this lesson replaces, each with the correction |
| `terms` | every new word of the lesson, each defined by what it is and what question it answers |
| `unlocks` | array of existing lesson ids this idea is needed for (the page links to them) |
| `checks` | every computed number on the page, as in the main spec |

New block types:

```js
// The prediction. Exactly one option has right: true. `because` is shown after he chooses:
// for a wrong option, why it is tempting and why it is wrong; for the right one, the reason it is right.
{ type: "predict",
  q: "The owner puts C$100 of her own money into her company's bank account. Whose money is it now?",
  options: [
    { text: "Still hers; the company is just her business", right: false, because: "…" },
    { text: "The company's; she now holds a claim on the company instead", right: true, because: "…" },
    { text: "The bank's, until she withdraws it", right: false, because: "…" }
  ] }

// The problem he answers himself. He thinks or says it out loud, then reveals the answer.
{ type: "try",
  prompt: "The company repays C$10 of its loan. Which two things change, and are the two sides still equal?",
  hint: "optional one-line nudge",
  answer: "Cash falls by 10 and the loan falls by 10. …" }

// Mixed sorting practice. Items are shown one at a time in shuffled order; he picks a bin; the `why` is
// shown at once. Items from different ideas must be mixed (that is the point: telling them apart).
{ type: "sort",
  title: "Which is it?",
  intro: "one line",
  bins: [ { id: "asset", label: "Asset" }, { id: "expense", label: "Expense" } ],
  items: [ { text: "Bikes on the shelf, not yet sold", bin: "asset", why: "…" } ] }
```

Allowed inline HTML is unchanged (`<b> <i> <em> <strong> <br> <code> <sup> <sub>` and
`<span class="num">`). Write a literal less-than sign as `&lt;`.

## 4. Writing rules (in addition to SPEC section 4)

1. **Everyday meaning first.** For each core word (asset, liability, equity, revenue, income, expense,
   cost, payment, profit, cash, depreciation, value, credit), say what the word means in ordinary speech,
   then what it means in accounts, and that the two differ. This is the main source of beginner error.
2. **Three or four new interacting ideas per lesson**, no more. If a lesson needs a word it does not
   build, it must have been built in an earlier Foundations lesson (list those in `prereq`).
3. **Definitions follow the standard-setters.** Asset, liability, equity, income and expenses are
   defined in plain words that stay faithful to the IASB Conceptual Framework (2018): an asset is a
   present economic resource the company controls as a result of past events; a liability is a present
   obligation to transfer an economic resource as a result of past events; equity is assets minus
   liabilities; income and expenses are increases and decreases in assets or liabilities that change
   equity, other than dealings with owners. Do not simplify a definition into something false.
4. **Viewpoint.** Always the company's. Say so when it matters.
5. **Names.** Use "balance sheet", "income statement" and "cash flow statement", and give the IFRS
   names once where each first appears ("statement of financial position", "statement of profit or
   loss", "statement of cash flows"). Where two words mean the same thing in the app, say so once:
   recognized = recorded = booked = "counts"; profit = net income (the last rung); cost of goods sold =
   cost of sales; long-lived = non-current = long-term; shareholders = owners.
6. **No bookkeeping mechanics.** No journals, ledgers, T-accounts, or debit and credit, except in the
   final translation-key page.
7. **Do not rebuild what the interview lessons already build well.** In particular do not re-run the
   tiny business of `acct-three-statements` (owners put in 60, borrow 50, buy a machine for 40, a credit
   sale); point forward to it. Foundations uses BikeCo (section 6).
8. **Honest edges.** Where the simple statement has exceptions that matter later (some assets are
   carried at current value, not cost; some leases; goodwill), say "mostly" and point forward in one
   clause. Do not explain the exception.
9. Tone and length: short paragraphs, plain words, no filler. A lesson teaches in roughly 250 to 450
   words plus its example and problem.

## 5. The lessons (ids, order, file)

`content/01-foundations-a.js` (the two lists)
- `fnd-company` 5: The company is its own person, funded two ways.
- `fnd-level-flow` 10: A level on a date, a flow over a period.
- `fnd-two-lists` 15: What the company has, and who has a claim on it.
- `fnd-two-moves` 20: Every event moves two things.
- `fnd-goods-suppliers` 25: Goods on the shelf, bills not yet paid.

`content/02-foundations-b.js` (counting a period)
- `fnd-sale` 30: A sale: the business itself changes the owners' claim.
- `fnd-timing` 35: Earned versus collected, used up versus paid. (Includes the `sort` set.)
- `fnd-lasting` 40: Things that last: depreciation and the cost basis.
- `fnd-ladder` 45: The profit ladder: what is left at each rung.
- `fnd-where-profit-went` 50: Where did the profit go?

`content/03-foundations-c.js` (value, numbers, and the check)
- `fnd-book-market-value` 55: Cost, price and value.
- `fnd-risk-return` 60: Risk, time and the return investors demand.
- `fnd-number-check` 65: Finance arithmetic check.
- `fnd-debit-credit` 70: Translation key: debit and credit.
- `fnd-morning-check` 75: The morning-after check. (Three unseen problems, answered out loud.)

The ideas each lesson introduces, the wrong picture it replaces and the interview lessons it unlocks are
fixed in the planning table the writers are given; a writer may not move an idea to another lesson.

## 6. The example company: BikeCo

A fictional small company that sells and services bicycles. One first year, the same in every lesson of
files a and b, so the numbers become familiar. Amounts in C$ thousands; say "C$100" and treat the
thousands as understood after the first mention. Tax rate 25%.

Events of the year, in order:

| # | Event | Effect |
|---|---|---|
| 1 | Owners buy new shares for 100 | cash +100; share capital +100 |
| 2 | Bank lends 40 at 10% a year | cash +40; loan +40 |
| 3 | Workshop equipment bought for 40 cash, useful life 4 years | cash −40; equipment +40 |
| 4 | Bikes bought from the supplier on credit for 80 | inventory +80; payable +80 |
| 5 | Supplier paid 60 | cash −60; payable −60 |
| 6 | Bikes that cost 20 sold for 40 cash | cash +40; inventory −20; profit +20 |
| 7 | Bikes that cost 30 sold for 60 on credit; 50 collected by year-end | receivable +10; cash +50; inventory −30; profit +30 |
| 8 | A customer pays 12 in advance for next year's service plan | cash +12; deferred revenue +12 |
| 9 | Wages and rent paid, 18 | cash −18; profit −18 |
| 10 | Electricity used, 2, not yet paid | accrued bill +2; profit −2 |
| 11 | Equipment used for a year: depreciation 40 ÷ 4 = 10 | equipment −10; profit −10 |
| 12 | Interest paid, 40 × 10% = 4 | cash −4; profit −4 |
| 13 | Tax paid, 25% of 16 = 4 | cash −4; profit −4 |
| 14 | Dividend paid to owners, 5 | cash −5; retained earnings −5 |
| 15 | 10 of the loan repaid | cash −10; loan −10 |

Year-end results (use exactly):

- Income statement: revenue 100; cost of goods sold 50; gross profit 50; running costs (wages, rent,
  electricity) 20; depreciation 10; operating profit 20; interest 4; profit before tax 16; tax 4; net
  income 12.
- Balance sheet at year-end: cash 101; receivable 10; inventory 30; equipment 30; total assets 171.
  Payable 20; accrued bill 2; deferred revenue 12; loan 30; total liabilities 64. Share capital 100;
  retained earnings 7 (12 of profit less 5 of dividend); total equity 107. 64 + 107 = 171.
- Cash for the year: from running the business 16 (net income 12, plus depreciation 10, less the rise in
  receivables 10, less the rise in inventory 30, plus the rise in payables 20, plus the accrued bill 2,
  plus deferred revenue 12); on long-lived assets −40; from lenders and owners +125 (shares 100, loan 40,
  repayment −10, dividend −5); total +101.

A lesson uses only the events it needs and may show the balance sheet after any event; file a works
with events 1 to 5 (and 14 and 15 where an idea needs them), file b with the whole year. File c uses
Northfield Co. from `docs/SPEC.md` section 5 (book equity 82, market value of equity 300, and so on) so
the value ideas connect to the interview lessons.

## 7. App behaviour (for the shell)

- A `fnd` topic ("Foundations", order range 0 to 99) and a tier 0 ("Foundations") that sorts before
  Tier 1 everywhere. Learn shows Foundations as its own section at the top. Home shows its progress and
  "Next up" follows the path order, so an unfinished Foundations lesson comes before Tier 1.
- Drill includes tier 0 cards and can be filtered to Foundations alone (tier filter and topic filter).
  A Foundations card shows the `ask`, then the `skeleton`, then the `say`.
- Mock never draws tier 0 questions.
- The `predict` block is answered before the rest of the page is revealed; the choice is saved. After a
  right choice the page offers "Skip to the problem" (the `try` block); the middle stays available.
- `try` reveals its answer on tap (after an optional hint); `sort` shows one item at a time in shuffled
  order with immediate feedback and a running score; all state is saved like every other block.
- `unlocks` renders as "Where this shows up" links to the listed lessons.
- A tier 0 lesson has a `title`: lists (Learn, Home, Drill filters, Terms links, prereq and unlocks links)
  show the title; the page shows the title as its heading with the `ask` beneath it; a Drill card shows
  the title as a small label above the `ask`.
- `test.js` validates all of the above (tier 0 only with topic `fnd`; first block `predict` with exactly
  one right option; last block `try`; a non-empty `title`; `say` of 25 to 80 words; `unlocks` ids exist; `sort` items name a
  real bin) and still recomputes every `checks` entry.
