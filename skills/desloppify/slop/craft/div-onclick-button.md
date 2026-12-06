---
id: div-onclick-button
name: Clickable div instead of a button or link
category: craft
severity: warn
detect:
  - '<(div|span|li|img|section|article|p)\b[^>]*\bon[cC]lick\s*='
files: html,htm,jsx,tsx,vue,svelte,astro
sources: web-design-guidelines (div onClick) · design-taste-frontend checklist (every control named)
---
**Tell:** `<div onClick>` cards and fake buttons. They cannot be reached with Tab, say nothing to a screen reader, and do not respond to Enter or Space.
**Fix:** Use `<button type="button">` for actions and `<a href>` for navigation; style them however you like.

### Slop
```html
<div class="btn" onclick="openSignup()">Sign up</div>
```

### Fix
```html
<button type="button" onclick="openSignup()">Create an account</button>
```
