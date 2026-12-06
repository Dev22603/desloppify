---
id: triad-tagline
name: '"Fast. Simple. Secure." triad'
category: copy
severity: warn
detect:
  - '(^|>|["''])\s*[a-z]+\.\s+[a-z]+\.\s+[a-z]+\.\s*($|<|["''])'
  - '<h[1-3]\b[^>]*>[^<]*\b[a-z]+,\s+[a-z]+,?\s+(and|&amp;|&)\s+[a-z]+\.?\s*</h[1-3]>'
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: hallmark gate 19 (triad headings) · copywriting ai-tells.md (one triad per section at most) · design-taste-frontend copy-lint
---
**Tell:** Three one-word sentences ("Fast. Simple. Secure.") or an adjective triad as a heading ("Simple, powerful, and secure"). The rhythm sounds like a slogan and carries no information.
**Fix:** A heading that names a thing the reader can check: a number, a noun, a place, a time.

### Slop
```html
<h2>Fast. Simple. Secure.</h2>
<h2>Simple, powerful, and secure</h2>
```

### Fix
```html
<h2>Deploys finish in about 40 seconds</h2>
```
