---
id: capped-buzzwords
name: Stacked buzzwords
category: copy
severity: warn
detect:
  - '\b(streamlin(e|es|ed|ing)|innovative|comprehensive|pivotal|crucial|ecosystem|journey|landscape|robust|powerful|intuitive|vibrant|curated|tailored|actionable insights|all[- ]in[- ]one|blazing(ly)? fast|lightning[- ]fast|scalable)\b'
min: 3
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: copywriting ai-tells.md (capped words) · design-taste-frontend copy-lint (puffery) · impeccable marketing-buzzword
---
**Tell:** Robust, powerful, intuitive, comprehensive, streamlined, blazing fast. One can be honest; three in a page means the copy is describing itself instead of the product.
**Fix:** Keep at most one, and only where a fact backs it in the same sentence. Otherwise state the fact: "loads in 0.8 s on a mid-range phone" instead of "blazing fast".

### Slop
```html
<p>Our powerful, intuitive platform offers a comprehensive suite of robust tools.</p>
<p>A blazing fast, scalable ecosystem for your journey.</p>
```

### Fix
```html
<p>It imports a 40,000-row CSV in about six seconds and keeps every column you had.</p>
```
