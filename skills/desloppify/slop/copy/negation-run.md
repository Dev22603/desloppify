---
id: negation-run
name: '"No X. No Y. Just Z." negation run'
category: copy
severity: warn
detect:
  - '\bno [a-z][^.,\n<]{0,30}[,.]\s+no [a-z]'
  - '\bzero [a-z]+,\s*zero\b'
  - '\bwithout the (hassle|headache|complexity|bloat|noise|stress|guesswork|learning curve)\b'
  - '\.\s+just (results|code|ship|build|focus)\b'
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: copywriting ai-tells.md · design-taste-frontend copy-lint negation run
---
**Tell:** "No setup. No config. Just results." "Zero friction, zero learning curve." A chain of negatives defines the product by what it is not, in a cadence every reader now recognises.
**Fix:** Say what does happen, once, with a detail: "Install with one command; the defaults are in the README."

### Slop
```html
<p>No setup. No config. No learning curve. Just results.</p>
```

### Also catches
```text
Zero setup, zero maintenance.
All the power without the complexity.
```

### Fix
```html
<p>Install with one command. The defaults are written down in the README, and you can change any of them later.</p>
```
