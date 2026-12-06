---
id: transition-all
name: transition: all
category: motion
severity: fail
detect:
  - 'transition:\s*all\b'
  - '\btransition-all\b'
  - 'transition-property:\s*all\b'
sources: hallmark Floor 2, gate 10a · web-design-guidelines (never transition: all)
---
**Tell:** `transition: all .3s ease` on buttons and cards. It animates layout, colour and anything else that changes, causes jank, and is the first thing a generated stylesheet writes.
**Fix:** Name the properties: usually `transform`, `opacity`, `background-color`, `color`, `box-shadow`. Animate only `transform` and `opacity` for movement.

### Slop
```html
<style>
  .btn { padding: 10px 16px; background: #222; color: #fff; border: 0; border-radius: 6px; transition: all .3s ease; }
  .btn:hover { transform: translateY(-2px); }
</style>
<button class="btn">Save</button>
```

### Also catches
```text
<button class="transition-all duration-300">Save</button>
.card { transition-property: all; }
```

### Fix
```html
<style>
  .btn { padding: 10px 16px; background: #222; color: #fff; border: 0; border-radius: 6px;
    transition: transform .15s ease-out, background-color .15s ease-out; }
  .btn:hover { background: #3a3a3a; } .btn:active { transform: translateY(1px); }
</style>
<button class="btn">Save draft</button>
```
