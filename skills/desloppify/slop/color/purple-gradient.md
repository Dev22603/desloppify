---
id: purple-gradient
name: Purple-to-blue (or pink) gradient
category: color
severity: fail
detect:
  - '(linear|radial|conic)-gradient\(.*(purple|violet|indigo|fuchsia|magenta|#(667eea|764ba2|6366f1|4f46e5|7c3aed|8b5cf6|a855f7|9333ea|a78bfa|c084fc|d946ef|c026d3|818cf8|6d28d9)\b|rgba?\(\s*(139|168|99|124),\s*(92|85|102|58),\s*(246|247|241|237))'
  - '\b(from|via|to)-(purple|violet|indigo|fuchsia)-\d{2,3}\b'
sources: reel sign 1 · hallmark gate 2a · design-taste-frontend Never list · impeccable ai-color-palette · ui-ux-pro-max anti-patterns
---
**Tell:** The violet-to-blue (or purple-to-pink) wash on heroes, buttons and CTA bands is the most recognised mark of a generated page; every model reached for it by default.
**Fix:** Pick one anchor hue that belongs to the subject (never violet by default), use it flat and sparingly, and let the ground be a tinted neutral.

### Slop
```html
<style>
  .hero { padding: 56px 32px; color: #fff; font-family: system-ui, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
  .hero a { display: inline-block; margin-top: 16px; padding: 10px 18px; border-radius: 8px; color: #fff;
    background: linear-gradient(90deg, #8b5cf6, #3b82f6); text-decoration: none; }
</style>
<!-- Tailwind version: class="bg-gradient-to-r from-purple-600 to-blue-500" -->
<section class="hero">
  <h1>Ship faster with AI</h1>
  <a href="#">Get started</a>
</section>
```

### Fix
```html
<style>
  :root { --ground: #f3efe6; --ink: #1f1d19; --accent: #b4441f; }
  .hero { padding: 56px 32px; background: var(--ground); color: var(--ink); font-family: Georgia, serif; }
  .hero a { display: inline-block; margin-top: 16px; padding: 10px 18px; border-radius: 4px;
    background: var(--accent); color: #fff8f2; text-decoration: none; font-family: system-ui, sans-serif; }
</style>
<section class="hero">
  <h1>Release notes written from your merged PRs</h1>
  <a href="#">Connect a repository</a>
</section>
```
