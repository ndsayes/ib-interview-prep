# IB Technicals

A phone-first web app for the technical part of an investment banking interview: valuation, accounting
and M&A questions. It runs from the iPhone home screen and works offline after the first open.

Every screen starts from a question an interviewer asks. A question page teaches only what you need to
answer it, step by step with small worked numbers and a "Why?" box for every rule, then ends with the
answer to say out loud in 30 to 60 seconds, the follow-ups, the traps, and a self-rating.

All companies and numbers in the examples are fictional.

## What it does

- **Home**: progress by tier (got it / shaky / missed / untouched), a big Continue button back to
  what you were doing, the next question to learn, and how many cards are waiting in Drill.
- **Learn**: Foundations first (see below), then the questions by tier (Tier 1 must-know, Tier 2
  likely, Tier 3 stretch) and topic. Each
  page: the question, what they are testing, links to questions to do first, the lesson, then
  "Now say it": the skeleton of the answer, the full answer on a tap, follow-ups, traps, and
  Got it / Shaky / Missed. The topics are all in sight at the top, and the heading of the section on screen
  stays at the top of the list. A lesson always starts at the top; "You stopped here last time" (yellow)
  marks the part where reading stopped. The way back stays at the top left on every page that has one.
- **Drill**: flashcards. Question, an optional 30-second thinking bar, the skeleton, the full answer,
  then rate. Missed come first, then Shaky, then questions not tried yet (Foundations, Tier 1, 2, 3),
  then Got it (oldest first); within each group Foundations cards come first. Filter by tier and topic
  (both have a Foundations choice).
- **Mock**: six questions (four Tier 1, two Tier 2; never a Foundations lesson), one at a time, with a visible 60-second timer
  that turns amber, then red, but never moves on for you. A score at the end, the misses with links
  back to their pages, and a history of past mocks.
- **More**: Tools (interactive calculators, also embedded in question pages), Terms (every term from
  every question, searchable) and Settings.
- **Focus timer** on question pages: a thin line above the tab bar counts down 25 minutes, with a
  pause button. It pauses when you leave the lessons or the app and carries on in the next lesson.
  When it runs out, a full-screen card opens and a 5-minute break counts down (also while you are
  away). Kept on the device only, not in the backup.
- **Screen stays on** while the app is open (where the browser supports it).

## Foundations

A first section, before Tier 1, for the ideas the interview questions take for granted: what a company
is, a level versus a flow, why the two sides of a balance sheet are equal, when a sale or a cost counts,
profit versus cash, and so on, worked through one fictional bike shop. These are ideas, not interview
questions. They are numbered 1 to 15 in Learn, and Home's "Next up" points at the first one not yet
rated before any Tier 1 question. The build spec is `docs/FOUNDATIONS.md`.

- **Prediction first.** A Foundations page opens with a question to predict. Until you choose an
  option, the rest of the page is not shown. Your choice is marked right or wrong with the reason for
  that option, then the lesson opens. The choice is final; **Reset this page** at the bottom of the page
  clears it (with your answers on that page, not your rating).
- **Fast path.** If the prediction was right, **Skip to the problem** folds the lesson into one
  **Show the full lesson** button and takes you to the problem at the end. Nothing is lost: one tap
  unfolds it.
- **Your turn.** The last part is a new problem to answer out loud, with an optional hint, then
  **Show answer**. One lesson also has a sorting set: one item at a time, tap where it belongs, see why
  at once, a running score, the misses at the end, and **Go again**.
- The page ends with the idea in one breath, the self-rating, and **Where this shows up**: links to the
  interview questions that use the idea.
- Foundations cards are in **Drill** (filter by tier or topic to Foundations alone). They are never in
  **Mock**.

Predictions, problem reveals and sorting progress are saved and backed up like everything else.

## Private lessons

The lessons in this repository are the public copies. With backup on, the app also downloads `lessons.json` from a
private repository called `<backup repository>-lessons` and shows those lessons instead. The backup token needs
access to that repository too (on GitHub, edit the token and add it under Repository access). Settings, Lessons
says which copies are showing and has **Check now**.

## How progress is saved

- **On the phone, at every step.** Every rating, every answer you open, the step you are on in a
  step-through, quiz answers, Foundations predictions and sorting, where you were on each page, the drill
  position and a mock in progress are
  written to the phone's storage the moment they change (one entry, `ibp.state`). Close the app at any
  point and it reopens on the same screen in the same state (a lesson: at its top, with the mark).
