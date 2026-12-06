---
id: glued-arrow
name: Arrow glued to link text
category: type
severity: warn
detect:
  - '\b(learn more|read more|see (how|more|all|it)|explore|discover|view (all|more)|get started|try (it|now|free)|find out more|start (now|free|today)|book a demo|contact (us|sales))\b[^<>"]{0,20}(→|->|›|»|⟶|&rarr;|&raquo;)'
sources: hallmark Floor 10, gate 63 · design-taste-frontend copy-tells (an arrow after every link)
---
**Tell:** "Learn more →" on every card. The arrow decorates a vague label; repeated down the page it becomes a tic.
**Fix:** Write the link as what the visitor gets ("Read the setup guide"). If the design uses an arrow, it is one style, drawn with CSS or an icon, on the primary action only.

### Slop
```html
<style> a { font: 600 15px system-ui; color: #4f46e5; text-decoration: none; display: block; margin: 8px 0; } </style>
<a href="#">Learn more →</a>
<a href="#">Explore features &rarr;</a>
```

### Fix
```html
<style> a { font: 600 15px system-ui; color: #1f4d7a; text-underline-offset: 3px; display: block; margin: 8px 0; } </style>
<a href="#">Read the setup guide</a>
<a href="#">See the API reference</a>
```
