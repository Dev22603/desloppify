---
id: cream-serif-terracotta
name: The "tasteful AI" look (cream, serif, terracotta)
category: type
severity: judge
sources: hallmark gate 65 · impeccable detector (cream palette) · frontend-design
---
**Tell:** Cream paper ground, a high-contrast serif display (Playfair, Fraunces, Cormorant, Instrument Serif) and a clay or terracotta accent. It is what models produce when told to avoid the purple look, so it has become the second default.
**Fix:** Change at least one axis, the accent first, and take it from the subject's own material. If the brief truly is warm editorial, earn it with real photography and a specific face, not the stock trio.

### Slop
```html
<style>
  body { margin: 0; padding: 40px; background: #f4f1ea; color: #2b2622; }
  h1 { font: 400 52px/1.05 "Playfair Display", "Fraunces", Georgia, serif; margin: 0 0 16px; }
  a { background: #c2643a; color: #fff; padding: 10px 18px; border-radius: 999px; text-decoration: none; font-family: system-ui; }
</style>
<h1>Thoughtfully crafted for modern living</h1>
<a href="#">Discover more</a>
```

### Fix
```html
<style>
  body { margin: 0; padding: 40px; background: #e9eef0; color: #14232b; font-family: system-ui; }
  h1 { font: 650 46px/1.05 system-ui; letter-spacing: -0.02em; margin: 0 0 16px; }
  a { background: #0e5a73; color: #f2f7f8; padding: 10px 18px; border-radius: 3px; text-decoration: none; }
</style>
<h1>Hand-thrown tableware, fired in Porto</h1>
<a href="#">See this month's glazes</a>
```
