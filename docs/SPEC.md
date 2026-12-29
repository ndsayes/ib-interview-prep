# IB Technicals Crash Course: build spec

This repository is PUBLIC. Nothing in it may name a real employer, interviewer, candidate, client or
bank. Content is generic interview preparation for "valuation, accounting and M&A" technical questions
at a Canadian investment dealer.

## 1. What the app is

A phone-first web app (installed to an iPhone home screen, same family as the owner's other apps) that
gets a rusty candidate through a 30-minute interview with 5 to 8 technical questions. It is centred on
interview QUESTIONS, not on a syllabus: every screen starts from a question an interviewer asks, teaches
only the prerequisites needed to answer it from first principles, and ends with a 30 to 60 second spoken
answer.

Modes:
- **Learn**: tiered list of questions (Tier 1 must-know, Tier 2 likely, Tier 3 stretch). One question
  page = the question, what is being tested, the prerequisites taught step by step with worked numbers
  and "Why?" boxes, the spoken answer, follow-ups, traps, then a self-rating (Got it / Shaky / Missed).
- **Drill**: flashcards drawn from the same questions. Question first, think, reveal the answer
  skeleton, then the full spoken answer, then rate. Shaky and Missed come back first.
- **Mock**: a timed technical round: 6 questions weighted to Tier 1, a visible 60-second answer timer
  per question, reveal, rate, score at the end.
- **Tools**: interactive calculators ported from the earlier course (statement event simulator,
  enterprise value bridge, DCF model, accretion/dilution calculator, football field). Question pages can
  embed a tool.
- **Terms**: glossary collected from all questions.
- **Settings**: progress backup to its own branch of a GitHub repository (optional), export/import, reset.

**Foundations** (added later): a first section before Tier 1 that builds the ideas the interview
questions assume (what a company is, levels and flows, why the balance sheet balances, profit versus
cash). Its lessons are tier 0 in topic `fnd`, open with a prediction that gates the page, end with a
problem to answer out loud, appear in Learn and Drill, and never in Mock. Its schema (extra fields
`title` and `unlocks`, block types `predict`, `try` and `sort`), writing rules and app behaviour are in
`docs/FOUNDATIONS.md`, which wins over this file for Foundations lessons. Its section 8 sets how questions are
written and laid out (`try` facts, asks and numbered answers; `q` as a list), and applies to `quiz` blocks anywhere.

Hard requirements:
- **Continuous progress saving.** Every rating, every reveal, the position inside a question page and
  the last screen are written to localStorage at the moment they change. Closing the app mid-lesson and
  reopening returns to the same lesson, at its top, with "You stopped here last time" above the part being read.
- **Works offline** after the first load (the user is on a train). No CDN or external font. A service
  worker caches all files, but uses NETWORK-FIRST for the app's own files so that new content pushed to
  the repository shows up on the next open; it falls back to cache when offline. Show the build version
  in the footer and on the Settings screen.
- **Phone-first.** Designed at 375 to 430 px wide; one-thumb navigation; bottom tab bar; text at least
  16 px; tables never wider than the screen (max 4 narrow columns, or a stacked layout).
- Plain static files, vanilla JavaScript, no framework, no build step. Hosted by GitHub Pages from the
  `main` branch root at `/ib-interview-prep/` (all paths relative).

**Private lessons.** The interview lessons in `content/` are the public copies. The owner studies from a private
repository named after the backup repository plus `-lessons`: the app downloads its `lessons.json` with the backup
token, keeps it for offline use, and shows those lessons in place of the public ones with the same id (`app.js`,
section 12a). Edit lessons there, by that repository's own README; text from it never comes back into this one.

## 2. File layout

```
index.html              app shell markup
app.css                 styles
app.js                  router, rendering, drill, mock, progress, settings, backup
engine.js               pure finance functions shared by tools and tests (no DOM)
tools.js                interactive tools; registers into IBP.tools
content/00-core.js      IBP.topic(...) definitions (written by the shell builder)
content/10-accounting.js      Tier 1 accounting questions
content/11-accounting-t2.js   Tier 2 accounting questions
content/20-ev.js / 21-ev-t2.js
content/30-valuation.js / 31-valuation-t2.js
content/40-dcf.js / 41-dcf-t2.js
content/50-ma.js / 51-ma-t2.js
content/60-capital-markets.js
content/70-venture.js   venture rounds and cap tables (Tier 2)
tools/sync-content.js   rewrites the content <script> tags in index.html and the service worker's
                        file list and version from whatever files exist in content/
sw.js                   service worker
manifest.webmanifest
icon.png (and sizes)
test.js                 `node test.js`: schema check of every question + recompute every `checks` entry
README.md
.nojekyll
docs/SPEC.md            this file
```

Tier 1 and Tier 2 questions of a topic live in SEPARATE files so Tier 1 can ship first. A content file
is only picked up once its last line is exactly `// FILE-COMPLETE` (write that line last, after the
self-check passes).

Content files are plain scripts loaded with `<script>` tags after `app.js` defines the global `IBP`.
Each content file only calls `IBP.topic(...)` and `IBP.q(...)`. They must also load under Node for
`test.js` (no DOM access, no `window` use; refer to the global as `IBP`).

## 3. Content schema

```js
IBP.q({
  id: "acct-dep-10",            // unique, kebab-case, starts with the topic id
  topic: "acct",                // acct | ev | val | dcf | ma | cm | vc
  tier: 1,                      // 1 must-know, 2 likely, 3 stretch
  order: 130,                   // position in the path; ranges are assigned in section 5
  ask: "If depreciation goes up by $10, what happens to the three statements?",
  alsoAsked: ["Walk me through a $10 increase in depreciation."],   // 0 to 3 rephrasings
  testing: "Whether you can trace one event through all three statements and keep the balance sheet balanced.",
  prereq: ["acct-three-statements", "acct-links"],   // ids of questions to do first (may be empty)
  learn: [ /* ordered blocks, see below */ ],
  skeleton: ["Income statement: ...", "Cash flow: ...", "Balance sheet: ..."],  // 3 to 5 beats to memorise
  say: ["First paragraph of the spoken answer.", "Second paragraph."],          // 80 to 150 words total
  followUps: [ { ask: "What if the tax rate were 40%?", say: "Short spoken answer." } ],  // 1 to 3
  traps: ["Forgetting the tax shield: net income falls by 7.50, not 10."],               // 1 to 3
  terms: [ { term: "Depreciation", def: "Spreading the cost of a long-lived asset over the years it is used, so each year's profit carries its share." } ],
  checks: [ { label: "Net income change", expr: "-10*(1-0.25)", expect: -7.5 } ]  // every number stated on this page that is computed
});
```

`learn` block types (the shell renders these and nothing else):

| type | fields | use |
|---|---|---|
| `p` | `html` | a short paragraph (2 to 4 sentences) |
| `why` | `title`, `html` | the reason behind a rule; `title` is a "Why ...?" question |
| `steps` | `title`, `steps: [{ title, html }]` | a tap-through sequence, one idea per step (position is saved) |
| `example` | `title`, `lines: [{ label, math, result }]`, `note` | a worked numeric example, one line of arithmetic per row |
| `table` | `caption`, `head: []`, `rows: [[]]`, `note` | max 4 columns, short cells |
| `bars` | `caption`, `rows: [{ label, parts: [{ name, value, show }] }]`, `note` | who owns what, or who gets what: one bar per row, split into named parts (`value` sizes the part, `show` is the printed figure, such as `51.2%`); at most 6 names |
| `quiz` | `q`, `options: []`, `a` (index), `why` | one quick check, answered before moving on |
| `tool` | `id`, `preset`, `caption` | embeds an interactive tool (ids in section 6); the page must still make sense if the tool is missing |

Allowed inline HTML inside `html`, `say`, `def`, table cells: `<b> <i> <em> <strong> <br> <code> <sup> <sub>`
and `<span class="num">` for numbers. No other tags, no links, no inline styles, no scripts.

`checks`: every computed number stated on the page appears here as a JavaScript arithmetic expression
(`expr`, numbers and operators and `Math.*` only) with the value the page states (`expect`). `test.js`
recomputes each one and fails if `|expr - expect| > 0.006` (so state results to two decimals at most, or
give `tol`). This is how the arithmetic is verified independently, so do not skip numbers.

Statement references on blocks (`lines` / `refs` / `hi` / `noStrip`, the strip and the statements panel): see `docs/STATEMENTS.md`.

## 4. Writing rules (apply to every question)

The reader is smart but does NOT remember accounting. He has to say these answers out loud tomorrow.

1. **First principles.** Before using an idea, build it from something concrete (a lemonade stand, a
   house with a mortgage, one transaction). Never write "recall that".
2. **Every term explained on first use on that page**, in plain words, by what question it answers and
   why it matters here. Expanding an acronym is not explaining it. Bad: "EBITDA (earnings before
   interest, taxes, depreciation and amortization)". Good: "EBITDA answers: how much cash-like profit do
   the operations throw off before the lenders, the tax office and accounting write-offs take their
   share? Bankers use it because it lets them compare two companies no matter how each is financed."
