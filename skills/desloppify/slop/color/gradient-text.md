---
id: gradient-text
name: Gradient text
category: color
severity: fail
detect:
  - 'background-clip:\s*text'
  - '\bbg-clip-text\b'
  - 'text-fill-color:\s*transparent'
sources: hallmark gate 2b · impeccable craft-floor and gradient-text rule · design-taste-frontend system.md
---
**Tell:** A headline word filled with a gradient (`background-clip: text`) is decoration standing in for emphasis; it is on nearly every vibe-coded hero.
**Fix:** Solid ink. Get emphasis from size, weight, a line break, or a second line at a second size.

### Slop
```html
<style>
  h1 { font: 800 44px/1.1 system-ui, sans-serif; }
  .shine { background: linear-gradient(90deg, #f97316, #ec4899); -webkit-background-clip: text;
    background-clip: text; color: transparent; }
</style>
<h1>Build <span class="shine">10x faster</span> today</h1>
```

### Also catches
```text
<span class="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">faster</span>
.title { -webkit-text-fill-color: transparent; }
```

### Fix
```html
<style>
  h1 { font: 700 44px/1.1 system-ui, sans-serif; color: #1d1b17; margin: 0; }
  h1 + p { font: 400 20px/1.4 system-ui, sans-serif; color: #55524a; }
</style>
<h1>Builds that finish before your coffee</h1>
<p>Incremental caching cuts a cold build from 9 minutes to 70 seconds on our own monorepo.</p>
```
