#!/usr/bin/env node
// Self-check:  node test.js
//
// Loads every finished content file (last non-empty line "// FILE-COMPLETE", plus content/00-core.js)
// with a stand-in IBP, the same way the phone would, and then checks:
//   - the schema, strictly: required fields and their types, tier and topic values, unique ids, unique
//     `order` inside each topic's range, only the seven block types with their fields, only the allowed
//     inline HTML tags, the spoken answer at 60 to 170 words, list lengths from docs/SPEC.md
//   - prerequisites: an id that does not exist is reported as pending (a warning, because the question
//     it points at may simply not be written yet), never as an error
//   - arithmetic: every `checks` expression is recomputed and must match `expect` within 0.006 (or `tol`);
//     a page that shows worked numbers must have at least one check
//   - integration: index.html links every finished content file (otherwise run tools/sync-content.js)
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
for (const t of ["acct", "ev", "val", "dcf", "ma", "cm"]) if (!topicIds[t]) err("content/00-core.js", "missing topic " + t);

// ---------- helpers ----------
const ALLOWED_TAGS = new Set(["b", "i", "em", "strong", "br", "code", "sup", "sub", "span"]);
const BLOCK_TYPES = new Set(["p", "why", "steps", "example", "table", "quiz", "tool"]);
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
// Every string anywhere inside a value (for the HTML check and the number scan).
function strings(v, out) {
  out = out || [];
  if (typeof v === "string") out.push(v);
  else if (isArr(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.keys(v).forEach((k) => strings(v[k], out));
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
  if (![1, 2, 3].includes(q.tier)) err(where, "tier must be 1, 2 or 3");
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
      case "quiz":
        if (!isStr(b.q)) err(w2, "needs q");
        if (!isArr(b.options) || b.options.length < 2) err(w2, "needs at least 2 options");
        else if (!Number.isInteger(b.a) || b.a < 0 || b.a >= b.options.length) err(w2, "a must be the index of the right option");
        if (!isStr(b.why)) err(w2, "needs why");
        break;
      case "tool":
        if (!TOOL_IDS.has(b.id)) err(w2, `tool id "${b.id}" is not one of ${[...TOOL_IDS].join(", ")}`);
        if (!isStr(b.caption)) err(w2, "needs a caption (it is all that shows if the tool is missing)");
        break;
    }
  });

  // the answer
  strList(where, q.skeleton, 3, 5, "skeleton");
  if (!isArr(q.say) || !q.say.length || !q.say.every(isStr)) err(where, "say must be an array of paragraphs");
  else {
    const n = wordCount(q.say);
    if (n < 60 || n > 170) err(where, `say has ${n} words (60 to 170 allowed; aim for 80 to 150)`);
  }
  if (!isArr(q.followUps) || q.followUps.length < 1 || q.followUps.length > 3) err(where, "followUps needs 1 to 3 entries");
  else q.followUps.forEach((f, k) => { if (!f || !isStr(f.ask) || !isStr(f.say)) err(`${where} followUps[${k}]`, "needs ask and say"); });
  strList(where, q.traps, 1, 3, "traps");
  if (!isArr(q.terms)) err(where, "terms must be an array");
  else q.terms.forEach((t, k) => { if (!t || !isStr(t.term) || !isStr(t.def)) err(`${where} terms[${k}]`, "needs term and def"); });

  // inline HTML everywhere
  const { checks: _c, id: _i, topic: _t, prereq: _p, ...textFields } = q;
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

// ---------- integration: index.html links every finished file ----------
try {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const f of loaded) if (html.indexOf(`src="${f}`) < 0) err("index.html", `does not load ${f}: run node tools/sync-content.js`);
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
const byTier = [1, 2, 3].map((t) => qs.filter((x) => x.def && x.def.tier === t).length);
console.log(`Loaded ${loaded.length} file(s): ${loaded.join(", ")}`);
if (skipped.length) console.log(`Not complete yet (skipped): ${skipped.join(", ")}`);
console.log(`${qs.length} questions (Tier 1: ${byTier[0]}, Tier 2: ${byTier[1]}, Tier 3: ${byTier[2]}), ${qs.reduce((n, x) => n + ((x.def && x.def.checks) || []).length, 0)} checks recomputed`);
console.log(engineNote);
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