3. **Give the reason for every rule** in a `why` block. If a step says "add back depreciation", the next
   thing on screen says why.
4. **Worked numbers every time**, small and round, with every line of arithmetic shown in an `example`
   block and mirrored in `checks`.
5. **The spoken answer** (`say`) is how a strong candidate actually talks: structured (signpost, steps,
   landing), no jargon that was not taught on the page, 80 to 150 words, contractions fine. `skeleton`
   is the same answer as 3 to 5 beats.
6. **Honest nuance.** Where guides disagree (for example which method gives the highest value), give the
   consensus answer first, then the nuance in one sentence.
7. As long as the idea needs and no longer. No step is skipped to save space, and nothing is said twice
   unless it is a second way of seeing the same idea (section 8). No motivational filler, no "great question".
8. Conventions: Canadian dollars written `C$` in company examples (the classic "$10 of depreciation"
   questions keep a bare `$` as interviewers say them); tax rate 25% unless the question changes it
   (note once, where relevant, that Canadian combined corporate rates are roughly 26 to 27% and that
   interviewers usually accept 25% or whatever rate they give you); Canadian spelling; IFRS noted where
   it changes the answer (Canadian public companies report under IFRS).
9. Accuracy over coverage. If you are not certain an answer is right, check it against a reputable
   source before writing it. Do not copy text from any guide; write everything in your own words.

