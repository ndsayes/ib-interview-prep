// IB Technicals: the app shell.
//
// What lives here: the global IBP that content and tool files register into, the one progress object
// saved on this phone, hash-based screens (Home, Learn, a question page, Drill, Mock, Tools, Terms,
// Settings), and the optional backup of progress to a GitHub repository (by default to a separate
// `progress` branch, so it can live in the app's own public repository without rebuilding the site).
//
// How it is built: plain browser JavaScript, no framework and no build step. Screens are drawn with
// small DOM helpers. Every tap that changes progress writes the whole progress object to localStorage
// straight away (synchronously), so closing the app at any moment loses nothing.
(function (root) {
  "use strict";

  // ===================================================================================================
  // 1. The IBP registry. This must exist before engine.js, tools.js and content/*.js run, because they
  //    call IBP.topic(), IBP.q() and write into IBP.tools while the page is loading.
  // ===================================================================================================
  const topics = [];            // topic definitions in the order they were registered
  const topicById = {};
  let questions = [];           // every question, sorted by `order` once loading finishes
  const qById = {};
  const companyById = Object.create(null); // example companies' statements, by id (IBP.company, section 7b)

  const IBP = (root.IBP = {
    // Register a topic (only content/00-core.js does this).
    topic(def) {
      if (!def || !def.id) return;
      if (!topicById[def.id]) topics.push(def);
      topicById[def.id] = def;
    },
    // Register a question. A repeated id replaces the earlier one (and says so in the console), so a
    // half-edited file can never show the same question twice.
    q(def) {
      if (!def || typeof def.id !== "string") return;
      if (qById[def.id]) {
        console.warn("IBP: question " + def.id + " was registered twice; keeping the later one");
        questions = questions.filter((x) => x.id !== def.id);
      }
      qById[def.id] = def;
      questions.push(def);
    },
    // Register an example company's statements (only content/00-statements.js does this; the format is
    // docs/STATEMENTS.md section 3). Lessons point at its lines with references "company.view.line".
    // It is indexed here once so a reference resolves with three lookups. A malformed view or line is
    // skipped, never thrown on: a lesson page must draw even if the statements file is broken or absent
    // (test.js reports what is wrong). A repeated company id replaces the earlier one, as for questions.
    company(def) {
      if (!def || typeof def.id !== "string" || !Array.isArray(def.views)) return;
      // Plain maps with no prototype, so a reference such as "constructor.x.y" finds nothing.
      const views = Object.create(null);
      def.views.forEach((v) => {
        if (!v || typeof v.id !== "string" || !Array.isArray(v.lines) || views[v.id]) return;
        const lines = Object.create(null), pos = Object.create(null);
        v.lines.forEach((l, k) => {
          if (l && typeof l.id === "string" && !lines[l.id]) { lines[l.id] = l; pos[l.id] = k; }
        });
        views[v.id] = { view: v, lines, pos };
      });
      companyById[def.id] = { def, views };
    },
    // Interactive tools register here: IBP.tools[id] = { title, blurb, presets, mount(el, opts) }.
    tools: {},
  });

  const TIERS = { 0: "Foundations", 1: "Must-know", 2: "Likely", 3: "Stretch" };
  // Every place that lists tiers walks this array, so Foundations (tier 0) always comes before Tier 1.
  const TIER_LIST = [0, 1, 2, 3];
  // How a tier is named on screen. Tier 0 is not "Tier 0": it is the Foundations section, which sits
  // before the interview tiers and is ideas rather than questions (docs/FOUNDATIONS.md section 1).
  const tierName = (t) => (t === 0 ? "Foundations" : "Tier " + t);
  // The short tier tag used in labels: "Foundations" or "Tier 1 · Must-know".
  const tierTag = (t) => (t === 0 ? "Foundations" : "Tier " + t + " · " + TIERS[t]);
  // A Foundations lesson has a different page and card (prediction gate, "the idea in one breath").
  const isFnd = (q) => !!q && q.tier === 0;
  // How a lesson is named in lists and links. A Foundations lesson has a short `title` ("The company is
  // its own person, funded two ways") as well as its plain question (`ask`); lists use the title. If a
  // title is missing (a lesson mid-edit), the ask stands in, so nothing shows blank (test.js flags it).
  // Interview questions are named by their ask, as before.
  const nameOf = (q) => (isFnd(q) && typeof q.title === "string" && q.title.trim() ? q.title : q.ask);
  // A Foundations lesson's number, 1 to 15, by path order (`questions` is sorted by `order`), so
  // "lesson 7" means the same thing in the Learn list, on the page and on a Drill card.
  const fndNumber = (q) => questions.filter(isFnd).indexOf(q) + 1;
  const RATINGS = { got: "Got it", shaky: "Shaky", missed: "Missed" };
  const BUILD = document.documentElement.getAttribute("data-build") || "dev";

  // ===================================================================================================
  // 2. Saving on the phone. One object under one key. The origin (the GitHub Pages domain) is shared with
  //    the owner's other apps, which use the "44d." and "tally-" prefixes, so everything here starts
  //    with "ibp." to stay out of their way.
  // ===================================================================================================
  const KEY = "ibp.state";       // all progress (this is also what the backup writes as progress.json)
  const THEME_KEY = "ibp.theme"; // "light" or absent (follow the system): this device only, never backed up
  function applyTheme() {
    let light = false;
    try { light = localStorage.getItem(THEME_KEY) === "light"; } catch (e) { /* storage blocked: follow the system */ }
    if (light) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    // The browser's own bar colour: the dark-mode tag shows the light colour too when forced light.
    const bar = document.querySelector('meta[name="theme-color"][media*="dark"]');
    if (bar) bar.content = light ? "#f5f5f7" : "#000000";
  }
  applyTheme();
  const GH_KEY = "ibp.gh";       // backup settings { repo, branch, token, ... }: kept apart so the token is never exported
  const DIRTY_KEY = "ibp.dirty"; // true while a change has not reached GitHub yet (survives closing the app)
  const WIPE_KEY = "ibp.wipe";   // true after Reset: the next backup overwrites instead of merging the old copy back
  const BACKED_KEY = "ibp.backedAt";

  function load(k, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }
  function store(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  }

  // The shape of the saved progress. Every part has a default, so an old or damaged copy is repaired
  // field by field instead of being thrown away.
  function freshState() {
    return {
      v: 1,
      u: 0,            // when anything last changed (ms since 1970)
      q: {},           // per question: see entry() below
      route: "",       // the last screen, as a hash like "#/q/acct-dep-10"
      place: "",       // the last "doing something" screen (question, drill, mock, tool) for Continue
      learn: { topic: "all" },
      drill: { tier: "all", topic: "all", timer: true, cur: null, stage: 0, shownAt: 0, done: [] },
      mock: { u: 0, cur: null, history: [] },
      tools: {},       // tool state by place: "q:<question id>:<block number>" or "tool:<tool id>"
      toolPreset: {},  // which preset is picked for each tool on the Tools screen
      scroll: {},      // scroll position by screen hash (every screen but the lessons)
      stop: {},        // where reading stopped, by lesson hash: a part number, see lessonParts()
      termsQ: "",      // the Terms search box
    };
  }
  function repair(s) {
    const f = freshState();
    if (!s || typeof s !== "object") return f;
    const obj = (x) => x && typeof x === "object" && !Array.isArray(x);
    const out = Object.assign(f, s);
    if (!obj(out.q)) out.q = {};
    if (!obj(out.learn)) out.learn = f.learn;
    out.drill = Object.assign(freshState().drill, obj(s.drill) ? s.drill : {});
    if (!Array.isArray(out.drill.done)) out.drill.done = [];
    out.mock = Object.assign(freshState().mock, obj(s.mock) ? s.mock : {});
    if (!Array.isArray(out.mock.history)) out.mock.history = [];
    if (!obj(out.tools)) out.tools = {};
    if (!obj(out.toolPreset)) out.toolPreset = {};
    if (!obj(out.scroll)) out.scroll = {};
    if (!obj(out.stop)) out.stop = {};
    if (typeof out.route !== "string") out.route = "";
    if (typeof out.place !== "string") out.place = "";
    return out;
  }

  let S = repair(load(KEY, null));
  let saveWarned = false;

  // Write the whole progress object now. `quiet` is for things that should be remembered on the phone
  // but are not worth a GitHub backup on their own (scroll position, which screen is open).
  function persist(quiet) {
    S.u = Date.now();
    if (!store(KEY, S) && !saveWarned) {
      saveWarned = true;
      toast("This phone would not save progress (storage is full or blocked).");
    }
    if (!quiet) scheduleBackup();
  }

  // The saved record for one question, created on first use.
  //   r: "got" | "shaky" | "missed" | null   the latest self-rating
  //   t: when it was rated, n: how many times it has been rated, h: the last 20 ratings [[time, rating]]
  //   u: when anything about this question last changed (used to merge backups)
  //   open: which reveal layers are open on its page, steps: current step per steps block (by block
  //   number), quiz: chosen option per quiz block, seen: when the page was last opened
  //   Foundations blocks (all by block number, like steps and quiz, so they ride along in the same
  //   per-question record and merge with it):
  //   pred: chosen option per predict block; sort: { order: [item numbers, shuffled], at: position shown,
  //   picks: [bin id chosen at each position] } per sort block; the try blocks keep their hint and answer
  //   reveals in `open` ("hint<n>", "try<n>"), and the fast path keeps "skip" there.
  //   Old saved records have none of these: they are added empty here, on first use.
  function entry(id) {
    let e = S.q[id];
    if (!e || typeof e !== "object") e = S.q[id] = {};
    if (!("r" in e)) e.r = null;
    e.t = e.t || 0;
    e.n = e.n || 0;
    e.u = e.u || 0;
    if (!e.open || typeof e.open !== "object") e.open = {};
    if (!e.steps || typeof e.steps !== "object") e.steps = {};
    if (!e.quiz || typeof e.quiz !== "object") e.quiz = {};
    if (!e.pred || typeof e.pred !== "object" || Array.isArray(e.pred)) e.pred = {};
    if (!e.sort || typeof e.sort !== "object" || Array.isArray(e.sort)) e.sort = {};
    if (!Array.isArray(e.h)) e.h = [];
    return e;
  }
  const ratingOf = (id) => (S.q[id] && S.q[id].r) || null;
  function touch(id) {
    entry(id).u = Date.now();
  }

  // Record a self-rating from the question page, a drill card or a mock.
  function rate(id, r) {
    const e = entry(id);
    e.r = r;
    e.t = Date.now();
    e.n += 1;
    e.h.push([e.t, r]);
    if (e.h.length > 20) e.h = e.h.slice(-20);
    touch(id);
    persist();
  }

  // ===================================================================================================
  // 3. Small helpers for drawing.
  // ===================================================================================================
  const $view = () => document.getElementById("view");

  // h("div.card", { onclick, "aria-label": ... }, [children]) builds an element. Strings become text,
  // so nothing typed here is ever interpreted as HTML.
  function h(sel, props, kids) {
    const parts = sel.split(".");
    const el = document.createElement(parts[0] || "div");
    if (parts.length > 1) el.className = parts.slice(1).join(" ");
    if (props) {
      for (const k in props) {
        const v = props[k];
        if (v == null || v === false) continue;
        if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (k === "text") el.textContent = v;
        else if (k === "class") el.className += " " + v;
        else if (k in el && k !== "list" && k !== "type" && typeof v !== "string") el[k] = v;
        else el.setAttribute(k, v === true ? "" : v);
      }
    }
    add(el, kids);
    return el;
  }
  function add(el, kids) {
    if (kids == null || kids === false) return el;
    if (!Array.isArray(kids)) kids = [kids];
    for (const k of kids) {
      if (k == null || k === false) continue;
      if (Array.isArray(k)) add(el, k);
      else el.appendChild(typeof k === "string" || typeof k === "number" ? document.createTextNode(String(k)) : k);
    }
    return el;
  }

  // Content text may carry a few inline tags (bold, italics, code, superscript, subscript, line break,
  // and <span class="num"> for numbers). This keeps exactly those and turns anything else into plain text,
  // so a typo in a content file can never inject a link, a style or a script. test.js enforces the same list.
  const OK_TAGS = { B: 1, I: 1, EM: 1, STRONG: 1, BR: 1, CODE: 1, SUP: 1, SUB: 1, SPAN: 1 };
  function clean(node) {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === 1) {
        if (!OK_TAGS[child.tagName]) {
          child.replaceWith(document.createTextNode(child.textContent));
          continue;
        }
        const keepNum = child.tagName === "SPAN" && child.getAttribute("class") === "num";
        for (const a of Array.from(child.attributes)) child.removeAttribute(a.name);
        if (keepNum) child.className = "num";
        clean(child);
      } else if (child.nodeType !== 3) {
        child.remove(); // comments and anything else
      }
    }
    return node;
  }
  // rich("p.x", html) makes an element whose content is the cleaned HTML.
  function rich(sel, html) {
    const el = h(sel);
    const t = document.createElement("template");
    t.innerHTML = html == null ? "" : String(html);
    el.appendChild(clean(t.content));
    return el;
  }
  // Plain text of a content string (for search and short labels).
  function plain(html) {
    const t = document.createElement("template");
    t.innerHTML = html == null ? "" : String(html);
    return t.content.textContent;
  }

  function toast(text) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (t.hidden = true), 3200);
  }

  // A toast that stays until it is used. Progress is already saved, so the reload lands on the same screen.
  function offerReload(text) {
    const t = document.getElementById("toast");
    if (!t) return;
    clearTimeout(toast.timer);
    t.textContent = "";
    t.append(text + " ", h("button.linkbtn", { type: "button", onclick: () => location.reload() }, "Reload"));
    t.hidden = false;
  }

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function when(ms) {
    if (!ms) return "";
    return new Date(ms).toLocaleString("en-CA", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function clock(sec) {
    const s = Math.abs(Math.round(sec));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const topicName = (id) => (topicById[id] ? topicById[id].title : id);
  const topicShort = (id) => (topicById[id] ? topicById[id].short || topicById[id].title : id);

  // A coloured dot for a rating state (used in lists, chips and prereq links).
  function dot(r) {
    return h("span.dot." + (r || "none"), { "aria-label": r ? RATINGS[r] : "Not rated yet", role: "img" });
  }
  function footer() {
    return h("footer.foot", null, "IB Technicals · build " + BUILD);
  }
  function chips(options, current, onPick, label) {
    return h("div.chips", { role: "group", "aria-label": label }, options.map((o) =>
      h("button.chip", { type: "button", "aria-pressed": String(o.id === current), class: o.id === current ? "on" : "", onclick: () => onPick(o.id) }, o.label)
    ));
  }
  function topicOptions() {
    return [{ id: "all", label: "All" }].concat(topics.filter((t) => questions.some((q) => q.topic === t.id)).map((t) => ({ id: t.id, label: t.short || t.title })));
  }

  // Three self-rating buttons. `current` is highlighted.
  function rateButtons(current, onRate) {
    return h("div.rate", { role: "group", "aria-label": "Rate yourself" }, ["got", "shaky", "missed"].map((r) =>
      h("button.rbtn." + r, { type: "button", class: current === r ? "on" : "", "aria-pressed": String(current === r), onclick: () => onRate(r) }, RATINGS[r])
    ));
  }

  // ===================================================================================================
  // 4. Router. Screens are addressed by the hash (#/learn, #/q/<id>, ...), so the back gesture works and
  //    the last screen can be reopened exactly. Timers started by a screen are stopped when it is left.
  // ===================================================================================================
  let cleanups = [];
  let current = "";
  function onLeave(fn) {
    cleanups.push(fn);
  }

  function parse(hash) {
    const m = /^#\/([a-z]+)(?:\/(.+))?$/.exec(hash || "");
    if (!m) return null;
    return { name: m[1], arg: m[2] ? decodeURIComponent(m[2]) : "" };
  }
  const SCREENS = {
    home: pageHome, learn: pageLearn, q: pageQuestion, drill: pageDrill, mock: pageMock,
    more: pageMore, tools: pageTools, tool: pageTool, terms: pageTerms, settings: pageSettings,
  };
  const TAB_OF = { q: "learn", tools: "more", tool: "more", terms: "more", settings: "more" };
  const PLACES = { q: 1, drill: 1, mock: 1, tool: 1 };

  // Draw the screen named in the hash. keepScroll is used when redrawing the same screen in place.
  function route(keepScroll) {
    const r = parse(location.hash);
    if (!r || !SCREENS[r.name]) {
      location.replace("#/home");
      return;
    }
    const hash = "#/" + r.name + (r.arg ? "/" + encodeURIComponent(r.arg) : "");
    const sameScreen = hash === current;
    // The statements panel belongs to the screen it was opened on: close it (at once, no animation)
    // before anything is measured, so the page's real scroll position is read, not the locked one.
    closeStatements(true);
    const y = window.scrollY;
    if (!sameScreen) rememberScroll(); // the last flick may not have been saved yet
    cleanups.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
    cleanups = [];
    current = hash;
    // Set on every screen: on iPhone a tapped link starts a history entry with the browser's own scroll
    // restore switched back on, and that restore sent the lesson to the top when the panel closed.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    S.route = hash;
    if (PLACES[r.name]) S.place = hash;
    persist(true);

    const view = $view();
    view.textContent = "";
    view.className = "view screen-" + r.name;
    SCREENS[r.name](view, r.arg);
    view.appendChild(footer());

    const tab = TAB_OF[r.name] || r.name;
    document.querySelectorAll(".tab").forEach((t) => {
      if (t.dataset.tab === tab) t.setAttribute("aria-current", "page");
      else t.removeAttribute("aria-current");
    });
    onLesson = r.name === "q"; // the focus timer runs on question pages only (section 12b)
    syncTimer();

    // Same screen redrawn keeps its place. A lesson starts at the top, with a line above the part where
    // reading stopped last time. Every other screen goes back to its saved spot.
    const lesson = r.name === "q";
    if (lesson) {
      // Before 2026-12-29 the spot was saved in pixels (S.scroll): turn that into a part once.
      if (!sameScreen) stopAt = S.stop[hash] || partAt(S.scroll[hash] || 0);
      const part = stopAt && !gateShut() && lessonParts()[stopAt];
      if (part) part.before(h("p.stopmark", null, "You stopped here last time"));
    }
    restoreScroll(keepScroll && sameScreen ? y : lesson ? 0 : S.scroll[hash] || 0);
  }
  // The parts of the lesson on screen, in order: each teaching block, then each section after them.
  let stopAt = 0; // the part marked on this visit; it stays put while S.stop follows the reader
  const lessonParts = () => [...document.querySelectorAll("#view .learn > :not(.fnd-middle, .fnd-folded, .stopmark), #view .fnd-middle > :not(.stopmark), #view .learn ~ :not(.stopmark)")];
  const gateShut = () => !!document.querySelector("#view .gate");
  // The part being read when the page is scrolled to y: the one a quarter of the way down the screen.
  // Hidden (folded) parts have no size, so they are passed over. 0 means still at the start.
  function partAt(y) {
    if (gateShut()) return 0;
    const eye = window.innerHeight * 0.25 + y - window.scrollY;
    return Math.max(0, lessonParts().findIndex((el) => el.getBoundingClientRect().bottom > eye));
  }
  // Tools and long pages can grow after the first paint, so the scroll is restored again a moment later.
  function restoreScroll(y) {
    const at = current;
    const put = () => { if (current === at && lockY == null && Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); };
    put();
    if (!y) return;
    requestAnimationFrame(put);
    setTimeout(put, 120);
  }
  // Redraw the current screen without moving (after a merge from the backup, or a filter change).
  function refresh() {
    route(true);
  }

  // Remember the scroll position of each screen (on a lesson, the part being read), a few times a second
  // at most. The first part is not saved, so opening a lesson, or a glance at its top, keeps the old mark.
  let scrollTimer = null;
  function rememberScroll() {
    // While the statements panel is open the page is pinned in place (scrollY reads 0): not a position.
    if (!current || lockY != null) return;
    if (current.startsWith("#/q/")) {
      const i = partAt(window.scrollY);
      if (!i) return;
      S.stop[current] = i;
    } else S.scroll[current] = Math.round(window.scrollY);
    persist(true);
  }
  window.addEventListener("scroll", () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => { scrollTimer = null; rememberScroll(); }, 250);
  }, { passive: true });

  // ===================================================================================================
  // 5. Home
  // ===================================================================================================
  function counts(list) {
    const c = { got: 0, shaky: 0, missed: 0, none: 0, total: list.length };
    for (const q of list) c[ratingOf(q.id) || "none"]++;
    return c;
  }
  // The next lesson on the path: the first unrated Foundations lesson, then the first unrated Tier 1
  // question, then anything unrated. `questions` is sorted by `order`, and Foundations orders (0 to 99)
  // are below every interview question, so "first" is path order within each step.
  function nextUp() {
    return questions.find((q) => q.tier === 0 && !ratingOf(q.id)) ||
      questions.find((q) => q.tier === 1 && !ratingOf(q.id)) ||
      questions.find((q) => !ratingOf(q.id)) || null;
  }
  // Describe the saved "place" for the Continue button.
  function describePlace(hash) {
    const r = parse(hash);
    if (!r) return null;
    if (r.name === "q" && qById[r.arg]) return { label: "Continue the lesson", sub: plain(nameOf(qById[r.arg])) };
    if (r.name === "drill") return { label: "Continue the drill", sub: S.drill.cur && qById[S.drill.cur] ? plain(nameOf(qById[S.drill.cur])) : "Flashcards, weakest first" };
    if (r.name === "mock") {
      const m = S.mock.cur;
      if (m && m.i < m.ids.length) return { label: "Continue the mock", sub: "Question " + (m.i + 1) + " of " + m.ids.length };
      return null; // a finished mock is not somewhere to continue; Home falls back to Next up
    }
    if (r.name === "tool") {
      const t = IBP.tools[r.arg];
      return t ? { label: "Back to the tool", sub: t.title || r.arg } : null;
    }
    return null;
  }

  function pageHome(view) {
    view.appendChild(h("header.top", null, [h("h1", null, "IB Technicals"), h("p.lede", null, "Valuation, accounting and M&A questions, answered out loud.")]));

    if (!questions.length) {
      view.appendChild(h("section.card", null, [h("h2", null, "No questions yet"), h("p", null, "The question files have not loaded. If this is the first open, check the connection and reopen the app.")]));
      return;
    }

    if (!priv.count) view.appendChild(h("p.notice", null, ["These are the older lessons. ", h("a", { href: "#/settings" }, "Get yours in Settings")]));

    // Continue: straight back to where the last session stopped.
    const place = describePlace(S.place);
    const next = nextUp();
    const go = place ? S.place : next ? "#/q/" + encodeURIComponent(next.id) : "#/learn";
    view.appendChild(h("a.continue", { href: go }, [
      h("span.c-label", null, place ? place.label : next ? (Object.keys(S.q).length ? "Next question" : "Start here") : "Open Learn"),
      h("span.c-sub", null, place ? place.sub : next ? plain(nameOf(next)) : "Open the question list"),
    ]));

    // Next up: the first Foundations lesson not yet rated, else the first Tier 1 question, by path order.
    // (Skipped when Continue already points at it.)
    if (next && place && S.place !== "#/q/" + encodeURIComponent(next.id)) {
      view.appendChild(h("a.card.link-card", { href: "#/q/" + encodeURIComponent(next.id) }, [
        h("p.label", null, "Next up · " + (isFnd(next) ? "Foundations" : "Tier " + next.tier + " · " + topicShort(next.topic))),
        rich("p.card-ask", nameOf(next)),
      ]));
    }

    // What is waiting in Drill.
    const all = counts(questions);
    const due = all.missed + all.shaky;
    view.appendChild(h("a.card.link-card.drill-due", { href: "#/drill" }, [
      h("p.label", null, "Drill"),
      h("p.big-line", null, [h("b", null, String(due)), " to review"]),
      h("p.sub", null, due ? all.missed + " missed and " + all.shaky + " shaky come back first. " + all.none + " not tried yet." : all.none + " not tried yet. Missed and shaky cards come back first."),
    ]));

    // Progress by tier: got / shaky / missed / untouched.
    const prog = h("section.card", null, [h("h2", null, "Progress")]);
    for (const tier of TIER_LIST) {
      const list = questions.filter((q) => q.tier === tier);
      if (!list.length) continue;
      const c = counts(list);
      const bar = h("div.pbar", { role: "img", "aria-label": `${tierName(tier)}: ${c.got} got it, ${c.shaky} shaky, ${c.missed} missed, ${c.none} untouched` });
      for (const k of ["got", "shaky", "missed", "none"]) {
        if (!c[k]) continue;
        const seg = h("i." + k);
        seg.style.flexGrow = String(c[k]); // CSSOM style, allowed by the security policy
        bar.appendChild(seg);
      }
      prog.appendChild(h("div.tier-prog", null, [
        // Foundations reads "Foundations 3 of 15"; the interview tiers keep "Tier 1 · Must-know 3 of 27".
        h("p.tier-head", null, [h("b", null, tierName(tier)), tier === 0 ? "" : " · " + TIERS[tier], h("span.muted", null, " " + c.got + " of " + c.total)]),
        bar,
        h("p.legend", null, [
          h("span", null, [dot("got"), " " + c.got + " got"]),
          h("span", null, [dot("shaky"), " " + c.shaky + " shaky"]),
          h("span", null, [dot("missed"), " " + c.missed + " missed"]),
          h("span", null, [dot(null), " " + c.none + " untouched"]),
        ]),
      ]));
    }
    view.appendChild(prog);

    const last = S.mock.history[S.mock.history.length - 1];
    if (last) {
      view.appendChild(h("a.card.link-card", { href: "#/mock" }, [
        h("p.label", null, "Last mock · " + when(last.t)),
        h("p.big-line", null, [h("b", null, fmtScore(last.score)), " / " + last.ids.length]),
      ]));
    }
  }

  // ===================================================================================================
  // 6. Learn: the list
  // ===================================================================================================
  function pageLearn(view) {
    view.appendChild(h("header.top", null, [h("h1", null, "Learn"), h("p.lede", null, "Foundations first, then Tier 1. Each question page ends with the answer to say out loud.")]));
    const pick = S.learn.topic && (S.learn.topic === "all" || topicById[S.learn.topic]) ? S.learn.topic : "all";
    view.appendChild(chips(topicOptions(), pick, (id) => { S.learn.topic = id; persist(true); refresh(); }, "Filter by topic"));

    if (!questions.length) {
      view.appendChild(h("p.empty", null, "No questions have loaded yet."));
      return;
    }
    for (const tier of TIER_LIST) {
      const list = questions.filter((q) => q.tier === tier && (pick === "all" || q.topic === pick));
      if (!list.length) continue;
      const c = counts(list);
      const sec = h("section.tier", null, [h("h2.tier-title" + (pick !== "all" || tier === 0 ? ".stick" : ""), null, [tierTag(tier), h("span.muted", null, " " + c.got + "/" + c.total)])]);
      // Foundations is its own section at the top, with one line on what it is for. It has a single
      // topic (fnd), so the topic subheading would only repeat the section name and is left out.
      if (tier === 0) sec.appendChild(h("p.tier-desc", null, "The ideas the interview questions take for granted, built from scratch. Ideas, not interview questions: start here if the accounting feels like memorizing."));
      for (const t of topics) {
        const inTopic = list.filter((q) => q.topic === t.id);
        if (!inTopic.length) continue;
        // The heading stays at the top while its lessons scroll under it (.stick), so it names the tier too.
        const box = h("div");
        if (pick === "all" && tier !== 0) box.appendChild(h("h3.topic-title.stick", null, [t.title, h("span.muted", null, " · " + tierName(tier))]));
        const ul = h("ul.qlist");
        for (const q of inTopic) {
          const r = ratingOf(q.id);
          ul.appendChild(h("li", null, h("a.qrow", { href: "#/q/" + encodeURIComponent(q.id) }, [
            dot(r),
            // Foundations rows are numbered (1 to 15, by path order) and named by their title.
            isFnd(q) ? h("span.qrow-num", { "aria-label": "Lesson " + fndNumber(q) }, String(fndNumber(q))) : null,
            rich("span.qrow-ask", nameOf(q)), h("span.qrow-state." + (r || "none"), null, r ? RATINGS[r] : ""),
          ])));
        }
        box.appendChild(ul);
        sec.appendChild(box);
      }
      view.appendChild(sec);
    }
  }

  // ===================================================================================================
  // 7. A question page: ask, what is tested, prerequisites, the teaching blocks, then "Now say it".
  // ===================================================================================================
  function pageQuestion(view, id) {
    const q = qById[id];
    if (!q) {
      view.appendChild(h("section.card", null, [h("h1", null, "Not here yet"), h("p", null, "This question has not loaded. It may still be being written."), h("a.btn", { href: "#/learn" }, "Back to the list")]));
      return;
    }
    const e = entry(q.id);
    e.seen = Date.now();
    persist(true);

    view.appendChild(h("a.back", { href: "#/learn" }, "‹ Learn"));
    if (isFnd(q)) {
      // A Foundations lesson has one topic, so the label gives its place in the section instead.
      const fnd = questions.filter(isFnd);
      view.appendChild(h("p.label", null, "Foundations · Lesson " + (fnd.indexOf(q) + 1) + " of " + fnd.length));
    } else {
      view.appendChild(h("p.label", null, "Tier " + q.tier + " · " + TIERS[q.tier] + " · " + topicName(q.topic)));
    }
    // A Foundations page is headed by its title, with the plain question beneath it as the question.
    if (isFnd(q)) {
      view.appendChild(rich("h1.ask", nameOf(q)));
      if (nameOf(q) !== q.ask) view.appendChild(rich("p.fnd-ask", q.ask));
    } else view.appendChild(rich("h1.ask", q.ask));
    if (Array.isArray(q.alsoAsked) && q.alsoAsked.length) {
      view.appendChild(h("div.also", null, [h("p.label", null, "Also asked as"), h("ul", null, q.alsoAsked.map((a) => rich("li", a)))]));
    }
    if (q.testing) view.appendChild(h("div.testing", null, [h("p.label", null, isFnd(q) ? "Why this comes first" : "What they're testing"), rich("p", q.testing)]));

    // Prerequisites: links to the questions to do first, with their rating, or "coming" if not loaded.
    if (Array.isArray(q.prereq) && q.prereq.length) {
      view.appendChild(h("div.prereq", null, [
        h("p.label", null, "Do these first"),
        h("div.pre-links", null, q.prereq.map((pid) => qById[pid]
          ? h("a.pre", { href: "#/q/" + encodeURIComponent(pid) }, [dot(ratingOf(pid)), rich("span", nameOf(qById[pid]))])
          : h("span.pre.pending", null, [dot(null), h("span", null, pid + " (coming)")]))),
      ]));
    }

    const blocks = Array.isArray(q.learn) ? q.learn : [];
    const learn = h("section.learn");
    view.appendChild(learn);
    // The pinned "{Company}'s statements" button, when the blocks built on this page point at lines
    // of a company's statements (section 7b). Before a prediction is made, only the predict block is
    // built (the gate below), so only its references count. Lessons without references get nothing new.
    const shut = blocks.length > 0 && blocks[0] && blocks[0].type === "predict" && predChoice(blocks[0], e, 0) == null;
    statementsBar(q, view, shut ? blocks.slice(0, 1) : blocks);

    // The prediction gate (docs/FOUNDATIONS.md section 7). When the first block is a `predict`, nothing
    // after it is even built until an option is chosen: not the lesson, not the answer to say, not the
    // terms. Building it hidden would still let it be scrolled to or read aloud by the screen reader, and
    // the point is to commit before being taught.
    const gated = blocks.length > 0 && blocks[0] && blocks[0].type === "predict";
    if (gated && predChoice(blocks[0], e, 0) == null) {
      learn.appendChild(predictBlock(blocks[0], q, 0, { onChoose: () => refresh() }));
      learn.appendChild(h("div.gate", { role: "note" }, [
        h("p.gate-t", null, "Make your prediction to continue"),
        h("p.gate-s", null, "The lesson opens once you have chosen. A wrong guess costs nothing: it is where the lesson starts."),
      ]));
      view.appendChild(prevNext(q));
      return;
    }

    if (gated) fastPathLesson(learn, blocks, q, e);
    else blocks.forEach((b, i) => {
      const el = renderBlock(b, q, i);
      if (el) learn.appendChild(el);
    });

    view.appendChild(sayItSection(q, e));
    view.appendChild(rateSection(q));
    const un = unlocksSection(q);
    if (un) view.appendChild(un);
    view.appendChild(termsSection(q, e));
    view.appendChild(prevNext(q));
    if (hasFndBlocks(q)) view.appendChild(h("div.row-actions.page-actions", null, resetPageButton(q)));
  }

  // The blocks of a gated (Foundations) lesson after the prediction has been made. With a right
  // prediction the reader may take the fast path: "Skip to the problem" folds everything between the
  // prediction and the last `try` block into one "Show the full lesson" control and scrolls to the
  // problem. Nothing is removed, only folded, so one tap brings the lesson back. Whether it is folded is
  // saved (entry.open.skip), so the page reopens the way it was left. Folding is done by hiding a wrapper
  // instead of redrawing the page, so the scroll to the problem is not undone by the redraw's own
  // scroll restore.
  function fastPathLesson(learn, blocks, q, e) {
    const pred = blocks[0];
    const right = isRightPick(pred, predChoice(pred, e, 0));
    let tryAt = -1;
    blocks.forEach((b, i) => { if (b && b.type === "try") tryAt = i; });
    // The fast path needs a problem to jump to and something in between to fold.
    const canSkip = right && tryAt > 1;
    const middle = h("div.fnd-middle");
    const folded = h("div.fnd-folded");
    const showAll = h("button.btn.soft.wide", { type: "button" }, "Show the full lesson");
    folded.append(h("p.sub", null, "You skipped " + plural(tryAt - 1, "part") + " of the lesson."), showAll);
    let tryEl = null;

    function setFolded(on, scroll) {
      if (on) e.open.skip = 1;
      else delete e.open.skip;
      middle.hidden = on;
      folded.hidden = !on;
      if (scroll && on && tryEl) tryEl.scrollIntoView({ block: "start", behavior: "smooth" });
    }
    function toggle(on) {
      setFolded(on, true);
      touch(q.id);
      persist();
    }

    learn.appendChild(predictBlock(pred, q, 0, canSkip ? { onSkip: () => toggle(true) } : null));
    if (!canSkip) {
      for (let i = 1; i < blocks.length; i++) { const el = renderBlock(blocks[i], q, i); if (el) learn.appendChild(el); }
      return;
    }
    for (let i = 1; i < tryAt; i++) { const el = renderBlock(blocks[i], q, i); if (el) middle.appendChild(el); }
    learn.append(folded, middle);
    for (let i = tryAt; i < blocks.length; i++) {
      const el = renderBlock(blocks[i], q, i);
      if (!el) continue;
      if (i === tryAt) tryEl = el;
      learn.appendChild(el);
    }
    showAll.addEventListener("click", () => toggle(false));
    setFolded(!!e.open.skip, false);
  }

  // Which option of a predict block was chosen, or null if none (or if the saved number no longer fits
  // the options, because the lesson was rewritten since).
  function predChoice(b, e, i) {
    const k = e.pred[i];
    const n = b && Array.isArray(b.options) ? b.options.length : 0;
    return Number.isInteger(k) && k >= 0 && k < n ? k : null;
  }
  const isRightPick = (b, k) => k != null && !!(b.options[k] && b.options[k].right === true);

  // Does this page hold any Foundations block state (prediction, problem, sorting)? Only those pages get
  // the "Reset this page" action.
  const hasFndBlocks = (q) => (q.learn || []).some((b) => b && (b.type === "predict" || b.type === "try" || b.type === "sort"));

  // "Reset this page": clears the prediction (the only way to make it again), the problem reveals and
  // hints, the sorting set, the fast-path fold, and the quiz answers and step positions of this page.
  // The rating and its history are kept: they are the record of progress, not the page's state.
  // `touch` makes this the newest version of the record, so a backup merge keeps the reset.
  function resetPageButton(q) {
    return confirmButton("Reset this page", "Clear your prediction and answers on this page?", "Reset", () => {
      const e = entry(q.id);
      e.pred = {};
      e.sort = {};
      e.quiz = {};
      e.steps = {};
      for (const k of Object.keys(e.open)) if (/^(try|hint)\d+$|^skip$/.test(k)) delete e.open[k];
      delete S.stop[current];
      delete S.scroll[current];
      stopAt = 0;
      touch(q.id);
      persist();
      window.scrollTo(0, 0);
      refresh();
    });
  }

  // "Where this shows up": links to the interview lessons this idea is needed for. Ids that have not
  // loaded (the lesson is not written yet) are skipped silently; test.js warns about them instead.
  function unlocksSection(q) {
    const ids = Array.isArray(q.unlocks) ? q.unlocks.filter((x) => typeof x === "string" && qById[x] && x !== q.id) : [];
    if (!ids.length) return null;
    return h("div.prereq.unlocks", null, [
      h("p.label", null, "Where this shows up"),
      h("div.pre-links", null, ids.map((pid) => h("a.pre", { href: "#/q/" + encodeURIComponent(pid) }, [dot(ratingOf(pid)), rich("span", nameOf(qById[pid]))]))),
    ]);
  }

  // One teaching block. Only these eleven types exist (the last three, predict, try and sort, are for
  // Foundations lessons); anything else is skipped (test.js reports it).
  // A block that carries `lines` or `refs` (references into the statements, section 7b) gets the strip of those
  // lines above its text, below its title if it has one, and the class has-stmt on its outer element
  // (the nearest-strip calculation measures that element). A block without `lines`, or whose
  // references all fail to resolve, is drawn exactly as before: same elements, same classes.
  function renderBlock(b, q, i) {
    if (!b || typeof b !== "object") return null;
    switch (b.type) {
      case "p": {
        const strip = blockStrip(b);
        // A paragraph has no box of its own, so the strip and the paragraph share a plain wrapper.
        return strip ? h("div.b-lines.has-stmt", null, [strip, rich("p.b-p", b.html)]) : rich("p.b-p", b.html);
      }
      case "why": {
        const strip = blockStrip(b);
        return h("aside.why", { class: strip ? "has-stmt" : null }, [rich("p.why-t", b.title || "Why?"), strip, rich("div.why-b", b.html)]);
      }
      case "steps": return stepsBlock(b, q, i);
      case "example": return exampleBlock(b);
      case "table": return tableBlock(b);
      case "bars": return barsBlock(b);
      case "quiz": return quizBlock(b, q, i);
      case "tool": return toolBlock(b, "q:" + q.id + ":" + i, b.preset);
      // A predict block that is not the first block has no gate in front of the page; it still locks
      // after the choice. (test.js only allows it first; this is the fallback for a mistake.)
      case "predict": return predictBlock(b, q, i, null);
      case "try": return tryBlock(b, q, i);
      case "sort": return sortBlock(b, q, i);
      default:
        console.warn("IBP: unknown block type " + b.type + " in " + q.id);
        return null;
    }
  }

  // A tap-through sequence. The current step is saved per question and block, so a half-finished
  // sequence reopens at the same step.
  // Statements (section 7b): `lines` on the block itself draws one strip under the block's title, for
  // every step; `lines` on a step draws that step's strip inside the step, under the step's title, and
  // it changes as he moves between steps. When any strip is involved, moving to another step keeps the
  // card's top edge exactly where it was on screen, so a strip that grows or shrinks never shifts the
  // card under his eyes (only the part below the strip moves).
  function stepsBlock(b, q, i) {
    const steps = Array.isArray(b.steps) ? b.steps : [];
    const n = steps.length;
    const e = entry(q.id);
    let at = Math.min(Math.max(0, e.steps[i] | 0), Math.max(0, n - 1));
    const topStrip = blockStrip(b);
    const anyStrip = !!topStrip || steps.some((s) => s && resolveRefs(blockRefs(s)).length > 0);
    const box = h("section.steps", { "aria-label": plain(b.title) || "Steps", class: anyStrip ? "has-stmt" : null });
    const head = h("div.steps-head", null, [rich("h3.steps-title", b.title || "")]);
    const count = h("p.steps-count", { "aria-live": "polite" });
    const dots = h("div.steps-dots", { "aria-hidden": "true" }, steps.map(() => h("i")));
    const body = h("div.steps-body");
    const back = h("button.btn.soft", { type: "button" }, "Back");
    const next = h("button.btn.pri", { type: "button" }, "Next");
    add(box, [head, topStrip, count, dots, body, h("div.steps-ctl", null, [back, next])]);

    function draw() {
      const s = steps[at] || {};
      // Where the card's top is now (only measured when a strip can change the card's height).
      const keep = anyStrip && box.isConnected ? box.getBoundingClientRect().top : null;
      body.textContent = "";
      add(body, [rich("p.step-title", s.title || ""), anyStrip ? stripFor(blockRefs(s), s.hi) : null, rich("div.step-html", s.html || "")]);
      count.textContent = "Step " + (at + 1) + " of " + n;
      Array.from(dots.children).forEach((d, k) => (d.className = k < at ? "done" : k === at ? "on" : ""));
      back.disabled = at === 0;
      next.textContent = at === n - 1 ? "Start over" : "Next";
      if (keep != null) {
        // Undo any movement of the card's top (the browser's own scroll anchoring may have moved the
        // page when the old step was removed): scroll by exactly the difference.
        const moved = box.getBoundingClientRect().top - keep;
        if (Math.abs(moved) >= 0.5) window.scrollBy(0, moved);
        stmtBarUpdate(); // the strip on screen changed, so the pinned button's company may have too
      }
    }
    function goTo(k) {
      at = k;
      e.steps[i] = at;
      touch(q.id);
      persist();
      draw();
    }
    back.addEventListener("click", () => at > 0 && goTo(at - 1));
    next.addEventListener("click", () => goTo(at === n - 1 ? 0 : at + 1));
    if (n) draw();
    return box;
  }

  // A worked example: one row of arithmetic per line, stacked so it never runs off a phone screen.
  // Its statement references are under `refs` (its `lines` are the rows); their strip goes under the
  // title, above the rows.
  function exampleBlock(b) {
    const strip = blockStrip(b);
    return h("section.example", { class: strip ? "has-stmt" : null }, [
      b.title ? rich("h3.ex-title", b.title) : null,
      strip,
      h("div.ex-lines", null, (b.lines || []).map((l) => h("div.ex-line", null, [
        rich("div.ex-label", l.label || ""),
        h("div.ex-calc", null, [l.math ? rich("span.ex-math", l.math) : null, l.result != null && l.result !== "" ? rich("span.ex-res", String(l.result)) : null]),
      ]))),
      b.note ? rich("p.note", b.note) : null,
    ]);
  }

  // A small table (at most four short columns). It sits in a wrapper that scrolls sideways as a last
  // resort, so the page itself can never get wider than the screen.
  function tableBlock(b) {
    const head = Array.isArray(b.head) ? b.head : [];
    const strip = blockStrip(b);
    return h("figure.tbl", { class: strip ? "has-stmt" : null }, [
      b.caption ? rich("figcaption", b.caption) : null,
      strip,
      h("div.tbl-wrap", null, h("table", null, [
        head.length ? h("thead", null, h("tr", null, head.map((c) => rich("th", c)))) : null,
        h("tbody", null, (b.rows || []).map((row) => h("tr", null, (row || []).map((c) => rich("td", c == null ? "" : String(c)))))),
      ])),
      b.note ? rich("p.note", b.note) : null,
    ]);
  }

  // Who owns what, or who gets what, drawn as bars: one bar per row, each split into named parts sized by
  // `value`. The name and figure are always written out (under each part, or in a list), so nothing rests on colour
  // alone. A name keeps its colour from bar to bar (first come, first served).
  function barsBlock(b) {
    const strip = blockStrip(b);
    const names = [];
    (b.rows || []).forEach((r) => (r.parts || []).forEach((p) => { if (names.indexOf(p.name) < 0) names.push(p.name); }));
    return h("figure.bars", { class: strip ? "has-stmt" : null }, [
      b.caption ? rich("figcaption", b.caption) : null,
      strip,
      (b.rows || []).map((r) => {
        const parts = (r.parts || []).filter((p) => p.value > 0);
        const total = parts.reduce((t, p) => t + p.value, 0);
        const colour = (p) => h("i.bars-c" + (names.indexOf(p.name) % 6), { "aria-hidden": "true" });
        // On a phone a letter takes about 2.1% of the bar. A word that does not fit under its part would
        // break mid-word, so then the names go in a list under the bar.
        const tight = parts.some((p) => Math.max(...(p.name + " " + p.show).split(/\s+/).map((w) => w.length)) * 2.1 > 100 * p.value / total);
        const text = (p) => [rich("span", p.name), rich("b", p.show)];
        const row = h("div.bars-row", null, parts.map((p) => h("div.bars-part", null, [colour(p), tight ? null : text(p)])));
        row.style.gridTemplateColumns = parts.map((p) => "minmax(0, " + p.value + "fr)").join(" ");
        return [rich("p.bars-label", r.label), row,
          tight ? h("div.bars-key", null, parts.map((p) => h("div", null, [colour(p), text(p)]))) : null];
      }),
      b.note ? rich("p.note", b.note) : null,
    ]);
  }

  // A content field that may be one string or a list of short paragraphs, as a list. Empty entries are
  // dropped, so a stray "" or null never prints a blank line (or the word "null").
  function paraList(v) {
    const list = Array.isArray(v) ? v : [v];
    return list.filter((x) => x != null && String(x).trim() !== "");
  }

  // The question of a quiz or prediction (docs/FOUNDATIONS.md 8.2). `q` is a string, drawn exactly as
  // before (one bold line), or an array: the last entry is the question (bold, as before) and the
  // entries before it are setup lines in normal weight above it.
  function questionText(qv) {
    if (!Array.isArray(qv)) return rich("p.quiz-q", qv);
    const list = paraList(qv);
    return list.map((s, k) => rich(k === list.length - 1 ? "p.quiz-q" : "p.quiz-setup", s));
  }

  // <option-order>  (test.js runs this exact block to check and report option positions: keep it plain
  // JavaScript with no page code in it, and keep the two marker lines.)
  //
  // The options of a predict or quiz block are shown in a fixed shuffled order, so the right answer is
  // not always in the same place (in the files it is usually second) and he has to pick by meaning, not
  // by position. The order comes from a hash of the salt, the lesson id and the block's index: the same
  // on every device and every reload, with nothing saved. Everything saved (the choice, `right`, `a`)
  // stays an index into the option list as written in the file, so earlier choices still point at the
  // option he picked and nothing needs migrating.
  // OPTION_SALT was picked (see the report in test.js) so the right answer lands about equally often in
  // each shown position across the Foundations predictions, without long runs of one position in path
  // order. Changing it reorders every lesson's options.
  const OPTION_SALT = "ibp-opt-6402";
  // Option wording that only makes sense in a fixed order ("Both", "None of the above", "the first").
  // test.js warns about it; outside Foundations such a block is left in file order automatically.
  const ORDER_WORDS = /^\s*(both|neither|all|none)\b|\b(all|none) of the above\b|\bthe above\b|\bthe (first|second|third)\b|\b(both|neither) of\b|\boption [a-d]\b/i;
  const orderDependent = (texts) => texts.some((t) => ORDER_WORDS.test(String(t == null ? "" : t).replace(/<[^>]*>/g, " ")));
  // FNV-1a: a small, well-spread 32-bit hash of a string.
  function hash32(s) {
    let x = 0x811c9dc5;
    for (let k = 0; k < s.length; k++) { x ^= s.charCodeAt(k); x = Math.imul(x, 0x01000193) >>> 0; }
    return x >>> 0;
  }
  // The display order of a block's options, as a list of file indexes: shown position p holds option
  // order[p]. File order when the block opts out (`fixedOrder: true`) or, outside Foundations (tier 1
  // to 3), when its wording depends on order. Otherwise a Fisher-Yates shuffle driven by a tiny seeded
  // generator (mulberry32), seeded from salt + lesson id + block index.
  function optionOrder(qid, tier, i, b, texts) {
    const order = texts.map((_, k) => k);
    if (!b || b.fixedOrder === true || order.length < 2) return order;
    if (tier !== 0 && orderDependent(texts)) return order;
    let seed = hash32(OPTION_SALT + "|" + qid + "|" + i);
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) >>> 0;
      let t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let k = order.length - 1; k > 0; k--) {
      const j = Math.floor(rnd() * (k + 1));
      const tmp = order[k]; order[k] = order[j]; order[j] = tmp;
    }
    return order;
  }
  // </option-order>

  // A one-question check with immediate feedback. The chosen option is saved (as its file index).
  function quizBlock(b, q, i) {
    const e = entry(q.id);
    const strip = blockStrip(b);
    const box = h("section.quiz", { class: strip ? "has-stmt" : null }, [h("p.label", null, "Quick check"), strip, questionText(b.q)]);
    const opts = h("div.quiz-opts");
    const fb = h("div.quiz-fb", { "aria-live": "polite" });
    box.append(opts, fb);
    function draw() {
      const picked = e.quiz[i];
      const answered = picked != null;
      opts.textContent = "";
      // Drawn in the block's shuffled order; k is always the option's index in the file.
      const list = b.options || [];
      optionOrder(q.id, q.tier, i, b, list).forEach((k) => {
        const o = list[k];
        let cls = "";
        if (answered) cls = k === b.a ? "right" : k === picked ? "wrong" : "dim";
        opts.appendChild(h("button.opt", { type: "button", class: cls, disabled: answered, onclick: () => choose(k) }, rich("span", o)));
      });
      fb.textContent = "";
      if (answered) {
        fb.append(
          h("p." + (picked === b.a ? "ok" : "no"), null, picked === b.a ? "Right." : "Not quite."),
          b.why ? rich("p.quiz-why", b.why) : null,
          h("button.linkbtn", { type: "button", onclick: () => choose(null) }, "Try again")
        );
      }
    }
    function choose(k) {
      if (k == null) delete e.quiz[i];
      else e.quiz[i] = k;
      touch(q.id);
      persist();
      draw();
    }
    draw();
    return box;
  }

  // The prediction (Foundations). He commits to one option before being taught. Like a quiz, but:
  // the choice is final (no "Try again": a prediction that can be retaken is not a prediction; "Reset
  // this page" at the bottom of the page is the deliberate way back), the feedback is the chosen
  // option's own `because` (why that idea is tempting and where it goes wrong, or why it is right), and
  // a right choice can offer "Skip to the problem" (hooks.onSkip, supplied by the page).
  // hooks.onChoose lets the page redraw itself to lift the gate; without it the block redraws alone.
  function predictBlock(b, q, i, hooks) {
    const e = entry(q.id);
    const options = Array.isArray(b.options) ? b.options : [];
    const strip = blockStrip(b);
    const box = h("section.quiz.predict", { class: strip ? "has-stmt" : null }, [h("p.label", null, "Predict first"), strip, questionText(b.q)]);
    const opts = h("div.quiz-opts", { role: "group", "aria-label": "Your prediction" });
    const fb = h("div.quiz-fb", { "aria-live": "polite" });
    box.append(opts, fb);
    function draw() {
      const picked = predChoice(b, e, i);
      const answered = picked != null;
      opts.textContent = "";
      // Drawn in the block's shuffled order; k is always the option's index in the file, which is what
      // is saved (e.pred) and what `right` and `because` belong to.
      optionOrder(q.id, q.tier, i, b, options.map((o) => o && o.text)).forEach((k) => {
        const o = options[k];
        const ok = !!(o && o.right === true);
        let cls = "";
        if (answered) cls = ok ? "right" : k === picked ? "wrong" : "dim";
        opts.appendChild(h("button.opt", {
          type: "button", class: cls, disabled: answered, onclick: () => choose(k),
          "aria-label": answered && k === picked ? "Your prediction: " + plain(o && o.text) : null,
        }, [rich("span", o && o.text), answered && k === picked ? h("span.opt-tag", null, "Your prediction") : null]));
      });
      fb.textContent = "";
      if (!answered) return;
      const right = isRightPick(b, picked);
      const because = options[picked] && options[picked].because ? String(options[picked].because) : "";
      // Some reasons already open with the verdict ("Right. ...", "Yes. ..."); the page's own "Right." /
      // "Not quite." is then left out so it does not read "Right. Right." The coloured options still show
      // which was right. ("Right number, but..." on a wrong option does not count: no stop after the word.)
      const saysVerdict = right ? /^(right|yes|correct)[.!:]/i.test(plain(because).trim()) : /^(not quite|no|wrong)[.!:]/i.test(plain(because).trim());
      add(fb, [
        saysVerdict ? null : h("p." + (right ? "ok" : "no"), null, right ? "Right." : "Not quite."),
        because ? rich("p.quiz-why" + (saysVerdict ? ".lead" : ""), because) : null,
      ]); // add(), not append(): append() would print a skipped (null) part as the text "null"
      if (right && hooks && hooks.onSkip) {
        add(fb, [
          h("button.btn.pri.wide", { type: "button", onclick: hooks.onSkip }, "Skip to the problem"),
          h("p.sub.center", null, "Or read on: the whole lesson is below."),
        ]);
      }
    }
    function choose(k) {
      if (predChoice(b, e, i) != null) return; // already made: a prediction is not changed
      e.pred[i] = k;
      touch(q.id);
      persist();
      if (hooks && hooks.onChoose) hooks.onChoose();
      else draw();
    }
    draw();
    return box;
  }

  // A problem he answers himself (Foundations, the last block). The prompt, an optional hint behind a
  // tap, then "Show answer". Both reveals are saved in entry.open ("hint<n>", "try<n>") like every other
  // reveal on the page, so they come back after closing the app and travel with the backup.
  // The block has an id so the fast path can scroll to it.
  //
  // Laid out for reading on a phone (docs/FOUNDATIONS.md 8.2); every part but the prompt is optional:
  //   prompt      string, or array of short paragraphs. With `asks` the prompt is only setup, so it is
  //               normal weight. Without `asks` it holds the question: a string is one bold paragraph
  //               (exactly the old look); in an array the last paragraph is bold and the others normal.
  //   facts       bulleted list under the small label `factsLabel` (default "What you know")
  //   same        one short paragraph under the small label "What stays the same"
  //   asks        numbered questions (bold)
  //   answers     shown on reveal: numbered to match `asks`, one working step per line (split on <br>)
  //   answer      shown on reveal after `answers`: the closing paragraph(s), string or array
  // A record with only a string prompt and an answer draws exactly as it always has.
  function tryBlock(b, q, i) {
    const e = entry(q.id);
    const asks = paraList(Array.isArray(b.asks) ? b.asks : null);
    const facts = paraList(Array.isArray(b.facts) ? b.facts : null);
    const answers = paraList(Array.isArray(b.answers) ? b.answers : null);
    const prompt = paraList(b.prompt);
    let promptEls;
    if (!Array.isArray(b.prompt) && !asks.length) promptEls = rich("p.try-q", b.prompt); // the old look
    else promptEls = prompt.map((s, k) => rich(!asks.length && k === prompt.length - 1 ? "p.try-q" : "p.try-setup", s));
    const strip = blockStrip(b);
    const box = h("section.try", { id: "blk-" + i, class: strip ? "has-stmt" : null }, [h("p.label", null, "Your turn"), strip, promptEls]);
    if (facts.length) {
      box.appendChild(h("div.try-part", null, [
        h("p.label", null, b.factsLabel && String(b.factsLabel).trim() ? plain(b.factsLabel) : "What you know"),
        h("ul.try-facts", null, facts.map((f) => rich("li", f))),
      ]));
    }
    if (b.same != null && String(b.same).trim() !== "") {
      box.appendChild(h("div.try-part", null, [h("p.label", null, "What stays the same"), rich("p.try-same", b.same)]));
    }
    if (asks.length) box.appendChild(numberedList("ol.try-asks", asks, (s) => rich("div.try-n-body", s)));
    if (b.hint) {
      const slot = h("div.try-hint");
      const drawHint = () => {
        slot.textContent = "";
        if (e.open["hint" + i]) slot.appendChild(h("p", null, [h("b", null, "Hint: "), rich("span", b.hint)]));
        else slot.appendChild(h("button.linkbtn", { type: "button", onclick: () => { e.open["hint" + i] = 1; touch(q.id); persist(); drawHint(); } }, "Show a hint"));
      };
      drawHint();
      box.appendChild(slot);
    }
    box.appendChild(h("p.sub", null, "Say your answer out loud first."));
    // Old records keep their exact answer (one <p> per paragraph, even an empty one); new records with
    // numbered answers drop empty closing paragraphs so an absent `answer` adds nothing.
    const paras = answers.length ? paraList(b.answer) : Array.isArray(b.answer) ? b.answer : [b.answer];
    box.appendChild(reveal(q, "try" + i, "Show answer", "Hide answer", () =>
      h("div.try-a", null, [
        answers.length ? numberedList("ol.try-answers", answers, answerSteps) : null,
        paras.map((p) => rich("p", p)),
      ])));
    return box;
  }

  // A numbered list whose numbers are drawn by the page (not the browser's list marker), so the
  // questions and the answers use the same number column and "2" in the answers sits exactly under
  // where "2" sat in the questions. role="list" keeps it a list for VoiceOver, which drops list
  // semantics when list-style is none. make(entry) draws one entry's body.
  function numberedList(sel, list, make) {
    return h(sel, { role: "list" }, list.map((s, k) => h("li.try-n", null, [h("span.try-n-num", null, (k + 1) + "."), make(s)])));
  }

  // One numbered answer: the working, one step per line. The writer joins steps with <br>; each step
  // becomes its own line so a long calculation wraps under itself instead of running into the next step.
  function answerSteps(s) {
    const steps = String(s).split(/<br\s*\/?>/i).filter((x) => x.trim() !== "");
    return h("div.try-n-body.try-steps", null, steps.map((x) => rich("div.try-step", x)));
  }

  // Mixed sorting practice (Foundations). One item at a time, in a shuffled order; he taps a bin; the
  // right bin and the item's `why` show at once; a running score; a summary of the misses at the end;
  // "Go again" reshuffles and clears.
  // Saved per block in entry.sort[n] = { order, at, picks }:
  //   order: item numbers in the shuffled order. It is generated once and saved, so reopening the page
  //          shows the same next item rather than a new shuffle (a reshuffle mid-set would repeat some
  //          items and skip others).
  //   at:    the position being shown (equal to the number of items when the set is finished)
  //   picks: the bin id chosen at each position so far; picks[at] present means its feedback is showing.
  // The score is always recounted from picks, never stored, so it cannot drift from the answers.
  function sortBlock(b, q, i) {
    const e = entry(q.id);
    const items = Array.isArray(b.items) ? b.items : [];
    const bins = Array.isArray(b.bins) ? b.bins.filter((x) => x && x.id != null) : [];
    if (!items.length || !bins.length) return null;
    const n = items.length;
    const binLabel = (id) => { const x = bins.find((y) => y.id === id); return x ? plain(x.label || x.id) : String(id); };
    const itemAt = (s, k) => items[s.order[k]] || {};
    const hasStrip = resolveRefs(blockRefs(b)).length > 0;
    const box = h("section.sort", { "aria-label": plain(b.title) || "Sorting practice", class: hasStrip ? "has-stmt" : null });

    // The saved set, or a new one if there is none or it no longer fits the items (the lesson changed).
    // A new shuffle is saved quietly and without touch(): generating an order is not progress, and
    // stamping the record as changed just for opening the page could make it win a backup merge over a
    // real rating made on another device. The first tap on a bin stamps it.
    function state() {
      let s = e.sort[i];
      const fits = s && typeof s === "object" && Array.isArray(s.order) && s.order.length === n &&
        new Set(s.order).size === n && s.order.every((k) => Number.isInteger(k) && k >= 0 && k < n) &&
        Array.isArray(s.picks) && s.picks.length <= n;
      if (!fits) {
        s = e.sort[i] = { order: shuffle(items.map((_, k) => k)), at: 0, picks: [] };
        persist(true);
      }
      if (!Number.isInteger(s.at) || s.at < 0) s.at = 0;
      if (s.at > n) s.at = n;
      if (s.at > s.picks.length) s.at = s.picks.length; // never past an unanswered item
      return s;
    }
    const isRight = (s, k) => s.picks[k] != null && s.picks[k] === itemAt(s, k).bin;
    const rightCount = (s) => s.picks.reduce((t, _, k) => t + (isRight(s, k) ? 1 : 0), 0);
    function save() { touch(q.id); persist(); draw(); }

    function draw() {
      const s = state();
      box.textContent = "";
      // The strip is drawn afresh with the rest of the block on every redraw.
      add(box, [h("p.label", null, "Sort them"), rich("h3.sort-title", b.title || "Which is it?"), hasStrip ? blockStrip(b) : null]);
      if (b.intro) box.appendChild(rich("p.sub.sort-intro", b.intro));
      const score = rightCount(s);

      if (s.at >= n) {
        // The summary: score, then every miss with the right bin and the reason.
        const misses = s.order.map((_, k) => k).filter((k) => !isRight(s, k));
        add(box, [
          h("p.sort-score", null, [h("b", null, String(score)), " of " + n + " right"]),
          misses.length ? h("p.label", null, "Look again at these") : h("p", null, "All of them right."),
          misses.length ? h("ul.sort-misses", null, misses.map((k) => h("li", null, [
            rich("p.sort-miss-t", itemAt(s, k).text),
            h("p.sort-miss-b", null, [h("b", null, binLabel(itemAt(s, k).bin)), s.picks[k] != null ? " · you said " + binLabel(s.picks[k]) : ""]),
            itemAt(s, k).why ? rich("p.sort-miss-why", itemAt(s, k).why) : null,
          ]))) : null,
          h("button.btn.soft.wide", { type: "button", onclick: () => {
            e.sort[i] = { order: shuffle(items.map((_, k) => k)), at: 0, picks: [] };
            save();
          } }, "Go again"),
        ]);
        return;
      }

      const it = itemAt(s, s.at);
      const picked = s.picks[s.at];
      const answered = picked != null;
      const done = s.picks.length; // answered so far, including this one once it is picked
      add(box, [
        h("p.sort-count", { "aria-live": "polite" }, "Item " + (s.at + 1) + " of " + n + " · Score " + score + " of " + done),
        h("div.steps-dots", { "aria-hidden": "true" }, items.map((_, k) => h("i", { class: k < s.at || (k === s.at && answered) ? (isRight(s, k) ? "ok" : "bad") : k === s.at ? "on" : "" }))),
        rich("p.sort-item", it.text),
      ]);
      const grid = h("div.sort-bins" + (bins.length === 2 ? ".two" : ""), { role: "group", "aria-label": "Choose where it goes" });
      bins.forEach((bin) => {
        let cls = "";
        if (answered) cls = bin.id === it.bin ? "right" : bin.id === picked ? "wrong" : "dim";
        grid.appendChild(h("button.sort-bin", { type: "button", class: cls, disabled: answered, onclick: () => {
          if (s.picks[s.at] != null) return;
          s.picks[s.at] = bin.id;
          save();
        } }, rich("span", bin.label || bin.id)));
      });
      box.appendChild(grid);
      if (answered) {
        const ok = picked === it.bin;
        add(box, [
          h("div.quiz-fb", { "aria-live": "polite" }, [
            h("p." + (ok ? "ok" : "no"), null, ok ? "Right." : "Not quite: " + binLabel(it.bin) + "."),
            it.why ? rich("p.quiz-why", it.why) : null,
          ]),
          h("button.btn.pri.wide", { type: "button", onclick: () => {
            s.at += 1;
            save();
            // Keep the next item in view: the block may have been scrolled past while reading the reason.
            if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
          } }, s.at + 1 >= n ? "See the score" : "Next item"),
        ]);
      }
    }
    draw();
    return box;
  }

  // Embed an interactive tool. If the tool is not registered (tools.js missing or still loading), only
  // the caption is shown, quietly, because every page must make sense without its tool.
  function toolBlock(b, key, preset) {
    const tool = IBP.tools[b.id];
    const strip = blockStrip(b); // statements strip (section 7b), above the caption
    if (!tool || typeof tool.mount !== "function") {
      const cap = b.caption ? rich("p.tool-cap.alone", b.caption) : null;
      return strip ? h("div.b-lines.has-stmt", null, [strip, cap]) : cap;
    }
    const mountEl = h("div.tool-mount");
    const fig = h("figure.toolbox", { class: strip ? "has-stmt" : null }, [strip, b.caption ? rich("figcaption.tool-cap", b.caption) : null, mountEl]);
    mountTool(tool, mountEl, key, preset);
    return fig;
  }
  // Hand the tool its saved state, and save whatever it gives back to save().
  function mountTool(tool, el, key, preset) {
    const saved = S.tools[key];
    try {
      tool.mount(el, {
        preset: preset,
        state: saved && saved.s != null ? saved.s : undefined,
        save(obj) {
          S.tools[key] = { u: Date.now(), s: obj };
          persist();
        },
      });
    } catch (err) {
      console.error("IBP: tool failed to start", err);
      el.textContent = "";
      el.appendChild(h("p.muted", null, "This tool could not start."));
    }
  }

  // "Now say it": the skeleton first, then the full answer on a tap, then follow-ups and traps.
  // Each reveal is saved, so the page reopens with the same layers open.
  function sayItSection(q, e) {
    // A Foundations lesson ends with the idea in one breath (25 to 80 words), not an interview answer,
    // so its labels say so; the mechanics (skeleton, then a saved reveal) are the same.
    const fnd = isFnd(q);
    const sec = h("section.sayit", null, [h("h2", null, "Now say it")]);
    if (Array.isArray(q.skeleton) && q.skeleton.length) {
      sec.appendChild(h("div.skeleton", null, [h("p.label", null, fnd ? "The beats" : "The skeleton: say these beats"), h("ol", null, q.skeleton.map((s) => rich("li", s)))]));
    }
    sec.appendChild(reveal(q, "say", fnd ? "Show the idea in one breath" : "Show the full answer", fnd ? "Hide it" : "Hide the full answer", () =>
      h("div.say", null, (fnd ? [h("p.label", null, "The idea in one breath")] : []).concat((q.say || []).map((p) => rich("p", p))))));

    if (Array.isArray(q.followUps) && q.followUps.length) {
      sec.appendChild(h("h3", null, "Follow-ups"));
      q.followUps.forEach((f, k) => {
        sec.appendChild(h("div.fu", null, [rich("p.fu-ask", f.ask),
          reveal(q, "fu" + k, "Show answer", "Hide answer", () => rich("div.fu-say", f.say))]));
      });
    }
    if (Array.isArray(q.traps) && q.traps.length) {
      sec.appendChild(h("div.traps", null, [h("h3", null, "Traps"), h("ul", null, q.traps.map((t) => rich("li", t)))]));
    }
    return sec;
  }
  // A button that shows and hides a layer, remembering its state under entry.open[key].
  function reveal(q, key, showText, hideText, make) {
    const e = entry(q.id);
    const wrap = h("div.reveal");
    const btn = h("button.btn.reveal-btn", { type: "button" });
    const slot = h("div.reveal-slot");
    wrap.append(btn, slot);
    function draw() {
      const open = !!e.open[key];
      btn.textContent = open ? hideText : showText;
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("soft", open);
      slot.textContent = "";
      if (open) slot.appendChild(make());
    }
    btn.addEventListener("click", () => {
      if (e.open[key]) delete e.open[key];
      else e.open[key] = 1;
      touch(q.id);
      persist();
      draw();
    });
    draw();
    return wrap;
  }

  function rateSection(q) {
    const sec = h("section.card.rate-card", null, [h("h2", null, "How did that go?")]);
    const note = h("p.sub", { "aria-live": "polite" });
    const slot = h("div");
    sec.append(slot, note);
    function draw() {
      const e = entry(q.id);
      slot.textContent = "";
      slot.appendChild(rateButtons(e.r, (r) => { rate(q.id, r); draw(); }));
      note.textContent = e.r ? "Rated " + RATINGS[e.r] + " · " + when(e.t) + " · " + plural(e.n, "attempt") : "Say the answer out loud first, then rate it honestly. Shaky and Missed come back first in Drill.";
    }
    draw();
    return sec;
  }

  // Terms used on this page, folded away by default (the fold state is saved like any other reveal).
  function termsSection(q, e) {
    if (!Array.isArray(q.terms) || !q.terms.length) return h("div");
    const d = h("details.terms-here", { open: !!e.open.terms }, [
      h("summary", null, "Terms on this page (" + q.terms.length + ")"),
      h("dl", null, q.terms.map((t) => [rich("dt", t.term), rich("dd", t.def)])),
    ]);
    d.addEventListener("toggle", () => {
      if (d.open === !!e.open.terms) return;
      if (d.open) e.open.terms = 1;
      else delete e.open.terms;
      touch(q.id);
      persist();
    });
    return d;
  }

  // Previous / next question within the same tier, in path order.
  function prevNext(q) {
    const list = questions.filter((x) => x.tier === q.tier);
    const k = list.indexOf(q);
    const prev = list[k - 1], next = list[k + 1];
    return h("nav.prevnext", { "aria-label": "Previous and next question" }, [
      prev ? h("a.btn.soft.pn", { href: "#/q/" + encodeURIComponent(prev.id) }, [h("span.pn-dir", null, "‹ Previous"), rich("span.pn-ask", nameOf(prev))]) : h("span"),
      next ? h("a.btn.soft.pn.next", { href: "#/q/" + encodeURIComponent(next.id) }, [h("span.pn-dir", null, "Next ›"), rich("span.pn-ask", nameOf(next))]) : h("a.btn.soft.pn.next", { href: "#/learn" }, [h("span.pn-dir", null, "End of " + tierName(q.tier)), h("span.pn-ask", null, "Back to the list")]),
    ]);
  }

  // ===================================================================================================
  // 7b. Statements in view (docs/STATEMENTS.md). Lessons lean on the example companies' figures
  //     ("25.25 + 14.75 = 40 is the balance sheet's cash"). content/00-statements.js holds each company's
  //     statements, every line named; a block (or a step) lists the lines it talks about in `lines`
  //     ("nf.bs.cash" = company nf, view bs, line cash) and may mark one to three of them in `hi`. Three
  //     things are drawn from that:
  //     - the strip: just those lines, directly above the block's text, always visible;
  //     - the pinned button above the tab bar, "{Company}'s statements", on a lesson with any reference;
  //     - the panel: every statement of the company, one tap away, sliding up over the lesson.
  //     None of it is saved in progress: the panel always opens fresh and leaves no trace.
  //     A reference that does not resolve (a typo, or the statements file missing) is skipped silently:
  //     the strip is drawn without it, or not at all; test.js names it.
  // ===================================================================================================
  // The four kinds of view, in the order the panel's tabs show them: the short tab label and the full name.
  const KIND_ORDER = ["income", "balance", "cash", "facts"];
  const KINDS = {
    income: { tab: "Income", name: "Income statement" },
    balance: { tab: "Balance", name: "Balance sheet" },
    cash: { tab: "Cash flow", name: "Cash flow statement" },
    facts: { tab: "Facts", name: "Facts" },
  };
  const possessive = (name) => name + "'s";
  const coName = (def) => String(def.name || def.id);
  const upFirst = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  // "Supplier paid 60" -> "supplier paid 60" after a colon; a name such as "BikeCo pays" keeps its capital.
  const lowFirst = (t) => (/^[A-Z][a-z]*(\s|$)/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);

  // One reference, "company.view.line", to { key, cid, vid, co, view, line, pos } (pos: the line's place
  // in its view, which is the order the strip lists lines in), or null if any part is unknown.
  function resolveRef(ref) {
    if (typeof ref !== "string") return null;
    const p = ref.split(".");
    if (p.length !== 3) return null;
    const co = companyById[p[0]];
    const v = co && co.views[p[1]];
    const line = v && v.lines[p[2]];
    if (!line) return null;
    return { key: ref, cid: p[0], vid: p[1], co: co, view: v.view, line: line, pos: v.pos[p[2]] };
  }
  // A `lines` or `hi` list to the references that resolve, each once, in the order written.
  function resolveRefs(list) {
    if (!Array.isArray(list)) return [];
    const seen = {}, out = [];
    for (const ref of list) {
      const r = resolveRef(ref);
      if (r && !seen[r.key]) { seen[r.key] = 1; out.push(r); }
    }
    return out;
  }

  // How a line's value is printed: its `show` text when it has one ("9.51%", "C$15.00"); otherwise a
  // whole number as it is (106, 40, 0) and any other number with exactly two decimals (22.6 -> 22.60,
  // 325.8 -> 325.80), the way the lessons print them; thousands grouped; and a true minus sign (U+2212,
  // as wide as a plus) for a negative, which is how a deduction appears on a statement.
  function fmtValue(l) {
    if (typeof l.show === "string" && l.show.trim()) return l.show.trim().replace(/^-/, "\u2212");
    const v = l.value;
    if (typeof v !== "number" || !isFinite(v)) return "";
    const parts = (Number.isInteger(v) ? String(Math.abs(v)) : Math.abs(v).toFixed(2)).split(".");
    const neg = v < 0 && /[1-9]/.test(parts.join("")); // a value that rounds to 0.00 gets no minus sign
    return (neg ? "\u2212" : "") + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (parts[1] ? "." + parts[1] : "");
  }
  const viewName = (v) => String(v.title || "") + (v.when ? " · " + v.when : "");
  const coMeta = (def) => coName(def) + (def.unit ? " · " + def.unit : "");

  // A block's (or a step's) references. `lines` is the usual key; `refs` is accepted everywhere as a
  // synonym (merged after `lines` when both are given). An `example` block's own `lines` are its rows
  // (label / math / result), so on an example `refs` is the only source (docs/STATEMENTS.md section 4).
  function blockRefs(b) {
    if (!b || typeof b !== "object") return [];
    const lines = b.type !== "example" && Array.isArray(b.lines) ? b.lines : [];
    return Array.isArray(b.refs) ? lines.concat(b.refs) : lines;
  }
  // The strip for a block's references and `hi` (null when nothing resolves).
  function blockStrip(b) {
    return b ? stripFor(blockRefs(b), b.hi) : null;
  }

  // The strip itself. Rules (docs/STATEMENTS.md section 5; README "Statements in view"):
  // - every reference that resolves is shown, once, however many there are (test.js warns above eight);
  // - lines are grouped by view, the groups in the order their first reference appears in `lines`;
  //   within a group the lines keep the statement's own order, whatever order `lines` lists them in;
  // - each group has a small heading, "Balance sheet · 31 Dec 2025"; the first heading also carries the
  //   company and its unit, "Northfield · C$ millions", once (again only if a later group is another
  //   company's);
  // - label left (wraps if long), value right in tabular figures; a total has a hairline above it
  //   (unless it is the group's first row); `indent: 1` indents the label; a `hi` line has a bold label
  //   and an accent-coloured value. `hi` entries that are not in `lines` are ignored.
  // The whole strip is one button that opens the panel at the view of its first `hi` line (or its first
  // view). Its spoken name is "Show {Company}'s statements"; the lines are its description, so a screen
  // reader reads them too. Built from spans, which is what a button may contain.
  let stripSeq = 0;
  function stripFor(lines, hi) {
    const refs = resolveRefs(lines);
    if (!refs.length) return null;
    const inStrip = {};
    refs.forEach((r) => (inStrip[r.key] = 1));
    const hiKeys = resolveRefs(hi).map((r) => r.key).filter((k) => inStrip[k]);
    const groups = [], byView = {};
    for (const r of refs) {
      const gk = r.cid + "." + r.vid;
      if (!byView[gk]) groups.push((byView[gk] = { cid: r.cid, co: r.co, view: r.view, rows: [] }));
      byView[gk].rows.push(r);
    }
    const body = h("span.stmt-body", { id: "stmt-" + ++stripSeq });
    let lastCo = null;
    for (const g of groups) {
      g.rows.sort((a, b) => a.pos - b.pos);
      const head = h("span.stmt-h", null, h("span.stmt-vt", null, viewName(g.view) + (g.view.note ? ": " + lowFirst(String(g.view.note)) : "")));
      if (g.cid !== lastCo) head.appendChild(h("span.stmt-co", null, coMeta(g.co.def)));
      lastCo = g.cid;
      body.appendChild(h("span.stmt-g", null, [head, g.rows.map((r, k) => {
        const l = r.line;
        const cls = [l.total === true && k > 0 ? "tot" : "", l.indent ? "ind" : "", hiKeys.indexOf(r.key) >= 0 ? "hi" : ""].filter(Boolean).join(" ");
        return h("span.stmt-r", { class: cls || null }, [h("span.stmt-l", null, String(l.label == null ? "" : l.label)), h("span.stmt-v", null, fmtValue(l))]);
      })]));
    }
    const first = refs[0];
    const start = refs.find((r) => r.cid === first.cid && hiKeys.indexOf(r.key) >= 0) || first;
    const btn = h("button.stmt", {
      type: "button", "aria-haspopup": "dialog", "aria-describedby": body.id,
      "aria-label": "Show " + possessive(coName(first.co.def)) + " statements",
    }, body);
    // What the panel needs when this strip opens it (or when it is the strip nearest the reader).
    btn.stmtData = { cid: first.cid, vid: start.vid, keys: refs.filter((r) => r.cid === first.cid).map((r) => r.key), hi: hiKeys };
    btn.addEventListener("click", () => openStatements(btn.stmtData, btn));
    return btn;
  }

  // Every reference that resolves on the given blocks (all steps of a steps block, not only the one
  // on screen), each once, in order of first use.
  function builtRefs(blocks) {
    const out = [], seen = {};
    const note = (list) => resolveRefs(list).forEach((r) => { if (!seen[r.key]) { seen[r.key] = 1; out.push(r); } });
    blocks.forEach((b) => {
      if (!b || typeof b !== "object") return;
      note(blockRefs(b));
      if (b.type === "steps" && Array.isArray(b.steps)) b.steps.forEach((s) => s && note(blockRefs(s)));
    });
    return out;
  }

  // What the panel may show on this page. Interview lessons (tiers 1 to 3): everything (null).
  // A Foundations lesson must not give answers away or show statements it has not taught yet
  // (docs/STATEMENTS.md), so there the panel offers only
  //   (a) the views referenced by the blocks built on the page (before a prediction is made, only the
  //       predict block is built), and
  //   (b) in a kind that is a sequence of moments (three or more views: BikeCo's two lists after events
  //       1 to 15), every moment up to and including the latest one referenced.
  // Returned as a set of "company.view" keys; openStatements filters by it.
  function allowedViews(q, refs) {
    if (!isFnd(q)) return null;
    const ok = new Set(refs.map((r) => r.cid + "." + r.vid));
    for (const cid of new Set(refs.map((r) => r.cid))) {
      const co = companyById[cid];
      KIND_ORDER.forEach((k) => {
        const views = co.def.views.filter((v) => v && co.views[v.id] && co.views[v.id].view === v && v.kind === k);
        if (views.length < 3) return;
        const seq = views.slice(1); // the moments, without the kind's main view
        let last = -1;
        seq.forEach((v, j) => { if (ok.has(cid + "." + v.id)) last = j; });
        for (let j = 0; j <= last; j++) ok.add(cid + "." + seq[j].id);
      });
    }
    return ok;
  }

  // The strip nearest the reader's position, among the strips laid out on the page now (a step's strip
  // only while that step is showing; nothing inside the folded part of a fast-path lesson), optionally
  // only one company's. The reader's position is an eye line a quarter of the way down the part of the
  // screen the bars leave free. Each strip is measured by its whole block (the element with has-stmt),
  // so a block whose strip has scrolled off the top but whose text is being read still counts as at the
  // eye line. The distance is 0 for a block across the line, otherwise the gap to its nearer edge;
  // a tie goes to the block higher on the page.
  function nearestStrip(cid) {
    const free = bar ? bar.getBoundingClientRect().top : window.innerHeight;
    const eye = free * 0.25;
    let best = null, bestD = Infinity;
    document.querySelectorAll("#view .stmt").forEach((el) => {
      const d = el.stmtData;
      if (!d || (cid && d.cid !== cid)) return;
      const r = (el.closest(".has-stmt") || el).getBoundingClientRect();
      if (!r.height) return; // hidden (folded away)
      const dist = eye < r.top ? r.top - eye : eye > r.bottom ? eye - r.bottom : 0;
      if (dist < bestD) { bestD = dist; best = { el, d }; }
    });
    return best;
  }

  // ---- the pinned button ----
  // A slim frosted bar above the tab bar (and above the focus timer's line), holding one small button,
  // "Northfield's statements". It is a bar across the whole width rather than a floating pill, so it
  // never sits on top of a block's own buttons: the page scrolls under it like under the tab bar, and
  // the page has extra bottom padding (.has-stmtbar) so the last lines can always be scrolled clear of
  // it. Only on question pages (pageQuestion), so Drill and Mock never have it.
  // With two companies in one lesson it names the company of the strip nearest the reader (checked on
  // scroll, at most once a frame, and when a step changes).
  let bar = null, barState = null;
  let pageAllowed = null; // allowedViews() of the lesson on screen (null: everything)
  const ICON_STATEMENTS = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/></svg>';
  function statementsBar(q, view, blocks) {
    const refs = builtRefs(blocks);
    pageAllowed = allowedViews(q, refs);
    onLeave(() => { pageAllowed = null; });
    const cids = [];
    refs.forEach((r) => { if (cids.indexOf(r.cid) < 0) cids.push(r.cid); });
    if (!cids.length) return;
    const label = h("span.stmtbar-t");
    const btn = h("button.stmtbar-btn", { type: "button", "aria-haspopup": "dialog" }, [h("span.stmtbar-i"), label]);
    btn.firstChild.innerHTML = ICON_STATEMENTS;
    bar = h("div.stmtbar", null, btn);
    document.body.appendChild(bar);
    view.classList.add("has-stmtbar");
    let raf = 0;
    const st = (barState = {
      cids: cids, cid: null,
      set(cid) {
        if (cid === st.cid || !companyById[cid]) return;
        st.cid = cid;
        label.textContent = possessive(coName(companyById[cid].def)) + " statements";
      },
      onScroll() {
        if (raf) return;
        raf = requestAnimationFrame(() => { raf = 0; stmtBarUpdate(); });
      },
    });
    st.set(cids[0]);
    // Opened from here, the panel highlights the strip of this company nearest the reader, if any.
    btn.addEventListener("click", () => {
      const s = nearestStrip(st.cid);
      openStatements(s ? s.d : { cid: st.cid, vid: null, keys: [], hi: [] }, btn);
    });
    if (cids.length > 1) {
      window.addEventListener("scroll", st.onScroll, { passive: true });
      requestAnimationFrame(stmtBarUpdate); // once the page is laid out and scrolled into place
    }
    const mine = bar;
    onLeave(() => {
      window.removeEventListener("scroll", st.onScroll);
      cancelAnimationFrame(raf);
      mine.remove();
      if (bar === mine) { bar = null; barState = null; }
    });
  }
  // Re-pick the pinned button's company (two-company lessons only; not while the panel holds the page).
  function stmtBarUpdate() {
    if (!barState || barState.cids.length < 2 || lockY != null) return;
    const s = nearestStrip(null);
    if (s) barState.set(s.d.cid);
  }

  // ---- the panel ----
  let SP = null;               // the open panel: { root, sheet, opener }, or null
  let lockY = null;            // the page's scroll position while the panel holds it still, else null
  let backPending = false, backTimer = 0, afterBack = null;
  const reducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Scroll lock. Fixing the body in place at its current offset is the one way that holds the page
  // still on iPhone Safari too (overflow: hidden alone lets the page scroll behind a sheet there). The
  // page's position is kept in lockY and put back exactly on unlock. rememberScroll ignores scroll
  // events while locked (scrollY reads 0 then), so the saved position of the lesson is never lost.
  function lockScroll() {
    if (lockY != null) return;
    lockY = window.scrollY;
    const b = document.body.style;
    b.position = "fixed";
    b.top = -lockY + "px";
    b.left = "0";
    b.right = "0";
    document.documentElement.classList.add("sp-locked");
  }
  function unlockScroll() {
    if (lockY == null) return;
    const y = lockY;
    const b = document.body.style;
    b.position = b.top = b.left = b.right = "";
    document.documentElement.classList.remove("sp-locked");
    window.scrollTo(0, y);
    lockY = null; // after scrollTo, so the scroll event it causes is not mistaken for a locked one
  }
  // While the panel is open everything behind it is inert: not focusable, not tappable, not read out.
  function setInert(on) {
    [$view(), document.querySelector(".tabbar"), tbar, bar].forEach((el) => {
      if (!el) return;
      if (on) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }

  // Open the panel for d = { cid, vid, keys, hi } (from a strip, or from the pinned button):
  // the tab of view vid's kind, showing view vid; in every other kind, the first view that holds one
  // of `keys`, else that kind's first view. Every line in `keys` is tinted, the `hi` ones also bold with
  // an accent value, and the first tinted line of the view on screen is scrolled into view.
  //
  // History: opening pushes one entry (same address, state { ibpPanel: 1 }), so the browser's Back
  // closes the panel instead of leaving the lesson. The router listens to hashchange only, and this
  // entry has the same hash, so Back from it fires popstate but never redraws the page. Closing the
  // panel any other way (button, swipe, Escape, tapping the dim) steps back off that entry itself, so
  // open + close leaves the history as it was. That Back is asynchronous: until its popstate arrives
  // (backPending), a new open waits for it, or the late popstate would close the new panel.
  function openStatements(d, opener) {
    if (SP || !d || !companyById[d.cid]) return;
    if (backPending) { afterBack = () => openStatements(d, opener); return; }
    const co = companyById[d.cid];
    const def = co.def;
    const on = new Set(d.keys || []), hi = new Set(d.hi || []);
    // Each kind's views. The first view of a kind in the file is its main one (Northfield's 2025 balance
    // sheet, BikeCo's year-end): what the tab shows when nothing points elsewhere. A kind with three or
    // more views is a sequence through time (BikeCo's two lists after events 1 to 15), so the stepper
    // runs through the others in file order and ends on the main view (after event 15 comes year-end).
    // In a Foundations lesson only the allowed views are offered (allowedViews): a kind with none has
    // no tab, and the stepper stops at the last allowed moment.
    const allowed = (v) => !pageAllowed || pageAllowed.has(d.cid + "." + v.id);
    const kinds = KIND_ORDER.map((k) => {
      const all = def.views.filter((v) => v && co.views[v.id] && co.views[v.id].view === v && v.kind === k);
      const views = (all.length >= 3 ? all.slice(1).concat(all[0]) : all).filter(allowed);
      const main = all.length && allowed(all[0]) ? all[0] : views[views.length - 1];
      return { kind: k, main: main, seq: all.length >= 3, jump: all.length >= 3 && allowed(all[0]), views: views };
    }).filter((k) => k.views.length);
    if (!kinds.length) return;
    // The view each kind's tab shows first.
    const pick = {};
    (d.keys || []).forEach((key) => { const r = resolveRef(key); if (r && r.cid === d.cid && !pick[r.view.kind]) pick[r.view.kind] = r.vid; });
    kinds.forEach((k) => { if (!pick[k.kind] || !k.views.some((v) => v.id === pick[k.kind])) pick[k.kind] = k.main.id; });
    const startView = d.vid && co.views[d.vid] && allowed(co.views[d.vid].view) ? co.views[d.vid].view : null;
    let kind = startView && kinds.some((k) => k.kind === startView.kind) ? startView.kind : kinds[0].kind;
    if (startView && startView.kind === kind) pick[kind] = startView.id;
    const keyOf = (v, l) => d.cid + "." + v.id + "." + l.id;
    const viewHasOn = (v) => v.lines.some((l) => l && on.has(keyOf(v, l)));

    const closeBtn = h("button.sp-close", { type: "button", "aria-label": "Close" });
    closeBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';
    const tabs = h("div.sp-tabs", { role: "tablist", "aria-label": "Statements" });
    const sw = h("div.sp-switch", { role: "group", "aria-label": "Date" });
    const body = h("div.sp-body", { role: "tabpanel" });
    const step = h("div.sp-step");
    const sheet = h("section.sp-sheet", { role: "dialog", "aria-modal": "true", "aria-label": possessive(coName(def)) + " statements", tabindex: "-1" }, [
      h("div.sp-grab", { "aria-hidden": "true" }),
      h("header.sp-head", null, [
        h("div.sp-titles", null, [h("h2.sp-title", null, coName(def)), def.unit ? h("p.sp-unit", null, String(def.unit)) : null]),
        closeBtn,
      ]),
      kinds.length > 1 ? tabs : null, sw, body, step,
    ]);
    const dim = h("div.sp-dim", { "aria-hidden": "true" });
    const root = h("div.sp", null, [dim, sheet]);

    // Draw the tabs, the date switch or stepper, and the view. `scroll` puts the first tinted line in
    // view (or the top of the view when nothing is tinted), on opening and on every change of view.
    function draw(scroll) {
      const k = kinds.find((x) => x.kind === kind);
      const v = co.views[pick[kind]].view;
      tabs.textContent = "";
      kinds.forEach((x) => {
        const sel = x.kind === kind;
        const has = x.views.some(viewHasOn);
        tabs.appendChild(h("button.sp-tab", {
          type: "button", role: "tab", "aria-selected": String(sel), class: sel ? "on" : null,
          "aria-label": KINDS[x.kind].name + (has ? ", highlighted lines" : ""),
          onclick: () => { kind = x.kind; draw(true); },
        }, [KINDS[x.kind].tab, has ? h("i.sp-dot", { "aria-hidden": "true" }) : null]));
      });
      // Two views of one kind (Northfield's two balance sheet dates): a two-way toggle under the tabs.
      sw.textContent = "";
      sw.hidden = k.seq || k.views.length !== 2;
      if (!sw.hidden) {
        k.views.forEach((x) => sw.appendChild(h("button.sp-sw", {
          type: "button", "aria-pressed": String(x.id === v.id), class: x.id === v.id ? "on" : null,
          onclick: () => { pick[kind] = x.id; draw(true); },
        }, [String(x.when || x.title || x.id), viewHasOn(x) ? h("i.sp-dot", { "aria-hidden": "true" }) : null])));
      }
      // Many views of one kind (BikeCo's moments through the year): a stepper at the foot of the sheet,
      // where the thumb is, with the view's `when` and `note` between previous and next, and a small
      // button straight to the main view (year-end) from anywhere else in the sequence.
      step.textContent = "";
      // A sequence keeps its stepper even when a Foundations lesson allows only one or two of its moments,
      // so the moment's note (what just happened) is always there.
      step.hidden = !k.seq;
      if (k.seq) {
        const at = k.views.indexOf(v);
        const go = (j) => { pick[kind] = k.views[j].id; draw(true); };
        const nameAt = (j) => String(k.views[j].when || k.views[j].title);
        step.append(
          h("button.sp-arrow", { type: "button", disabled: at <= 0, "aria-label": at > 0 ? "Previous: " + nameAt(at - 1) : "Previous", onclick: () => at > 0 && go(at - 1) }, "‹"),
          h("div.sp-step-mid", { "aria-live": "polite" }, [
            h("span.sp-step-when", null, [String(v.when || v.title), viewHasOn(v) ? h("i.sp-dot", { "aria-hidden": "true" }) : null]),
            v.note ? h("span.sp-step-note", null, String(v.note)) : null,
            h("span.sp-step-n", null, [
              (at + 1) + " of " + k.views.length,
              k.jump && v !== k.main ? h("button.sp-jump", { type: "button", onclick: () => go(k.views.indexOf(k.main)) }, upFirst(String(k.main.when || k.main.title))) : null,
            ]),
          ]),
          h("button.sp-arrow", { type: "button", disabled: at >= k.views.length - 1, "aria-label": at < k.views.length - 1 ? "Next: " + nameAt(at + 1) : "Next", onclick: () => at < k.views.length - 1 && go(at + 1) }, "›"),
        );
      }
      // The view: heading, then every line in the statement's order.
      body.textContent = "";
      add(body, [
        h("div.sp-vh", null, [h("h3.sp-vt", null, String(v.title || KINDS[kind].name)), v.when ? h("span.sp-when", null, String(v.when)) : null]),
        v.note && !k.seq ? h("p.sp-vnote", null, String(v.note)) : null,
        h("div.sp-rows", null, v.lines.filter((l) => l && typeof l.id === "string").map((l, j) => {
          const key = keyOf(v, l);
          const cls = [l.total === true && j > 0 ? "tot" : "", l.indent ? "ind" : "", on.has(key) ? "on" : "", hi.has(key) ? "hi" : ""].filter(Boolean).join(" ");
          return h("div.sp-r", { class: cls || null }, [
            h("div.sp-l", null, [h("span", null, String(l.label == null ? "" : l.label)), l.note ? h("span.sp-note", null, String(l.note)) : null]),
            h("div.sp-v", null, fmtValue(l)),
          ]);
        })),
      ]);
      if (scroll) {
        const first = body.querySelector(".sp-r.on");
        let top = 0;
        // Only scroll when the tinted line would not be fully visible from the top; then place it a
        // third of the way down, so the lines just above it stay in sight for context.
        if (first && first.offsetTop + first.offsetHeight > body.clientHeight - 8) top = first.offsetTop - body.clientHeight / 3;
        body.scrollTop = Math.max(0, top);
      }
    }

    // Swipe down to close: on the grab handle and heading always, and on the view itself when it is
    // scrolled to the top (otherwise a downward swipe scrolls the view, as usual). The sheet follows
    // the finger; let go past a quarter of the sheet (at most 120 px), or with a quick flick, to close.
    let drag = null;
    sheet.addEventListener("touchstart", (e) => {
      drag = null;
      if (e.touches.length !== 1) return;
      if (body.contains(e.target) && body.scrollTop > 0) return;
      drag = { x0: e.touches[0].clientX, y0: e.touches[0].clientY, t0: Date.now(), dy: 0, active: false };
    }, { passive: true });
    sheet.addEventListener("touchmove", (e) => {
      if (!drag) return;
      const dy = e.touches[0].clientY - drag.y0, dx = e.touches[0].clientX - drag.x0;
      if (!drag.active) {
        // Decided on the first movement, so preventDefault is never late: down and mostly vertical
        // drags the sheet; anything else is left to the browser (scrolling the view, the tabs).
        if (dy > 0 && dy >= Math.abs(dx)) { drag.active = true; sheet.classList.add("dragging"); dim.classList.add("dragging"); }
        else { drag = null; return; }
      }
      e.preventDefault();
      drag.dy = Math.max(0, dy);
      sheet.style.transform = "translateY(" + drag.dy + "px)";
      dim.style.opacity = String(Math.max(0, 1 - drag.dy / Math.max(1, sheet.offsetHeight)));
    }, { passive: false });
    const endDrag = () => {
      const g = drag;
      drag = null;
      if (!g || !g.active) return;
      sheet.classList.remove("dragging");
      dim.classList.remove("dragging");
      dim.style.opacity = "";
      const speed = g.dy / Math.max(1, Date.now() - g.t0);
      if (g.dy > Math.min(120, sheet.offsetHeight * 0.25) || (speed > 0.6 && g.dy > 30)) closeStatements();
      else sheet.style.transform = "";
    };
    sheet.addEventListener("touchend", endDrag);
    sheet.addEventListener("touchcancel", endDrag);
    closeBtn.addEventListener("click", () => closeStatements());
    dim.addEventListener("click", () => closeStatements());

    // The history entry first, while the page is still at its real position: browsers save it with the entry.
    if (!(history.state && history.state.ibpPanel)) history.pushState({ ibpPanel: 1 }, "", location.href);
    lockScroll();
    setInert(true);
    document.body.appendChild(root);
    SP = { root, sheet, dim, opener: opener || null };
    draw(true); // in the document, so the view has its size and the tinted lines can be scrolled to
    document.addEventListener("keydown", onPanelKey);
    // Read the layout once in the closed position, then open, so the slide-up transition runs.
    root.getBoundingClientRect();
    root.classList.add("open");
    sheet.focus({ preventScroll: true });
  }
  function onPanelKey(e) {
    if (e.key === "Escape" && SP) { e.preventDefault(); closeStatements(); }
  }

  // Close the panel. `instant` (a screen change) skips the slide-down and the focus return; `fromPop`
  // means the browser's Back already removed the panel's history entry. The page is unlocked and put
  // back at exactly its old scroll position at once, and focus goes back to what opened the panel (or
  // the pinned button if that strip is gone, say a step changed meanwhile), without scrolling.
  function closeStatements(instant, fromPop) {
    if (!SP) return;
    const sp = SP;
    SP = null;
    document.removeEventListener("keydown", onPanelKey);
    const back = !fromPop && !!(history.state && history.state.ibpPanel);
    if (back) stepBack();
    setInert(false);
    const y = lockY, at = current;
    unlockScroll();
    if (!instant) {
      // A browser that restores scroll by itself does it around the step back: hold the page through that.
      restoreScroll(y);
      if (back) window.addEventListener("popstate", () => { if (current === at) restoreScroll(y); }, { once: true });
      const o = sp.opener;
      const target = o && o.isConnected && o.getClientRects().length ? o : bar && bar.querySelector("button");
      if (target) target.focus({ preventScroll: true });
    }
    if (instant || reducedMotion()) { sp.root.remove(); return; }
    sp.root.classList.remove("open");
    sp.sheet.style.transform = ""; // after a drag: slide on from where the finger left it
    let gone = false;
    const done = () => { if (!gone) { gone = true; sp.root.remove(); } };
    sp.sheet.addEventListener("transitionend", done, { once: true });
    setTimeout(done, 450); // in case the transition never runs (hidden tab, interrupted)
  }
  // Step back off the panel's history entry, and note that the popstate it causes is ours.
  function stepBack() {
    backPending = true;
    clearTimeout(backTimer);
    backTimer = setTimeout(backDone, 800); // if no popstate ever comes, do not wait for it forever
    history.back();
  }
  function backDone() {
    backPending = false;
    clearTimeout(backTimer);
    const f = afterBack;
    afterBack = null;
    if (f) f();
  }
  // Back (or Forward) between the lesson and the panel's entry. Our own step back is swallowed. A Back
  // while the panel is open closes it. Landing on a panel entry with no panel open (Forward after
  // closing, or a reload with the panel open: see boot) steps back off it, so it is never a dead stop.
  window.addEventListener("popstate", () => {
    if (backPending) { backDone(); return; }
    const onEntry = !!(history.state && history.state.ibpPanel);
    if (SP && !onEntry) closeStatements(false, true);
    else if (!SP && onEntry) stepBack();
  });
  IBP._stmt = { resolve: resolveRef, open: () => !!SP, nearest: (cid) => { const s = nearestStrip(cid); return s ? s.d : null; }, bar: () => (barState ? barState.cid : null) }; // for the phone checks

  // ===================================================================================================
  // 8. Drill: flashcards. The queue puts Missed first, then Shaky, then untried Foundations, Tier 1, 2,
  //    3, then Got it (oldest rating first). Inside Missed, Shaky and Got it, Foundations cards come
  //    before the interview tiers, because the ideas they build are what the questions stand on. A "round" remembers which cards were already done, so rating a
  //    card Missed does not bring it straight back; when the round runs out a new one starts on request.
  // ===================================================================================================
  function drillPool() {
    const d = S.drill;
    return questions.filter((q) => (d.tier === "all" || String(q.tier) === String(d.tier)) && (d.topic === "all" || q.topic === d.topic));
  }
  function drillQueue(pool) {
    // Foundations (tier 0) first, then the oldest rating first, then path order. The tier test is only
    // "Foundations or not", so the existing order among Tiers 1 to 3 is unchanged.
    const fndFirst = (a, b) => (a.tier === 0 ? 0 : 1) - (b.tier === 0 ? 0 : 1);
    const byTime = (a, b) => fndFirst(a, b) || (entry(a.id).t - entry(b.id).t) || a.order - b.order;
    const r = (q) => ratingOf(q.id);
    return [].concat(
      pool.filter((q) => r(q) === "missed").sort(byTime),
      pool.filter((q) => r(q) === "shaky").sort(byTime),
      pool.filter((q) => !r(q) && q.tier === 0),
      pool.filter((q) => !r(q) && q.tier === 1),
      pool.filter((q) => !r(q) && q.tier === 2),
      pool.filter((q) => !r(q) && q.tier === 3),
      pool.filter((q) => r(q) === "got").sort(byTime)
    );
  }
  IBP._drillQueue = () => drillQueue(drillPool()).map((q) => q.id); // used by the phone checks

  function pageDrill(view) {
    const d = S.drill;
    view.appendChild(h("header.top", null, [h("h1", null, "Drill")]));
    const setFilter = (k, v) => { d[k] = v; d.cur = null; d.stage = 0; d.done = []; persist(true); refresh(); };
    view.appendChild(chips([{ id: "all", label: "All tiers" }, { id: "0", label: "Foundations" }, { id: "1", label: "Tier 1" }, { id: "2", label: "Tier 2" }, { id: "3", label: "Tier 3" }], String(d.tier), (v) => setFilter("tier", v), "Filter by tier"));
    view.appendChild(chips(topicOptions(), d.topic, (v) => setFilter("topic", v), "Filter by topic"));

    const pool = drillPool();
    const queue = drillQueue(pool).filter((q) => d.done.indexOf(q.id) < 0);
    if (!pool.length) {
      view.appendChild(h("p.empty", null, "No questions match these filters."));
      return;
    }
    if (!d.cur || !qById[d.cur] || pool.indexOf(qById[d.cur]) < 0 || d.done.indexOf(d.cur) >= 0) {
      d.cur = queue.length ? queue[0].id : null;
      d.stage = 0;
      d.shownAt = Date.now();
      persist(true);
    }
    if (!d.cur) {
      view.appendChild(h("section.card", null, [
        h("h2", null, "Round finished"),
        h("p", null, "You went through all " + plural(pool.length, "card") + " in this filter."),
        h("button.btn.pri.wide", { type: "button", onclick: () => { d.done = []; d.cur = null; persist(true); refresh(); } }, "Start a new round"),
      ]));
      return;
    }

    const q = qById[d.cur];
    const r = ratingOf(q.id);
    const card = h("section.card.flash");
    const fnd = isFnd(q);
    card.appendChild(h("p.label", null, "Card " + (d.done.length + 1) + " of " + (d.done.length + queue.length) + " · " + (fnd ? "Foundations " + fndNumber(q) : "Tier " + q.tier + " · " + topicShort(q.topic)) + (r ? " · last: " + RATINGS[r] : "")));
    // A Foundations card names the lesson (its title) in a small label above the plain question.
    if (fnd && nameOf(q) !== q.ask) card.appendChild(rich("p.flash-title", nameOf(q)));
    card.appendChild(rich("h2.ask", q.ask));

    if (d.stage === 0 && d.timer) card.appendChild(thinkBar(d.shownAt));

    // A Foundations card is the same three stages (ask, skeleton, say, then rate) with labels that fit
    // an idea rather than an interview answer: the beats, then the idea in one breath.
    if (d.stage >= 1) card.appendChild(h("div.skeleton", null, [h("p.label", null, fnd ? "The beats" : "Skeleton"), h("ol", null, (q.skeleton || []).map((s) => rich("li", s)))]));
    if (d.stage >= 2) card.appendChild(h("div.say", null, [h("p.label", null, fnd ? "The idea in one breath" : "Full answer")].concat((q.say || []).map((p) => rich("p", p)))));

    const stageTo = (n) => { d.stage = n; persist(true); refresh(); };
    if (d.stage === 0) card.appendChild(h("button.btn.pri.wide", { type: "button", onclick: () => stageTo(1) }, fnd ? "Show the beats" : "Show the skeleton"));
    else if (d.stage === 1) card.appendChild(h("button.btn.pri.wide", { type: "button", onclick: () => stageTo(2) }, fnd ? "Show the idea in one breath" : "Show the full answer"));
    else {
      card.appendChild(h("p.label.rate-label", null, "How did you do?"));
      card.appendChild(rateButtons(null, (rr) => {
        rate(q.id, rr);
        d.done.push(q.id);
        d.cur = null;
        d.stage = 0;
        persist(true);
        window.scrollTo(0, 0);
        refresh();
      }));
    }
    view.appendChild(card);

    view.appendChild(h("div.row-actions", null, [
      h("button.linkbtn", { type: "button", onclick: () => { d.done.push(q.id); d.cur = null; d.stage = 0; persist(true); refresh(); } }, "Skip this card"),
      h("a.linkbtn", { href: "#/q/" + encodeURIComponent(q.id) }, "Open the lesson"),
      h("button.linkbtn", { type: "button", onclick: () => { d.timer = !d.timer; persist(true); refresh(); } }, "Thinking timer: " + (d.timer ? "on" : "off")),
    ]));
  }

  // A 30-second bar that empties while you think. It uses the saved start time, so after reopening the
  // app it carries on from the right point instead of starting again.
  function thinkBar(start) {
    const total = 30;
    const elapsed = Math.max(0, (Date.now() - (start || Date.now())) / 1000);
    const fill = h("i");
    const label = h("span.think-label");
    const bar = h("div.think", { role: "timer" }, [h("div.think-track", null, fill), label]);
    fill.style.animationDuration = total + "s";
    fill.style.animationDelay = -Math.min(elapsed, total) + "s";
    function tick() {
      const left = Math.ceil(total - (Date.now() - start) / 1000);
      label.textContent = left > 0 ? "Think: " + left + "s" : "Time to answer out loud";
      bar.classList.toggle("over", left <= 0);
    }
    tick();
    const iv = setInterval(tick, 500);
    onLeave(() => clearInterval(iv));
    return bar;
  }

  // ===================================================================================================
  // 9. Mock: 6 questions (4 Tier 1 and 2 Tier 2 when there are enough), a visible 60-second countdown per
  //    question that never moves on by itself, reveal, rate, then a score. The mock in progress is saved
  //    after every step, so it survives closing the app.
  // ===================================================================================================
  // A mock never draws a Foundations lesson (tier 0): those are ideas, not interview questions
  // (docs/FOUNDATIONS.md section 7). The guard is on the pool itself, so no later change to the picking
  // (the spare list, a fallback) can let one in. Only new mocks are affected: a mock in progress and the
  // history keep their saved ids as they are.
  const mockable = (q) => q && q.tier !== 0 && q.topic !== "fnd";
  function pickMock() {
    const pool = questions.filter(mockable);
    const t1 = shuffle(pool.filter((q) => q.tier === 1));
    const t2 = shuffle(pool.filter((q) => q.tier === 2));
    const t3 = shuffle(pool.filter((q) => q.tier === 3));
    let picked = t1.slice(0, 4).concat(t2.slice(0, 2));
    const spare = t1.slice(4).concat(t2.slice(2), t3);
    while (picked.length < 6 && spare.length) picked.push(spare.shift());
    // Keep the interview shape: the must-know questions first, then the harder ones.
    picked.sort((a, b) => a.tier - b.tier);
    return picked.filter(mockable).map((q) => q.id);
  }
  IBP._pickMock = pickMock; // for the phone checks (20 mocks, no Foundations id)
  const SCORE = { got: 1, shaky: 0.5, missed: 0 };
  function scoreOf(res) {
    return Object.keys(res).reduce((s, id) => s + (SCORE[res[id]] || 0), 0);
  }
  function fmtScore(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }

  function pageMock(view) {
    const M = S.mock;
    view.appendChild(h("header.top", null, [h("h1", null, "Mock")]));
    const m = M.cur;
    const setCur = (v) => { M.cur = v; M.u = Date.now(); persist(); };

    if (!m) {
      view.appendChild(h("section.card", null, [
        h("h2", null, "A timed technical round"),
        h("p", null, "Six questions, mostly Tier 1. Answer each one out loud before you reveal it; aim for under 60 seconds. The timer turns amber with 20 seconds left and red when time is up, but it never moves on for you."),
        h("button.btn.pri.wide", {
          type: "button", disabled: !questions.some(mockable),
          onclick: () => { setCur({ ids: pickMock(), i: 0, stage: 0, at: Date.now(), secs: [], res: {}, t: Date.now(), saved: false }); refresh(); },
        }, "Start a mock"),
      ]));
      mockHistory(view);
      return;
    }

    // Finished: show the score and the misses. The result was already added to the history.
    if (m.i >= m.ids.length) {
      const score = scoreOf(m.res);
      const misses = m.ids.filter((id) => m.res[id] && m.res[id] !== "got");
      view.appendChild(h("section.card.result", null, [
        h("p.label", null, "Mock finished"),
        h("p.score", null, [h("b", null, fmtScore(score)), " / " + m.ids.length]),
        h("p.sub", null, "Got it counts 1, Shaky counts half."),
        misses.length ? h("h3", null, "Go back to these") : h("p", null, "No misses. Try another mock, or drill the Tier 2 questions."),
        misses.length ? h("ul.qlist", null, misses.filter((id) => qById[id]).map((id) => h("li", null, h("a.qrow", { href: "#/q/" + encodeURIComponent(id) }, [dot(m.res[id]), rich("span.qrow-ask", qById[id].ask), h("span.qrow-state." + m.res[id], null, RATINGS[m.res[id]])])))) : null,
        h("button.btn.pri.wide", { type: "button", onclick: () => { setCur(null); refresh(); } }, "Done"),
      ]));
      mockHistory(view);
      return;
    }

    const q = qById[m.ids[m.i]];
    if (!q) { // a question vanished (content changed); skip it
      m.i += 1; m.at = Date.now(); setCur(m); refresh(); return;
    }
    const card = h("section.card.flash");
    card.appendChild(h("p.label", null, "Question " + (m.i + 1) + " of " + m.ids.length + " · Tier " + q.tier + " · " + topicShort(q.topic)));
    if (m.stage === 0) card.appendChild(countdown(m.at));
    else card.appendChild(h("p.timer.done", null, "Answered in " + clock(m.secs[m.i] || 0)));
    card.appendChild(rich("h2.ask", q.ask));

    if (m.stage === 0) {
      card.appendChild(h("button.btn.pri.wide", { type: "button", onclick: () => {
        m.secs[m.i] = Math.round((Date.now() - m.at) / 1000);
        m.stage = 1;
        setCur(m);
        refresh();
      } }, "Reveal the answer"));
    } else {
      card.appendChild(h("div.skeleton", null, [h("p.label", null, "Skeleton"), h("ol", null, (q.skeleton || []).map((s) => rich("li", s)))]));
      card.appendChild(h("div.say", null, [h("p.label", null, "Full answer")].concat((q.say || []).map((p) => rich("p", p)))));
      card.appendChild(h("p.label.rate-label", null, "How did you do?"));
      card.appendChild(rateButtons(null, (r) => {
        rate(q.id, r);
        m.res[q.id] = r;
        m.i += 1;
        m.stage = 0;
        m.at = Date.now();
        if (m.i >= m.ids.length && !m.saved) {
          m.saved = true;
          M.history.push({ t: Date.now(), ids: m.ids.slice(), res: Object.assign({}, m.res), secs: m.secs.slice(), score: scoreOf(m.res) });
          if (M.history.length > 100) M.history = M.history.slice(-100);
        }
        setCur(m);
        window.scrollTo(0, 0);
        refresh();
      }));
    }
    view.appendChild(card);
    view.appendChild(confirmButton("Quit this mock", "Quit and lose this mock?", "Quit", () => { setCur(null); refresh(); }));
  }

  // The big 60-second countdown. It counts from the saved start time; past zero it shows the time over.
  function countdown(start) {
    const el = h("p.timer", { role: "timer", "aria-label": "Answer timer" });
    function tick() {
      const left = 60 - (Date.now() - start) / 1000;
      el.textContent = left >= 0 ? clock(Math.ceil(left)) : "+" + clock(-left) + " over";
      el.classList.toggle("amber", left <= 20 && left > 0);
      el.classList.toggle("red", left <= 0);
    }
    tick();
    const iv = setInterval(tick, 250);
    onLeave(() => clearInterval(iv));
    return el;
  }

  function mockHistory(view) {
    const hist = S.mock.history;
    if (!hist.length) return;
    view.appendChild(h("section.card", null, [
      h("h2", null, "Past mocks"),
      h("ul.hist", null, hist.slice().reverse().slice(0, 20).map((x) => h("li", null, [
        h("span", null, when(x.t)),
        h("b", null, fmtScore(x.score) + " / " + x.ids.length),
      ]))),
    ]));
  }

  // An in-page confirm: the first tap shows the question with a red button and Cancel; nothing happens
  // until the red button is tapped. (window.confirm is avoided: it is clumsy on a home-screen app.)
  function confirmButton(label, question, yes, onYes, danger) {
    const wrap = h("div.confirm");
    function closed() {
      wrap.textContent = "";
      wrap.appendChild(h("button." + (danger ? "btn.danger" : "linkbtn"), { type: "button", onclick: opened }, label));
    }
    function opened() {
      wrap.textContent = "";
      wrap.appendChild(h("div.confirm-box", { role: "alertdialog", "aria-label": question }, [
        h("p", null, question),
        h("div.confirm-row", null, [
          h("button.btn.danger", { type: "button", onclick: onYes }, yes),
          h("button.btn.soft", { type: "button", onclick: closed }, "Cancel"),
        ]),
      ]));
    }
    closed();
    return wrap;
  }

  // ===================================================================================================
  // 10. More, Tools, Terms
  // ===================================================================================================
  function pageMore(view) {
    view.appendChild(h("header.top", null, [h("h1", null, "More")]));
    const nTools = Object.keys(IBP.tools).length;
    view.appendChild(h("ul.menu", null, [
      h("li", null, h("a.menu-row", { href: "#/tools" }, [h("b", null, "Tools"), h("span", null, nTools ? plural(nTools, "calculator") + " to play with" : "Interactive calculators")])),
      h("li", null, h("a.menu-row", { href: "#/terms" }, [h("b", null, "Terms"), h("span", null, "Every term defined in the questions")])),
      h("li", null, h("a.menu-row", { href: "#/settings" }, [h("b", null, "Settings"), h("span", null, "Backup, export, reset, version")])),
    ]));
  }

  function pageTools(view) {
    view.appendChild(h("a.back", { href: "#/more" }, "‹ More"));
    view.appendChild(h("header.top", null, [h("h1", null, "Tools")]));
    const ids = Object.keys(IBP.tools);
    if (!ids.length) {
      view.appendChild(h("p.empty", null, "The calculators have not loaded yet."));
      return;
    }
    view.appendChild(h("ul.menu", null, ids.map((id) => {
      const t = IBP.tools[id];
      return h("li", null, h("a.menu-row", { href: "#/tool/" + encodeURIComponent(id) }, [h("b", null, t.title || id), t.blurb ? h("span", null, t.blurb) : null]));
    })));
  }

  // Presets may be given as ["a", "b"], [{ id, label }] or { a: "Label" }; this turns any of them into
  // a list of { id, label }.
  function presetList(p) {
    if (!p) return [];
    if (Array.isArray(p)) return p.map((x) => (typeof x === "string" ? { id: x, label: x } : { id: x.id, label: x.label || x.title || x.id })).filter((x) => x.id);
    if (typeof p === "object") return Object.keys(p).map((k) => ({ id: k, label: typeof p[k] === "string" ? p[k] : (p[k] && (p[k].label || p[k].title)) || k }));
    return [];
  }

  function pageTool(view, id) {
    view.appendChild(h("a.back", { href: "#/tools" }, "‹ Tools"));
    const t = IBP.tools[id];
    if (!t || typeof t.mount !== "function") {
      view.appendChild(h("p.empty", null, "This tool has not loaded."));
      return;
    }
    view.appendChild(h("header.top", null, [h("h1", null, t.title || id), t.blurb ? h("p.lede", null, t.blurb) : null]));
    const presets = presetList(t.presets);
    const key = "tool:" + id;
    const preset = S.toolPreset[id] || (presets[0] && presets[0].id);
    if (presets.length > 1) {
      // Picking a preset starts the tool fresh from that preset.
      view.appendChild(chips(presets, preset, (p) => { S.toolPreset[id] = p; delete S.tools[key]; persist(); refresh(); }, "Presets"));
    }
    const el = h("div.tool-mount.full");
    view.appendChild(el);
    mountTool(t, el, key, preset);
  }

  // Every term from every question, merged by name (first definition by path order wins), with links
  // back to each question that uses it. Foundations lessons come first in path order, so where a word is
  // built there and used again later, the Terms screen shows the Foundations definition (the plain one).
  function allTerms() {
    const map = {};
    for (const q of questions) {
      for (const t of q.terms || []) {
        if (!t || !t.term) continue;
        const k = plain(t.term).trim().toLowerCase();
        if (!map[k]) map[k] = { term: t.term, def: t.def, qs: [] };
        if (map[k].qs.indexOf(q.id) < 0) map[k].qs.push(q.id);
      }
    }
    return Object.keys(map).sort((a, b) => a.localeCompare(b)).map((k) => map[k]);
  }
  function pageTerms(view) {
    view.appendChild(h("a.back", { href: "#/more" }, "‹ More"));
    view.appendChild(h("header.top", null, [h("h1", null, "Terms")]));
    const terms = allTerms();
    const input = h("input.field.wide", { type: "search", placeholder: "Search terms", "aria-label": "Search terms", value: S.termsQ || "", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const list = h("dl.terms");
    const count = h("p.sub");
    view.append(input, count, list);
    function draw() {
      const needle = input.value.trim().toLowerCase();
      list.textContent = "";
      let n = 0;
      for (const t of terms) {
        if (needle && (plain(t.term) + " " + plain(t.def)).toLowerCase().indexOf(needle) < 0) continue;
        n++;
        list.append(rich("dt", t.term), h("dd", null, [
          rich("div", t.def),
          // Links in path order, so a Foundations lesson that builds the word is listed first, tagged as such.
          h("div.term-links", null, t.qs.filter((id) => qById[id]).map((id) => h("a", { href: "#/q/" + encodeURIComponent(id) }, (isFnd(qById[id]) ? "Foundations: " : "") + plain(nameOf(qById[id]))))),
        ]));
      }
      count.textContent = terms.length ? n + " of " + terms.length + " terms" : "No terms yet.";
    }
    input.addEventListener("input", () => { S.termsQ = input.value; persist(true); draw(); });
    draw();
  }

  // ===================================================================================================
  // 11. Settings: version, backup, export / import, reset
  // ===================================================================================================
  function pageSettings(view) {
    view.appendChild(h("a.back", { href: "#/more" }, "‹ More"));
    view.appendChild(h("header.top", null, [h("h1", null, "Settings")]));

    const rated = Object.keys(S.q).filter((id) => S.q[id] && S.q[id].r).length;
    view.appendChild(h("section.card", null, [
      h("h2", null, "On this phone"),
      h("p", null, "Progress is saved on this phone after every tap: ratings, open answers, steps, quiz answers, predictions and sorting, where you were on each page, the drill and any mock in progress."),
      h("p.sub", null, plural(rated, "question") + " rated · " + plural(S.mock.history.length, "mock") + " done · build " + BUILD),
    ]));

    const theme = document.documentElement.dataset.theme === "light" ? "light" : "system";
    view.appendChild(h("section.card", null, [
      h("h2", null, "Appearance"),
      h("p.sub", null, "For this device only. Your other devices keep their own setting."),
      chips([{ id: "system", label: "Follow system" }, { id: "light", label: "Always light" }], theme, (id) => {
        try { if (id === "light") localStorage.setItem(THEME_KEY, "light"); else localStorage.removeItem(THEME_KEY); } catch (e) { /* storage blocked: applies until reload */ }
        applyTheme();
        refresh();
      }, "Appearance"),
    ]));

    view.appendChild(lessonsCard());
    view.appendChild(backupCard());

    // Export: the whole progress object as text, to copy somewhere safe.
    const out = h("textarea.field.wide.code", { readonly: true, rows: 5, "aria-label": "Progress as text" });
    out.value = JSON.stringify(S);
    const copyMsg = h("p.sub", { "aria-live": "polite" });
    view.appendChild(h("section.card", null, [
      h("h2", null, "Export"),
      h("p.sub", null, "Your progress as text. Copy it into a note as a manual backup. It never includes the GitHub token."),
      out,
      h("button.btn.soft", { type: "button", onclick: () => {
        out.value = JSON.stringify(S);
        const done = () => (copyMsg.textContent = "Copied.");
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(done, () => { out.select(); copyMsg.textContent = "Select the text and copy it."; });
        else { out.select(); copyMsg.textContent = "Select the text and copy it."; }
      } }, "Copy"),
      copyMsg,
    ]));

    // Import: paste exported text. It is merged (the newer record of each question wins), never a blind
    // overwrite, so importing an old copy cannot erase newer progress.
    const inp = h("textarea.field.wide.code", { rows: 4, placeholder: "Paste exported progress here", "aria-label": "Paste progress to import" });
    const inMsg = h("p.sub", { "aria-live": "polite" });
    view.appendChild(h("section.card", null, [
      h("h2", null, "Import"),
      h("p.sub", null, "Paste text from Export. For each question the more recent record wins."),
      inp,
      h("button.btn.soft", { type: "button", onclick: () => {
        let data;
        try { data = JSON.parse(inp.value); } catch (e) { inMsg.textContent = "That is not exported progress (it did not read as JSON)."; return; }
        if (!data || typeof data !== "object" || typeof data.q !== "object") { inMsg.textContent = "That text has no progress in it."; return; }
        const changed = mergeInto(S, repair(data));
        persist();
        inMsg.textContent = changed ? "Imported." : "Nothing new in that text.";
        inp.value = "";
      } }, "Import"),
      inMsg,
    ]));

    view.appendChild(h("section.card", null, [
      h("h2", null, "Reset"),
      h("p.sub", null, "Erases all progress on this phone. If backup is on, the copy in your repository is replaced at the next backup (GitHub keeps the old versions in the file's history)."),
      confirmButton("Erase all progress", "Erase every rating, answer and mock on this phone?", "Erase", () => {
        S = freshState();
        store(KEY, S);
        store(WIPE_KEY, true);
        persist();
        toast("Progress erased.");
        location.hash = "#/home";
      }, true),
    ]));
  }

  // ===================================================================================================
  // 12. Backup to a GitHub repository (optional), following the owner's 44 Days and Tally apps.
  //     The whole progress object is saved as progress.json, a few seconds after any change. Every save
  //     first reads the copy there and merges it (newer record per question wins), so a new phone gets
  //     its progress back on first connect and two devices never overwrite each other. A change made
  //     offline stays flagged on the phone and is sent the next time there is signal.
  //     Which branch: the file is read and written on one named branch, `progress` unless the owner
  //     picks another. The owner backs up to the app's own public repository, and GitHub Pages rebuilds
  //     the site on every commit to the branch it publishes from (main); a commit there every few
  //     seconds would mean constant rebuilds and clashes with content releases. A branch that holds only
  //     progress.json avoids both. If the branch is missing it is created from the default branch's
  //     latest commit. The default branch itself is allowed but Settings warns about rebuilds.
  //     Public repositories: allowed, with a notice in Settings. progress.json holds only which questions
  //     were rated and when (plus screen positions); the token is never written to it.
  //     Shortcut: reads the file through GitHub's JSON contents API, which stops at 1 MB; progress for
  //     these questions stays far below that.
  // ===================================================================================================
  const API = "https://api.github.com";
  const FILE = "progress.json";
  const DEFAULT_BRANCH = "progress";
  const DELAY = 4000;
  // Name on every progress commit. Without it GitHub signs API commits with the account's own email, which
  // put the owner's personal address on each save in this public repository.
  // shortcut: the owner's GitHub no-reply address is fixed here (one-person app); another owner would change it.
  const AUTHOR = { name: "IB Technicals", email: "332296386+ndsayes@users.noreply.github.com" };
  // Saved settings: { repo, branch, token, isPublic, defaultBranch }. isPublic and defaultBranch are what
  // GitHub said on the last connect; they only decide which notices Settings shows.
  let gh = load(GH_KEY, null);
  if (!gh || typeof gh.repo !== "string" || typeof gh.token !== "string" || !gh.repo || !gh.token) gh = null;
  // Installs that connected before branches existed have no `branch`: they move to the default one. The
  // first save there finds no file, creates the branch if needed (see ensureBranch) and writes a fresh
  // copy from this phone; the old copy on the repository's default branch is left alone.
  if (gh && (typeof gh.branch !== "string" || !gh.branch)) gh.branch = DEFAULT_BRANCH;
  const bk = { busy: false, again: false, tries: 0, timer: null, error: "", backedAt: load(BACKED_KEY, 0) };

  function b64encode(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    return btoa(bin);
  }
  function b64decode(b64) {
    const bin = atob(String(b64 || "").replace(/\s/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function normaliseRepo(s) {
    return String(s || "").trim().replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, "");
  }
  // A setup code ("Copy setup code" in Settings) carries repository, branch and token to another device,
  // so connecting there is one paste. It is the token in other clothes: Settings says to treat it as a password.
  const setupCode = (c) => "ibp1:" + b64encode(JSON.stringify({ repo: c.repo, branch: c.branch, token: c.token }));
  function readSetupCode(s) {
    const m = /^ibp1:([A-Za-z0-9+/=]+)$/.exec(String(s || "").trim());
    if (!m) return null;
    try {
      const c = JSON.parse(b64decode(m[1]));
      return c && typeof c.token === "string" ? { repo: normaliseRepo(c.repo), branch: String(c.branch || DEFAULT_BRANCH), token: c.token.trim() } : null;
    } catch (e) {
      return null;
    }
  }
  IBP._setup = { make: setupCode, read: readSetupCode }; // for the checks
  function headers(token) {
    return { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  }
  // A branch name GitHub would accept, kept simple: letters, digits, . _ - and / between parts, with no
  // empty part, no "..", and not ending in ".lock" (git's own rules are wider; these cover normal names).
  function validBranch(b) {
    return /^[\w.-]+(\/[\w.-]+)*$/.test(b) && !b.includes("..") && !/\.lock$/i.test(b) && !b.startsWith(".");
  }
  // The branch inside a URL path (git/ref/heads/<branch>): each part encoded, the slashes kept.
  const branchPath = (b) => b.split("/").map(encodeURIComponent).join("/");

  // Make sure `branch` exists in `repo`, creating it from the head of the repository's default branch if
  // it does not. Resolves when it exists; rejects with a plain message otherwise. Used on Connect and
  // again when a save finds no progress.json (the branch may never have been made, e.g. on an install
  // that saved its settings before branches were added, or it may have been deleted on GitHub).
  function ensureBranch(repo, branch, token, defaultBranch) {
    const hdr = headers(token);
    const ref = (b) => fetch(API + "/repos/" + repo + "/git/ref/heads/" + branchPath(b), { headers: hdr, cache: "no-store" });
    const cannot = "Could not create the branch \"" + branch + "\" in " + repo + ". Create it on GitHub, or choose another branch.";
    return ref(branch).then((r) => {
      if (r.ok) return true;
      if (r.status === 401) throw new Error("GitHub did not accept the token (it may have expired). Use Replace token");
      if (r.status !== 404) throw new Error("GitHub answered with an error (" + r.status + ")");
      // Missing: find the default branch (if not known) and its latest commit, then point a new branch at it.
      const base = defaultBranch
        ? Promise.resolve(defaultBranch)
        : fetch(API + "/repos/" + repo, { headers: hdr, cache: "no-store" }).then((x) => {
          if (!x.ok) throw new Error(cannot);
          return x.json().then((info) => info.default_branch);
        });
      return base.then((b) => {
        if (!b || b === branch) throw new Error(cannot); // an empty repository has no commit to start from
        return ref(b);
      }).then((x) => {
        if (!x.ok) throw new Error(cannot);
        return x.json();
      }).then((head) => {
        const sha = head && head.object && head.object.sha;
        if (!sha) throw new Error(cannot);
        return fetch(API + "/repos/" + repo + "/git/refs", {
          method: "POST",
          headers: Object.assign({ "Content-Type": "application/json" }, hdr),
          body: JSON.stringify({ ref: "refs/heads/" + branch, sha: sha }),
        });
      }).then((x) => {
        if (x.ok) return true;
        // 422 can mean "already exists" (another phone made it a moment ago): accept it only if it is there now.
        if (x.status === 422) return ref(branch).then((y) => { if (!y.ok) throw new Error(cannot); return true; });
        throw new Error(cannot);
      });
    }).catch((e) => {
      throw e instanceof TypeError ? new Error("No connection to GitHub. Try again with signal.") : e;
    });
  }

  // Merge `remote` progress into `local` in place. Returns true if anything changed.
  //  - questions and tool states: the record with the later `u` (last change) wins, one by one
  //  - mock history: the union of both, by finish time
  //  - the mock in progress: whichever side changed its mock more recently
  //  - screen, filters and drill position: taken from the remote copy only when this phone has no
  //    progress yet (a fresh install), so the new phone opens where the old one left off
  function mergeInto(local, remote) {
    let changed = false;
    const fresh = !Object.keys(local.q).some((id) => local.q[id] && (local.q[id].r || local.q[id].u));
    for (const id in remote.q) {
      const a = local.q[id], b = remote.q[id];
      if (!b || typeof b !== "object") continue;
      if (!a || (b.u || 0) > (a.u || 0)) { local.q[id] = b; changed = true; }
    }
    for (const k in remote.tools) {
      const a = local.tools[k], b = remote.tools[k];
      if (b && (!a || (b.u || 0) > (a.u || 0))) { local.tools[k] = b; changed = true; }
    }
    const seen = {};
    local.mock.history.forEach((x) => (seen[x.t] = 1));
    for (const x of remote.mock.history) {
      if (x && x.t && !seen[x.t]) { local.mock.history.push(x); changed = true; }
    }
    local.mock.history.sort((x, y) => x.t - y.t);
    if ((remote.mock.u || 0) > (local.mock.u || 0)) {
      local.mock.cur = remote.mock.cur;
      local.mock.u = remote.mock.u;
      changed = true;
    }
    if (fresh) {
      for (const k of ["route", "place", "learn", "drill", "toolPreset", "scroll", "stop", "termsQ"]) local[k] = remote[k];
      changed = true;
    }
    return changed;
  }
  IBP._merge = (a, b) => { const x = repair(JSON.parse(JSON.stringify(a))); mergeInto(x, repair(b)); return x; }; // for the checks

  function setDirty(on) {
    store(DIRTY_KEY, !!on);
  }
  const isDirty = () => load(DIRTY_KEY, false) === true;

  // Called after every change: remember that GitHub is behind, and save a few seconds later.
  function scheduleBackup() {
    if (!gh) return;
    setDirty(true);
    clearTimeout(bk.timer);
    bk.timer = setTimeout(backupNow, DELAY);
  }

  // `readOnly`: only fetch and merge what other devices saved (on open and when the app comes back to the
  // front); it still sends if this device has changes waiting.
  function backupNow(readOnly) {
    if (!gh) return Promise.resolve();
    clearTimeout(bk.timer);
    if (bk.busy) { if (!readOnly) bk.again = true; return Promise.resolve(); }
    bk.busy = true;
    showBackup();
    const url = API + "/repos/" + gh.repo + "/contents/" + FILE;
    const branch = gh.branch || DEFAULT_BRANCH;
    const hdr = headers(gh.token);
    const wipe = load(WIPE_KEY, false) === true;
    let sent = false;
    // Always read from the chosen branch (?ref=), never from the repository's default branch.
    return fetch(url + "?ref=" + encodeURIComponent(branch), { headers: hdr, cache: "no-store" }).then((r) => {
      // 404 means no progress.json on that branch, or no such branch. The first is normal before the
      // first save; for the second, make the branch now, so the PUT below has somewhere to go.
      if (r.status === 404) return ensureBranch(gh.repo, branch, gh.token, gh.defaultBranch).then(() => null);
      if (r.status === 401) throw new Error("GitHub did not accept the token (it may have expired). Use Replace token");
      if (!r.ok) throw new Error("GitHub answered with an error (" + r.status + ")");
      return r.json();
    }).then((file) => {
      let there = "";
      if (file) {
        there = b64decode(file.content);
        if (!wipe) {
          let remote;
          try { remote = JSON.parse(there); } catch (e) { throw new Error("the backup file in the repository is damaged"); }
          if (mergeInto(S, repair(remote))) {
            store(KEY, S);
            // Redraw with the merged progress, except on Settings, where it would clear what is being typed.
            if (parse(current) && parse(current).name !== "settings") refresh();
          }
        }
      }
      const text = JSON.stringify(S);
      if (file && text === there) return true;
      if (readOnly && !wipe && !isDirty()) return true; // nothing of this device's is waiting to go out
      return fetch(url, {
        method: "PUT",
        headers: Object.assign({ "Content-Type": "application/json" }, hdr),
        // `branch` sends the commit to the progress branch; without it GitHub would write to the default
        // branch (main), which would rebuild the site. `sha` is the copy just read: if someone else saved
        // in between, GitHub answers 409/422 and the whole read-merge-write is done again.
        body: JSON.stringify({ message: "Progress: " + Object.keys(S.q).filter((id) => S.q[id].r).length + " rated", content: b64encode(text), branch: branch, sha: file ? file.sha : undefined, author: AUTHOR, committer: AUTHOR }),
      }).then((r) => {
        if (r.status === 409 || r.status === 422) return false; // changed under us: read it again
        if (r.status === 401) throw new Error("GitHub did not accept the token (it may have expired). Use Replace token");
        if (r.status === 403 || r.status === 404) throw new Error("this token cannot write to " + gh.repo + " (it needs Contents: Read and write)");
        if (!r.ok) throw new Error("GitHub answered with an error (" + r.status + ")");
        return true;
      });
    }).then((ok) => {
      if (!ok) {
        if (++bk.tries < 3) bk.again = true;
        else throw new Error("GitHub kept refusing the save to the branch " + branch);
        return;
      }
      bk.tries = 0;
      sent = true;
      store(WIPE_KEY, false);
      setDirty(false);
      bk.error = "";
      bk.backedAt = Date.now();
      store(BACKED_KEY, bk.backedAt);
    }).catch((e) => {
      bk.tries = 0;
      bk.error = e instanceof TypeError ? "no connection to GitHub" : e.message;
    }).then(() => {
      bk.busy = false;
      showBackup();
      if (bk.again) { bk.again = false; return backupNow(); }
      return sent;
    });
  }
  // Retry as soon as the phone is back online, and send anything waiting when the app goes to the background.
  window.addEventListener("online", () => { if (gh && isDirty()) backupNow(); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      rememberScroll();
      if (gh && isDirty()) backupNow();
    } else if (gh) { backupNow(true); pullLessons(); } // back in front: pick up what changed meanwhile
  });
  window.addEventListener("pagehide", rememberScroll);

  // ---------------------------------------------------------------------------------------------------
  // 12a. Private lessons. content/ holds the public copy of every lesson. The copies the owner studies
  //      from are in a private repository, named after the backup repository plus "-lessons", as
  //      lessons.json (a list of questions in the content format, made by build.js there). They are
  //      downloaded with the backup token, kept on this device for offline use, and take the place of the
  //      public lesson with the same id when the app opens. Without them the public copies show.
  // ---------------------------------------------------------------------------------------------------
  const LESSONS_CACHE = "ibpdata";    // not "ibp-...": sw.js clears old caches that start that way
  const LESSONS_KEY = "ibp.lessons";  // { tag, at }: the version downloaded last, and when
  const priv = { count: 0, busy: false, error: "" };

  // Swap in the downloaded lessons. Anything that is not a whole lesson is ignored, so a bad file can
  // never leave the app without its questions.
  function usePrivate(list) {
    const mine = {};
    for (const q of Array.isArray(list) ? list : []) {
      if (q && typeof q.id === "string" && q.ask && Array.isArray(q.learn) && topicById[q.topic]) mine[q.id] = q;
    }
    questions = questions.filter((q) => !mine[q.id]).concat(Object.values(mine));
    Object.assign(qById, mine);
    priv.count = Object.keys(mine).length;
    return priv.count;
  }
  IBP._private = usePrivate; // for the checks
  async function openSavedLessons() {
    try {
      const r = await (await caches.open(LESSONS_CACHE)).match("lessons.json");
      if (r) usePrivate(await r.json());
    } catch (e) { /* no saved copy, or storage blocked: the public lessons show */ }
  }
  async function pullLessons() {
    if (!gh || priv.busy) return;
    priv.busy = true;
    showLessons();
    const repo = gh.repo + "-lessons";
    const have = priv.count ? load(LESSONS_KEY, null) : null;
    try {
      // The raw form, because GitHub's normal form stops at 1 MB. 304 means nothing changed.
      const r = await fetch(API + "/repos/" + repo + "/contents/lessons.json", { cache: "no-store", headers: Object.assign(headers(gh.token), { Accept: "application/vnd.github.raw+json" }, have && have.tag ? { "If-None-Match": have.tag } : null) });
      if (r.status === 403 || r.status === 404) {
        // Two different fixes on GitHub, so say which: can the token see the repository at all?
        const seen = await fetch(API + "/repos/" + repo, { cache: "no-store", headers: headers(gh.token) });
        throw new Error(seen.ok
          ? "The token can see " + repo + " but can't read its files. On GitHub, open the token, tap Edit, and under Permissions set Contents to Read and write. Save it, then tap Check now."
          : "The token can't see " + repo + ". On GitHub, open the token, tap Edit, and under Repository access select that repository as well. Save it, then tap Check now.");
      }
      if (r.status === 401) throw new Error("GitHub did not accept the token (it may have expired). Use Replace token below.");
      if (r.status !== 304) {
        if (!r.ok) throw new Error("GitHub answered with an error (" + r.status + ").");
        const text = await r.text();
        const list = JSON.parse(text);
        if (!Array.isArray(list) || !list.length) throw new Error("The lessons file in " + repo + " is empty.");
        await (await caches.open(LESSONS_CACHE)).put("lessons.json", new Response(text));
        store(LESSONS_KEY, { tag: r.headers.get("ETag") || "", at: Date.now() });
        offerReload("Your lessons are ready.");
      }
      priv.error = "";
    } catch (e) {
      priv.error = e instanceof TypeError ? "No connection to GitHub." : e instanceof SyntaxError ? "The lessons file could not be read." : e.message;
    }
    priv.busy = false;
    showLessons();
  }
  function lessonsText() {
    if (priv.busy) return "Checking…";
    const have = load(LESSONS_KEY, null);
    const now = priv.count ? priv.count + " lessons come from your private folder" + (have && have.at ? ", updated " + when(have.at).replace(/\.$/, "") : "") + "."
      : have ? "Your private lessons are downloaded. Reload the app to see them."
      : "You are seeing the older, public lessons.";
    return now + (priv.error ? " " + priv.error : !gh ? " Connect under Backup to GitHub to get yours." : "");
  }
  function showLessons() {
    const el = document.getElementById("lessons-status");
    if (!el) return;
    el.textContent = lessonsText();
    el.classList.toggle("warn", !!priv.error);
  }
  function lessonsCard() {
    return h("section.card", null, [
      h("h2", null, "Lessons"),
      h("p.status" + (priv.error ? ".warn" : ""), { id: "lessons-status", "aria-live": "polite" }, lessonsText()),
      gh ? h("button.btn.soft", { type: "button", onclick: () => { pullLessons(); } }, "Check now") : null,
    ]);
  }

  // Run before turning backup on (and when the token is replaced). Checks that the names are well formed,
  // that the token can see the repository, and that the branch exists, creating it if not. A public
  // repository is not refused: the owner backs up to the app's own public repository and has judged the
  // progress data not sensitive, so Settings shows a notice instead (see backupCard). Resolves with
  // { isPublic, defaultBranch } for those notices.
  function testConnection(repo, branch, token) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return Promise.reject(new Error("Enter the repository as owner/name."));
    if (!validBranch(branch)) return Promise.reject(new Error("Enter a branch name, such as " + DEFAULT_BRANCH + "."));
    if (!token) return Promise.reject(new Error("Paste a token."));
    return fetch(API + "/repos/" + repo, { headers: headers(token), cache: "no-store" }).then((r) => {
      if (r.status === 401) throw new Error("GitHub did not accept that token.");
      if (r.status === 404 || r.status === 403) throw new Error("Repository not found. Check the name, and that the token was given access to it.");
      if (!r.ok) throw new Error("GitHub answered with an error (" + r.status + ").");
      return r.json();
    }, () => { throw new Error("No connection to GitHub. Try again with signal."); }).then((info) => {
      const out = { isPublic: !info.private, defaultBranch: String(info.default_branch || "") };
      return ensureBranch(repo, branch, token, out.defaultBranch).then(() => out);
    });
  }

  // Notices for the connected repository, shown in the backup card. Neither blocks anything.
  function backupNotices(conf) {
    const out = [];
    if (conf.isPublic) out.push(h("p.notice", null, "This repository is public, so the progress file (which questions were rated, and when) can be read by anyone. Nothing else is stored in it."));
    if (conf.defaultBranch && conf.branch === conf.defaultBranch) out.push(h("p.notice.warn", null, "\"" + conf.branch + "\" is the repository's default branch: if the repository hosts a site, every save will rebuild it. A separate branch such as " + DEFAULT_BRANCH + " avoids that."));
    return out;
  }

  function backupStatusText() {
    if (!gh) return "";
    if (bk.busy) return "Backing up…";
    if (bk.error) return "Not backed up yet: " + bk.error.replace(/\.$/, "") + ". It will retry.";
    if (isDirty()) return "Changes waiting to be sent.";
    if (bk.backedAt) return ("Backed up to " + gh.repo + " · " + (gh.branch || DEFAULT_BRANCH) + " · " + when(bk.backedAt) + ".").replace(/\.\.$/, "."); // the time can end in "a.m."
    return "Backup has not run yet.";
  }
  function showBackup() {
    const el = document.getElementById("backup-status");
    if (!el) return;
    el.textContent = backupStatusText();
    el.classList.toggle("warn", !!bk.error);
  }

  function backupCard() {
    const card = h("section.card", null, [h("h2", null, "Backup to GitHub")]);
    const msg = h("p.sub", { "aria-live": "polite" });
    if (gh) {
      const tokenBox = h("div");
      card.append(
        h("p.sub", null, "Saving to " + gh.repo + ", branch " + gh.branch + ", as " + FILE + ", a few seconds after each change. Each save is a commit, so GitHub keeps the history."),
        ...backupNotices(gh),
        h("p.status", { id: "backup-status", "aria-live": "polite" }, backupStatusText()),
        h("div.btn-row", null, [
          h("button.btn.soft", { type: "button", onclick: () => { backupNow(); } }, "Back up now"),
          h("button.btn.soft", { type: "button", onclick: () => {
            tokenBox.textContent = "";
            const t = h("input.field.wide", { type: "password", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: "github_pat_…", "aria-label": "New GitHub access token" });
            tokenBox.append(t, h("button.btn.soft", { type: "button", onclick: () => {
              testConnection(gh.repo, gh.branch, t.value.trim()).then((info) => {
                gh = { repo: gh.repo, branch: gh.branch, token: t.value.trim(), isPublic: info.isPublic, defaultBranch: info.defaultBranch };
                store(GH_KEY, gh);
                bk.error = "";
                refresh();
                backupNow();
                pullLessons();
              }, (e) => (msg.textContent = e.message));
            } }, "Save token"));
          } }, "Replace token"),
          h("button.btn.soft", { type: "button", onclick: () => {
            const code = setupCode(gh);
            tokenBox.textContent = "";
            const shown = h("input.field.wide", { type: "text", readonly: true, value: code, autocomplete: "off", spellcheck: "false", "aria-label": "Setup code" });
            tokenBox.append(shown, h("p.sub", null, "On the other device: More, Settings, Backup to GitHub, paste this code into the token box, then Connect. The code contains your GitHub token, so treat it like a password: send it only to yourself and delete it afterwards."));
            shown.select();
            msg.textContent = "";
            if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => (msg.textContent = "Setup code copied."), () => {});
          } }, "Copy setup code"),
        ]),
        tokenBox,
        msg,
        confirmButton("Turn off backup", "Stop backing up? Progress stays on this phone and in the repository.", "Turn off", () => {
          gh = null;
          try { localStorage.removeItem(GH_KEY); } catch (e) { /* nothing to remove */ }
          setDirty(false);
          refresh();
        })
      );
      return card;
    }
    const repo = h("input.field.wide", { id: "gh-repo", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: "owner/name" });
    const token = h("input.field.wide", { id: "gh-token", type: "password", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: "github_pat_… or a setup code" });
    // The branch defaults to `progress` so saves stay off the branch the site is published from (section 12).
    const branch = h("input.field.wide", { id: "gh-branch", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: DEFAULT_BRANCH, value: DEFAULT_BRANCH });
    card.append(
      h("p.sub", null, "Optional. Saves your progress to a GitHub repository a few seconds after each change, so it survives a new phone. A fresh install gets its progress back on the first connect."),
      h("div.field-pair", null, [
        h("div", null, [h("label", { for: "gh-repo" }, "Repository"), repo]),
        h("div", null, [h("label", { for: "gh-branch" }, "Branch"), branch]),
      ]),
      h("p.sub", null, "Progress is saved on its own branch, so saving never touches the branch a site is built from. The branch is created if it does not exist."),
      h("label", { for: "gh-token" }, "GitHub access token"),
      token,
      h("p.sub", null, "Already backing up on another device? There, tap Copy setup code in Settings; here, paste the code into this box and tap Connect. The other boxes can stay as they are."),
      h("p.sub", null, "A fine-grained token that can only touch that one repository, with Contents set to Read and write. It is stored on this phone and sent only to GitHub. A token that can write to the repository that hosts this app could also change the app's files, so keep it on this phone and revoke it on GitHub if the phone is lost."),
      h("button.btn.pri", { type: "button", onclick: (ev) => {
        const btn = ev.currentTarget;
        const conf = readSetupCode(token.value) || readSetupCode(repo.value) ||
          { repo: normaliseRepo(repo.value), branch: branch.value.trim() || DEFAULT_BRANCH, token: token.value.trim() };
        btn.disabled = true;
        msg.textContent = "Connecting…";
        testConnection(conf.repo, conf.branch, conf.token).then((info) => {
          gh = Object.assign(conf, info); // remembers isPublic and defaultBranch for the notices
          store(GH_KEY, gh);
          setDirty(true);
          return backupNow(); // reads any copy already on the branch first, so a new phone gets its progress back
        }).then(() => { refresh(); pullLessons(); }, (e) => { msg.textContent = e.message; btn.disabled = false; });
      } }, "Connect"),
      msg
    );
    return card;
  }

  // ===================================================================================================
  // 12b. Focus timer on question pages, and keeping the screen awake.
  //   25 minutes of focus count down only while a question page is open and the app is in front: leaving
  //   for another screen or another app pauses it, coming back to any question page resumes it, so it
  //   carries on from one lesson to the next. The pause button holds it until tapped again. When focus
  //   runs out, a full-screen card opens and a 5-minute break starts; the break keeps counting while you
  //   are away (that is the point of it). After the break the next 25 minutes wait for a question page.
  //   Kept on this device only (its own key), never in the progress backup.
  // ===================================================================================================
  const TIMER_KEY = "ibp.timer";
  const FOCUS = 25 * 60000, BREAK = 5 * 60000;
  // { phase: "focus" | "break", left: ms to go while stopped, end: when it runs out while running (else 0),
  //   held: paused by the button, seen: last tick (so a closed app's stale `end` is not counted as focus) }
  let T = load(TIMER_KEY, null);
  if (!T || (T.phase !== "focus" && T.phase !== "break") || !(T.left >= 0)) T = { phase: "focus", left: FOCUS, end: 0, held: false, seen: 0 };
  if (T.end && T.phase === "focus") { T.left = Math.max(0, T.end - (T.seen || Date.now())); T.end = 0; } // the app was closed mid-focus
  const timerLeft = () => Math.max(0, T.end ? T.end - Date.now() : T.left);
  const saveTimer = () => { T.seen = Date.now(); store(TIMER_KEY, T); };
  let onLesson = false;
  let tbar = null, burst = null, tickId = 0;

  function mmss(ms) {
    const s = Math.ceil(ms / 1000);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  // Start or stop to match the rules above. Called on every screen change, app switch and button tap.
  function syncTimer() {
    const shouldRun = !T.held && (T.phase === "break" || (onLesson && document.visibilityState === "visible"));
    if (shouldRun && !T.end) T.end = Date.now() + T.left;
    if (!shouldRun && T.end) { T.left = timerLeft(); T.end = 0; }
    saveTimer();
    clearInterval(tickId);
    if (T.end) tickId = setInterval(tickTimer, 1000);
    drawTimer();
  }
  function tickTimer() {
    if (T.end && timerLeft() <= 0) {
      if (T.phase === "focus") {
        T = { phase: "break", left: BREAK, end: 0, held: false, seen: 0 };
        showBurst();
      } else {
        T = { phase: "focus", left: FOCUS, end: 0, held: false, seen: 0 };
        hideBurst();
        if (document.visibilityState === "visible") toast("Break over. The next 25 minutes start in a lesson.");
      }
      return syncTimer();
    }
    saveTimer();
    drawTimer();
  }

  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4c-.7-.5-1.6 0-1.6.8z"/></svg>';
  function drawTimer() {
    if (!tbar) {
      tbar = h("div.focusbar", { hidden: true }, [
        h("div.focus-track", { "aria-hidden": "true" }, h("i")),
        h("span.focus-time"),
        h("button.focus-btn", { type: "button", onclick: () => { T.held = !T.held; syncTimer(); } }),
      ]);
      document.body.appendChild(tbar);
    }
    const left = timerLeft(), total = T.phase === "focus" ? FOCUS : BREAK;
    if (burst) burst.querySelector(".burst-time").textContent = mmss(left);
    tbar.hidden = !onLesson;
    if (!onLesson) return;
    const running = !!T.end;
    tbar.classList.toggle("is-break", T.phase === "break");
    tbar.classList.toggle("is-held", !running);
    // Focus fills the line as it goes; the break drains it.
    const frac = T.phase === "focus" ? 1 - left / total : left / total;
    tbar.querySelector(".focus-track i").style.transform = "scaleX(" + Math.min(1, Math.max(0, frac)).toFixed(4) + ")";
    tbar.querySelector(".focus-time").textContent = (T.phase === "break" ? "Break " : "") + mmss(left);
    const btn = tbar.querySelector(".focus-btn");
    const what = T.phase === "focus" ? "focus timer" : "break";
    btn.innerHTML = running ? ICON_PAUSE : ICON_PLAY;
    btn.setAttribute("aria-label", (running ? "Pause " : "Resume ") + what + ", " + Math.ceil(left / 60000) + " min left");
  }

  // The full-screen card when focus runs out: a green wash rising from the timer line, rings and sparks
  // bursting out, a ring drawing itself, then the break counting down inside it.
  function showBurst() {
    hideBurst();
    const R = 92, C = 2 * Math.PI * R;
    const sparks = [];
    for (let i = 0; i < 18; i++) sparks.push(h("b.spark", { "aria-hidden": "true", style: "--a:" + (i * 20) + "deg;--d:" + (110 + (i % 3) * 38) + "px;--w:" + (i % 2 ? 1 : 0.6) }));
    const ring = h("div.burst-ring");
    ring.innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="' + R + '" class="burst-ring-bg"/><circle cx="100" cy="100" r="' + R + '" class="burst-ring-fg" style="stroke-dasharray:' + C.toFixed(1) + ';--c:' + C.toFixed(1) + '"/></svg>';
    burst = h("div.burst", { role: "dialog", "aria-modal": "true", "aria-label": "Focus done. Break time." }, [
      h("p.burst-kicker", null, "25 minutes done"),
      h("h2.burst-title", null, "Take five."),
      h("div.burst-dial", null, [ring, h("i"), h("i"), h("i"), ...sparks, h("span.burst-time", null, mmss(BREAK))]),
      h("p.burst-sub", null, "Stand up, look away from the screen. The break keeps counting if you leave the app."),
      h("button.btn.burst-btn", { type: "button", onclick: hideBurst }, "Back to the lesson"),
    ]);
    document.body.appendChild(burst);
    burst.querySelector(".burst-btn").focus({ preventScroll: true });
  }
  function hideBurst() {
    if (burst) burst.remove();
    burst = null;
  }

  // Keep the screen on while the app is in front. The browser drops the lock whenever the app is hidden,
  // so it is asked for again on return; some browsers only grant it after a tap.
  let wake = null;
  function keepAwake() {
    if (wake || !("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    navigator.wakeLock.request("screen").then((w) => {
      wake = w;
      w.addEventListener("release", () => (wake = null));
    }, () => {});
  }
  document.addEventListener("visibilitychange", () => { keepAwake(); syncTimer(); });
  document.addEventListener("pointerdown", keepAwake);
  IBP._timer = { get: () => Object.assign({ leftNow: timerLeft() }, T), set: (x) => { Object.assign(T, x); syncTimer(); }, tick: () => tickTimer() }; // for the checks

  // ===================================================================================================
  // 13. Start-up: wait until every content and tool file has run, then open the last screen.
  // ===================================================================================================
  async function boot() {
    await openSavedLessons();
    questions.sort((a, b) => (a.order || 0) - (b.order || 0));
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.addEventListener("hashchange", () => route(false));
    // Opening the app with no hash (the home-screen icon) returns to the last screen.
    if (!parse(location.hash)) {
      const last = parse(S.route) && SCREENS[parse(S.route).name] ? S.route : "#/home";
      location.replace(last);
    }
    route(false);
    // Reloaded with the statements panel open: the page comes back with it closed, and the history
    // entry it had pushed is stepped off, so the next Back leaves the lesson as usual.
    if (history.state && history.state.ibpPanel) stepBack();

    // Offline support. The service worker fetches fresh files first and falls back to its copy when
    // there is no signal. When a new version takes over while the app is open, offer a reload (progress
    // is already saved, so the reload lands on the same screen).
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").then((reg) => {
        document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
      }).catch(() => {});
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (hadController) offerReload("A new version is ready.");
      });
    }

    // With backup on: send anything that was waiting, and pick up changes made on another device.
    if (gh) setTimeout(() => { backupNow(true); pullLessons(); }, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 0);
})(window);
