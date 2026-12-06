---
id: div-dashboard-mockup
name: A "dashboard" drawn out of divs
category: imagery
severity: judge
sources: hallmark gates 47c and 84 · design-taste-frontend cards.md (generic stand-ins) · impeccable craft-floor (sparklines standing in for content)
---
**Tell:** The hero shows a fake app: grey bars for a sidebar, a few rounded stat tiles, a CSS sparkline and random numbers. It is not the product, so it cannot show what the product does.
**Fix:** A real screenshot of the real product doing its one job (capture it from the running app). If the product exists only as an idea, show the one real interaction built properly, with real labels, or show nothing.

### Slop
```html
<style>
  .app { display: grid; grid-template-columns: 60px 1fr; gap: 8px; width: 360px; padding: 10px; background: #f3f4f6; border-radius: 12px; }
  .side { background: #e5e7eb; border-radius: 8px; height: 140px; } .tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .tile { background: #fff; border-radius: 8px; height: 66px; font: 700 14px system-ui; padding: 8px; }
</style>
<div class="app"><div class="side"></div><div class="tiles"><div class="tile">$12.4k</div><div class="tile">+24%</div><div class="tile">1,204</div><div class="tile">98%</div></div></div>
```

### Fix
```html
<style> img { width: 100%; max-width: 480px; aspect-ratio: 16 / 10; display: block; border: 1px solid #d6d2c8; background: #ebe7de; } </style>
<img src="/screens/overdue-invoices.png" alt="The invoices screen filtered to overdue, with the reminder schedule open" width="1600" height="1000">
```
