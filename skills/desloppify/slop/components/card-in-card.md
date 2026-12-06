---
id: card-in-card
name: Card inside a card
category: components
severity: judge
sources: hallmark Floor 11, gate 4 · impeccable nested-cards (always wrong) · design-taste-frontend cards.md (two levels at most)
---
**Tell:** A bordered card containing another bordered, rounded panel, sometimes a third. Each layer adds padding and an outline until the content is a small island in nested frames.
**Fix:** One containment layer. Inside a card, separate parts with spacing, a hairline, or type weight.

### Slop
```html
<style>
  .card { border: 1px solid #ddd; border-radius: 16px; padding: 20px; font-family: system-ui; }
  .inner { border: 1px solid #e5e5e5; border-radius: 12px; padding: 16px; background: #fafafa; }
  .inner .inner { background: #fff; }
</style>
<div class="card"><h3>Usage</h3><div class="inner"><div class="inner">1,204 requests</div></div></div>
```

### Fix
```html
<style>
  .card { border: 1px solid #d9d5ca; border-radius: 6px; padding: 20px; font-family: system-ui; max-width: 320px; }
  h3 { margin: 0 0 12px; font-size: 15px; color: #55524a; } p { margin: 0; font-size: 28px; font-weight: 650; }
</style>
<div class="card"><h3>Requests this month</h3><p>1,204</p></div>
```
