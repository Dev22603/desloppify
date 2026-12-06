---
id: status-dot
name: Decorative live or status dot
category: components
severity: warn
detect:
  - 'class(Name)?=["''](?=[^"'']*\banimate-(ping|pulse)\b)(?=[^"'']*\brounded-full\b)'
  - 'class(Name)?=["''][^"'']*\b(status[-_]?dot|pulse[-_]?dot|live[-_]?dot|dot[-_]?pulse|online[-_]?dot|live[-_]?indicator)\b'
  - '\b(all systems (operational|normal|go)|now live|live now|available for (new )?(work|projects|hire))\b'
sources: hallmark Floor 10, gate 63 · impeccable pulsing-dot · design-taste-frontend motion.md (lone pulsing dot)
---
**Tell:** A pulsing green dot next to "All systems operational" or "Now live" on a marketing page, with no live data behind it. It fakes liveness.
**Fix:** Delete it, or wire it to the real status page and show the real state. A link labelled "Status" in the footer is enough.

### Slop
```html
<style>
  @keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }
  .status-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #22c55e; animation: ping 1.5s infinite; }
  p { font: 14px system-ui; }
</style>
<p><span class="status-dot"></span> All systems operational</p>
```

### Also catches
```text
<span class="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
```

### Fix
```html
<style> footer { font: 14px system-ui; display: flex; gap: 18px; } </style>
<footer><a href="https://status.example.com">Status</a><a href="#">Docs</a><a href="#">Privacy</a></footer>
```