## 5. The example company and the question list

### Shared example company: Northfield Co.

A fictional, generic Canadian manufacturer. Use these numbers exactly (C$ millions, year 2025):

- Revenue 100; cost of goods sold 30; gross profit 70; selling, general and admin 25; research and
  development 15; EBITDA 30; depreciation and amortization 5; EBIT 25; interest 4 (C$50M debt at 8%);
  pre-tax income 21; tax at 25% = 5.25; net income 15.75.
- Opening balance sheet: cash 25.25; receivables 13; inventory 10; property, plant and equipment 31;
  intangibles (licences) 45; total assets 124.25; payables 8; debt 50; equity 66.25.
- 2025 cash flow: net income 15.75 + depreciation 5 − rise in receivables 2 = cash from operations
  18.75; capital spending −4; financing 0; change in cash +14.75; closing cash 40.
- Closing balance sheet: cash 40; receivables 15; inventory 10; PP&E 30; intangibles 45; total assets
  140; payables 8; debt 50; equity 82.
- Market: share price C$15; 20 million shares; equity value 300; debt 50; cash 40; net debt 10;
  enterprise value 310; EV/EBITDA 10.33x; EV/Revenue 3.10x; P/E 19.05x.
- Options: 1 million at a C$10 strike; treasury stock method at C$15 gives 0.333 million net new
  shares, 20.33 million diluted.
