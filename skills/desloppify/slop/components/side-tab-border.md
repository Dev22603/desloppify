---
id: side-tab-border
name: Coloured stripe down one side of a rounded box
category: components
severity: fail
detect:
  - 'class(Name)?=["''](?=[^"'']*\bborder-l-(2|4|8)\b)(?=[^"'']*\brounded(-\w+)?\b)'
  - '\.(card|callout|alert|feature|note|tip|item|stat|box|panel|highlight)\b[^{]*\{[^}]*border-left:\s*[3-9]px'
  - 'style=["''][^"'']*border-left:\s*[3-9]px[^"'']*border-radius'
sources: impeccable craft-floor and side-tab / border-accent-on-rounded · hallmark gate 3 (stripe cards)
---
**Tell:** A thick accent bar on the left edge of a rounded card or callout. It is a generated way of saying "this one is important" that fights the radius and repeats down the page.
**Fix:** Use a full hairline border, a tinted background, or a leading icon. Block quotes in running text can keep a rule; cards cannot.

### Slop
```html
<style>
  .callout { border-left: 4px solid #6366f1; border-radius: 12px; padding: 14px 18px; background: #f8fafc; font: 15px system-ui; }
</style>
<div class="callout">Tip: connect your calendar to get started.</div>
```

### Also catches
```text
<div class="rounded-lg border-l-4 border-indigo-500 bg-slate-50 p-4">Tip</div>
<div style="border-left: 4px solid #7c3aed; border-radius: 12px">Note</div>
```

### Fix
```html
<style>
  .note { border: 1px solid #d9d5ca; background: #f6f3ea; border-radius: 6px; padding: 14px 18px; font: 15px system-ui; }
</style>
<div class="note">Connect a calendar first; bookings sync both ways.</div>
```
