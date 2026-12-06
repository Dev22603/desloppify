---
id: slop-words
name: AI vocabulary
category: copy
severity: fail
detect:
  - '\b(delve[sd]?|delving|tapestry|testament to|embark(s|ing)? on|beacon of|multifaceted|paradigm shift|a myriad of|plethora|meticulous(ly)?|elevate[sd]?|elevating|unleash(es|ed|ing)?|empower(s|ing|ed)?|harness(ing)? the|supercharge[sd]?|turbocharge[sd]?|seamless(ly)?|effortless(ly)?|cutting[- ]edge|revolutioni[sz](e|es|ed|ing)|revolutionary|transformative|holistic|next[- ]level|world[- ]class|best[- ]in[- ]class|game[- ]chang(er|ers|ing)|state[- ]of[- ]the[- ]art|synerg(y|ies)|reimagin(e|ed|es|ing)|next[- ]gen(eration)?|unparalleled|unrivall?ed|in the realm of|ever[- ]evolving|mission[- ]critical|future[- ]proof|enterprise[- ]grade|industry[- ]leading)\b'
  - '\bunlock(s|ing)? (the|your|new|a|more|real|endless|seamless|true|hidden|full|growth|potential|insights|value|productivity|creativity)\b'
  - '\bleverag(e|es|ing) (the|your|our|ai|data|cutting)\b'
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: reel sign 7 · design-taste-frontend copy-lint and copy-tells · copywriting ai-tells.md · hallmark gate 19 · impeccable marketing-buzzword
---
**Tell:** Elevate, seamless, unlock, empower, supercharge, cutting-edge, revolutionize, next-gen, game-changer, delve, tapestry. Each word claims a quality instead of stating a fact, and together they are the fingerprint of generated copy.
**Fix:** Replace the word with the fact it stands for (what happens, how fast, for whom), never with a synonym. Literal uses are fine: a climbing harness, a seamless knit; mark them `desloppify-ignore`.

### Slop
```html
<h1>Elevate your workflow with seamless, AI-powered collaboration</h1>
<p>Unlock the power of cutting-edge automation and supercharge your team's productivity.</p>
```

### Also catches
```text
Leverage AI to grow your audience.
```

### Fix
```html
<h1>Review pull requests without leaving Slack</h1>
<p>Approve, comment or request changes from the thread; GitHub updates within a second.</p>
```
