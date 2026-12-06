---
id: background-grid
name: Decorative background grid or dot pattern
category: layout
severity: fail
detect:
  - 'linear-gradient\(.*\b1px\b.*transparent\s+1px'
  - 'radial-gradient\(.*\b(1|1\.5|2)px\b.*transparent'
  - 'bg-\[(linear|radial)-gradient\([^\]]*1px'
  - 'class(Name)?=["''][^"'']*\b(bg-grid(-\w+)?|bg-dot(s|ted)?(-\w+)?|grid-pattern|dot-pattern|grid-bg|bg-grid-pattern|grid-background|dotted-bg)\b'
  - '\[mask-image:radial-gradient'
  - 'mask-image:\s*radial-gradient'
sources: reel sign 6 · impeccable codex-grid-background and repeating-stripes-gradient · design-taste-frontend cards.md and backgrounds.md (no grid behind content)
---
**Tell:** A faint 1px graph-paper grid or dot field behind the hero, faded out with a radial mask. It was a nice touch before 2023; now models add it to every page, usually behind text, where it only adds noise.
**Fix:** A flat or tinted ground. Keep a grid only when it is the subject (a real map, a blueprint, a canvas tool showing its own canvas), and never behind body text.

### Slop
```html
<style>
  .hero { padding: 72px 32px; font-family: system-ui; text-align: center;
    background-image:
      linear-gradient(to right, #e5e7eb 1px, transparent 1px),
      linear-gradient(to bottom, #e5e7eb 1px, transparent 1px);
    background-size: 40px 40px;
    mask-image: radial-gradient(ellipse at center, #000 40%, transparent 75%); }
</style>
<!-- Tailwind: <div class="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(white,transparent)]"></div> -->
<section class="hero"><h1>Build without limits</h1></section>
```

### Also catches
```text
background-image: radial-gradient(circle, #d4d4d8 1px, transparent 1px);
<div class="bg-[linear-gradient(to_right,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
```

### Fix
```html
<style>
  :root { --ground: #f1eee6; --ink: #1c1a16; }
  .hero { padding: 72px 32px; font-family: system-ui; background: var(--ground); color: var(--ink); }
  h1 { margin: 0; max-width: 18ch; }
</style>
<section class="hero"><h1>Floor plans drawn from a phone scan</h1></section>
```
