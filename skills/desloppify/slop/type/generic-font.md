---
id: generic-font
name: Reflex typeface (Inter, Poppins and friends)
category: type
severity: warn
detect:
  - 'font-family:\s*[''"]?(Inter|Poppins|Roboto|Open Sans|Montserrat|Space Grotesk|Plus Jakarta Sans|Lato|DM Sans|Outfit|Geist)\b'
  - 'fonts\.googleapis\.com/css2?\?family=(Inter|Poppins|Roboto|Open\+Sans|Montserrat|Space\+Grotesk|Plus\+Jakarta\+Sans|Lato|DM\+Sans|Outfit|Geist)\b'
  - 'import\s*\{\s*(Inter|Poppins|Roboto|Montserrat|Space_Grotesk|Plus_Jakarta_Sans|DM_Sans|Outfit|Geist)\b[^}]*\}\s*from\s*[''"]next/font'
sources: hallmark gate 1 · design-taste-frontend layout-v4 (banned faces) · impeccable overused-font · frontend-design
---
**Tell:** Inter, Poppins, Montserrat, Space Grotesk or Plus Jakarta as the display and body face is the scaffold's default, not a decision; the page reads like every other starter.
**Fix:** Choose a display face from the subject's world (its era, signage, print, material) plus a quiet body face; two families at most, declared once as tokens, and self-hosted where the project allows.

### Slop
```html
<style>
  body { font-family: 'Inter', sans-serif; padding: 32px; }
  h1 { font-family: 'Poppins', sans-serif; font-weight: 800; }
</style>
<!-- next.js: import { Inter } from 'next/font/google' -->
<h1>Modern solutions for modern teams</h1>
<p>Everything in one place.</p>
```

### Also catches
```text
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap" rel="stylesheet">
```

### Fix
```html
<style>
  /* chosen for this client: a 1930s railway-poster grotesque for display, a book serif for text */
  :root { --font-display: "Bahnschrift", "DIN Alternate", system-ui, sans-serif; --font-body: Charter, "Iowan Old Style", Georgia, serif; }
  body { font-family: var(--font-body); padding: 32px; }
  h1 { font-family: var(--font-display); font-weight: 600; letter-spacing: -0.01em; }
</style>
<h1>Night trains from Vienna to the coast</h1>
<p>Sleeper cabins for two, from 89 euros.</p>
```
