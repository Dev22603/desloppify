---
id: most-popular-tier
name: Three pricing cards with a "Most popular" middle
category: components
severity: warn
detect:
  - '>\s*(⭐\s*)?(most popular|best value|best deal|recommended|popular choice|customer favorite)\s*<'
  - 'class(Name)?=["''][^"'']*\b((popular|featured|highlighted|recommended)[-_]?(plan|tier|badge|ribbon|pricing)|popular)\b'
  - '^(?=.*\b(scale-105|scale-110|md:scale-105|lg:scale-105|lg:scale-110|md:-mt-4|-mt-4)\b)(?=.*\b(plan|tier|pricing|popular|featured)\b)'
sources: design-taste-frontend copy-tells ("Most popular" on the middle plan) · hallmark craft.md (pricing tiers)
---
**Tell:** Three equal cards (Starter, Pro, Enterprise) with the middle one scaled up, outlined in the accent and crowned with a "Most popular" pill, whatever the real pricing model is.
**Fix:** Present the real pricing in its natural form: one price, a table of plans, or a per-unit rate. Mark the recommended plan with its filled button and one plain sentence, not a ribbon or a scale.

### Slop
```html
<style>
  .plans { display: flex; gap: 12px; align-items: center; font: 14px system-ui; }
  .plan { border: 1px solid #ddd; border-radius: 16px; padding: 18px; width: 120px; }
  .popular-plan { transform: scale(1.06); border: 2px solid #6d28d9; }
  .badge { font-size: 11px; }
</style>
<div class="plans">
  <div class="plan">Starter $9</div>
  <div class="plan popular-plan"><span class="badge">Most popular</span><br>Pro $29</div>
  <div class="plan">Enterprise</div>
</div>
```

### Also catches
```text
<div class="pricing-card scale-105 border-2 border-violet-600">Pro</div>
```

### Fix
```html
<style>
  table { border-collapse: collapse; font: 15px system-ui; } th, td { text-align: left; padding: 10px 16px; border-bottom: 1px solid #ddd8cc; }
  a { display: inline-block; padding: 6px 12px; background: #1f4d7a; color: #fff; border-radius: 4px; text-decoration: none; }
</style>
<table>
  <tr><th>Plan</th><th>Price</th><th>Seats</th><th></th></tr>
  <tr><td>Solo</td><td>12 euros a month</td><td>1</td><td><a href="#">Start with Solo</a></td></tr>
  <tr><td>Studio</td><td>40 euros a month</td><td>up to 8</td><td><a href="#">Start with Studio</a></td></tr>
</table>
```
