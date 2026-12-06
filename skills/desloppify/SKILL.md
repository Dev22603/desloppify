---
name: desloppify
description: >-
  Finds and removes "AI slop", the telltale patterns of AI-generated websites (purple
  gradients, pill badges everywhere, fake macOS window chrome, generic Sparkles/Zap/Rocket
  icons, card grids and floating cards, background grids, "No credit card required · Cancel
  anytime" microcopy, AI vocabulary), and builds new sites that never contain them. Ships an
  appendable library of slop patterns as real HTML/CSS/JS examples with fixes, a zero-dependency
  scanner, and a gallery. Use when building a landing page, website or web-app UI from scratch;
  when repairing, redesigning, restyling or polishing an existing one; when the user says a page
  looks generic, templated, vibe-coded or "AI-made"; to audit a site for slop; or to add a new
  slop pattern to the library.
argument-hint: "build <brief> | repair <path|url> | audit <path|url> | add <description or snippet>"
---

# desloppify

Makes websites look made by someone who cared, not generated. Two jobs: **build** a site that
never contains a slop pattern, and **repair** a site that does. The difference from other design
skills is the **library**: every known tell is a file with a real slop example, its fix, and
detection regexes, and the scanner runs all of them.

`<skill>` below is the folder holding this file. The scanner needs Node 18+; nothing else.

## The library

`<skill>/slop/<category>/<id>.md`, one pattern per file, categories `color`, `type`,
`components`, `layout`, `motion`, `imagery`, `copy`, `craft`. Each file has a **Tell** (what it
looks like, why it reads as generated), a **Fix**, a **Slop** code block and a **Fix** code block.

- **fail**: never ships.
- **warn**: usually slop; keep only with a stated reason.
- **judge**: no regex can catch it; check by reading and on screenshots.

`<skill>/gallery.html` renders every Slop example beside its Fix; open it to see the patterns.
The library grows: `/desloppify add` (below).

## The Floor

These rules bind every mode and every output, even when nothing else here is read.

1. Every colour and font goes through tokens declared once at `:root` (or the project's existing
   token system). No literal colours scattered through components.
2. No violet or purple-to-blue/pink gradient, no violet-by-default accent, no gradient text, no
   blurred glow orbs, no neon glow shadows.
3. No fake window chrome (traffic-light dots, browser bars), no div-drawn "dashboard". Show a real
   screenshot of the real product, or nothing.
4. No emoji as icons. One icon set at one stroke weight; real logos for real integrations; no
   Sparkles/Zap/Rocket filler.
5. **Never invent** a metric, testimonial, person, company, logo, rating or customer count. Proof
   the client did not give is absent, not faked.
6. No eyebrow labels in tracked capitals, no announcement pill above the headline. Pills only for
   real controls and real status.
7. Cards only for discrete, clickable things; never a card inside a card; at most two card layouts
   per page; nothing floats or bobs on a loop.
8. No decorative grid or dot backgrounds, no glass as the house material, no drop-in effect
   components (beams, meteors, sparkles, aurora, spotlight, shimmer).
9. Motion: never `transition: all`; move with `transform` and `opacity` only; no bounce or overshoot;
   no fade-up on every section; content is visible with scripting off; every animation has a
   `prefers-reduced-motion` state.
10. Every interactive element is a real `<button>` or `<a href>` with an instant `:focus-visible` style.
11. `overflow-x: clip` (never `hidden`) on `html` and `body`; never `100vw`.
12. Type: two families at most, the display face not a reflex default (the list is in
    `slop/type/generic-font.md`: Inter, Poppins, Roboto, Montserrat, Space Grotesk, Plus Jakarta and
    others); body 16px or more; sentence case; each heading in one weight and colour (no accent
    word, no lone italic word).
13. The hero is the headline, one sentence and one or two actions, all visible at 1280x800. It says
    what is sold and to whom, or where.
14. Copy: no AI vocabulary or stock phrases, no "it's not X, it's Y", no "No X. No Y. Just Z.", no
    triad slogans, two em dashes per page at most, buttons are a verb plus an object, no reassurance
    chain under the CTA.
15. Fix copy with facts from the client, never with synonyms. With no fact, cut the claim.
16. **The brief and the brand win.** A style the user pinned, a real brand's colours and fonts, or a
    `DESIGN.md` overrides any default here, except rules 5 and 10. A framework default (Inter, indigo,
    the purple gradient) is not a brand.
17. Hand back only with 0 FAIL from the scanner, every WARN fixed or kept with a reason, and the
    judge patterns checked against screenshots.

## Route

| The ask | Mode | Read next |
|---|---|---|
| Build a new page, site or app UI; an empty folder | **build** | [references/build.md](references/build.md) |
| Fix, de-slop, redesign, restyle or polish an existing UI; "it looks AI-made" | **repair** | [references/repair.md](references/repair.md) |
| Audit or review only; "is this slop?" | **audit** | [references/repair.md](references/repair.md), steps 1 to 3 and the Audit section; no edits |
| Add a pattern to the library | **add** | below |
| Copy only (headline, page text, microcopy) | **repair** or **build**, copy scope | [references/copy.md](references/copy.md) |

No argument: infer from the project. An existing UI means audit first, then offer repair; an
empty folder means build. Ask only when both fit.

## Scan

```bash
node <skill>/scripts/scan.mjs <files or folders>     # findings; exit code 1 on any FAIL
node <skill>/scripts/scan.mjs <path> --json          # machine-readable
node <skill>/scripts/scan.mjs --list                 # every pattern in one line each (read before building)
```

- It reads html, css, scss, js and ts (with x), vue, svelte, astro, md and mdx. It skips
  `node_modules`, build output and dot-folders. In a framework app, scan the source folders (`src`,
  `app`, `components`, `pages`). Where copy is rendered from data or a CMS, also scan the built HTML.
- Treat results this way:
  - **FAIL:** fix it.
  - **WARN:** fix it, or keep it and give the reason in the report.
  - **judge:** open the pattern file and check it against the screenshots.
- To keep a true positive (a real metric the client supplied, a literal "harness"), put a
  `desloppify-ignore: <reason>` comment on that line. Never reword code just to dodge a regex;
  hiding a tell is slop too.
- The regexes are line-based and per-file. They miss slop split across lines or files, and the
  judge patterns have none. A clean scan is the floor, not the finish.

## Look

Judge the page on screenshots, not on code. Take shots at 1440x900 and 390x844 with whatever this
environment has:
- the agent-browser skill or CLI;
- the claude-in-chrome tools;
- the project's own Playwright or Puppeteer;
- `sloplint --render` (below).

Serve local files over http (`npx serve`, `python -m http.server`) if `file://` is refused. Look at
the shots before reading findings. If no browser is available, say so in the report.

## Optional sibling checkers

Run each only if its file exists. They add coverage; they never replace the scan.

- **hallmark sloplint** (`.claude/skills/hallmark/scripts/sloplint.mjs`, zero deps):
  - Run `node <it> <target> --json --genre modern-minimal`.
  - Ignore its exit code.
  - Drop gates `20 48 24a 24b 7a 22 37 68 76 F18`; they enforce Hallmark's house style, not slop.
- **taste copy-lint** (`.claude/skills/design-taste-frontend/scripts/copy-lint.mjs`):
  - Run it on built `.html` files only. It reads one `index.html` per folder and misreads jsx.
  - Never run taste's `gate.mjs` or `consistency.mjs`; they are tied to that skill's own kit.
- **web-design-guidelines** (`.claude/skills/web-design-guidelines/references/command.md`): apply its
  rules for the accessibility and interaction pass. Two of its rules need care here:
  - Where it asks for Title Case, desloppify uses sentence case.
  - Its `overflow-x: hidden` advice is for containers only; `html` and `body` take `clip` (Floor 11).
- **impeccable detector** (`.claude/skills/impeccable/scripts/impeccable detect --json <markup or url>`,
  `impeccable.cmd` on Windows): exit code 0 means clean, 2 means findings. When an Impeccable account
  is signed in, a full repo scan reports rule counts to that account, so ask the user once before the
  first run.

## Add a pattern

1. Get the tell from the user: a description, a snippet, a URL or a screenshot. Name it in one
   sentence. Check `--list`: if an existing pattern nearly covers it, extend that file's `detect`
   instead of adding a new one.
2. Copy `<skill>/slop/_template.md` to `<skill>/slop/<category>/<id>.md`. The file name must equal
   `id`, and the folder must equal `category`.
3. Write the **Slop** block, a self-contained snippet that shows the tell and triggers the regexes,
   and the **Fix** block, the same content done right.
4. Write the regexes. Make them specific enough to stay quiet on normal code. Use `min` for "spam"
   tells and `unless` for "missing X" tells. With no regex, the severity is `judge`. Every regex
   must match the Slop block or a line in the optional `### Also catches` block (the Tailwind or
   JSX form, another phrasing).
5. Run `node <skill>/scripts/scan.mjs --self-test` until it passes, then `--gallery`.
6. If a real, clean project is at hand, scan it to check for false positives.
7. Report the new id, what it catches, and any false positives you saw.

## Report

End every mode with this block:

```text
desloppify <mode>: <target>
Scan: <n> FAIL, <n> WARN (<n> kept), <n> judge patterns checked on screenshots
Changed: what was fixed, by file (before and after for copy)
Kept: <id> at file:line, and why
Not changed: structural findings left for the user to decide, each with a one-line suggestion
Needed from you: real photos, screenshots, numbers, quotes or logos the page still lacks, slot by slot
```

Never report a pass you did not run. If a step was skipped (no browser, no Node), say so.

Sources and licences: [references/credits.md](references/credits.md).
