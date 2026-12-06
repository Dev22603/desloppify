---
id: kebab-case-id-equal-to-file-name
name: Short human name
category: color | type | components | layout | motion | imagery | copy | craft (must equal the folder)
severity: fail | warn | judge
detect:
  - 'a JS regex, single-quoted, always case-insensitive, matched line by line'
  - 'write a literal single quote as two of them, or use . for apostrophes'
min: 1
unless: 'optional regex: skip the whole file when it matches anywhere in it'
files: 'optional extension list, e.g. html,htm,jsx,tsx,vue,svelte,astro,md,mdx'
sources: where the pattern was seen, or which skill documents it
---
**Tell:** One or two sentences: what it looks like and why it reads as machine-made.
**Fix:** One or two sentences: what to do instead, concretely.

### Slop
```html
<!-- Self-contained: inline <style>, no external assets, no scripts (the gallery sandboxes it).
     This block MUST trigger the detect regexes at least `min` times. -->
```

### Also catches
```text
Optional. One realistic line for each detect regex the Slop block does not exercise
(the Tailwind form, the JSX form, another phrasing). Delete this block if Slop covers every regex.
```

### Fix
```html
<!-- The same content done right. This block must NOT trigger the pattern. -->
```

<!--
Rules for adding a pattern
- severity: fail = a tell that should never ship; warn = usually slop, keep only with a stated reason;
  judge = no regex can catch it: delete detect, min, unless and files (eyes and screenshots only).
- min is for "spam" tells: a file is reported only when the regexes match at least this many times in it.
- Tailwind class order varies: match with lookaheads, e.g.
  'class(Name)?=["''](?=[^"'']*\brounded-full\b)(?=[^"'']*\btext-xs\b)'
- Prefer html blocks so the gallery renders them; jsx and css blocks show as code.
- Every detect regex must match the Slop block or a line in "Also catches"; --self-test enforces it.
- Then run: node scripts/scan.mjs --self-test && node scripts/scan.mjs --gallery
-->
