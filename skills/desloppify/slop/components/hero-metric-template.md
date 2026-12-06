---
id: hero-metric-template
name: Hero built around a big number
category: components
severity: judge
sources: impeccable craft-floor (hero-metric template) · frontend-design
---
**Tell:** The hero is a giant number ("3.2x"), a small grey label under it, a row of supporting stats and a gradient accent, standing in for showing what the product does.
**Fix:** Open with the product's actual mechanism: the screen, the object, the place or the one action. A number belongs in the hero only when it is the offer itself (a price) and is real.

### Slop
```html
<style> .n { font: 800 72px/1 system-ui; } small { display: block; font: 14px system-ui; color: #888; } </style>
<div class="n">3.2x</div><small>average ROI increase</small>
<p style="font: 14px system-ui">500+ teams · 4.9 rating · 24/7 support</p>
```

### Fix
```html
<style> h1 { font: 700 40px/1.1 system-ui; margin: 0 0 8px; } p { font: 18px/1.4 system-ui; margin: 0; } </style>
<h1>Your invoices, chased for you</h1>
<p>It emails the late ones on day 7 and 14, in your words, and stops when they pay.</p>
```
