---
id: made-with-love
name: '"Made with ❤️" footer sign-off'
category: copy
severity: warn
detect:
  - '\b(made|built|crafted|handcrafted|designed) with (❤|♥|💜|💙|love|care|&lt;3|<3|&hearts;)'
  - '\bmade with .{0,6}(❤|♥).{0,12} (in|by)\b'
files: html,htm,jsx,tsx,vue,svelte,astro,md,mdx
sources: hallmark gate 19 ("made with ♥") · design-taste-frontend copy-lint (footer sign-offs)
---
**Tell:** "Made with ❤️ by the team" or "Crafted with care in San Francisco" in the footer. It fills the space where real company information should be.
**Fix:** Use the footer for facts: the legal name, the address or city, contact, the legal pages that exist.

### Slop
```html
<footer>Made with ❤️ by the Nimbus team</footer>
```

### Fix
```html
<footer>© 2026 Fernhill Bakery Ltd, Hart Street, Leith</footer>
```
