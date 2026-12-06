---
id: emoji-as-icon
name: Emoji used as icons or bullets
category: type
severity: fail
detect:
  - '>\s*(✨|🚀|⚡|🎯|💡|🔥|✅|🛡|📈|📊|🤖|💎|🌟|⭐|🔒|🧠|🎨|📱|💰|🌍|🔧|⚙|🏆|💪|👋|🙌|✔|🎉|📦|🔗|⏱|🧩)'
  - '\b(icon|emoji)["'']?\s*[:=]\s*["''`]\s*(✨|🚀|⚡|🎯|💡|🔥|✅|🛡|📈|📊|🤖|💎|🌟|🔒|🧠|🎨|💰|🌍|🔧|🏆|📦|🧩)'
sources: hallmark Floor 11, gate 30a · impeccable craft-floor · ui-ux-pro-max pro-rules
---
**Tell:** 🚀 ⚡ 🛡️ ✨ standing in for feature icons, or opening headings and list items. They render differently on every OS and signal that nobody chose an icon.
**Fix:** One icon set at one stroke weight, inline SVG with `aria-hidden="true"`, or no icon at all; text bullets stay plain list markers.

### Slop
```html
<style> .f { font: 16px/1.4 system-ui; margin: 10px 0; } .icon { font-size: 28px; } </style>
<div class="f"><div class="icon">🚀</div><h3>Lightning fast</h3></div>
<div class="f"><div class="icon">🛡️</div><h3>Secure by default</h3></div>
<!-- data: const features = [{ icon: "⚡", title: "Fast" }] -->
```

### Fix
```html
<style> h3 { font: 600 17px/1.3 system-ui; display: flex; gap: 8px; align-items: center; margin: 10px 0; } svg { width: 18px; height: 18px; } </style>
<h3><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 12h16M12 4v16"/></svg>Branch previews on every push</h3>
<h3><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="8"/></svg>Secrets never leave your VPC</h3>
```
