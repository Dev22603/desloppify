---
id: layout-prop-transition
name: Animating width, height, top or left
category: motion
severity: warn
detect:
  - 'transition:[^;]*\b(width|height|max-height|top|left|right|bottom|margin|padding)\s+[\d.]+m?s'
  - 'transition-property:[^;]*\b(width|height|max-height|top|left|margin|padding)\b'
sources: hallmark Floor 2, gate 10a · impeccable animate and optimize references
---
**Tell:** Progress bars that transition `width`, drawers that slide on `left`, accordions on `max-height`. They trigger layout on every frame and stutter on real devices.
**Fix:** Move with `transform` (translate, scale) and fade with `opacity`; for accordions use `grid-template-rows: 0fr` to `1fr` or the native `<details>`.

### Slop
```html
<style>
  .bar { height: 8px; width: 30%; background: #2b6; transition: width .4s ease; }
  .drawer { position: fixed; left: -300px; transition: left .3s ease; }
</style>
<div class="bar"></div>
```

### Also catches
```text
.panel { transition-property: width, height; }
```

### Fix
```html
<style>
  .track { height: 8px; background: #e3dfd5; overflow: hidden; }
  .bar { height: 100%; background: #2b6; transform-origin: left; transform: scaleX(.3); transition: transform .4s ease-out; }
</style>
<div class="track"><div class="bar"></div></div>
```
