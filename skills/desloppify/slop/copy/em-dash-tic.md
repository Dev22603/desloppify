---
id: em-dash-tic
name: Em-dash tic
category: copy
severity: warn
detect:
  - '—'
  - '\s–\s'
  - '\w\s--\s\w'
min: 3
files: html,htm,jsx,tsx,vue,svelte,astro,md,mdx
sources: copywriting ai-tells.md · design-taste-frontend copy-lint · hallmark gate 19 · impeccable em-dash-overuse
---
**Tell:** Em dashes in every second sentence and in headlines ("Built for speed — designed for scale"). Readers now treat a dash-heavy page as model output.
**Fix:** Use a full stop, a comma or a colon. Keep at most one or two dashes on a long page, and none in headings, the hero or buttons.

### Slop
```html
<h2>Built for speed — designed for scale</h2>
<p>Our platform — trusted by teams everywhere — helps you ship faster — without the stress.</p>
```

### Also catches
```text
Fast – and secure.
Fast -- and secure.
```

### Fix
```html
<h2>Built for teams of two to twenty</h2>
<p>Most teams ship their first release in a week. The setup guide covers the rest.</p>
```