- DCF base case: revenue growth 6%; EBITDA margin 30%; D&A 5% of revenue; capital spending 5% of
  revenue; net working capital 15% of the change in revenue; tax 25%; WACC 9.5%; terminal growth 2%;
  unlevered free cash flow 18.98 / 20.11 / 21.32 / 22.60 / 23.96 for 2026 to 2030; PV of those 81.28;
  terminal value 325.80, PV 206.95; enterprise value 288.23; equity value 278.23; C$13.91 per share.
- WACC build: equity 300, debt 50; cost of debt 8% (6.0% after tax); risk-free 3.5%; beta 1.2; equity
  risk premium 5.5%; cost of equity 10.1%; weights 85.7% / 14.3%; WACC 9.51%.
- Acquirer for M&A examples: BigCo, net income 100, 50 million shares at C$40 (EPS 2.00, P/E 20), cash
  earns 4%, new debt costs 7%, tax 25%, buying a target for 200 that earns net income 12.

### Questions (id, tier, order). Write exactly these ids.

**Accounting (`acct`, order 100 to 199)**: file `content/10-accounting.js`
- T1 `acct-three-statements` 100: Walk me through the three financial statements.
- T1 `acct-links` 110: How do the three statements link together?
- T1 `acct-accrual-cash` 120: A company is profitable but runs out of cash. How? (accrual vs cash; net income vs cash flow)
- T1 `acct-dep-10` 130: If depreciation goes up by $10, what happens to the three statements?
- T1 `acct-working-capital` 140: What is working capital, and what does an increase in receivables or inventory do to cash flow?
- T1 `acct-ebitda` 150: What is EBITDA, how do you get to it, and why do bankers use it?
- T2 `acct-inventory-100` 160: You buy $100 of inventory with cash, then sell it for $150. Walk me through both steps.
- T2 `acct-debt-ppe` 165: You raise $100 of debt and buy equipment. What happens at purchase and one year later (10% interest, 10-year life)?
- T2 `acct-deferred-revenue` 170: What is deferred revenue and why is it a liability?
- T2 `acct-capex-opex` 175: When do you capitalize a cost instead of expensing it, and why does it matter?
- T2 `acct-writedown` 180: Walk me through a $100 asset write-down.
- T2 `acct-sbc` 185: How does stock-based compensation flow through the statements, and is it a real cost?
- T2 `acct-one-statement` 190: If you could only have one statement (or two) to judge a company, which and why?
- T2 `acct-ratios` 192: Which ratios tell you whether a company is healthy?
- T2 `acct-deferred-tax` 195: What are deferred tax liabilities and assets?

**Enterprise value (`ev`, order 200 to 299)**: file `content/20-ev.js`
- T1 `ev-vs-equity` 200: What is the difference between enterprise value and equity value?
- T1 `ev-bridge` 210: How do you get from equity value to enterprise value, and why do you subtract cash?
- T1 `ev-multiples-match` 220: Why EV/EBITDA but P/E? Which multiples pair with which value?
- T1 `ev-diluted-shares` 230: How do you calculate diluted shares? (treasury stock method)
- T2 `ev-negative` 240: Can enterprise value be negative? Can equity value?
- T2 `ev-nci-preferred` 245: Why add non-controlling interest and preferred shares to enterprise value?
- T2 `ev-raise-debt` 250: A company raises $100 of debt, or issues $100 of shares. What happens to enterprise value?
- T2 `ev-converts` 255: How do convertible debentures and warrants enter the diluted share count?
- T2 `ev-multiple-differences` 260: Two companies have the same EBITDA but different multiples. Why?

