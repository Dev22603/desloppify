---
id: cta-reassurance-chain
name: Reassurance chain under the CTA
category: copy
severity: fail
detect:
  - '\bno credit card( required| needed)?\b'
  - '\bcancel any ?time\b'
  - '\bfree forever\b'
  - '\bno (hidden|setup|extra|surprise) (fees|costs|charges)\b'
  - '\bno (commitment|contracts?|strings attached|lock-?in)\b'
  - '\b(set ?up|get started|up and running|onboard(ing)?) in (under )?(\d+|a few|two|five|ten|60) (minutes?|seconds?|mins?)\b'
  - '\b\d+[- ]day free trial\b'
  - '\bfree (plan|tier) available\b'
  - '\bmoney[- ]back guarantee\b'
  - '\b(free|easy) to (start|get started)\b'
min: 2
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: reel sign 7 (over-honest pricing under the Get Started button) · copywriting ai-tells.md (one reassurance, if true) · gap in hallmark sloplint and taste copy-lint
---
**Tell:** "No credit card required · Cancel anytime · Free forever" in small grey text under every Get Started button, before the visitor knows what the product is. It answers objections nobody raised yet and is one of the surest signs a page was generated.
**Fix:** Delete it from the hero and repeated CTAs. If one reassurance is true and matters, say it once, in plain words, next to the price on the pricing section ("14 days free, then 12 euros a month; you can cancel from Settings").

### Slop
```html
<style> .fine { font: 13px system-ui; color: #888; } a { font: 600 15px system-ui; } </style>
<a href="#">Get started free</a>
<p class="fine">No credit card required · Cancel anytime · Free forever</p>
```

### Also catches
```text
No hidden fees.
No commitment, no contracts.
Get started in 2 minutes.
Start your 14-day free trial
Free plan available
30-day money-back guarantee
Free to start
```

### Fix
```html
<style> p { font: 15px/1.5 system-ui; } a { font: 600 15px system-ui; } </style>
<a href="#">Start a trial</a>
<!-- on the pricing section only -->
<p>14 days without charge, then 12 euros a month. You can stop it from Settings at any time.</p>
```
