---
id: missing-focus-visible
name: No focus style anywhere
category: craft
severity: warn
detect:
  - '<style\b'
  - '^\s*(a|button|\.btn|\.button|input)\b[^{,]*\{'
unless: 'focus-visible|:focus\b|focus:|<link[^>]+href=["''](?!https?:)[^"'']+\.css'
files: html,htm,css,scss
sources: desloppify e2e test (missed by outline-none) · hallmark Floor 6, gate 26a · web-design-guidelines (visible focus)
---
**Tell:** The page styles its links and buttons but never says what focus looks like. The browser default may survive or may be erased by a reset, and generated pages almost never design it. Floor rule 10 asks for an instant, visible `:focus-visible` on every control.
**Fix:** Add one focus style from the tokens and apply it to every control: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`. Checked per file: when the focus styles live in another stylesheet, mark the line `desloppify-ignore` with where they are.

### Slop
```html
<style>
  a { color: #1f4d7a; }
  button { padding: 8px 14px; border: 1px solid #333; background: #fff; }
</style>
<a href="#">Read the guide</a> <button>Save draft</button>
```

### Fix
```html
<style>
  a { color: #1f4d7a; }
  button { padding: 8px 14px; border: 1px solid #333; background: #fff; }
  a:focus-visible, button:focus-visible { outline: 2px solid #1f4d7a; outline-offset: 2px; }
</style>
<a href="#">Read the guide</a> <button>Save draft</button>
```