**Valuation methods (`val`, order 300 to 399)**: file `content/30-valuation.js`
- T1 `val-methods` 300: What are the main ways to value a company?
- T1 `val-comps` 310: Walk me through comparable company analysis. How do you pick the comparables?
- T1 `val-precedents` 320: Walk me through precedent transactions. Why are they usually higher than comps?
- T1 `val-highest` 330: Which method gives the highest valuation?
- T1 `val-unprofitable` 340: How do you value a company with no profits, or no revenue?
- T2 `val-drug-company` 345: How do you value a drug company before approval?
- T2 `val-football-field` 350: What is a football field and how do you use it?
- T2 `val-ltm-ntm` 355: Trailing or forward multiples? What is LTM and how do you calculate it?
- T2 `val-private` 360: How is valuing a private company different?
- T2 `val-when-not-dcf` 365: When would you not use a DCF? When would you not use comps?
- T2 `val-sotp` 370: What is a sum-of-the-parts valuation and when is it used?

**DCF (`dcf`, order 400 to 499)**: file `content/40-dcf.js`
- T1 `dcf-forever` 400: What would you pay today for C$10 a year, forever? (present value, discount rate, cash ÷ (rate − growth))
- T2 `dcf-npv-irr` 404: What are NPV and IRR, and how do they tell you yes or no?
- T1 `dcf-walk` 408: Walk me through a DCF.
- T1 `dcf-ufcf` 410: How do you get from revenue to unlevered free cash flow?
- T1 `dcf-wacc` 420: What is WACC and how do you calculate it?
- T1 `dcf-cost-of-equity` 430: How do you calculate the cost of equity? What is beta?
- T1 `dcf-terminal` 440: How do you calculate terminal value?
- T2 `dcf-ev-to-price` 450: Your DCF gives an enterprise value. How do you get to a share price?
- T2 `dcf-beta-relever` 455: Why and how do you unlever and relever beta?
- T2 `dcf-unlevered-vs-levered` 460: Why use unlevered free cash flow and WACC rather than levered cash flow?
- T2 `dcf-sensitivity` 465: Which assumptions move a DCF most, and how do you sanity-check the terminal value?
- T2 `dcf-wacc-debt` 470: What happens to WACC as a company adds debt? Which is cheaper, debt or equity, and why?
- T2 `dcf-mid-year` 475: What is the mid-year convention?
- T2 `dcf-small-company` 480: How does the discount rate change for a small or early-stage company?

