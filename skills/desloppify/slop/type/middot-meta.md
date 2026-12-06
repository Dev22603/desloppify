---
id: middot-meta
name: Middle-dot meta strings
category: type
severity: warn
detect:
  - '>[^<>]*\S\s+[·•]\s+[^<>]*\S\s+[·•]\s+\S[^<>]*<'
  - '["''`][^"''`]*\S\s+[·•]\s+[^"''`]*\S\s+[·•]\s+\S[^"''`]*["''`]'
files: html,htm,jsx,tsx,vue,svelte,astro
sources: hallmark Floor 10, gate 63
---
**Tell:** "Free · Open source · No signup" or "5 min read · AI · Design": three fragments joined by middle dots or bullets. It packs non-sentences into a line that looks informative and says little.
**Fix:** Write one plain sentence, or set the items as a real list or table when they are data.

### Slop
```html
<style> p { font: 14px/1.4 system-ui; color: #666; } </style>
<p class="meta">Free · Open source · No signup required</p>
```

### Also catches
```text
const meta = "5 min read · AI · Design";
```

### Fix
```html
<style> p { font: 15px/1.5 system-ui; color: #4d4a43; } </style>
<p>Free and MIT licensed. Runs locally; nothing to sign up for.</p>
```
