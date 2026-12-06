---
id: no-reduced-motion
name: Animation with no reduced-motion fallback
category: motion
severity: warn
detect:
  - '@keyframes\s+[\w-]+'
  - 'animation:\s*(?!none\b)[\w-]+\s+[\d.]+m?s'
  - '\banimate-(?!none\b)[a-z]+(-[a-z]+)*\b'
unless: 'prefers-reduced-motion|motion-reduce:|motion-safe:|useReducedMotion|reducedMotion'
sources: hallmark Floor 7, gate 27 · impeccable craft-floor · web-design-guidelines (respect reduced motion)
---
**Tell:** Keyframe animations, loops and entrances with no `prefers-reduced-motion` handling. Generated code adds motion freely and never the off switch, which makes the page unusable for people with vestibular disorders.
**Fix:** Wrap motion in `@media (prefers-reduced-motion: no-preference)` or add a `reduce` block that stops it; in Tailwind use `motion-safe:` and `motion-reduce:`. Checked per file: if your global stylesheet already handles it, keep a `desloppify-ignore` note on the line.

### Slop
```html
<style>
  @keyframes spin { to { transform: rotate(360deg); } }
  .loader { width: 24px; height: 24px; border: 3px solid #ccc; border-top-color: #333; border-radius: 50%; animation: spin 1s linear infinite; }
</style>
<div class="loader"></div>
```

### Also catches
```text
<div class="animate-spin h-5 w-5 rounded-full border-2"></div>
```

### Fix
```html
<style>
  @keyframes spin { to { transform: rotate(360deg); } }
  .loader { width: 24px; height: 24px; border: 3px solid #ccc; border-top-color: #333; border-radius: 50%; animation: spin 1s linear infinite; }
  @media (prefers-reduced-motion: reduce) { .loader { animation: none; } }
</style>
<div class="loader" role="status" aria-label="Loading"></div>
```