**M&A (`ma`, order 500 to 599)**: file `content/50-ma.js`
- T1 `ma-why-buy` 500: Why would one company buy another?
- T1 `ma-accretion-dilution` 510: What is accretion/dilution, and how do you tell if a deal is accretive?
- T1 `ma-merger-model` 520: Walk me through a basic merger model.
- T1 `ma-cash-stock-debt` 530: Cash, debt or shares: how should a buyer pay, and which is cheapest?
- T1 `ma-synergies` 540: What are synergies, and which kind do you trust more?
- T1 `ma-goodwill` 550: What is goodwill and how is it created in a deal?
- T1 `ma-walk-deal` 551: Tell me about a recent deal you followed. (teach the structure of a good answer: who bought or raised what, the price and how it was paid or the security sold, the rationale, the valuation multiple, your view; use a clearly fictional worked illustration, and tell the reader to prepare one real public deal of their own)
- T2 `ma-sell-side-process` 560: Walk me through a sell-side M&A process.
- T2 `ma-premium` 565: Why do buyers pay a premium, and how do you judge whether it is reasonable?
- T2 `ma-true-price` 567: What does the buyer really pay? (debt, cash, working capital, fees; cash-free debt-free)
- T2 `ma-exchange-ratio` 570: In an all-share merger, how is the exchange ratio set and who ends up owning what?
- T2 `ma-strategic-vs-financial` 575: Who pays more, a strategic buyer or a financial buyer, and why?
- T2 `ma-ppa-dtl` 580: What happens to the balance sheet in an acquisition? (purchase price allocation, write-ups, deferred tax)
- T2 `ma-fairness-earnout` 585: What is a fairness opinion? What is an earnout and when is it used?
- T3 `ma-tax-losses` 590: What are a company's past tax losses worth to a buyer?
- T2 `ma-lbo-walk` 552: Walk me through an LBO. (what it is, why debt raises the buyer's return, the five steps, where returns come from; embed tool `lbo`)
- T2 `ma-lbo-candidate` 554: What makes a good LBO candidate, and why does an LBO usually give the lowest valuation?

**Small-cap capital markets and associate-level (`cm`, order 600 to 699)**: file `content/60-capital-markets.js` (all Tier 3 unless marked)
- T2 `cm-private-placement` 600: What is a private placement and why would a small company choose one over a public offering?
- T2 `cm-units-warrants` 610: A company sells units of one share and half a warrant. What is the investor buying and what does it do to dilution?
- T2 `cm-ipo` 622: Walk me through an IPO.
- T2 `cm-follow-on` 626: A listed company sells new shares below the market price. What happens to the price and the owners?
- T2 `cm-bought-vs-agency` 630: Bought deal versus best-efforts (agency) offering: who carries the risk and how is the dealer paid?
- T2 `cm-primary-secondary` 635: Who gets the money, the company or the sellers? (primary, secondary, over-allotment)
- `cm-debt-basics` 640: Senior secured debt, mezzanine and convertibles: how do they rank and what does each cost the company?
- `cm-preferred` 650: What are preferred shares and why would a company issue them instead of common shares or debt?
- `cm-pre-revenue` 660: How would you value and finance a development-stage company with contracted but not yet earned revenue?
- `cm-go-public` 670: IPO versus reverse takeover: how does a small Canadian company go public?
- `cm-ifrs` 680: What changes under IFRS that matters for these answers? (leases and EBITDA, where interest sits in the cash flow statement, capitalized development costs)
- T2 `cm-debt-vs-equity-raise` 690: A growing company needs C$10M. How do you decide between debt and equity?

**Venture rounds and cap tables (`vc`, order 700 to 799)**: file `content/70-venture.js` (all Tier 2)
- `vc-cap-table` 700: Walk me through a cap table.
- `vc-pre-post-money` 705: Pre-money versus post-money: a company raises C$5M at a C$20M pre-money. What does the investor own?
- `vc-option-pool` 710: Who pays for the option pool?
- `vc-liquidation-preference` 720: What is a liquidation preference, and when does the investor give it up?
- `vc-exit-waterfall` 730: A company with three rounds is sold. Who gets what?
- `vc-participating` 740: What is participating preferred?
- `vc-safe-notes` 750: How do SAFEs and convertible notes turn into shares?
- `vc-down-round` 760: What happens to everyone in a down round?
- `vc-runway` 770: How long will the cash last, and how much should the company raise?
- `vc-walk-financing` 780: Walk me through a financing you worked on.

### SproutCo, the venture example

One made-up food start-up runs through every `vc` lesson. Use these numbers exactly (C$ and shares in millions):

| Event | Agreed | Works out to |
|---|---|---|
| Founding | two founders take 8 shares (4 each) | 100% founders |
| Option pool, before the seed round | 20% of the company before the cash | 8 ÷ 80% = 10 shares, so a pool of 2 |
| Seed | C$3 for 20% | post 15, pre 12, price 12 ÷ 10 = C$1.20, 2.5 new shares, 12.5 in all: founders 64%, pool 16%, seed 20% |
| Series A | C$10 for 20% | post 50, pre 40, price 40 ÷ 12.5 = C$3.20, 3.125 new shares, 15.625 in all: founders 51.2%, pool 12.8%, seed 16%, Series A 20% |
| Series B | C$20 for 20% | post 100, pre 80, price 80 ÷ 15.625 = C$5.12, 3.90625 new shares, 19.53125 in all: founders 40.96%, pool 10.24%, seed 12.8%, Series A 16%, Series B 20% |
| Down round (instead of that Series B) | C$8 at a C$25 pre-money | price 25 ÷ 15.625 = C$1.60, half the Series A price; 5 new shares, 20.625 in all |

Seed, Series A and Series B each hold preferred shares with a 1x liquidation preference (3, 10 and 20).

## 6. Tool ids (for `tool` blocks)

| id | what it is | presets |
|---|---|---|
| `sim` | trace one event through the three statements of Northfield | `dep10`, `inv_cash`, `inv_credit`, `sell_cash`, `sell_credit`, `capex`, `borrow`, `interest`, `prepay`, `writedown`, `dividend`, `issue` |
| `links` | the three linked statements of Northfield with rows that light up | none |
| `evbridge` | sliders: price, shares, debt, cash; shows equity value, enterprise value, multiples | `today`, `borrow`, `raise` |
| `comps` | peer table with checkboxes, median, implied share price | none |
| `football` | football field of all methods | none |
| `dcf` | full DCF with sliders, sensitivity grid | none |
| `wacc` | CAPM and WACC build | none |
| `accretion` | BigCo buys the target: sliders for price, mix of cash, debt and shares, synergies | none |
| `lbo` | simple LBO stepper | none |

## 7. Self-check stub for content writers

Run this before handing in a content file (replace the path). It loads the file with a stub `IBP`,
checks required fields, and recomputes every `checks` entry.

```js
// node check.js content/10-accounting.js
const fs = require("fs"), vm = require("vm");
const qs = [], topics = [];
const IBP = { q: x => qs.push(x), topic: x => topics.push(x) };
vm.runInNewContext(fs.readFileSync(process.argv[2], "utf8"), { IBP, Math });
let bad = 0;
const need = ["id","topic","tier","order","ask","testing","learn","skeleton","say","followUps","traps","terms","checks"];
for (const q of qs) {
  for (const k of need) if (q[k] == null) { console.log("MISSING", q.id, k); bad++; }
  const words = (q.say || []).join(" ").split(/\s+/).length;
  if (words < 60 || words > 170) { console.log("SAY LENGTH", q.id, words); bad++; }
  for (const c of q.checks || []) {
    const v = Function("Math", "return (" + c.expr + ")")(Math);
    if (Math.abs(v - c.expect) > (c.tol ?? 0.006)) { console.log("CHECK FAIL", q.id, c.label, v, c.expect); bad++; }
  }
}
console.log(qs.length + " questions, " + bad + " problems");
process.exit(bad ? 1 : 0);
```

## 8. How lessons explain (binding for new and rewritten lessons)

Added after the reader said the first explanations were confusing and that these habits made ideas click.

1. **No number appears before the reader knows where it came from.** The first time a figure is used, say
   which of three things it is: somebody **agreed** it (say who, and what each side wanted), it is
   **given** (a fact of the example), or it is **worked out** (show the sum). "The investor says the
   company is worth C$12M" fails. "They agree C$3M for 20%, so the whole company is priced at 3 ÷ 20% =
   C$15M; that price is a negotiated opinion, not a calculation from profits" passes. The same goes for
   conditions: say who asked for it and why they want it.
2. **Every table or example row reads on its own.** A label says what the row is in words ("Shares that
   exist just before the cash arrives: 8M founders + 2M set aside for staff"), never a bare "8M + 2M".
3. **Start from a choice a person faces**, then give it its finance name. Name the concept every time.
4. **One business, one change at a time.** Do the step, look at what moved, then the next step. If an
   effect reverses later, show the reversal.
5. **A question to ask yourself beats a list to memorise.**
6. **Say the reader's doubt out loud, then answer it.** Say what people usually get wrong.
7. **Two ways of seeing it.** Where an idea has a good second analogy or wording, give both, the second
   introduced as "Another way to see it". A second way must add a new angle. Never invent one for show.
8. **Test the ends.** When a term or rule matters only sometimes, show a bad, a middling and a great case.
9. **Replace, don't stack.** A rewritten lesson is one explanation from start to finish. Keep a part of
   the old one only if it is useful and not already covered, and fit it into the flow.
