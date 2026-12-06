---
id: bounce-easing
name: Bounce and elastic easing
category: motion
severity: fail
detect:
  - 'cubic-bezier\(\s*[\d.]+\s*,\s*-[\d.]+'
  - 'cubic-bezier\(\s*[\d.]+\s*,\s*-?[\d.]+\s*,\s*[\d.]+\s*,\s*1\.(0[6-9]|[1-9])'
  - '\banimate-bounce\b'
  - '\b(easeOutBack|easeInOutBack|easeOutElastic|easeInOutElastic|easeOutBounce|back\.out|elastic\.out|bounce\.out)\b'
sources: impeccable bounce-easing · hallmark gate 12 · design-taste-frontend motion.md (no overshoot)
---
**Tell:** Buttons and modals that overshoot and wobble (`cubic-bezier(.68,-.55,.265,1.55)`), and a bouncing arrow under the hero. It feels toy-like and dated.
**Fix:** Ease-out curves without overshoot, for example `cubic-bezier(.22, 1, .36, 1)`, short durations (120 to 250 ms), and no looping bounce.

### Slop
```html
<style>
  .modal { transition: transform .5s cubic-bezier(.68, -.55, .265, 1.55); }
  .arrow { display: inline-block; font: 24px system-ui; }
</style>
<!-- Tailwind: <span class="animate-bounce">↓</span> -->
<div class="modal">Saved!</div><span class="arrow">↓</span>
```

### Also catches
```text
gsap.to(".card", { y: 0, ease: "back.out(1.7)" });
```

### Fix
```html
<style>
  .toast { transition: transform .2s cubic-bezier(.22, 1, .36, 1), opacity .2s ease-out; font: 15px system-ui; }
</style>
<div class="toast" role="status">Draft saved</div>
```
