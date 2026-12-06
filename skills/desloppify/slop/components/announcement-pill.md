---
id: announcement-pill
name: Announcement pill above the headline
category: components
severity: fail
detect:
  - '(rounded-full|badge|pill|chip|announcement|eyebrow)[^>]*>\s*(<[^>]+>\s*)*[^<]*(✨|🎉|🚀|\bintroducing\b|\bannouncing\b|now in (public |private )?beta|early access|just (launched|shipped|released)|backed by|\bnew:|v\d+\.\d+(\.\d+)? (is )?(out|here|live|released))'
sources: reel sign 2 · hallmark gates 54 and 66 · impeccable hero-eyebrow-chip
---
**Tell:** "✨ Introducing v2.0: AI agents →" in a rounded pill sitting on top of the h1. Every generated hero opens with it, whether or not anything was announced.
**Fix:** Delete it. Real news goes in a changelog or blog link in the nav, or one dated sentence under the hero.

### Slop
```html
<style>
  .pill { display: inline-block; padding: 4px 12px; border-radius: 999px; border: 1px solid #ddd; font: 500 13px system-ui; }
  h1 { font: 800 44px/1.1 system-ui; margin: 12px 0; }
</style>
<a class="pill" href="#">✨ Introducing v2.0: AI agents</a>
<h1>The future of work is here</h1>
```

### Fix
```html
<style>
  nav { font: 15px system-ui; display: flex; gap: 20px; } h1 { font: 700 44px/1.1 system-ui; margin: 20px 0; }
</style>
<nav><a href="#">Docs</a><a href="#">Changelog</a><a href="#">Pricing</a></nav>
<h1>Agents that close stale tickets</h1>
```