- **Optional backup to GitHub.** In Settings, enter the repository (`owner/name`), the branch and a
  token. The app saves everything as `progress.json` on that branch a few seconds after each change;
  each save is a commit, so GitHub keeps the history. With no signal, the change waits on the phone and
  goes out when the connection is back. A new phone gets its progress back the first time it connects.
  Every device also fetches the latest copy when the app opens and whenever it comes back to the front,
  so the phone and a computer browser stay in step.
  When both sides have changed, the more recent record of each question wins, so nothing newer is
  overwritten.
- **Export / Import** in Settings: copy your progress as text, or paste it back in (merged the same way).

### Setting up the backup

The backup can go to this app's own repository. It is saved on a separate branch, `progress` by
default, not on `main`: GitHub Pages rebuilds the site after every commit to `main`, so saving there
would rebuild the site every few seconds and get in the way of content updates. In this repository the
`progress` branch already exists and holds only a short README and `progress.json`. If the branch
does not exist (in another repository, say), the app creates it when you connect, as a copy of the
default branch's latest commit. Choosing the repository's default branch is allowed, but Settings warns
that every save will rebuild the site.

1. Create a token that can only touch that repository: profile photo, **Settings**,
   **Developer settings**, **Personal access tokens**, **Fine-grained tokens**, **Generate new token**.
   Repository access: **Only select repositories**, pick the repository. Permissions: **Contents: Read
   and write**.
2. In the app: More, Settings, Backup to GitHub. Enter the repository, leave the branch as `progress`,
   paste the token, then **Connect**.

If the repository is public, anyone can read `progress.json`: which questions were rated, and when.
Nothing else is in it. Settings shows a notice saying so.

Commits made by the app are signed "IB Technicals" with the owner's GitHub no-reply address
(`AUTHOR` in `app.js`), so no personal email address appears in the repository's history.

The token is stored only on the phone, is sent only to `api.github.com`, and is never included in an
export or in `progress.json`. The page's security policy allows no other outside address. A token that
can write to the repository that hosts the app could also change the app's files, so keep it on the
phone and revoke it on GitHub if the phone is lost. If the token expires, Settings shows a warning;
make a new one and use **Replace token**.

### Another device (a computer, or a new phone)

No install is needed on a computer: open https://ndsayes.github.io/ib-interview-prep/ in any browser.

1. On a device that is already backing up: More, Settings, **Copy setup code**.
2. Get the code to the new device privately (a note or email to yourself), since it contains the token.
3. On the new device: More, Settings, Backup to GitHub, paste the code into the token box, **Connect**.
   Its progress arrives at once. Delete the code from wherever you sent it.

On an iPhone, connect from inside the home-screen app: it keeps its own storage, separate from Safari.

## Install on an iPhone

1. Open the site in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Open **Technicals** from the home screen icon. Safari and the icon keep separate progress, so always
   use the icon.
4. Open it once with signal so every file is saved for offline use. After that it works with no signal.

New versions show up the next time the app opens with signal. Nothing needs clearing. If the app is open
when a new version arrives, it offers a Reload, which returns to the same screen.

## Content files

Questions live in `content/`, one topic and tier per file (`10-accounting.js` is Tier 1 accounting,
`11-accounting-t2.js` Tier 2, and so on; `01-` to `03-foundations-*.js` are the Foundations lessons).
`content/00-core.js` lists the eight topics. Each file only calls `IBP.q({...})`; the fields are
described in `docs/SPEC.md`, section 3, and for Foundations in `docs/FOUNDATIONS.md`, section 3.
A Foundations problem (`try`) can be laid out in parts: `prompt` (string or list of short paragraphs),
`facts` (bulleted, under `factsLabel`), `same`, numbered `asks`, and on reveal numbered `answers` (steps
joined with `<br>`) then `answer`; a `predict` or `quiz` `q` may be a list ending in the question
(`docs/FOUNDATIONS.md`, section 8).
The options of `predict` and `quiz` blocks are shown in a fixed shuffled order (the same on every device;
saved answers keep the file's option numbers). Set `fixedOrder: true` on a block whose options only make
sense in the written order; `node test.js` warns about wording such as "Both" or "None of the above".

A file is picked up only once its last line is exactly `// FILE-COMPLETE`, so a half-written file never
reaches the phone. After adding or finishing a file, run:

```bash
node tools/sync-content.js
```

It links the finished files in `index.html`, adds them to the offline file list in `sw.js`, and stamps a
new build version (shown in Settings and at the bottom of every screen). The new version is what tells
installed phones to fetch the new files.

## Statements in view

Lessons keep citing the example companies' figures (Northfield in the interview lessons, BikeCo in
Foundations). So that the reader never has to remember them, the figures live in one file and are shown
where the text talks about them. The full spec is `docs/STATEMENTS.md`.

