---
id: glassmorphism
name: Glassmorphism everywhere
category: color
severity: warn
detect:
  - 'backdrop-filter:\s*blur'
  - '\bbackdrop-blur(-\w+)?\b'
  - '\bbg-white/(5|10|15|20)\b'
  - 'rgba\(\s*255,\s*255,\s*255,\s*0?\.(0\d*|1\d*|2\d*)\s*\)'
min: 3
sources: hallmark gate 29 · impeccable craft-floor · design-taste-frontend cards.md
---
**Tell:** Frosted translucent panels (backdrop blur over 10% white) on the nav, every card and the pricing table. One glass element can be a choice; glass as the house material is a template.
**Fix:** Solid surfaces from the palette. If one element truly sits over imagery (a sticky nav over a photo), give only that one a blur.

### Slop
```html
<style>
  body { margin: 0; padding: 32px; font-family: system-ui; color: #fff; background: #1e293b; }
  .card {
    background: rgba(255, 255, 255, .08);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, .2);
    border-radius: 16px; padding: 20px; margin-bottom: 12px; }
</style>
<div class="card">Real-time sync</div>
<div class="card">Smart analytics</div>
```

### Also catches
```text
<nav class="sticky top-0 backdrop-blur-md">
<div class="bg-white/10 border border-white/20 rounded-2xl">
```

### Fix
```html
<style>
  :root { --ground: #20242b; --surface: #2a2f37; --line: #3a404a; }
  body { margin: 0; padding: 32px; font-family: system-ui; color: #eceae4; background: var(--ground); }
  .item { background: var(--surface); border: 1px solid var(--line); border-radius: 6px; padding: 20px; margin-bottom: 12px; }
</style>
<div class="item">Edits from both laptops merge without a conflict prompt</div>
<div class="item">Weekly hours per client, exported as CSV</div>
```
