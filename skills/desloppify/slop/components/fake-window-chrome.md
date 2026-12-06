---
id: fake-window-chrome
name: Fake macOS or browser window chrome
category: components
severity: fail
detect:
  - '#(ff5f56|ff5f57|ff605c|fe5f57|ffbd2e|febc2e|ffbd44|ffc130|27c93f|28c840|28ca41|29c940|00ca4e)\b'
  - '\b(traffic[-_]?lights?|(mac|macos|osx)[-_]?(bar|dots|window|chrome|header|buttons)|window[-_]?(dots|chrome)|browser[-_]?(bar|chrome|frame|mockup|window|dots|header)|url[-_]?bar|fake[-_]?(browser|window)|terminal[-_]?(dots|header)|dot[-_]?(red|yellow|green))\b'
  - 'class(Name)?=["''](?=[^"'']*\brounded-full\b)(?=[^"'']*\b(h|w|size)-(2|2\.5|3)\b)(?=[^"'']*\bbg-(red|yellow|amber)-(300|400|500)\b)'
sources: reel sign 3 · hallmark Floor 11, gate 47a · design-taste-frontend cards.md (device frames)
---
**Tell:** Three red, yellow and green dots on a grey bar, sometimes with a fake URL pill, wrapped around a screenshot or a div-built "app". Almost every vibe-coded landing page has one; it says "imagine this is software".
**Fix:** Show a real screenshot of the real product in a plain `<figure>` (no chrome), with its true dimensions and alt text. If there is no product yet, show nothing rather than a costume.

### Slop
```html
<style>
  .window { border-radius: 12px; overflow: hidden; border: 1px solid #ddd; font-family: system-ui; max-width: 420px; }
  .window-bar { display: flex; gap: 6px; padding: 10px; background: #f1f1f1; }
  .window-bar span { width: 12px; height: 12px; border-radius: 50%; }
  .r { background: #ff5f57; } .y { background: #febc2e; } .g { background: #28c840; }
  .body { padding: 24px; height: 120px; background: #fafafa; }
</style>
<!-- Tailwind: <span class="h-3 w-3 rounded-full bg-red-400"></span> -->
<div class="window"><div class="window-bar"><span class="r"></span><span class="y"></span><span class="g"></span></div>
<div class="body">Dashboard</div></div>
```

### Also catches
```text
<div class="traffic-lights"><span></span><span></span><span></span></div>
<div class="browser-bar"><span class="url-bar">app.example.com</span></div>
```

### Fix
```html
<style>
  figure { margin: 0; max-width: 420px; }
  img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; border: 1px solid #d6d2c8; border-radius: 4px; background: #ebe7de; }
</style>
<figure>
  <img src="/screens/invoice-list.png" alt="The invoice list, with two overdue invoices flagged" width="1280" height="800">
</figure>
```
