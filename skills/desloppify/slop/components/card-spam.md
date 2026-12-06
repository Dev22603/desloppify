---
id: card-spam
name: Cards for everything
category: components
severity: warn
detect:
  - 'class(Name)?=["''](?=[^"'']*\brounded-(lg|xl|2xl|3xl)\b)(?=[^"'']*\b(border|shadow|shadow-(sm|md|lg|xl|2xl))\b)(?=[^"'']*\bp-(4|5|6|8|10)\b)'
  - 'class(Name)?=["''][^"'']*\b(card|feature-card|pricing-card|testimonial-card|stat-card|bento-item|glass-card|info-card)\b'
  - '<Card\b'
min: 6
sources: reel sign 5 · hallmark gates 3, 4, F7 · impeccable craft-floor (identical card grids) · design-taste-frontend sections.md (a card layout at most twice a page)
---
**Tell:** Every section is a grid of identical bordered, rounded, padded cards: features, steps, stats, testimonials, pricing, FAQ. GPT-5 was nicknamed "the card model" for it. Containers replace hierarchy.
**Fix:** Let content pick its form: prose for an argument, a list with dividers for features, a table for plans, a single large picture for the product. Use a card only where the thing is a discrete, clickable object, and no more than two card layouts per page.

### Slop
```html
<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font: 14px system-ui; }
  .card { border: 1px solid #e5e7eb; border-radius: 16px; padding: 20px; box-shadow: 0 4px 12px rgba(0,0,0,.06); }
</style>
<div class="grid">
  <div class="card">Fast</div><div class="card">Secure</div><div class="card">Scalable</div>
  <div class="card">Reliable</div><div class="card">Flexible</div><div class="card">Simple</div>
</div>
```

### Also catches
```text
<div class="rounded-2xl border bg-white p-6 shadow-sm">Fast</div>
<Card className="p-6"><CardHeader>Secure</CardHeader></Card>
```

### Fix
```html
<style>
  dl { font: 16px/1.5 system-ui; max-width: 620px; margin: 0; }
  dt { font-weight: 650; margin-top: 16px; } dd { margin: 2px 0 0; color: #4f4c45; }
</style>
<dl>
  <dt>Cold start in 40 ms</dt><dd>Functions stay warm on the edge nearest the visitor.</dd>
  <dt>Keys stay in your vault</dt><dd>We read them at runtime and never log them.</dd>
</dl>
```
