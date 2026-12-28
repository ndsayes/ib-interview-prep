#!/usr/bin/env node
// Self-check:  node test.js
//
// Loads every finished content file (last non-empty line "// FILE-COMPLETE", plus content/00-core.js)
// with a stand-in IBP, the same way the phone would, and then checks:
//   - the schema, strictly: required fields and their types, tier and topic values, unique ids, unique
//     `order` inside each topic's range, only the eleven block types with their fields, only the allowed
//     inline HTML tags, the spoken answer at 60 to 170 words, list lengths from docs/SPEC.md
//   - Foundations lessons (tier 0, topic fnd; docs/FOUNDATIONS.md sections 3 and 7): tier 0 only with
//     topic fnd and the other way round; first block `predict` with exactly one right option and a
//     reason on every option; last block `try` with a prompt and an answer; `sort` bins with unique ids
//     and every item naming a real bin with a reason; `say` 25 to 80 words; `skeleton` 2 to 4 beats;
//     `followUps` 0 to 2; a non-empty `title`. The predict, try and sort blocks are for Foundations
//     lessons only.
//   - the laid-out problem (docs/FOUNDATIONS.md 8.2): a try's prompt may be a list of paragraphs, with
//     optional facts / factsLabel / same / asks, and answers numbered to match asks; a predict or quiz
//     q may be a list ending in the question. On tier 0 lessons the 8.1 limits (prompt length without
//     asks, words per ask and fact, at most four asks, no semicolons) are reported as warnings.
//   - option order: predict and quiz options are shown shuffled (app.js <option-order>, run here as is);
//     `fixedOrder` must be true or false; order-dependent option wording is a warning; the report
//     lists where the right answer is shown.
//   - prerequisites and Foundations `unlocks`: an id that does not exist is reported as pending (a
//     warning, because the question it points at may simply not be written yet), never as an error
//   - arithmetic: every `checks` expression is recomputed and must match `expect` within 0.006 (or `tol`);
//     a page that shows worked numbers must have at least one check
//   - statements (docs/STATEMENTS.md section 6): content/00-statements.js is well formed (ids unique and
//     lowercase, kinds known, every value a number), every `sum` adds up within 0.006, and every balance
//     view ties through its `sum` lines; every `lines` / `hi` reference in a lesson resolves, and `hi` is
//     part of `lines` and `refs` (`refs`: a synonym, and the only form on an `example`, whose `lines` are
//     its rows); `noStrip`, if given, is a non-empty reason. Warnings: more than eight references on one
//     block; and the "assumes memory" lint, printed in its own section grouped by lesson (a block in a
//     lesson that uses a company whose text cites two or more of that company's figures, with no
//     references, no `noStrip`, and not itself a table or example). With --lint-figures, also a number
//     printed right after a tagged line's own label that disagrees with the file (opt-in: noisy).
//   - integration: index.html links every finished content file (otherwise run tools/sync-content.js),
//     with the statements file straight after content/00-core.js
//   - the finance engine: if engine.js exports functions and test-engine.js exists, its checks run too
// Messages name the question and the field. Exit code 1 on any error.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// ---------- load ----------
const contentDir = path.join(ROOT, "content");
const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".js")).sort();
const isComplete = (text) => {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return lines[lines.length - 1] === "// FILE-COMPLETE";
};

const topics = [];
const qs = []; // { def, file }
const companies = []; // { def, file }: what content/00-statements.js registers
const loaded = [];
const skipped = [];
for (const f of files) {
  const rel = "content/" + f;
  const text = fs.readFileSync(path.join(contentDir, f), "utf8");
  if (f !== "00-core.js" && !isComplete(text)) {
    skipped.push(rel);
    continue;
  }
  // The stand-in IBP records what the file registers. The sandbox has no window or document, so a
  // content file that touches the page fails here instead of on the phone.
  const IBP = {
    topic: (x) => topics.push({ def: x, file: rel }),
    q: (x) => qs.push({ def: x, file: rel }),
    company: (x) => companies.push({ def: x, file: rel }),
    tools: {},
  };
  try {
    vm.runInNewContext(text, { IBP, Math }, { filename: rel });
    loaded.push(rel);
  } catch (e) {
    err(rel, "does not load: " + e.message);
  }
}

// ---------- topics ----------
const topicIds = {};
for (const { def, file } of topics) {
  const where = file + " topic " + (def && def.id);
  if (!def || typeof def.id !== "string" || !/^[a-z]+$/.test(def.id)) { err(where, "topic needs a lowercase id"); continue; }
  if (typeof def.title !== "string" || !def.title) err(where, "topic needs a title");
  if (!Array.isArray(def.range) || def.range.length !== 2) err(where, "topic needs range: [first order, last order]");
  if (topicIds[def.id]) err(where, "topic registered twice");
  topicIds[def.id] = def;
}
for (const t of ["fnd", "acct", "ev", "val", "dcf", "ma", "cm"]) if (!topicIds[t]) err("content/00-core.js", "missing topic " + t);

// ---------- option order (the shuffled display order of predict and quiz options) ----------
// app.js shows those options in a fixed shuffled order. Its <option-order> block is plain JavaScript;
// running that exact block here means the warnings and the position report below can never drift from
// what the phone shows.
const OPT = (() => {
  const src = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const a = src.indexOf("// <option-order>"), b = src.indexOf("// </option-order>");
  if (a < 0 || b < a) { err("app.js", "the <option-order> block is missing (test.js runs it)"); return null; }
  const ctx = { Math };
  try {
    vm.runInNewContext(src.slice(a, b) + "\nthis.optionOrder = optionOrder; this.orderDependent = orderDependent;", ctx, { filename: "app.js <option-order>" });
    return ctx;
  } catch (e) { err("app.js", "the <option-order> block does not run: " + e.message); return null; }
})();
// Shown position (1 = top) of the right answer of every predict and quiz block, by group, in path order.
const positions = { "Foundations predict": [], "Foundations quiz": [], "Tier 1-3 quiz": [] };

// ---------- helpers ----------
const ALLOWED_TAGS = new Set(["b", "i", "em", "strong", "br", "code", "sup", "sub", "span"]);
const BLOCK_TYPES = new Set(["p", "why", "steps", "example", "table", "bars", "quiz", "tool", "predict", "try", "sort"]);
// Blocks only a Foundations lesson may use: the page's prediction gate and fast path are built for
// Foundations pages, so keeping them there keeps the interview pages exactly as they were.
const FND_BLOCKS = new Set(["predict", "try", "sort"]);
// Foundations rules that differ from docs/SPEC.md (docs/FOUNDATIONS.md section 3).
const FND = { tier: 0, topic: "fnd", sayWords: [25, 80], skeleton: [2, 4], followUps: [0, 2] };
const TOOL_IDS = new Set(["sim", "links", "evbridge", "comps", "football", "dcf", "wacc", "accretion", "lbo"]);
const isStr = (x) => typeof x === "string" && x.trim().length > 0;
const isArr = Array.isArray;

