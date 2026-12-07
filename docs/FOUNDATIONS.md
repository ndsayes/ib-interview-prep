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
| `testing` | one to three short sentences (section 9): why this idea has to come first (the page labels it "Why this comes first") |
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

## 8. How questions are written (plain-question rules)

Added 6 December 2026 after the learner reported that problems were hard to parse: conditions needed to
make an answer unique had been packed into one long sentence, so the question read like a contract. These
rules apply to every question the learner must answer in Foundations: the opening `predict`, every `try`,
every `quiz`, and a `sort` set's `intro`. They do not change any number, any answer, or the lesson body.

### 8.1 Rules

1. **One idea per sentence.** At most 20 words a sentence. No semicolons. No brackets inside a question
   (a unit label such as "(C$ thousands)" in a heading is fine). No "(a) … (b) … (c)" inside a paragraph.
2. **Setup first, in one or two short sentences:** who, and when.
3. **Facts as a list,** one fact per line, at most 14 words each. A change is written "from X to Y" or
   "up from X". Any starting number the learner needs is restated as a fact (for example "Cash starts
   the year at 101"); he must never have to scroll back or remember a figure from another lesson.
4. **What does not change gets its own labelled line** (`same`), separate from the facts, so it reads as
   "ignore these". Say it in one or two short sentences. It must still rule out everything the old
   wording ruled out, so the problem keeps exactly one answer.
5. **Questions as a numbered list** (`asks`), one question each, at most 18 words, at most four, in the
   order the answer is worked.
6. **Answers numbered to match** (`answers`), each showing the working one step per line
   (`label: calculation = result`, lines joined with `<br>`). Then one closing paragraph (`answer`) with
   the idea in a sentence or two. If the question told him to ignore something, the closing paragraph says
   in one line why it gets no line.
7. **Words:** only words built by that point in the path, the same name for the same thing as the lesson
   body, plain verbs.
8. **Predictions:** at most two short setup sentences, then the question as its own last sentence. A note
   about units is its own sentence, not a bracket. Options stay one line each where possible and are all
   about the same length, so length does not give the answer away.

### 8.2 Schema additions

`try` (all optional except that one of `answer` / `answers` must be present; old records still work):

```js
{ type: "try",
  prompt: ["Setup sentence.", "Optional second setup sentence."],   // string, or array of short paragraphs
  factsLabel: "What you know",                                      // optional; this is the default label
  facts: ["One fact per line.", "Another fact."],                   // shown as a bulleted list
  same: "What stays the same, in one or two short sentences.",      // shown under the label "What stays the same"
  asks: ["First question?", "Second question?"],                    // shown as a numbered list
  hint: "optional",
  answers: ["Working for question 1, steps joined with <br>", "Working for question 2"],  // numbered like asks
  answer: "Closing paragraph: the idea in a sentence or two." }     // string, or array of paragraphs
```

`predict` and `quiz`: `q` may be a string or an array of short sentences. In an array the last entry is
the question (shown in bold) and the earlier entries are setup (shown in normal weight).

When `asks` and `answers` are both present they must have the same length.

### 8.3 Worked example (the problem that prompted this section, `fnd-where-profit-went`)

Before (83 words, one paragraph):

> Next year BikeCo's net income is again 12 and depreciation again 10. Customers owe 25 at year-end
> instead of 10; inventory, payables, the accrued bill and deferred revenue end where they started, and no
> other balance appears. BikeCo buys no equipment, issues no shares, borrows nothing new, pays no dividend
> and repays another 10 of the loan. What are cash from running the business and the change in cash?
> Retained earnings rises to 19: does BikeCo have 19 of cash from its profits?

After: see the `try` block of `fnd-where-profit-went` in `content/02-foundations-b.js`, which is the
reference example. Its shape: one setup sentence that also gives the starting cash of 101; "What changes"
with two facts, both real changes (customers owe 25 at year-end, up from 10; BikeCo repays another 10 of
its loan); a "What stays
the same" line naming the four balances that do not move and the things BikeCo does not do; four numbered
questions; four numbered answers, one step per line; and a closing paragraph saying why the unchanged
balances get no line.

Lesson from the first draft of this example: a blanket "every other amount it owes stays the same"
contradicted the loan repayment listed two lines above it. A `same` line must be checked against every
fact in the problem.

A second lesson from review: a fact listed under "What changes" must be a change. A starting figure goes
in the setup sentence, or the facts keep the neutral label "What you know".

## 9. Plain lesson text (density rules)

Added 6 December 2026 at the learner's request ("reword anything dense"), after the question rewrite in
section 8. These rules apply to all learner-visible text in Foundations other than the question fields
section 8 already covers: `testing`, every `p`, `why`, `steps`, `example` (titles, labels, notes), `table`
(cells, notes), `terms` definitions, `traps`, `followUps`, `skeleton`, `say`, and `because` / `why`
feedback texts.

1. **One idea per sentence.** Aim for 12 to 18 words, never more than 25.
2. **No bracket inside a bracket.** At most one bracket in a sentence, at most eight words inside it. If
   the bracketed part matters, make it its own sentence.
3. **No semicolon chains.** Prefer a full stop. A colon may introduce one thing, not a list of clauses.
4. **Definitions put the term first, then what it means in plain words,** then (if needed) the formal
   wording as a second sentence. The defining sentence does not carry an example, an exception or a
   cross-reference; those follow in their own sentences.
5. **Exceptions and hedges get their own short sentence after the main point.** They are never deleted:
   every "mostly", "normally", "usually", "in general", every stated condition ("if nothing else
   changed") and every stated exception was put there by a reviewer because the plain claim is false
   without it. Example: "Assets are recorded at what they cost. That holds mostly: a few kinds are carried
   at current value, and later lessons cover them."
6. **A pointer to another lesson is its own sentence at the end,** using the lesson's title: "The lesson
   *Things that last: depreciation and the cost basis* builds this." Never in the middle of a sentence.
7. **A rule the learner will reuse is set out so it can be found again:** the rule alone in one sentence,
   its condition in the next. Where a rule has two mirrored halves, they are two sentences in the same
   shape.
8. **Nothing of substance changes:** every fact, number, name, condition, hedge and exception in the old
   text is in the new text; no new idea, term or number is added; the same thing keeps the same name.
   A lesson's body may grow by at most about 10% in words. `say` stays within 25 to 80 words and stays
   speakable; change it only where a sentence in it breaks rules 1 to 3.
