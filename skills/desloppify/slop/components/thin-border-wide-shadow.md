---
id: thin-border-wide-shadow
name: Hairline border plus a wide soft shadow
category: components
severity: warn
detect:
  - 'class(Name)?=["''](?=[^"'']*\bborder\b)(?=[^"'']*\bshadow-(lg|xl|2xl)\b)'
  - '^(?=.*border:\s*1px)(?=.*box-shadow:\s*0\s+\d+px\s+(2\d|[3-9]\d)px)'
min: 3
sources: impeccable gpt-thin-border-wide-shadow · hallmark gate F24
---
**Tell:** Every card wears both a 1px grey border and a large blurred drop shadow. Two depth cues on one surface is indecision, and on a row of cards it becomes the template's signature.
**Fix:** Commit to one: an edge (hairline border, flat) or an elevation (a short, offset shadow, no border).

### Slop
```html
<style> .c { border: 1px solid #e5e7eb; box-shadow: 0 20px 40px rgba(0,0,0,.08); border-radius: 16px; padding: 16px; margin: 10px; font: 14px system-ui; } </style>
<!-- Tailwind: class="border border-gray-200 shadow-xl rounded-2xl p-6" -->
<div class="c">Plan A</div>
<div class="c">Plan B</div>
<div class="c" style="border: 1px solid #eee; box-shadow: 0 24px 48px rgba(0,0,0,.1)">Plan C</div>
```

### Fix
```html
<style> .c { border: 1px solid #dcd8cd; border-radius: 6px; padding: 16px; margin: 10px; font: 14px system-ui; } </style>
<div class="c">Solo: one seat</div>
<div class="c">Studio: up to eight seats</div>
```
