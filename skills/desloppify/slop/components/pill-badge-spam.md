---
id: pill-badge-spam
name: Pill badges everywhere
category: components
severity: warn
detect:
  - 'class(Name)?=["''](?=[^"'']*\brounded-full\b)(?=[^"'']*\b(px-[1-3](\.5)?|py-0\.5|py-1)\b)(?=[^"'']*\btext-(xs|\[1[0-3]px\])\b)'
  - 'class(Name)?=["''][^"'']*\b(badge|pill|chip|tag-pill)\b'
  - '<Badge\b'
  - 'border-radius:\s*(9999px|999px|100px|50rem)'
min: 4
sources: reel sign 2 · hallmark gate F7 (pills on 5+ selectors) · impeccable hero-eyebrow-chip
---
**Tell:** Small rounded-full chips on the hero, on every card ("AI-powered", "Fast", "Secure"), on the pricing table and in the footer. Pills used to signal status; spread everywhere they signal a template.
**Fix:** Keep pills for real controls (a filter you can toggle) or real status data. Turn descriptive tags into plain text in the body face, or delete them.

### Slop
```html
<style>
  .badge { display: inline-block; padding: 2px 10px; border-radius: 9999px; font: 600 12px system-ui;
    background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; margin: 4px; }
</style>
<!-- Tailwind: <span class="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium">New</span> -->
<span class="badge">New</span>
<h3>Smart scheduling <span class="badge">AI-powered</span></h3>
<span class="badge">Fast</span> <span class="badge">Secure</span>
```

### Also catches
```text
<Badge variant="secondary">New</Badge>
```

### Fix
```html
<style>
  h3 { font: 600 18px/1.3 system-ui; margin: 0 0 4px; } p { font: 15px/1.5 system-ui; color: #55524a; margin: 0; }
</style>
<h3>Smart scheduling</h3>
<p>Finds a slot all four people can make, including time zones, and holds the room.</p>
```
