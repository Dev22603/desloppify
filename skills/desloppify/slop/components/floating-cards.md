---
id: floating-cards
name: Floating or bobbing cards
category: components
severity: fail
detect:
  - '@keyframes\s+(float|floating|float-\w+|bob|bobbing|levitate|hover-float|drift|bounce-slow)\b'
  - '\banimate-(float|floating|bob|levitate|bounce-slow|drift)\b'
  - 'animation(-name)?:[^;]*\b(float|floating|bob|levitate|drift)\b'
  - '\by:\s*\[\s*0\s*,\s*-?\d+\s*,\s*0\s*\]'
sources: reel sign 5 · hallmark gate 12 · design-taste-frontend cards.md (floating fragment) and motion.md (self-moving UI)
---
**Tell:** Stat cards and UI fragments drift up and down on an infinite loop around the hero ("+24% revenue" bobbing beside a mockup). Motion with no cause reads as a screensaver and pulls the eye from the content.
**Fix:** Keep cards still. Motion answers the user (hover, press, focus) or explains a state change; anything that loops needs a reason and a pause control.

### Slop
```html
<style>
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  .stat { display: inline-block; padding: 14px 18px; border-radius: 14px; background: #fff; font: 600 15px system-ui;
    box-shadow: 0 10px 30px rgba(0,0,0,.12); animation: float 4s ease-in-out infinite; }
</style>
<!-- framer-motion: animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity }} -->
<div class="stat">+24% revenue</div>
```

### Also catches
```text
<div class="animate-float rounded-xl bg-white p-4">+24% revenue</div>
```

### Fix
```html
<style>
  .stat { display: inline-block; padding: 14px 18px; border-radius: 6px; background: #fff; font: 600 15px system-ui;
    border: 1px solid #ddd8cc; transition: transform .15s ease-out; }
  a.stat:hover { transform: translateY(-2px); }
</style>
<a class="stat" href="#">Q3 report: revenue up 24% on Q2</a>
```
