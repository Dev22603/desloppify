---
id: not-x-but-y
name: '"It''s not X, it''s Y" contrast frame'
category: copy
severity: warn
detect:
  - '\b(it.s|this is|we.re|that.s) not (just |only |merely )?(a|an|about|another)\b[^.!?<]{1,60}[,;.]\s*(it.s|this is|we.re|it.s about)\b'
  - '\bnot (just )?(a|an) [a-z ]{1,30}\.\s+(a|an) [a-z]+'
  - '\bless [a-z]+,\s+more [a-z]+'
  - '\b(isn.t|aren.t) just\b'
  - '\bnot just\b'
  - '\b[a-z]+\?\s+think again\b'
min: 2
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: copywriting ai-tells.md (banned outright) · design-taste-frontend copy-lint contrast frame · impeccable aphoristic-cadence
---
**Tell:** "It's not just a CRM, it's your growth engine." "Not a tool. A teammate." "Less busywork, more building." The rebuttal of a claim nobody made is the most recognisable rhythm of model-written copy.
**Fix:** State the positive fact on its own. Watch for the habit moving to "rather than" or "instead of" once the first form is banned.

### Slop
```html
<h1>It's not just a CRM, it's your growth engine.</h1>
<p>Not a tool. A teammate. Less busywork, more building.</p>
```

### Fix
```html
<h1>A CRM that logs your calls for you</h1>
<p>It transcribes each call, files it under the right deal, and drafts the follow-up email.</p>
```
