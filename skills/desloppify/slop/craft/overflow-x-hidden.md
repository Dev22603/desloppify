---
id: overflow-x-hidden
name: overflow-x hidden and 100vw
category: craft
severity: warn
detect:
  - 'overflow-x:\s*hidden'
  - '\boverflow-x-hidden\b'
  - 'width:\s*100vw'
  - '\bw-screen\b'
sources: hallmark Floor 4, gate 34
---
**Tell:** `overflow-x: hidden` on the body to hide a layout that spills sideways, and `100vw` widths that cause the spill (they include the scrollbar). The patch also breaks `position: sticky`.
**Fix:** Find the element that overflows and fix it; use `overflow-x: clip` on `html` and `body` as a guard, and `width: 100%` instead of `100vw`.

### Slop
```html
<style>
  body { overflow-x: hidden; }
  .band { width: 100vw; background: #eee; padding: 20px; }
</style>
<div class="band">Full-bleed band</div>
```

### Also catches
```text
<body class="overflow-x-hidden">
<div class="w-screen bg-slate-900">
```

### Fix
```html
<style>
  html, body { overflow-x: clip; }
  .band { width: 100%; background: #eee; padding: 20px; box-sizing: border-box; }
</style>
<div class="band">Full-bleed band</div>
```
