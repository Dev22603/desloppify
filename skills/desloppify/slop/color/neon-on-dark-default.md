---
id: neon-on-dark-default
name: Dark page with one neon accent, by default
category: color
severity: judge
sources: impeccable new-work (category reflex) · hallmark genre notes · ui-ux-pro-max anti-patterns
---
**Tell:** Near-black page, grey text and one electric accent (cyan, lime, violet) chosen because "tech", not because the product lives in the dark. It is the default look of the generated AI-tool landing page.
**Fix:** Decide dark or light from one sentence about where the reader is (a trader at night: dark; a parent booking swim lessons: light). If dark is right, tint the neutrals and take the accent from the subject, not from neon.

### Slop
```html
<style>
  body { margin: 0; padding: 40px; background: #050505; color: #a1a1aa; font-family: system-ui; }
  h1 { color: #fff; } span { color: #22d3ee; }
</style>
<h1>The <span>AI-native</span> platform</h1>
<p>Build, deploy and scale intelligent apps.</p>
```

### Fix
```html
<style>
  body { margin: 0; padding: 40px; background: #f2efe8; color: #3d3a33; font-family: system-ui; }
  h1 { color: #1c1a16; margin: 0 0 8px; }
</style>
<h1>Swim lessons in Leith, booked in two taps</h1>
<p>Term starts 12 January. Classes of six, ages 4 to 11.</p>
```
