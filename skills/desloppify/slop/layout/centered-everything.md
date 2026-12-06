---
id: centered-everything
name: Everything centred on one axis
category: layout
severity: judge
sources: hallmark gate 6b · design-taste-frontend layout-v4 (text on the left line) · impeccable craft-floor
---
**Tell:** Pill, headline, subtitle, two buttons, then every section heading and paragraph, all centred down the middle. Centring is the layout a model picks when it has not decided what leads.
**Fix:** Set text on a left edge that the whole page shares. Centre at most a short heading group or a single closing line; never paragraphs.

### Slop
```html
<style> section { text-align: center; font-family: system-ui; padding: 24px; } p { max-width: 520px; margin: 0 auto 12px; } </style>
<section><h1>Grow your business</h1><p>The all-in-one platform that helps you do more with less effort, every day.</p><button>Get started</button> <button>Learn more</button></section>
```

### Fix
```html
<style> section { font-family: system-ui; padding: 24px; max-width: 720px; } p { max-width: 52ch; margin: 0 0 16px; } </style>
<section><h1>Payroll for restaurants with tipped staff</h1><p>Tips are split by hours worked and paid out with wages, taxed correctly.</p><button>See a sample payslip</button></section>
```