- **The source file**, `content/00-statements.js`: each company registered with `IBP.company({...})`,
  its statements as views (`is`, `bs`, `cf`, facts, BikeCo's moments `e1` to `e15`), every line named.
  It loads right after `content/00-core.js` (`tools/sync-content.js` puts it there and saves it for
  offline use once its last line is `// FILE-COMPLETE`).
- **Tagging a block**: `lines: ["nf.cf.open", "nf.cf.change", "nf.cf.close", "nf.bs.cash"]` lists the lines
  the block talks about (`company.view.line`), and `hi: [...]` the one to three it is about. `refs` is a
  synonym for `lines`, and the only form on an `example` block (whose `lines` are its rows). A step of a
  `steps` block may carry its own `lines` / `hi`. `noStrip: "reason"` marks a block that was reviewed and
  needs no strip (it only quiets the self-check).
- **The strip**: drawn above the block's text (below its title or label; inside a step, below the step's
  title). The lines are grouped by view in the order their first reference appears, each group headed
  "Balance sheet · 31 Dec 2025" (a moment's heading adds its note: "after event 5: supplier paid 60");
  within a group they keep the statement's own order. The company and unit appear once, on the first
  heading. Values are right-aligned in tabular figures: `show` when given, otherwise whole numbers as
  they are and other numbers with two decimals, negatives with a real minus sign. Totals have a hairline
  above them; `hi` lines are bold with a blue value. Every reference that resolves is shown, however
  many (the self-check warns above eight); one that does not resolve is left out, and a block with none
  that resolve is drawn exactly as before. The whole strip is a button that opens the panel.
- **The pinned button**, "Northfield's statements", in a slim bar above the tab bar and the focus timer
  on any lesson whose built blocks carry references (never on Drill or Mock). With two companies on one
  page it names the one whose tagged block is nearest the reader.
- **The panel** slides up over the lesson: one tab per kind (income, balance, cash flow, facts), a
  two-way date toggle where a kind has two views, and a stepper at the foot through BikeCo's moments
  (year-end last, with a jump to it). The lines of the strip that opened it (or, from the pinned button,
  of the strip nearest the reader) are tinted and scrolled into view. It closes with the close button, a
  swipe down, Escape, the Back gesture or a tap on the dimmed lesson, which is then exactly where it was.
  In a Foundations lesson it offers only the views the built blocks point at (and the moments before
  the latest one), so it never shows an answer or a statement the lesson has not taught yet. Nothing
  about the strip or the panel is saved.

## Self-check

```bash
node test.js
```

Loads every finished content file and checks it: required fields, tiers and topics, unique ids and order
numbers, the ten allowed lesson block types, the allowed inline HTML, the length of the spoken answer,
the Foundations rules (tier 0 only in the Foundations topic, a title, a prediction first with one right
option, a problem last, sorting items that name a real bin, a 25 to 80 word idea), that prerequisites
and Foundations "Where this shows up" links exist (missing ones are listed as pending), and that `index.html` and `sw.js` include
every finished file. It also recomputes every number listed in a question's `checks`, and runs
`test-engine.js` for the calculators. For the statements it checks the source file (ids, every `sum`,
every balance view tying), that every `lines` / `refs` / `hi` reference resolves, and prints the
"assumes memory" list: blocks that cite two or more of a company's figures with no references and no
`noStrip`, grouped by lesson. `node test.js --lint-figures` adds a stricter, noisier check: a number
printed straight after a tagged line's own label that differs from the file. It names the question and field for each problem and exits with an
error if anything is wrong.

## Run it locally

Any static file server works, for example:

```bash
python3 -m http.server 4173
```

then open `http://localhost:4173/`.

## Files

`index.html` (page shell), `app.css` (styles), `app.js` (screens, progress, drill, mock, backup),
`engine.js` (the finance maths behind the tools), `tools.js` and `tools.css` (the calculators),
`content/` (questions; `00-statements.js` holds the example companies' statements), `sw.js` (offline support), `manifest.webmanifest` and the icons (home screen),
`tools/sync-content.js` (release step), `test.js` and `test-engine.js` (self-checks),
`docs/SPEC.md` and `docs/FOUNDATIONS.md` (the build spec). Plain files, no build step, no outside libraries or fonts.
