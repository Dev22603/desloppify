---
id: stock-phrases
name: Stock marketing phrases
category: copy
severity: fail
detect:
  - '\bin today.s (fast[- ]paced|digital|modern|ever[- ]changing|busy|competitive|world)'
  - '\bunlock (the|your) (full )?(power|potential)\b'
  - '\bharness the power\b'
  - '\bthe future of [a-z ]{2,30} is (here|now)\b'
  - '\bsay goodbye to\b'
  - '\bwhether you.re an? \b'
  - '\blook no further\b'
  - '\bjoin (thousands|millions|hundreds) of\b'
  - '\bimagine a world\b'
  - '\bready to (transform|take your|elevate|level up|supercharge|revolutioni)'
  - '\bone[- ]stop[- ]shop\b'
  - '\btake [a-z ]{2,25} to the next level\b'
  - '\bwe.ve got you covered\b'
  - '\bthe possibilities are endless\b'
  - '\bat your fingertips\b'
  - '\b[a-z]+ made (simple|easy|effortless)\b'
  - '\beverything you need to\b'
  - '\ball in one place\b'
  - '\bbuilt for (the )?(modern|next[- ]gen|ambitious|fast[- ]moving|forward[- ]thinking)\b'
  - '\b(designed|built|made) (for|by) (teams|developers|creators|people) who\b'
  - '\btransform (the way|how) you\b'
  - '\bthe [a-z]+ you deserve\b'
  - '\bfocus on what (really |truly )?matters\b'
  - '\b(boost|skyrocket|10x) your (productivity|growth|sales|revenue|workflow)\b'
  - '\bin just a few clicks\b'
  - '\blike never before\b'
  - '\bthe (ultimate|perfect) (solution|platform|tool|way)\b'
  - '\bpeace of mind\b'
  - '\bgame plan for success\b'
files: html,htm,jsx,tsx,js,ts,mjs,vue,svelte,astro,md,mdx
sources: reel sign 7 · design-taste-frontend copy-lint stock phrases · copywriting ai-tells.md · hallmark gate 19
---
**Tell:** "Everything you need to grow." "Built for modern teams." "Join thousands of happy customers." "Take your workflow to the next level." These lines would fit any product, which is why a reader skips them.
**Fix:** Run the swap test: put a competitor's name in the sentence. If it still reads true, it says nothing about this client. Rewrite it around a fact only this business can claim.

### Slop
```html
<h2>Everything you need to grow, all in one place</h2>
<p>Built for modern teams. Join thousands of happy customers and take your workflow to the next level.</p>
```

### Fix
```html
<h2>Stock, orders and payouts for market traders</h2>
<p>Scan a barcode at the stall and the stock count drops on your web shop too.</p>
```
