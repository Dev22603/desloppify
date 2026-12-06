---
id: unstyled-browser-defaults
name: Browser defaults left unstyled
category: craft
severity: judge
sources: impeccable craft-floor ("the cheapest signal that a page was built rather than assembled") · web-design-guidelines (typography, dark mode)
---
**Tell:** Default blue `::selection`, default caret, default scrollbars on a dark page, underlines touching the descenders, proportional numbers jumping in tables, straight quotes and `...` in headings. Each is small; together they show nobody finished the page.
**Fix:** Set `::selection` and `caret-color` from the tokens, `text-underline-offset`, `font-variant-numeric: tabular-nums` on figures, `color-scheme` for dark pages, curly quotes and the real ellipsis character, and `text-wrap: balance` on headings.

### Slop
```html
<style> body { font: 16px system-ui; } table { font: 15px system-ui; } </style>
<h2>"Fast" setup...</h2>
<table><tr><td>Plan A</td><td>$9.11</td></tr><tr><td>Plan B</td><td>$118.40</td></tr></table>
```

### Fix
```html
<style>
  :root { --accent: #1f4d7a; color-scheme: light; }
  ::selection { background: #f0d9a8; } input, textarea { caret-color: var(--accent); }
  a { text-underline-offset: 3px; } h2 { text-wrap: balance; } td { font-variant-numeric: tabular-nums; text-align: right; }
</style>
<h2>“Fast” setup…</h2>
<table><tr><td>Solo</td><td>$9.11</td></tr><tr><td>Studio</td><td>$118.40</td></tr></table>
```
