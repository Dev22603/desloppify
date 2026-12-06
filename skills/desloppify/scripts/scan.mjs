#!/usr/bin/env node
// desloppify scanner: runs the slop/ library over a codebase. Zero dependencies, Node 18+.
//
//   node scan.mjs <paths...> [--json]   scan files and folders, exit 1 on any FAIL
//   node scan.mjs --list                one line per pattern (what build mode reads)
//   node scan.mjs --self-test           every pattern's Slop block must trigger it, its Fix block must not
//   node scan.mjs --gallery             write ../gallery.html (each Slop rendered beside its Fix)
//
// A line containing `desloppify-ignore` is skipped (put the reason after it).
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, relative, extname, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LIB = join(SKILL, 'slop');
const CATEGORIES = ['color', 'type', 'components', 'layout', 'motion', 'imagery', 'copy', 'craft'];
const SEVERITIES = ['fail', 'warn', 'judge'];
const EXTS = new Set('html htm css scss sass less js mjs cjs jsx ts tsx vue svelte astro md mdx'.split(' '));
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'out', 'coverage', 'vendor']);
const MAX_BYTES = 1_000_000; // ponytail: big bundles are skipped, scan sources not build output

// ---------- library ----------

function parsePattern(file) {
  const src = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('missing --- frontmatter ---');
  const p = { file, detect: [], min: 1, unless: '', files: '' };
  let list = null;
  for (const line of m[1].split('\n')) {
    const item = line.match(/^\s+-\s+'(.*)'\s*$/);
    if (item && list) { p[list].push(item[1].replace(/''/g, "'")); continue; }
    const kv = line.match(/^(\w+):\s*(.*?)\s*$/);
    if (!kv) continue;
    const [, k, v] = kv;
    if (v === '') { list = k; p[k] = []; continue; }
    list = null;
    p[k] = v.replace(/^'(.*)'$/, (_, s) => s.replace(/''/g, "'"));
  }
  p.min = Number(p.min) || 1;
  const body = m[2];
  p.tell = (body.match(/\*\*Tell:\*\*\s*(.+)/) || [])[1] || '';
  p.fixText = (body.match(/\*\*Fix:\*\*\s*(.+)/) || [])[1] || '';
  const block = h => {
    const b = body.match(new RegExp('### ' + h + '\\s*\\n```(\\w*)\\n([\\s\\S]*?)\\n```'));
    return b ? { lang: b[1] || 'text', code: b[2] } : null;
  };
  p.slop = block('Slop');
  p.good = block('Fix');
  p.also = block('Also catches'); // optional: one realistic line per regex the Slop example does not show
  p.res = p.detect.map(r => new RegExp(r, 'gi'));
  p.unlessRe = p.unless ? new RegExp(p.unless, 'i') : null;
  p.exts = p.files ? new Set(p.files.split(/[\s,]+/).filter(Boolean)) : null;
  return p;
}

function loadLibrary() {
  const lib = [], errors = [];
  for (const cat of readdirSync(LIB)) {
    const dir = join(LIB, cat);
    if (!statSync(dir).isDirectory()) continue;
    for (const name of readdirSync(dir)) {
      if (!name.endsWith('.md') || name.startsWith('_')) continue;
      const file = join(dir, name);
      try { lib.push(parsePattern(file)); } catch (e) { errors.push(`${relative(LIB, file)}: ${e.message}`); }
    }
  }
  const sevRank = s => SEVERITIES.indexOf(s);
  lib.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category)
    || sevRank(a.severity) - sevRank(b.severity) || a.id.localeCompare(b.id));
  return { lib, errors };
}

// Findings for one pattern in one text. Each regex match counts toward `min`; each line is reported once.
function findings(p, text, ext) {
  if (!p.res.length) return [];
  if (p.exts && ext && !p.exts.has(ext)) return [];
  if (p.unlessRe && p.unlessRe.test(text)) return [];
  const out = [];
  let count = 0;
  text.split('\n').forEach((line, i) => {
    if (line.includes('desloppify-ignore')) return;
    const shown = new Set();
    let n = 0;
    for (const re of p.res) {
      const ms = [...line.matchAll(re)];
      if (!ms.length) continue;
      const empty = ms.filter(m => m[0] === '').length; // lookahead-only regexes match '' : count once per line
      n += ms.length - empty + (empty ? 1 : 0);
      // every distinct term is shown, so a fix from the output misses nothing;
      // short or empty matches (lookaheads) show the line from where they matched instead
      for (const m of ms) shown.add((m[0].trim().length >= 8 ? m[0] : line.slice(m.index, m.index + 70)).trim().replace(/\s+/g, ' '));
    }
    if (n) { count += n; out.push({ line: i + 1, match: [...shown].map(s => s.slice(0, 70)).join(' | ').slice(0, 160) }); }
  });
  return count >= p.min ? out : [];
}

// ---------- scan ----------

