---
id: bento-default
name: Bento grid as the default feature section
category: components
severity: judge
sources: ui-ux-pro-max (bento is a slop-prone style) · hallmark gate 3 · design-taste-frontend sections.md
---
**Tell:** An asymmetric grid of rounded tiles of mixed sizes, each holding a heading, a line of text and a decorative visual, used because it looks "modern" rather than because the content has that shape.
**Fix:** Use a bento only when there are genuinely unequal items with real visuals (screens of the product, photographs). Otherwise a list, a table, or one strong picture per section.

### Slop
```html
<style>
  .bento { display: grid; grid-template-columns: 2fr 1fr; grid-auto-rows: 90px; gap: 10px; font: 600 14px system-ui; }
  .bento div { border-radius: 18px; background: #f3f4f6; padding: 14px; }
  .big { grid-row: span 2; }
</style>
<div class="bento"><div class="big">Analytics</div><div>Speed</div><div>Security</div></div>
```

### Fix
```html
<style>
  figure { margin: 0; max-width: 560px; font-family: system-ui; }
  img { width: 100%; aspect-ratio: 16 / 9; display: block; background: #e7e3da; border-radius: 4px; }
  p { margin: 10px 0 0; }
</style>
<figure><img src="/screens/report.png" alt="The weekly report, revenue split by client" width="1600" height="900"></figure>
<p>The weekly report splits revenue by client and flags anyone 30 days late.</p>
```
