---
id: outline-none
name: Focus outline removed with no replacement
category: craft
severity: fail
detect:
  - 'outline:\s*(none|0)\s*(!important)?\s*[;}]'
  - '\boutline-none\b'
unless: 'focus-visible'
sources: hallmark Floor 6, gate 26a · web-design-guidelines (outline-none without replacement) · impeccable craft-floor
---
**Tell:** `outline: none` or Tailwind `outline-none` on buttons and inputs with no `:focus-visible` style anywhere. Keyboard users lose their place; generated code strips the ring because it "looks cleaner".
**Fix:** Keep or restyle the ring: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`, appearing instantly. Checked per file: if focus styles live in a global stylesheet, mark the line `desloppify-ignore`.

### Slop
```html
<style>
  button, input { outline: none; }
  button { padding: 8px 14px; border: 1px solid #333; background: #fff; }
</style>
<button>Save</button>
```

### Also catches
```text
<input class="outline-none border rounded-md">
```

### Fix
```html
<style>
  button { padding: 8px 14px; border: 1px solid #333; background: #fff; }
  button:focus-visible, input:focus-visible { outline: 2px solid #1f4d7a; outline-offset: 2px; }
</style>
<button>Save draft</button>
```