function collect(paths) {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const f = join(dir, name);
      let s; try { s = statSync(f); } catch { continue; }
      if (s.isDirectory()) {
        // skip any copy of this skill (its library is slop on purpose)
        if (name.startsWith('.') || SKIP_DIRS.has(name) || existsSync(join(f, 'slop', '_template.md'))) continue;
        walk(f);
      } else if (EXTS.has(extname(name).slice(1)) && !/\.min\./.test(name) && s.size <= MAX_BYTES) files.push(f);
    }
  };
  for (const p of paths) {
    const s = statSync(p);
    if (s.isDirectory()) walk(p); else files.push(p);
  }
  return files;
}

function scan(lib, paths, asJson) {
  const results = [];
  const files = collect(paths);
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    const ext = extname(file).slice(1).toLowerCase();
    for (const p of lib) {
      for (const f of findings(p, text, ext)) {
        results.push({ file: relative(process.cwd(), file).replace(/\\/g, '/'), line: f.line, id: p.id, severity: p.severity, name: p.name, match: f.match });
      }
    }
  }
  const fail = results.filter(r => r.severity === 'fail').length;
  const warn = results.length - fail;
  const judge = lib.filter(p => p.severity === 'judge').length;
  const flagged = new Set(results.map(r => r.file)).size;
  if (asJson) {
    console.log(JSON.stringify({ summary: { fail, warn, scanned: files.length, flagged, judgeOnly: judge }, findings: results }, null, 2));
  } else {
    let current = null;
    results.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
    for (const r of results) {
      if (r.file !== current) { console.log(`\n${r.file}`); current = r.file; }
      console.log(`  ${String(r.line).padStart(5)}  ${r.severity.toUpperCase().padEnd(4)}  ${r.id.padEnd(28)} ${r.match}`);
    }
    console.log(`\ndesloppify: ${files.length} files scanned, ${flagged} with findings: ${fail} FAIL, ${warn} WARN. ${judge} judge-only patterns need eyes: run --list.`);
  }
  process.exitCode = fail ? 1 : 0;
}

// ---------- list ----------

function list(lib) {
  let cat = null;
  for (const p of lib) {
    if (p.category !== cat) { console.log(`\n${p.category}`); cat = p.category; }
    console.log(`  ${p.id.padEnd(30)} ${p.severity.padEnd(5)}  ${p.tell.split(/(?<=[.!?])\s/)[0]}`);
  }
  console.log(`\n${lib.length} patterns. Details: slop/<category>/<id>.md`);
}

// ---------- self-test ----------

function selfTest(lib, loadErrors) {
  const errors = [...loadErrors];
  const ids = new Set();
  for (const p of lib) {
    const e = msg => errors.push(`${relative(LIB, p.file)}: ${msg}`);
    for (const k of ['id', 'name', 'category', 'severity']) if (!p[k]) e(`missing ${k}`);
    if (ids.has(p.id)) e(`duplicate id ${p.id}`);
    ids.add(p.id);
    if (basename(p.file, '.md') !== p.id) e('file name must equal id');
    if (basename(dirname(p.file)) !== p.category) e('folder must equal category');
    if (!SEVERITIES.includes(p.severity)) e(`severity must be one of ${SEVERITIES.join(', ')}`);
    if ((p.severity === 'judge') !== (p.res.length === 0)) e('judge patterns have no detect; fail and warn patterns need one');
    if (!p.tell || !p.fixText) e('needs a **Tell:** line and a **Fix:** line');
    if (!p.slop || !p.good) { e('needs ### Slop and ### Fix code blocks'); continue; }
    if (!p.res.length) continue;
    const loose = { ...p, exts: null }; // the example blocks are tested whatever their language
    if (!findings(loose, p.slop.code).length) e(`Slop block does not trigger its own detect (min ${p.min})`);
    // every regex must earn its place: one that neither Slop nor "Also catches" exercises is untested
    const examples = p.slop.code + '\n' + (p.also ? p.also.code : '');
    p.detect.forEach((src, i) => {
      if (!findings({ ...loose, res: [p.res[i]], min: 1 }, examples).length) e(`detect regex ${i + 1} matches neither Slop nor "Also catches": ${src.slice(0, 60)}`);
    });
    const bad = findings(loose, p.good.code);
    if (bad.length) e(`Fix block triggers detect at line ${bad[0].line}: ${bad[0].match}`);
  }
  if (errors.length) {
    console.log(errors.map(x => `FAIL  ${x}`).join('\n'));
    console.log(`\nself-test: ${errors.length} problem(s) in ${lib.length} patterns`);
    process.exitCode = 1;
  } else {
    console.log(`self-test: ${lib.length} patterns OK (${lib.filter(p => p.res.length).length} detectable, ${lib.filter(p => !p.res.length).length} judge-only)`);
  }
}

// ---------- gallery ----------

