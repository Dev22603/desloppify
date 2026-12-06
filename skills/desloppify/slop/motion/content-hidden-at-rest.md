---
id: content-hidden-at-rest
name: Content hidden until a script reveals it
category: motion
severity: warn
detect:
  - '^(?!.*(\.js|\.has-js|\[data-js\]|\.motion-ok)\s)[^{]*\.(reveal|fade-in|fade-up|animate-on-scroll|scroll-reveal|js-reveal|hidden-until-visible)\b[^{]*\{[^}]*opacity:\s*0\b'
  - '\[data-aos\][^{]*\{[^}]*opacity:\s*0'
  - 'initial=\{\{\s*opacity:\s*0'
sources: impeccable content-hidden-at-rest · hallmark Floor 7, gate 62
---
**Tell:** Sections start at `opacity: 0` and only a scroll script makes them visible. With JavaScript slow, blocked or failing, or for crawlers and screenshot tools, the page is blank below the hero.
**Fix:** Content is visible by default. Scope any entrance under a class the script adds first (`.js .reveal { opacity: 0 }`), or animate from a visible state.

### Slop
```html
<style>
  .reveal { opacity: 0; transform: translateY(24px); transition: opacity .6s, transform .6s; }
  .reveal.is-visible { opacity: 1; transform: none; }
</style>
<!-- framer-motion: <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}> -->
<section class="reveal"><h2>Pricing</h2></section>
```

### Also catches
```text
[data-aos] { opacity: 0; }
```

### Fix
```html
<style>
  /* the script adds .js to <html> before first paint; without it everything stays visible */
  .js .reveal { opacity: 0; transform: translateY(12px); transition: opacity .4s, transform .4s; }
  .js .reveal.is-visible { opacity: 1; transform: none; }
</style>
<section class="reveal"><h2>Pricing</h2></section>
```
