---
id: hard-offset-shadow
name: Hard offset "neobrutalist" shadow by reflex
category: components
severity: warn
detect:
  - 'box-shadow:\s*-?[2-9]px\s+-?[2-9]px\s+0(px)?\s'
  - 'shadow-\[-?\d+px_-?\d+px_0'
sources: impeccable craft-floor and hard-offset-shadow
---
**Tell:** Thick black borders with a solid 6px offset shadow on cards and buttons, used as a quick way to look "bold". Unless the whole system is genuinely neobrutalist, it is a borrowed costume.
**Fix:** Keep it only when the brand's system is built on it; otherwise use the page's real depth system (flat with hairlines, or soft short shadows).

### Slop
```html
<style> .card { border: 2px solid #000; box-shadow: 6px 6px 0 #000; padding: 16px; font: 700 16px system-ui; background: #fde047; width: 220px; } </style>
<div class="card">Start building</div>
```

### Also catches
```text
<div class="border-2 border-black shadow-[6px_6px_0_#000]">Start</div>
```

### Fix
```html
<style> .card { border: 1px solid #d6d2c7; box-shadow: 0 1px 2px rgb(20 20 20 / .1); padding: 16px; font: 600 16px system-ui; background: #fbfaf6; width: 220px; border-radius: 4px; } </style>
<div class="card">Open the sample project</div>
```
