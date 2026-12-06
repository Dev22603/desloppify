---
id: eyebrow-tracked-caps
name: Eyebrow labels in tracked capitals
category: type
severity: warn
detect:
  - 'class(Name)?=["''][^"'']*\b(eyebrow|kicker|overline|pretitle|pre-title|section-label|section-tag)\b'
  - '^(?=.*\buppercase\b)(?=.*\btracking-(wide|wider|widest|\[0?\.\d+em\]))'
  - 'letter-spacing:\s*(0?\.(0[4-9]|[1-9])\d*em|[2-9]px)'
min: 3
sources: hallmark Floor 9, gates 54 and 67 · impeccable craft-floor (hard ban) · design-taste-frontend copy-lint eyebrows
---
**Tell:** A tiny uppercase, letter-spaced label ("FEATURES", "HOW IT WORKS", "TRUSTED BY") above every section heading. It is the single most repeated scaffold in generated pages.
**Fix:** Delete it. If the label carried the section's name, fold it into a heading that says what the section holds ("What it costs", not "Pricing" over "Plans for every team"), in sentence case, untracked.

### Slop
```html
<style>
  .eyebrow { font: 600 12px/1 system-ui; text-transform: uppercase; letter-spacing: .2em; color: #6366f1; margin: 24px 0 8px; }
  h2 { font: 700 28px/1.2 system-ui; margin: 0; }
</style>
<p class="eyebrow">Features</p><h2>Everything you need</h2>
<p class="eyebrow">How it works</p><h2>Three simple steps</h2>
<p class="eyebrow">Pricing</p><h2>Plans for every team</h2>
```

### Also catches
```text
<p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Features</p>
```

### Fix
```html
<style>
  h2 { font: 700 28px/1.2 system-ui; margin: 24px 0 6px; }
  h2 + p { margin: 0; color: #55524a; font: 16px/1.5 system-ui; }
</style>
<h2>What the scheduler does</h2><p>Books rooms, sends the agenda, moves the meeting when someone is ill.</p>
<h2>What it costs</h2><p>4 euros per person a month, billed yearly.</p>
```
