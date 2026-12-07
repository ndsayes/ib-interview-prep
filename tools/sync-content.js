#!/usr/bin/env node
// Integration in one command:  node tools/sync-content.js
//
// What it does, and why:
// 1. Finds the content files that are ready. A file in content/ counts only when its last non-empty line
//    is exactly "// FILE-COMPLETE" (content/00-core.js, the topic list, always counts). This lets writers
//    save half-finished files without them reaching the phone. The statements file,
//    content/00-statements.js, is a content file like the others: linked right after 00-core.js and
//    saved for offline use in sw.js once it is complete.
// 2. Rewrites the <script> tags between <!-- content:start --> and <!-- content:end --> in index.html:
//    engine.js and tools.js first (only if they exist), then the ready content files in filename order.
//    tools.css is linked between <!-- styles:start --> and <!-- styles:end --> the same way. A file that
//    does not exist is never linked, so the page never asks for something missing.
// 3. Stamps a new build version (a UTC timestamp) on index.html (data-build, shown in the app) and on
//    every ?v= in it, and rewrites sw.js's VERSION and file list. The new VERSION is what makes installed
//    phones pick up the new files on their next open.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const exists = (f) => fs.existsSync(path.join(ROOT, f));

// A file is complete when its last non-empty line is the marker.
function isComplete(file) {
  const lines = read(file).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return lines[lines.length - 1] === "// FILE-COMPLETE";
}

// Filename order is load order, and the two-digit prefixes are the path: 00-core.js (the topics) first,
// then 00-statements.js (the example companies' statements, docs/STATEMENTS.md), then the Foundations
// files 01-foundations-a/b/c.js, then 10-accounting.js and the interview topics.
// Plain sort() compares character by character, so "00-" < "01-" < "02-" < "03-" < "10-" holds.
// The first two are still put first explicitly: every other file's questions need the topics
// registered, and their `lines` point into the statements. Like any content file, 00-statements.js is
// linked only once its last line is "// FILE-COMPLETE".
const FIRST = ["00-core.js", "00-statements.js"];
const rank = (f) => (FIRST.indexOf(f) < 0 ? FIRST.length : FIRST.indexOf(f));
const all = fs.readdirSync(path.join(ROOT, "content")).filter((f) => f.endsWith(".js")).sort()
  .sort((a, b) => rank(a) - rank(b));
const ready = [];
const waiting = [];
for (const f of all) {
  const rel = "content/" + f;
  if (f === "00-core.js" || isComplete(rel)) ready.push(rel);
  else waiting.push(rel);
}

// Build version: UTC date and time, e.g. 2026.12.02-0415 (sortable, and readable in Settings).
const d = new Date();
const p = (n) => String(n).padStart(2, "0");
const BUILD = `${d.getUTCFullYear()}.${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}`;

const scripts = ["engine.js", "tools.js"].filter(exists).concat(ready);
const styles = ["app.css", "tools.css"].filter(exists);

// Replace what sits between two marker comments, keeping the markers.
function between(text, start, end, inner, file) {
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a < 0 || b < a) throw new Error(`${file}: markers ${start} / ${end} not found`);
  return text.slice(0, a + start.length) + "\n" + inner + text.slice(b);
}

// --- index.html ---
let html = read("index.html");
html = between(html, "<!-- content:start -->", "<!-- content:end -->",
  scripts.map((s) => `<script src="${s}?v=${BUILD}"></script>\n`).join(""), "index.html");
html = between(html, "<!-- styles:start -->", "<!-- styles:end -->",
  styles.map((s) => `<link rel="stylesheet" href="${s}?v=${BUILD}">\n`).join(""), "index.html");
html = html.replace(/data-build="[^"]*"/, `data-build="${BUILD}"`);
html = html.replace(/((?:src|href)="[^"?#:]+\.(?:js|css))\?v=[^"]*"/g, `$1?v=${BUILD}"`);
write("index.html", html);

// --- sw.js ---
const icons = ["icon.png", "icon-192.png", "apple-touch-icon.png"].filter(exists);
const precache = ["./", "index.html", ...styles, "app.js", ...scripts, "manifest.webmanifest", ...icons];
let sw = read("sw.js");
sw = sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${BUILD}';`);
sw = between(sw, "// precache:start", "// precache:end",
  "const PRECACHE = [\n" + precache.map((f) => `  '${f}',\n`).join("") + "];\n", "sw.js");
write("sw.js", sw);

console.log(`build ${BUILD}`);
console.log(`linked: ${scripts.join(", ")}`);
if (styles.length > 1) console.log(`styles: ${styles.join(", ")}`);
if (waiting.length) console.log(`not complete yet (skipped): ${waiting.join(", ")}`);
console.log(`service worker saves ${precache.length} files`);
