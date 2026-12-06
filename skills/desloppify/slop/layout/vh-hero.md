---
id: vh-hero
name: Full-viewport hero sized in vh
category: layout
severity: warn
detect:
  - 'class(Name)?=["''][^"'']*\b(min-h-screen|h-screen)\b'
  - '(min-)?height:\s*100vh'
sources: hallmark gates 6a and 44b
---
**Tell:** `min-h-screen` heroes with a centred stack floating in a sea of empty space. On phones `100vh` also jumps behind the browser bar, and the next section never peeks in to invite a scroll.
**Fix:** Size the hero by its content with a cap (`min-height: min(100svh, 860px)` at most), and make sure the headline, one sentence and the action sit above the fold at 1280x800.

### Slop
```html
<style> .hero { min-height: 100vh; display: grid; place-items: center; font-family: system-ui; background: #f8fafc; } </style>
<!-- Tailwind: <section class="min-h-screen flex items-center justify-center"> -->
<section class="hero"><h1>Welcome</h1></section>
```

### Fix
```html
<style> .hero { min-height: min(60svh, 640px); padding: 64px 32px 48px; font-family: system-ui; background: #f1eee6; } h1 { margin: 0 0 8px; } </style>
<section class="hero"><h1>Bike repairs in Shoreditch, same day</h1><p>Drop it before 10, collect after 5.</p></section>
```