// Check one piece of content text for HTML: only the allowed tags, no attributes except
// <span class="num">, and every "<" must start an allowed tag (write &lt; for a less-than sign).
function checkHtml(where, s) {
  if (typeof s !== "string") return;
  const re = /<\s*(\/?)\s*([a-zA-Z0-9]*)([^>]*)>/g;
  let m;
  let stripped = s;
  while ((m = re.exec(s))) {
    const tag = m[2].toLowerCase();
    const attrs = m[3].trim().replace(/\/$/, "").trim();
    if (!ALLOWED_TAGS.has(tag)) { err(where, `tag <${m[1]}${m[2]}> is not allowed`); continue; }
    if (attrs && !(tag === "span" && !m[1] && /^class\s*=\s*"num"$/.test(attrs))) err(where, `<${tag} ${attrs}> has attributes; only <span class="num"> may`);
    if (tag === "span" && !m[1] && !attrs) err(where, `<span> must be <span class="num">`);
  }
  stripped = s.replace(re, "");
  if (/</.test(stripped)) err(where, `stray "<" (write &lt; for a less-than sign): ${JSON.stringify(s.slice(0, 60))}`);
  // Belt and braces: an event handler or style inside any tag, or a javascript: address anywhere.
  if (/<[^>]*\b(on\w+|style)\s*=/i.test(s) || /javascript:/i.test(s)) err(where, "event handler, style or script text found");
}
// Every string anywhere inside a value (for the HTML check and the number scan). Statement references
// (`lines` as a list of "company.view.line" strings, `refs`, and `hi`) are ids, not text, so they are left out,
// and so is `noStrip` (a reviewer's note, never shown);
// an example block's `lines` (a list of objects: its own rows) is text and stays in.
const isRefList = (k, x) => ((k === "hi" || k === "refs") && isArr(x)) || (k === "lines" && isArr(x) && x.every((r) => typeof r === "string")) || k === "noStrip";
function strings(v, out) {
  out = out || [];
  if (typeof v === "string") out.push(v);
  else if (isArr(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.keys(v).forEach((k) => { if (!isRefList(k, v[k])) strings(v[k], out); });
  return out;
}
function wordCount(arr) {
  return arr.join(" ").replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
}
function strList(where, v, min, max, field) {
  if (!isArr(v)) { err(where, `${field} must be an array`); return; }
  if (v.length < min || v.length > max) err(where, `${field} should have ${min} to ${max} entries (has ${v.length})`);
  v.forEach((x, i) => { if (!isStr(x)) err(where, `${field}[${i}] must be a non-empty string`); });
}

// Check a `checks` expression is plain arithmetic: numbers, operators, brackets and Math.* only.
function safeExpr(expr) {
  const rest = expr.replace(/Math\.[A-Za-z0-9]+/g, "");
  return /^[0-9+\-*/%().,\s eE]*$/.test(rest);
}

// ---------- Foundations block checks (docs/FOUNDATIONS.md section 3) ----------
// predict: the question, at least two options, exactly one with right: true, and a non-empty `because`
// on every option (it is what the page shows after the choice, right or wrong). Only first in a lesson,
// because the page's gate only works there.
function checkPredict(w, b, i) {
  if (i !== 0) err(w, "a predict block must be the first block (the page hides what follows it until he chooses)");
  checkQ(w, b.q, "the question to predict");
  if (!isArr(b.options) || b.options.length < 2) { err(w, "needs at least 2 options"); return; }
  let right = 0;
  b.options.forEach((o, k) => {
    const wo = `${w} option ${k + 1}`;
    if (!o || typeof o !== "object") { err(wo, "must be an object { text, right, because }"); return; }
    if (!isStr(o.text)) err(wo, "needs text");
    if (!isStr(o.because)) err(wo, "needs a non-empty because (shown after he chooses it)");
    if (o.right === true) right++;
    else if (o.right != null && o.right !== false) err(wo, "right must be true or false");
  });
  if (right !== 1) err(w, `needs exactly one option with right: true (has ${right})`);
}
// A field that may be one non-empty string or a non-empty array of non-empty strings (a try's prompt
// and answer; a predict or quiz q). Returns true when it is well formed.
function strOrList(v) {
  return isStr(v) || (isArr(v) && v.length > 0 && v.every(isStr));
}
// A list field that must be a non-empty array of non-empty strings when present (facts, asks, answers).
function optList(w, v, field) {
  if (v == null) return;
  if (!isArr(v) || !v.length) { err(w, `${field}, if given, must be a non-empty array of strings`); return; }
  v.forEach((x, k) => { if (!isStr(x)) err(w, `${field}[${k}] must be a non-empty string`); });
}
// q of a predict or quiz: a string, or (docs/FOUNDATIONS.md 8.2) an array of setup lines ending in the question.
function checkQ(w, q, what) {
  if (!strOrList(q)) err(w, `needs q (${what}): a non-empty string, or a non-empty array of non-empty strings`);
}
// try (docs/FOUNDATIONS.md 3 and 8.2): a non-empty prompt (string or list of paragraphs) and at least
// one of `answer` (string or list of paragraphs) and `answers` (numbered working, one per question).
// facts, asks and answers are non-empty lists of non-empty strings when present, and asks and answers
// have the same length when both are given. factsLabel, same and hint must say something if present.
// (Their inline HTML is checked with every other text field, further down.)
function checkTry(w, b) {
  if (!strOrList(b.prompt)) err(w, "needs a non-empty prompt (a string, or an array of non-empty paragraphs)");
  if (b.answer == null && b.answers == null) err(w, "needs an answer or answers");
  if (b.answer != null && !strOrList(b.answer)) err(w, "answer must be a non-empty string or an array of non-empty paragraphs");
  optList(w, b.facts, "facts");
  optList(w, b.asks, "asks");
  optList(w, b.answers, "answers");
  if (isArr(b.asks) && isArr(b.answers) && b.asks.length !== b.answers.length) err(w, `has ${b.asks.length} asks but ${b.answers.length} answers (they are numbered to match)`);
  if (b.factsLabel != null && !isStr(b.factsLabel)) err(w, "factsLabel, if given, must be a non-empty string");
  if (b.same != null && !isStr(b.same)) err(w, "same, if given, must be a non-empty string");
  if (b.hint != null && !isStr(b.hint)) err(w, "hint, if given, must be a non-empty string");
}

// Plain-question limits for Foundations (docs/FOUNDATIONS.md 8.1). Warnings, not errors: they flag a
// question that is likely hard to parse on a phone, for the writer to look at. Tier 0 only.
const plainText = (s) => String(s).replace(/<[^>]*>/g, " ").replace(/&[a-z]+;|&#\d+;/gi, " "); // tags and entities (&lt; has a ";") out
const words = (s) => plainText(s).split(/\s+/).filter(Boolean).length;
function plainQuestionWarnings(w, b) {
  const semi = (v, field) => {
    for (const s of isArr(v) ? v : [v]) if (typeof s === "string" && plainText(s).includes(";")) warn(w, `${field} has a semicolon (8.1: one idea per sentence): ${JSON.stringify(plainText(s).trim().slice(0, 60))}`);
  };
  if (b.type === "predict" || b.type === "quiz") { semi(b.q, "q"); return; }
  if (b.type !== "try") return;
  const asks = isArr(b.asks) ? b.asks : [];
  const promptWords = (isArr(b.prompt) ? b.prompt : [b.prompt]).filter((x) => typeof x === "string").reduce((n, s) => n + words(s), 0);
  if (!asks.length && promptWords > 45) warn(w, `prompt has ${promptWords} words and no asks (8.1: split it into setup, facts, same and asks)`);
  asks.forEach((s, k) => { if (typeof s === "string" && words(s) > 18) warn(w, `asks[${k}] has ${words(s)} words (8.1: at most 18)`); });
  if (asks.length > 4) warn(w, `has ${asks.length} asks (8.1: at most 4)`);
  if (isArr(b.facts)) b.facts.forEach((s, k) => { if (typeof s === "string" && words(s) > 14) warn(w, `facts[${k}] has ${words(s)} words (8.1: at most 14)`); });
  semi(b.prompt, "prompt");
  semi(b.facts, "facts");
  semi(b.asks, "asks");
  semi(b.same, "same");
}
// sort: at least two bins with unique ids and labels; every item has text, names one of those bins,
// and has a `why` (shown the moment he picks).
function checkSort(w, b) {
  if (b.title != null && !isStr(b.title)) err(w, "title, if given, must be a non-empty string");
  if (b.intro != null && !isStr(b.intro)) err(w, "intro, if given, must be a non-empty string");
  const binIds = new Set();
  if (!isArr(b.bins) || b.bins.length < 2) err(w, "needs at least 2 bins");
  else b.bins.forEach((x, k) => {
    const wb = `${w} bin ${k + 1}`;
    if (!x || !isStr(x.id)) { err(wb, "needs an id"); return; }
    if (binIds.has(x.id)) err(wb, `bin id "${x.id}" is used twice`);
    binIds.add(x.id);
    if (!isStr(x.label)) err(wb, "needs a label");
  });
  if (!isArr(b.items) || !b.items.length) { err(w, "needs items"); return; }
  b.items.forEach((x, k) => {
    const wi = `${w} item ${k + 1}`;
    if (!x || typeof x !== "object") { err(wi, "must be an object { text, bin, why }"); return; }
    if (!isStr(x.text)) err(wi, "needs text");
    if (!binIds.has(x.bin)) err(wi, `bin "${x.bin}" is not one of the bins (${[...binIds].join(", ")})`);
    if (!isStr(x.why)) err(wi, "needs a why (shown as soon as he picks)");
  });
}

// Options of a predict or quiz block are shown shuffled (app.js <option-order>). `fixedOrder: true`
// keeps file order. Option wording that only makes sense in a fixed order ("Both", "None of the
// above", "the first") is a warning: in a Foundations lesson the block is still shuffled until it gets
// fixedOrder; elsewhere the app already keeps such a block in file order. Records where the right
// answer is shown, for the position report at the end.
function optionOrderCheck(w, q, b, i) {
  if (b.fixedOrder != null && b.fixedOrder !== true && b.fixedOrder !== false) err(w, "fixedOrder, if given, must be true or false");
  if (!OPT || !isArr(b.options)) return;
  const texts = b.type === "quiz" ? b.options : b.options.map((o) => o && o.text);
  if (b.fixedOrder !== true && OPT.orderDependent(texts)) {
    warn(w, q.tier === 0
      ? "an option's wording depends on the order (both, neither, none, the above, the first...), but the options are shuffled: add fixedOrder: true or reword"
      : "an option's wording depends on the order (both, neither, none, the above, the first...): shown in file order; add fixedOrder: true to say so");
  }
  const right = b.type === "quiz" ? b.a : b.options.findIndex((o) => o && o.right === true);
  if (!Number.isInteger(right) || right < 0) return;
  const pos = OPT.optionOrder(q.id, q.tier, i, b, texts).indexOf(right) + 1;
  positions[b.type === "predict" ? "Foundations predict" : q.tier === 0 ? "Foundations quiz" : "Tier 1-3 quiz"].push({ order: (q.tier * 1000) + q.order, pos });
}

// ---------- questions ----------
const ids = {};
const orders = {};
for (const { def: q, file } of qs) {
  const where = `${file} ${q && q.id ? q.id : "(question without id)"}`;
  if (!q || typeof q !== "object") { err(file, "IBP.q() called without an object"); continue; }

  // identity
  if (!isStr(q.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(q.id)) err(where, "id must be kebab-case");
  if (ids[q.id]) err(where, "duplicate id (also in " + ids[q.id] + ")");
  ids[q.id] = file;
  if (!topicIds[q.topic]) err(where, `topic "${q.topic}" is not one of ${Object.keys(topicIds).join(", ")}`);
  else if (isStr(q.id) && q.id.indexOf(q.topic + "-") !== 0) err(where, `id must start with "${q.topic}-"`);
  if (![0, 1, 2, 3].includes(q.tier)) err(where, "tier must be 0 (Foundations), 1, 2 or 3");
  // Tier 0 and topic fnd go together both ways: a Foundations lesson must sit in the Foundations topic
  // (or it would show up in an interview topic's filter), and an interview topic must never hold a
  // tier 0 lesson (Mock leaves tier 0 out, so it would silently never be mocked).
  const fnd = q.tier === FND.tier;
  if (fnd && q.topic !== FND.topic) err(where, `tier 0 (Foundations) needs topic "${FND.topic}"`);
  if (q.topic === FND.topic && !fnd) err(where, `topic "${FND.topic}" needs tier 0`);
  // A Foundations lesson is named in lists and as its page heading by its `title`; the app falls back
  // to `ask` if it is missing, so this is an error here rather than a blank on the phone. Tiers 1 to 3
  // ignore the field.
  if (fnd && !isStr(q.title)) err(where, "a Foundations lesson needs a non-empty title");
  if (!Number.isInteger(q.order)) err(where, "order must be a whole number");
  else {
    if (orders[q.order]) err(where, `order ${q.order} is also used by ${orders[q.order]}`);
    orders[q.order] = q.id;
    const t = topicIds[q.topic];
    if (t && isArr(t.range) && (q.order < t.range[0] || q.order > t.range[1])) err(where, `order ${q.order} is outside ${q.topic}'s range ${t.range[0]}-${t.range[1]}`);
  }

  // the question and what it tests
  if (!isStr(q.ask)) err(where, "ask must be a non-empty string");
  if (q.alsoAsked != null) strList(where, q.alsoAsked, 0, 3, "alsoAsked");
  if (!isStr(q.testing)) err(where, "testing must be a non-empty string");
  if (!isArr(q.prereq)) err(where, "prereq must be an array (may be empty)");

  // teaching blocks
  if (!isArr(q.learn) || !q.learn.length) err(where, "learn must be a non-empty array of blocks");
  let hasExample = false;
  (q.learn || []).forEach((b, i) => {
    const w = `${where} learn[${i}]`;
    if (!b || typeof b !== "object") { err(w, "block must be an object"); return; }
    if (!BLOCK_TYPES.has(b.type)) { err(w, `type "${b.type}" is not one of ${[...BLOCK_TYPES].join(", ")}`); return; }
    const w2 = `${w} (${b.type})`;
    if (FND_BLOCKS.has(b.type) && !fnd) { err(w2, "only Foundations lessons (tier 0) may use this block"); return; }
    switch (b.type) {
      case "p":
        if (!isStr(b.html)) err(w2, "needs html");
        break;
      case "why":
        if (!isStr(b.title)) err(w2, "needs a title");
        else if (!/^why\b/i.test(b.title.replace(/<[^>]*>/g, "").trim())) warn(w2, `title should be a "Why ...?" question: ${JSON.stringify(b.title)}`);
        if (!isStr(b.html)) err(w2, "needs html");
        break;
      case "steps":
        if (!isStr(b.title)) err(w2, "needs a title");
        if (!isArr(b.steps) || b.steps.length < 2) err(w2, "needs at least 2 steps");
        else b.steps.forEach((s, k) => { if (!s || !isStr(s.title) || !isStr(s.html)) err(`${w2} step ${k + 1}`, "needs title and html"); });
        break;
      case "example":
        hasExample = true;
        if (!isStr(b.title)) err(w2, "needs a title");
        if (!isArr(b.lines) || !b.lines.length) err(w2, "needs lines");
        // An example's `lines` are its own rows; statement references go on the block before it
        // (docs/STATEMENTS.md section 4).
        else if (b.lines.some((l) => typeof l === "string")) err(w2, "references on an example block replace its rows (an example's lines are { label, math, result } rows; tag the block before it instead)");
        else b.lines.forEach((l, k) => {
          if (!l || typeof l !== "object") err(`${w2} line ${k + 1}`, "must be an object");
          else if (!isStr(l.label) && !isStr(l.math)) err(`${w2} line ${k + 1}`, "needs a label or math");
        });
        break;
      case "table": {
        if (!isArr(b.head) || !b.head.length) err(w2, "needs head");
        else if (b.head.length > 4) err(w2, `has ${b.head.length} columns; at most 4 fit a phone`);
        if (!isArr(b.rows) || !b.rows.length) err(w2, "needs rows");
        else b.rows.forEach((r, k) => {
          if (!isArr(r)) err(`${w2} row ${k + 1}`, "must be an array");
          else if (isArr(b.head) && r.length !== b.head.length) err(`${w2} row ${k + 1}`, `has ${r.length} cells, head has ${b.head.length}`);
        });
        break;
      }
      case "bars":
        if (!isArr(b.rows) || !b.rows.length) err(w2, "needs rows");
        else b.rows.forEach((r, k) => {
          const parts = r && r.parts;
          if (!r || !isStr(r.label) || !isArr(parts) || !parts.length) { err(`${w2} row ${k + 1}`, "needs a label and parts"); return; }
          if (parts.length > 6) err(`${w2} row ${k + 1}`, `has ${parts.length} parts; at most 6 can be told apart`);
          parts.forEach((p) => { if (!p || !isStr(p.name) || !isStr(p.show) || !(p.value >= 0)) err(`${w2} row ${k + 1}`, "each part needs name, value (0 or more) and show"); });
          // Percent bars must add up to 100, or the picture lies.
          if (parts.every((p) => p && /%$/.test(p.show))) {
            const sum = parts.reduce((n, p) => n + parseFloat(p.show), 0);
            if (Math.abs(sum - 100) > 0.11) err(`${w2} row ${k + 1}`, `parts add up to ${sum}%, not 100%`);
          }
        });
        break;
      case "quiz":
        checkQ(w2, b.q, "the question");
        if (!isArr(b.options) || b.options.length < 2) err(w2, "needs at least 2 options");
        else if (!Number.isInteger(b.a) || b.a < 0 || b.a >= b.options.length) err(w2, "a must be the index of the right option");
        if (!isStr(b.why)) err(w2, "needs why");
        break;
      case "tool":
        if (!TOOL_IDS.has(b.id)) err(w2, `tool id "${b.id}" is not one of ${[...TOOL_IDS].join(", ")}`);
        if (!isStr(b.caption)) err(w2, "needs a caption (it is all that shows if the tool is missing)");
        break;
      case "predict": checkPredict(w2, b, i); break;
      case "try": checkTry(w2, b); break;
      case "sort": checkSort(w2, b); break;
    }
    if (fnd) plainQuestionWarnings(w2, b);
    if (b.type === "predict" || b.type === "quiz") optionOrderCheck(w2, q, b, i);
  });
  // A Foundations lesson opens with the prediction (the page hides everything after it until he has
  // chosen) and ends with the problem he answers himself (the fast path jumps to it).
  if (fnd && isArr(q.learn) && q.learn.length) {
    const first = q.learn[0], last = q.learn[q.learn.length - 1];
    if (!first || first.type !== "predict") err(where + " learn[0]", "a Foundations lesson must start with a predict block");
    if (!last || last.type !== "try") err(`${where} learn[${q.learn.length - 1}]`, "a Foundations lesson must end with a try block");
  }

  // the answer (a Foundations lesson ends with the idea in one breath: shorter, fewer beats, follow-ups optional)
  if (fnd) strList(where, q.skeleton, FND.skeleton[0], FND.skeleton[1], "skeleton");
  else strList(where, q.skeleton, 3, 5, "skeleton");
  if (!isArr(q.say) || !q.say.length || !q.say.every(isStr)) err(where, "say must be an array of paragraphs");
  else {
    const n = wordCount(q.say);
    if (fnd) { if (n < FND.sayWords[0] || n > FND.sayWords[1]) err(where, `say has ${n} words (${FND.sayWords[0]} to ${FND.sayWords[1]} for a Foundations lesson)`); }
    else if (n < 60 || n > 170) err(where, `say has ${n} words (60 to 170 allowed; aim for 80 to 150)`);
  }
  const [fuMin, fuMax] = fnd ? FND.followUps : [1, 3];
  if (!isArr(q.followUps) || q.followUps.length < fuMin || q.followUps.length > fuMax) err(where, `followUps needs ${fuMin} to ${fuMax} entries`);
  else q.followUps.forEach((f, k) => { if (!f || !isStr(f.ask) || !isStr(f.say)) err(`${where} followUps[${k}]`, "needs ask and say"); });
  // unlocks: the interview lessons this idea is needed for. Required (may be empty) on a Foundations
  // lesson; optional elsewhere. Whether each id exists is checked after everything has loaded, below.
  if (q.unlocks != null || fnd) {
    if (!isArr(q.unlocks)) err(where, "unlocks must be an array of lesson ids (may be empty)");
    else q.unlocks.forEach((u, k) => { if (!isStr(u)) err(`${where} unlocks[${k}]`, "must be a lesson id"); else if (u === q.id) err(where, "lists itself in unlocks"); });
  }
  strList(where, q.traps, 1, 3, "traps");
  if (!isArr(q.terms)) err(where, "terms must be an array");
  else q.terms.forEach((t, k) => { if (!t || !isStr(t.term) || !isStr(t.def)) err(`${where} terms[${k}]`, "needs term and def"); });

  // inline HTML everywhere
  // (ids are not text: prereq and unlocks are lists of ids, and are checked for existence instead)
  const { checks: _c, id: _i, topic: _t, prereq: _p, unlocks: _u, ...textFields } = q;
  for (const s of strings(textFields)) checkHtml(where, s);

  // arithmetic
  if (!isArr(q.checks)) err(where, "checks must be an array");
  else {
    q.checks.forEach((c, k) => {
      const w = `${where} checks[${k}]${c && c.label ? " \"" + c.label + "\"" : ""}`;
      if (!c || !isStr(c.label) || !isStr(c.expr) || typeof c.expect !== "number") { err(w, "needs label, expr (string) and expect (number)"); return; }
      if (!safeExpr(c.expr)) { err(w, `expr may only use numbers, operators and Math.*: ${c.expr}`); return; }
      let v;
      try { v = Function("Math", '"use strict"; return (' + c.expr + ");")(Math); } catch (e) { err(w, "expr does not run: " + e.message); return; }
      const tol = typeof c.tol === "number" ? c.tol : 0.006;
      if (typeof v !== "number" || !isFinite(v)) err(w, `expr gives ${v}`);
      else if (Math.abs(v - c.expect) > tol) err(w, `${c.expr} = ${+v.toFixed(6)}, page says ${c.expect} (tolerance ${tol})`);
    });
    // A page with a worked example, or any number with decimals, states computed numbers.
    const text = strings(textFields).join(" ").replace(/<[^>]*>/g, " ");
    if (!q.checks.length && (hasExample || /\d\.\d/.test(text))) err(where, "shows computed numbers but has no checks");
  }
}

// prerequisites: point at real questions, or are reported as pending
for (const { def: q, file } of qs) {
  if (!q || !isArr(q.prereq)) continue;
  for (const p of q.prereq) {
    if (typeof p !== "string") err(`${file} ${q.id}`, "prereq entries must be ids");
    else if (p === q.id) err(`${file} ${q.id}`, "lists itself as a prereq");
    else if (!ids[p]) warn(`${file} ${q.id}`, `prereq ${p} is pending (not written yet)`);
  }
}
// unlocks: checked only now that every file has loaded, because a Foundations lesson may point at an
// interview lesson in a later file. A missing id is a warning, like a prereq: the page skips it quietly.
for (const { def: q, file } of qs) {
  if (!q || !isArr(q.unlocks)) continue;
  for (const u of q.unlocks) if (isStr(u) && u !== q.id && !ids[u]) warn(`${file} ${q.id}`, `unlocks ${u}, which does not exist (yet); the page leaves it out`);
}

// ---------- statements (docs/STATEMENTS.md sections 3 and 6) ----------
// content/00-statements.js registers each example company with IBP.company(). Checked here: the shape
// (ids short lowercase letters and digits, unique per company / view; a known kind; a number for every
// value), that every `sum` adds up within 0.006, and that every balance view ties: its top-level totals
// (sum lines not inside another sum; in this file "ta" and "tle") must have one equal to the rest added
// together, i.e. what the company has = the claims on it.
const STMT_KINDS = ["income", "balance", "cash", "facts"];
const STMT_ID = /^[a-z0-9]+$/;
const LINE_KEYS = new Set(["id", "label", "value", "total", "indent", "show", "note", "sum"]);
const co = {}; // company id -> { def, file, views: { view id -> { view, lines: { line id -> line } } } }
for (const { def, file } of companies) {
  const w = `${file} company ${def && def.id}`;
  if (!def || typeof def !== "object") { err(file, "IBP.company() called without an object"); continue; }
  if (!isStr(def.id) || !STMT_ID.test(def.id)) { err(w, "id must be short lowercase letters and digits"); continue; }
  if (co[def.id]) { err(w, "company id is used twice"); continue; }
  if (!isStr(def.name)) err(w, "needs a name");
  if (!isStr(def.unit)) err(w, "needs a unit");
  const c = (co[def.id] = { def, file, views: {} });
  if (!isArr(def.views) || !def.views.length) { err(w, "needs a non-empty views list"); continue; }
  def.views.forEach((v, k) => {
    const wv = `${w} view ${v && v.id ? v.id : "#" + (k + 1)}`;
    if (!v || typeof v !== "object") { err(wv, "must be an object"); return; }
    if (!isStr(v.id) || !STMT_ID.test(v.id)) { err(wv, "id must be lowercase letters and digits"); return; }
    if (c.views[v.id]) { err(wv, "view id is used twice"); return; }
    if (!STMT_KINDS.includes(v.kind)) err(wv, `kind "${v.kind}" is not one of ${STMT_KINDS.join(", ")}`);
    if (!isStr(v.title)) err(wv, "needs a title");
    if (!isStr(v.when)) err(wv, "needs when");
    if (v.note != null && !isStr(v.note)) err(wv, "note, if given, must be a non-empty string");
    const lines = {};
    c.views[v.id] = { view: v, lines };
    if (!isArr(v.lines) || !v.lines.length) { err(wv, "needs a non-empty lines list"); return; }
    v.lines.forEach((l, j) => {
      const wl = `${wv} line ${l && l.id ? l.id : "#" + (j + 1)}`;
      if (!l || typeof l !== "object") { err(wl, "must be an object"); return; }
      if (!isStr(l.id) || !STMT_ID.test(l.id)) { err(wl, "id must be lowercase letters and digits"); return; }
      if (lines[l.id]) { err(wl, "line id is used twice in this view"); return; }
      lines[l.id] = l;
      for (const key of Object.keys(l)) if (!LINE_KEYS.has(key)) err(wl, `unknown field "${key}"`);
      if (!isStr(l.label)) err(wl, "needs a label");
      if (typeof l.value !== "number" || !isFinite(l.value)) err(wl, "value must be a number");
      if (l.total != null && typeof l.total !== "boolean") err(wl, "total must be true or false");
      if (l.indent != null && l.indent !== 0 && l.indent !== 1) err(wl, "indent must be 0 or 1");
      if (l.show != null && !isStr(l.show)) err(wl, "show, if given, must be a non-empty string");
      if (l.note != null && !isStr(l.note)) err(wl, "note, if given, must be a non-empty string");
      else if (l.note != null && words(l.note) > 8) warn(wl, `note has ${words(l.note)} words (at most 8)`);
      if (l.sum != null && !(isArr(l.sum) && l.sum.length && l.sum.every(isStr))) err(wl, "sum must be a non-empty list of line ids");
    });
    // Every sum, recomputed.
    for (const l of Object.values(lines)) {
      if (!isArr(l.sum) || typeof l.value !== "number") continue;
      let t = 0, ok = true;
      for (const id of l.sum) {
        const x = lines[id];
        if (!x || x === l) { err(`${wv} line ${l.id}`, `sum names "${id}", which is not another line of this view`); ok = false; }
        else if (typeof x.value === "number") t += x.value;
      }
      if (ok && Math.abs(t - l.value) > 0.006) err(`${wv} line ${l.id}`, `sum ${l.sum.join(" + ")} = ${+t.toFixed(6)}, but value is ${l.value}`);
    }
    if (v.kind === "balance") checkTie(wv, lines);
  });
}
function checkTie(w, lines) {
  const all = Object.values(lines);
  const sums = all.filter((l) => isArr(l.sum));
  const inside = new Set();
  sums.forEach((l) => l.sum.forEach((id) => inside.add(id)));
  const top = sums.filter((l) => !inside.has(l.id));
  if (top.length < 2) { err(w, "a balance view needs a total for each side, with `sum` (ta and tle), so the tie can be checked"); return; }
  const total = top.reduce((t, l) => t + (typeof l.value === "number" ? l.value : NaN), 0);
  if (!top.some((l) => Math.abs(2 * l.value - total) <= 0.006)) err(w, `does not balance: its totals ${top.map((l) => l.id + " " + l.value).join(", ")} do not tie`);
  for (const l of all) if (!isArr(l.sum) && !inside.has(l.id)) warn(w, `line ${l.id} is in no total, so the balance check does not cover it`);
}
// A reference "company.view.line" to { c, v, l }, or a reason it does not resolve.
function resolveStmt(ref) {
  if (typeof ref !== "string") return { why: "is not a string" };
  const p = ref.split(".");
  if (p.length !== 3) return { why: "must be company.view.line" };
  if (!companies.length) return { why: "no statements file is loaded (content/00-statements.js missing or not complete)" };
  const c = co[p[0]];
  if (!c) return { why: `no company "${p[0]}"` };
  const v = c.views[p[1]];
  if (!v) return { why: `company ${p[0]} has no view "${p[1]}"` };
  const l = v.lines[p[2]];
  if (!l) return { why: `view ${p[0]}.${p[1]} has no line "${p[2]}"` };
  return { c, v, l, cid: p[0] };
}
// The references of one block or step: `lines`, plus `refs` (a synonym, merged after `lines`). On an
// `example` block `lines` are its rows, so only `refs` counts there (docs/STATEMENTS.md section 4).
const refsOf = (b, isExample) => (isExample || !isArr(b.lines) ? [] : b.lines).concat(isArr(b.refs) ? b.refs : []);
// `lines` / `refs` / `hi` on one block or step: each list, when given, is a non-empty list; every entry
// resolves; no repeats; `hi` is part of `lines` and `refs`; at most eight references (a warning: the
// block is doing too much). Returns the resolved references.
function checkRefs(w, holder, isExample) {
  const out = [];
  if (!isExample && holder.lines != null && (!isArr(holder.lines) || !holder.lines.length)) { err(w, "lines must be a non-empty list of references (company.view.line)"); return out; }
  if (holder.refs != null && (!isArr(holder.refs) || !holder.refs.length)) { err(w, "refs, if given, must be a non-empty list of references (company.view.line)"); return out; }
  if (holder.hi != null && (!isArr(holder.hi) || !holder.hi.length)) err(w, "hi, if given, must be a non-empty list of references");
  const list = refsOf(holder, isExample);
  if (holder.hi != null && !list.length) { err(w, isExample ? "has hi but no refs" : "has hi but no lines"); return out; }
  if (!list.length) return out;
  const seen = new Set();
  list.forEach((ref) => {
    const r = resolveStmt(ref);
    if (r.why) err(w, `reference ${JSON.stringify(ref)} does not resolve: ${r.why}`);
    else out.push(Object.assign({ key: ref }, r));
    if (seen.has(ref)) warn(w, `lists ${ref} twice`);
    seen.add(ref);
  });
  if (list.length > 8) warn(w, `has ${list.length} lines (more than eight: tag the ones that carry the argument)`);
  if (isArr(holder.hi)) holder.hi.forEach((ref) => {
    const r = resolveStmt(ref);
    if (r.why) err(w, `hi entry ${JSON.stringify(ref)} does not resolve: ${r.why}`);
    else if (!seen.has(ref)) err(w, `hi entry ${ref} is not in ${isExample ? "refs" : "lines"}`);
  });
  return out;
}

// Numbers in a piece of text, for the two number checks below: [{ n, pct }] in order. A number is
// digits with an optional thousands comma group and decimals, not glued to a letter or digit before it
// (so "Q3", "e5" and ids do not count); pct when a % follows. Tags are removed and entities spelled out.
function numbersIn(s) {
  const t = plainText(String(s)).replace(/&minus;/g, "−");
  const out = [];
  const re = /(^|[^A-Za-z0-9.])(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\s*%|x\b)?/g;
  let m;
  // pct is the number's kind: "%" for a percentage, "x" for a multiple ("10.33x"), "" for a plain number.
  while ((m = re.exec(t))) out.push({ n: Number(m[2].replace(/,/g, "") + (m[3] || "")), pct: m[4] ? m[4].trim() : "", dec: !!m[3], at: m.index + m[1].length, end: re.lastIndex });
  return out;
}
// The figures a line stands for: its value (as a plain number, or as a percentage when its `show` is
// one) and any number written in its `show` ("C$15.00" -> 15, "20 million" -> 20, "9.51%" -> 9.51 %).
function lineFigures(l) {
  const out = [];
  const show = typeof l.show === "string" ? l.show : "";
  const kind = /%/.test(show) ? "%" : /\dx\b/.test(show) ? "x" : "";
  if (typeof l.value === "number") out.push({ n: Math.abs(l.value), pct: kind });
  numbersIn(show).forEach((x) => out.push({ n: x.n, pct: x.pct }));
  return out;
}
const sameNum = (a, b) => Math.abs(a - b) < 1e-9;

// Opt-in (node test.js --lint-figures), because on real lessons it also catches what-ifs and sums
// ("Diluted shares = 20 + 0.333", "PP&E −10" in a scenario):
// Warning: a tagged block prints a number right after one of its lines' own labels ("cash 25.25",
// "net income of 15.75") that is not that line's figure. Only the number straight after the label
// counts (optionally after "of", "is", "was", "at", ":", "=", "C$", on the same line of text: the
// strings of a block are joined with line breaks), to stay quiet about anything else.
const LINT_FIGURES = process.argv.includes("--lint-figures");
function checkLabelNumbers(w, text, refs) {
  if (!LINT_FIGURES) return;
  const t = plainText(text).replace(/&minus;/g, "−");
  const byLabel = {};
  refs.forEach((r) => { const k = String(r.l.label).toLowerCase(); (byLabel[k] = byLabel[k] || []).push(r); });
  for (const label of Object.keys(byLabel)) {
    const esc = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp("(^|[^a-z])" + esc + "[ \u00a0]*(?:(?:of|is|was|at)[ \u00a0]+|[:=][ \u00a0]*)?(?:C\\$)?([−-])?(\\d[\\d,]*(?:\\.\\d+)?)(\\s*%|x\\b)?", "gi");
    let m;
    while ((m = re.exec(t))) {
      const n = Number(m[3].replace(/,/g, "")), pct = m[4] ? m[4].trim() : "";
      if (/^(19|20)\d\d$/.test(m[3])) continue; // "revenue 2026": a year, not a figure
      const ok = byLabel[label].some((r) => lineFigures(r.l).some((f) => f.pct === pct && sameNum(f.n, n)));
      if (!ok) warn(w, `prints "${m[0].replace(/^[^A-Za-z]/, "").trim()}" but ${byLabel[label].map((r) => r.key + " is " + (r.l.show || r.l.value)).join(", ")}`);
    }
  }
}

// The "assumes memory" lint (docs/STATEMENTS.md section 6): a block in a lesson that uses a company
// (its references point at it, or its text names it), whose own text cites two or more of that
// company's figures, with no `lines`, and that is not a table or example (which show their figures
// themselves). Steps are judged one by one unless the block itself has `lines`.
// Kept conservative: 0, 1 and 2 and years (1900 to 2099) are ignored; a number matches a figure exactly
// (25.25 is not 25.2 or 25); a percentage matches only a percentage line; a try block's own `facts`
// (figures it states as given) are not scanned.
const lint = []; // { lesson, file, company, where, nums }
const companyFigures = {};
for (const id of Object.keys(co)) {
  const figs = [];
  for (const v of Object.values(co[id].views)) for (const l of Object.values(v.lines)) lineFigures(l).forEach((f) => figs.push(f));
  companyFigures[id] = figs;
}
function citedFigures(text, cid) {
  const found = [];
  for (const x of numbersIn(text)) {
    if (!x.pct && !x.dec && (x.n <= 2 || (x.n >= 1900 && x.n <= 2099))) continue;
    if (companyFigures[cid].some((f) => f.pct === x.pct && sameNum(f.n, x.n)) && !found.some((y) => y.pct === x.pct && sameNum(y.n, x.n))) found.push(x);
  }
  return found;
}
// A block's text for the number checks, without its references, tool settings, steps (judged one by
// one) or a try's facts; a list number opening a string ("4. Capital spending") is not a figure.
const noEnum = (list) => list.map((x) => x.replace(/^\s*\d{1,2}[.)]\s+/, "")).join("\n");
const blockText = (b) => {
  const { type: _t, lines: _l, refs: _r, hi: _h, noStrip: _n, id: _i, preset: _p, facts: _f, steps: _s, ...rest } = b;
  return noEnum(strings(rest).concat(b.type === "example" ? strings(b.lines) : [])); // an example's rows are text
};

for (const { def: q, file } of qs) {
  if (!q || !isArr(q.learn)) continue;
  const where = `${file} ${q.id}`;
  const used = new Set();
  // references: resolve them all (errors), and note the companies they point at
  q.learn.forEach((b, i) => {
    if (!b || typeof b !== "object") return;
    const w = `${where} learn[${i}] (${b.type})`;
    if (b.noStrip != null && !isStr(b.noStrip)) err(w, "noStrip, if given, must be a short non-empty reason why the block needs no strip");
    const refs = checkRefs(w, b, b.type === "example");
    refs.forEach((r) => used.add(r.cid));
    if (refs.length) checkLabelNumbers(w, blockText(b), refs);
    if (b.type === "steps" && isArr(b.steps)) b.steps.forEach((s, k) => {
      if (!s || typeof s !== "object") return;
      if (s.noStrip != null && !isStr(s.noStrip)) err(`${w} step ${k + 1}`, "noStrip, if given, must be a short non-empty reason");
      const sr = checkRefs(`${w} step ${k + 1}`, s, false);
      sr.forEach((r) => used.add(r.cid));
      const all = sr.concat(refs);
      if (all.length) checkLabelNumbers(`${w} step ${k + 1}`, noEnum(strings([s.title, s.html])), all);
    });
  });
  // the lint
  const text = strings(q.learn).join(" ");
  for (const cid of Object.keys(co)) {
    const named = new RegExp("\\b" + String(co[cid].def.name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(plainText(text));
    if (!used.has(cid) && !named) continue;
    q.learn.forEach((b, i) => {
      // Tables and examples show their figures themselves (an example tagged with refs is tagged too).
      // A block marked `noStrip: "reason"` has been looked at and needs none (it restates its figures,
      // or they are its own made-up numbers): reviewed, so quiet.
      if (!b || typeof b !== "object" || b.type === "table" || b.type === "bars" || b.type === "example" || refsOf(b, false).length || isStr(b.noStrip)) return;
      const flag = (sub, s) => { const nums = citedFigures(s, cid); if (nums.length >= 2) lint.push({ lesson: q.id, file, company: co[cid].def.name, where: `learn[${i}] ${b.type}${sub}`, nums: nums.map((x) => x.n + x.pct) }); };
      if (b.type === "steps" && isArr(b.steps)) b.steps.forEach((s, k) => { if (s && !refsOf(s, false).length && !isStr(s.noStrip)) flag(` step ${k + 1}`, noEnum(strings([s.title, s.html]))); });
      else flag("", blockText(b));
    });
  }
}

// ---------- integration: index.html links every finished file ----------
try {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const f of loaded) if (html.indexOf(`src="${f}`) < 0) err("index.html", `does not load ${f}: run node tools/sync-content.js`);
  // The statements must be registered before any lesson draws a strip: straight after 00-core.js.
  const STMT = "content/00-statements.js";
  if (loaded.includes(STMT) && html.indexOf(`src="${STMT}`) >= 0) {
    const at = html.indexOf(`src="${STMT}`);
    const late = loaded.filter((f) => f !== STMT && f !== "content/00-core.js" && html.indexOf(`src="${f}`) >= 0 && html.indexOf(`src="${f}`) < at);
    if (html.indexOf('src="content/00-core.js') > at || late.length) err("index.html", `${STMT} must load right after content/00-core.js, before the lessons: run node tools/sync-content.js`);
  }
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  for (const f of loaded) if (sw.indexOf(`'${f}'`) < 0) err("sw.js", `does not save ${f} for offline: run node tools/sync-content.js`);
} catch (e) {
  err("index.html", "could not read: " + e.message);
}

// ---------- the finance engine ----------
let engineNote = "engine.js not present";
const enginePath = path.join(ROOT, "engine.js");
const engineTest = path.join(ROOT, "test-engine.js");
if (fs.existsSync(enginePath)) {
  let exportsFns = false;
  try {
    const E = require(enginePath);
    exportsFns = !!E && Object.keys(E).some((k) => typeof E[k] === "function");
  } catch (e) {
    err("engine.js", "does not load under Node: " + e.message);
  }
  if (exportsFns && fs.existsSync(engineTest)) {
    // Run it as its own process so its output and exit code are exactly what `node test-engine.js` gives.
    const r = require("child_process").spawnSync(process.execPath, [engineTest], { cwd: ROOT, encoding: "utf8" });
    const tail = ((r.stdout || "") + (r.stderr || "")).trim().split("\n").slice(-1)[0] || "";
    if (r.status !== 0) {
      err("test-engine.js", "failed (exit " + r.status + "). Last line: " + tail);
      process.stdout.write(r.stdout || "");
      process.stderr.write(r.stderr || "");
    }
    engineNote = "test-engine.js: " + (r.status === 0 ? "passed" : "FAILED") + (tail ? " (" + tail + ")" : "");
  } else engineNote = exportsFns ? "engine.js loads; no test-engine.js" : "engine.js exports no functions";
}

// ---------- report ----------
const byTier = [0, 1, 2, 3].map((t) => qs.filter((x) => x.def && x.def.tier === t).length);
console.log(`Loaded ${loaded.length} file(s): ${loaded.join(", ")}`);
if (skipped.length) console.log(`Not complete yet (skipped): ${skipped.join(", ")}`);
console.log(`${qs.length} questions (Foundations: ${byTier[0]}, Tier 1: ${byTier[1]}, Tier 2: ${byTier[2]}, Tier 3: ${byTier[3]}), ${qs.reduce((n, x) => n + ((x.def && x.def.checks) || []).length, 0)} checks recomputed`);
console.log(engineNote);
// Where the right answer is shown (position 1 = top), so a skew back to "always the second" is visible.
for (const k of Object.keys(positions)) {
  const list = positions[k].sort((a, b) => a.order - b.order), c = {};
  list.forEach((x) => (c[x.pos] = (c[x.pos] || 0) + 1));
  if (list.length) console.log(`Right answer shown at, ${k} (${list.length}): ` + Object.keys(c).sort().map((p) => `position ${p}: ${c[p]}`).join(", "));
}
// Statements: what loaded, and how much of the lessons points at it.
{
  const refCount = qs.reduce((n, { def: q }) => n + ((q && q.learn) || []).reduce((m, b) => m + (b && refsOf(b, b.type === "example").length ? 1 : 0) + (b && isArr(b.steps) ? b.steps.filter((s) => s && refsOf(s, false).length).length : 0), 0), 0);
  console.log(companies.length
    ? `Statements: ${Object.keys(co).map((id) => `${co[id].def.name} (${id}, ${Object.keys(co[id].views).length} views)`).join(", ")}; ${refCount} block(s) or step(s) carry references`
    : "Statements: no statements file loaded (content/00-statements.js missing or not complete)");
}
// The "assumes memory" lint, grouped by lesson so a tagger can work through one lesson at a time.
if (!companies.length) console.log("Assumes-memory lint: skipped (no statements file)");
else if (lint.length) {
  const by = {};
  lint.forEach((x) => (by[x.lesson] = by[x.lesson] || []).push(x));
  console.log(`\nAssumes memory (warning): blocks that cite 2+ statement figures with no references and no noStrip, by lesson:`);
  for (const id of Object.keys(by)) {
    console.log(`  ${by[id][0].file} ${id}: ${by[id].length}`);
    by[id].forEach((x) => console.log(`      ${x.where} (${x.company}: ${x.nums.join(", ")})`));
  }
  console.log(`Assumes memory: ${lint.length} block(s) or step(s) in ${Object.keys(by).length} lesson(s)`);
} else console.log("Assumes memory: none");
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log("  - " + w));
}
if (errors.length) {
  console.log(`\n${errors.length} ERROR(S):`);
  errors.forEach((e) => console.log("  x " + e));
  process.exit(1);
}
console.log("\nAll checks passed.");