function gallery(lib) {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const pane = (label, cls, b) => `
      <figure class="pane ${cls}">
        <figcaption>${label}</figcaption>
        ${b.lang === 'html'
          ? `<iframe sandbox loading="lazy" title="${label}" srcdoc="${esc(b.code)}"></iframe>
        <details><summary>Code</summary><pre><code>${esc(b.code)}</code></pre></details>`
          : `<pre class="solo"><code>${esc(b.code)}</code></pre>`}
      </figure>`;
  const cats = CATEGORIES.filter(c => lib.some(p => p.category === c));
  const sections = cats.map(c => `
  <section id="${c}">
    <h2>${c}</h2>
    ${lib.filter(p => p.category === c).map(p => `
    <article id="${p.id}">
      <h3>${esc(p.name)}</h3>
      <p class="meta"><code>${p.id}</code> <span class="sev ${p.severity}">${p.severity}</span></p>
      <p>${md(p.tell)}</p>
      <p><strong>Fix:</strong> ${md(p.fixText)}</p>
      <div class="pair">${pane('Slop', 'slop', p.slop)}${pane('Fix', 'good', p.good)}</div>
      ${p.also ? `<details><summary>Also catches</summary><pre><code>${esc(p.also.code)}</code></pre></details>` : ''}
    </article>`).join('')}
  </section>`).join('');

  const html = `<!doctype html>
<!-- Generated by scripts/scan.mjs --gallery. Do not edit; edit slop/ and regenerate. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>desloppify slop library</title>
<meta name="description" content="Every AI-slop pattern in the desloppify library, rendered beside its fix.">
<style>
:root {
  --ground: #f4f2ec; --surface: #fbfaf7; --ink: #1d1c19; --muted: #5c5950; --line: #d9d5ca;
  --slop: #a3261b; --good: #1d6640;
  --font: system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, SFMono-Regular, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { --ground: #171613; --surface: #1f1e1a; --ink: #ece9e1; --muted: #a7a395; --line: #3a3830; --slop: #f2877c; --good: #74d6a0; }
}
:root[data-theme="dark"] { --ground: #171613; --surface: #1f1e1a; --ink: #ece9e1; --muted: #a7a395; --line: #3a3830; --slop: #f2877c; --good: #74d6a0; }
html, body { overflow-x: clip; }
body { margin: 0; background: var(--ground); color: var(--ink); font: 16px/1.55 var(--font); }
.wrap { max-width: 1180px; margin: 0 auto; padding: 48px 16px 96px; }
h1 { font-size: clamp(32px, 5vw, 52px); line-height: 1.05; margin: 0 0 12px; letter-spacing: -0.02em; }
.lede { color: var(--muted); max-width: 62ch; margin: 0 0 24px; }
nav { display: flex; flex-wrap: wrap; gap: 4px 18px; padding: 12px 0; border-block: 1px solid var(--line); margin-bottom: 40px; }
nav a, a { color: var(--ink); text-underline-offset: 3px; }
a:focus-visible, summary:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
h2 { font-size: 28px; margin: 56px 0 8px; text-transform: capitalize; }
article { padding: 28px 0; border-top: 1px solid var(--line); }
h3 { font-size: 20px; margin: 0 0 4px; }
.meta { margin: 0 0 8px; color: var(--muted); font-size: 14px; display: flex; gap: 12px; }
.sev.fail { color: var(--slop); } .sev.warn { color: var(--muted); } .sev.judge { color: var(--good); }
article > p { max-width: 75ch; margin: 0 0 8px; }
code { font-family: var(--mono); font-size: 0.88em; }
.pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 16px; margin-top: 16px; }
.pane { margin: 0; min-width: 0; }
figcaption { font-weight: 600; font-size: 14px; margin-bottom: 6px; }
.slop figcaption { color: var(--slop); } .good figcaption { color: var(--good); }
iframe { width: 100%; height: 260px; border: 1px solid var(--line); border-radius: 6px; background: #fff; display: block; }
pre { margin: 6px 0 0; padding: 12px; background: var(--surface); border: 1px solid var(--line); border-radius: 6px; overflow: auto; max-height: 320px; font-size: 13px; line-height: 1.45; }
pre.solo { margin-top: 0; }
summary { cursor: pointer; color: var(--muted); font-size: 14px; margin-top: 6px; }
</style>
</head>
<body>
<main class="wrap">
  <h1>desloppify slop library</h1>
  <p class="lede">${lib.length} patterns that make a site read as generated, each shown as it usually ships and as it should. Add one with <code>/desloppify add</code>, then regenerate this page with <code>node scripts/scan.mjs --gallery</code>.</p>
  <nav aria-label="Categories">${cats.map(c => `<a href="#${c}">${c} (${lib.filter(p => p.category === c).length})</a>`).join('')}</nav>
  ${sections}
</main>
</body>
</html>
`;
  const out = join(SKILL, 'gallery.html');
  writeFileSync(out, html);
  console.log(`gallery: ${lib.length} patterns -> ${relative(process.cwd(), out)}`);
}

// ---------- cli ----------

const args = process.argv.slice(2);
const has = f => args.includes(f);
const paths = args.filter(a => !a.startsWith('--'));
const { lib, errors } = loadLibrary();
if (errors.length && !has('--self-test')) for (const e of errors) console.error(`desloppify: skipped broken pattern ${e}`);

if (has('--self-test')) selfTest(lib, errors);
else if (has('--list')) list(lib);
else if (has('--gallery')) gallery(lib);
else if (paths.length) scan(lib, paths, has('--json'));
else {
  console.log('usage: node scan.mjs <paths...> [--json] | --list | --self-test | --gallery');
  process.exitCode = 2;
}
