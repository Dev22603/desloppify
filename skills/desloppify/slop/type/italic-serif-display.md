---
id: italic-serif-display
name: Oversized italic serif hero
category: type
severity: warn
detect:
  - 'h1[^{]*\{[^}]*font-style:\s*italic'
  - '<h1\b[^>]*class(Name)?=["''][^"'']*\bitalic\b'
  - '<h1\b[^>]*>\s*<(em|i)>'
sources: impeccable italic-serif-display rule · hallmark gate 65 (the named look)
---
**Tell:** A huge italic serif headline (Playfair or Instrument Serif in italics) became the "tasteful" generated hero; italics at display size read as a costume, not a voice.
**Fix:** Set the display roman. Keep italics for what italics are for: titles of works, a term being defined, a short stress inside running text.

### Slop
```html
<style>
  h1 { font-family: "Playfair Display", Georgia, serif; font-style: italic; font-size: 64px; line-height: 1; margin: 0; }
</style>
<h1>Where ideas come to life</h1>
```

### Also catches
```text
<h1 class="font-serif italic text-7xl">Where ideas come to life</h1>
<h1><em>Crafted with intention</em></h1>
```

### Fix
```html
<style>
  h1 { font-family: Georgia, serif; font-size: 56px; line-height: 1.05; margin: 0; }
  p { font: 18px/1.5 Georgia, serif; } cite { font-style: italic; }
</style>
<h1>A bindery for short-run books</h1>
<p>Last month we sewed 300 copies of <cite>Tide Tables</cite> for the harbour museum.</p>
```
