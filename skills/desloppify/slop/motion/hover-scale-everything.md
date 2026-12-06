---
id: hover-scale-everything
name: Every element scales or lifts on hover
category: motion
severity: warn
detect:
  - '\bhover:(scale-1(02|05|10|25)|-translate-y-(0\.5|1|2|3|4)|shadow-(xl|2xl))\b'
  - ':hover\s*\{[^}]*transform:\s*(scale\(1\.(0[3-9]|[1-9])|translateY\(-[3-9]px)'
min: 4
sources: hallmark gate 11 · design-taste-frontend motion.md (2px lift on linked cards only)
---
**Tell:** Cards, images, icons and buttons all grow 5% and gain a big shadow on hover, whether or not they are clickable. Hover becomes noise and stops telling the user what is interactive.
**Fix:** Only interactive things respond. Linked cards lift 2px at most, photos zoom about 2% inside their frame, buttons change colour and press on click. Nothing that is not a link moves.

### Slop
```html
<style> .x { display: inline-block; padding: 12px; margin: 6px; background: #f1f1f1; border-radius: 12px; transition: transform .2s; font: 14px system-ui; } </style>
<!-- Tailwind on every card, image and icon: class="transition hover:scale-105 hover:shadow-2xl" -->
<div class="x hover:scale-105">Card</div>
<img class="hover:scale-110" alt="">
<span class="hover:-translate-y-2">Icon</span>
```

### Also catches
```text
.card:hover { transform: scale(1.05); }
```

### Fix
```html
<style>
  a.card { display: block; padding: 14px; border: 1px solid #ddd8cc; border-radius: 6px; color: inherit; text-decoration: none; font: 15px system-ui; transition: transform .15s ease-out; }
  a.card:hover { transform: translateY(-2px); }
</style>
<a class="card" href="#">Read the Porto case study</a>
```
