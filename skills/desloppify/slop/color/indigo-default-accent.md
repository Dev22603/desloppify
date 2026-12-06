---
id: indigo-default-accent
name: Framework-default indigo or violet accent
category: color
severity: warn
detect:
  - '\b(bg|text|border|ring|fill|stroke|outline|decoration|accent|caret)-(indigo|violet|purple)-[3-7]00\b'
  - '#(6366f1|4f46e5|4338ca|7c3aed|8b5cf6|a855f7|9333ea)\b'
sources: hallmark gate 74 (stock Tailwind palette) · design-taste-frontend system.md (never violet)
---
**Tell:** Indigo-600 buttons and violet links are the Tailwind and shadcn defaults; when the accent is the framework's, the page has made no colour decision of its own.
**Fix:** Derive the accent from the subject (its material, logo, place), declare it once as a token, and replace the framework default; a default is not a brand.

### Slop
```html
<style>
  :root { --primary: #6366f1; }
  a.btn { display: inline-block; padding: 10px 16px; border-radius: 8px; background: var(--primary); color: #fff;
    text-decoration: none; font-family: system-ui; }
</style>
<!-- Tailwind: class="bg-indigo-600 hover:bg-indigo-700 text-white" -->
<a class="btn" href="#">Start free trial</a>
```

### Fix
```html
<style>
  :root { --accent: #2f6b4f; --accent-ink: #f4f1e8; } /* the green of the client's painted shopfront */
  a.btn { display: inline-block; padding: 10px 16px; border-radius: 4px; background: var(--accent);
    color: var(--accent-ink); text-decoration: none; font-family: system-ui; }
</style>
<a class="btn" href="#">Book a table</a>
```
