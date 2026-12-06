---
id: glow-shadow
name: Neon glow shadows
category: color
severity: warn
detect:
  - 'box-shadow:[^;]*\b0(px)?\s+0(px)?\s+(1[6-9]|[2-9]\d|\d{3,})px'
  - 'text-shadow:[^;]*\b0(px)?\s+0(px)?\s+\d{2,}px'
  - '\bshadow-(purple|violet|indigo|fuchsia|pink|cyan|sky|blue|emerald|teal|lime)-\d{3}\b'
  - 'drop-shadow-\[0_0_'
sources: hallmark gate 29 · impeccable dark-glow and craft-floor
---
**Tell:** Coloured shadows with no offset (`0 0 40px` cyan or violet) make buttons and cards "glow". Real light casts a shadow downward; glow is a dark-template reflex.
**Fix:** A neutral shadow with a small vertical offset, or no shadow; express depth with a lighter surface.

### Slop
```html
<style>
  body { background: #0a0a0f; padding: 40px; font-family: system-ui; }
  .btn { padding: 12px 20px; border-radius: 10px; border: 0; color: #fff; background: #0ea5e9;
    box-shadow: 0 0 40px rgba(56, 189, 248, .7); }
</style>
<button class="btn">Join the waitlist</button>
```

### Fix
```html
<style>
  body { background: #f5f3ee; padding: 40px; font-family: system-ui; }
  .btn { padding: 12px 20px; border-radius: 6px; border: 0; color: #fff; background: #0b6e8a;
    box-shadow: 0 1px 2px rgb(20 20 20 / .18); }
</style>
<button class="btn">Reserve a seat</button>
```
