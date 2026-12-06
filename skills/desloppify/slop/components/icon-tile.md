---
id: icon-tile
name: Icon in a tinted rounded square
category: components
severity: warn
detect:
  - 'class(Name)?=["''](?=[^"'']*\brounded-(md|lg|xl|2xl|full)\b)(?=[^"'']*\b(h|w|size)-(8|9|10|11|12|14|16)\b)(?=[^"'']*\b(bg-[a-z]+-(50|100|500|600)|bg-gradient-to-\w+|bg-primary(/\d+)?)\b)(?=[^"'']*\b(items-center|place-items-center|justify-center)\b)'
  - 'class(Name)?=["''][^"'']*\b(feature[-_]icon|icon[-_](wrap|wrapper|box|tile|bg|circle|container|badge))\b'
  - '\.(feature[-_]icon|icon[-_](wrap|wrapper|box|tile|bg|circle|container|badge))\b'
min: 3
sources: hallmark gate 3 · impeccable icon-tile-stack · design-taste-frontend cards.md
---
**Tell:** A 48px rounded square tinted with the accent, a centred icon inside, then the heading below, repeated across a three-column grid. The tile adds a box that carries nothing.
**Fix:** Put the icon inline beside the heading with no container, or remove it. Vary the composition by content, not by repeating the same tile.

### Slop
```html
<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; font-family: system-ui; }
  .icon-box { width: 48px; height: 48px; border-radius: 12px; background: #eef2ff; display: grid; place-items: center; }
</style>
<div class="grid">
  <div><div class="icon-box">◆</div><h3>Analytics</h3></div>
  <div><div class="icon-box">◆</div><h3>Automation</h3></div>
  <div><div class="icon-box">◆</div><h3>Integrations</h3></div>
</div>
```

### Also catches
```text
<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100"><Zap /></div>
```

### Fix
```html
<style>
  ul { list-style: none; padding: 0; margin: 0; font-family: system-ui; max-width: 560px; }
  li { padding: 14px 0; border-top: 1px solid #ddd8cc; display: grid; grid-template-columns: 22px 1fr; gap: 10px; }
  svg { width: 18px; height: 18px; margin-top: 3px; }
</style>
<ul>
  <li><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 18 10 10l4 4 6-8"/></svg><span><strong>Weekly revenue by client.</strong> Exports to CSV for your accountant.</span></li>
  <li><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 12h14"/></svg><span><strong>Reminders on day 7 and 14.</strong> Written in your own words.</span></li>
</ul>
```
