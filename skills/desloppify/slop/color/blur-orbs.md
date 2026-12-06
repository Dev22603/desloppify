---
id: blur-orbs
name: Blurred colour orbs behind the hero
category: color
severity: fail
detect:
  - '\bblur-(2xl|3xl)\b'
  - '\bblur-\[\d{2,3}(px|rem)\]'
  - 'filter:\s*blur\((3\d|[4-9]\d|\d{3,})px\)'
sources: hallmark gate 29 · impeccable radial-halo and radial-spotlight-glow
---
**Tell:** Absolutely positioned circles with a huge blur (aurora blobs, glow orbs) float behind the headline to fake atmosphere when there is nothing real to show.
**Fix:** Remove them. Use a flat or subtly tinted ground and put the real product, a photo, or a strong type layout where the glow was.

### Slop
```html
<style>
  .hero { position: relative; overflow: hidden; padding: 64px 32px; background: #0b0b12; color: #fff; font-family: system-ui; }
  .orb { position: absolute; width: 320px; height: 320px; border-radius: 50%; filter: blur(90px); opacity: .55; }
  .a { background: #f472b6; top: -80px; left: -60px; } .b { background: #38bdf8; bottom: -120px; right: -40px; }
  h1 { position: relative; }
</style>
<!-- Tailwind: <div class="absolute -top-20 h-80 w-80 rounded-full bg-fuchsia-500 blur-3xl opacity-50"></div> -->
<section class="hero"><div class="orb a"></div><div class="orb b"></div><h1>The AI workspace for teams</h1></section>
```

### Also catches
```text
<div class="absolute -z-10 h-72 w-72 rounded-full bg-sky-400 blur-[120px]"></div>
```

### Fix
```html
<style>
  .hero { padding: 64px 32px; background: #161513; color: #efe9dc; font-family: system-ui; }
  h1 { margin: 0 0 8px; } p { color: #b9b2a3; margin: 0; }
</style>
<section class="hero">
  <h1>One inbox for every support channel</h1>
  <p>Email, chat and WhatsApp threads land in the same queue, sorted by customer.</p>
</section>
```
