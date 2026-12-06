---
id: accent-word-in-headline
name: One coloured or italic word in the headline
category: type
severity: warn
detect:
  - '<h[1-3]\b[^>]*>[^<]*<(span|em|mark|i|strong)\b[^>]*(class(Name)?=["''][^"'']*(gradient|accent|primary|highlight|brand|text-(purple|violet|indigo|blue|sky|cyan|pink|fuchsia|emerald|orange|amber|primary)(-\d{3})?)|style=["''][^"'']*color)'
  - '<h[1-3]\b[^>]*>[^<]*\S[^<]*<(em|i)>[^<]+</(em|i)>'
sources: hallmark Floor 3, gate 38i · impeccable italic-serif-display
---
**Tell:** "Ship faster with <span class=accent>AI agents</span>": one word picked out in the accent colour, a gradient, or a lone italic. It is how a model makes a headline look designed without designing it.
**Fix:** Set the whole headline one way. If one idea needs stress, give it its own line or a second line at a second size.

### Slop
```html
<style>
  h1 { font: 800 40px/1.1 system-ui; } .accent { color: #7c3aed; }
  h2 { font: 400 30px/1.2 Georgia, serif; }
</style>
<h1>Ship faster with <span class="accent">AI agents</span></h1>
<h2>Design that feels <em>effortless</em></h2>
```

### Fix
```html
<style>
  h1 { font: 700 40px/1.1 system-ui; margin: 0; }
  h1 + p { font: 400 22px/1.3 system-ui; color: #55524a; margin: 6px 0 0; }
</style>
<h1>Agents that close your stale tickets</h1>
<p>They read the thread, test the fix, and ask before merging.</p>
```
