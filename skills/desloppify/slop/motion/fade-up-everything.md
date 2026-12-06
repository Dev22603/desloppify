---
id: fade-up-everything
name: Fade-up-on-scroll on every section
category: motion
severity: warn
detect:
  - '\bwhileInView\b'
  - '\bdata-aos(-\w+)?='
  - '\bAOS\.init\b'
  - '\banimate-(fade-in|fade-up|fade-in-up|slide-up|slide-in-bottom)\b'
  - '\b(fadeInUp|fade-in-up|slideInUp)\b'
  - '\buseInView\b'
min: 4
sources: impeccable craft-floor (same entrance everywhere) · hallmark gate 62 · design-taste-frontend motion.md (no staggered fade-ins on every section)
---
**Tell:** Every heading, card and paragraph slides up and fades in as it scrolls into view. Repeated on every section, the motion carries no meaning, slows reading, and hides content when the script fails.
**Fix:** Content is visible by default. Spend motion once: an entrance on the hero, or one moment that explains something. Interactions (hover, press, open) get quick, purposeful transitions.

### Slop
```jsx
<motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>Features</motion.h2>
<motion.div whileInView={{ opacity: 1 }}>...</motion.div>
<section data-aos="fade-up">...</section>
<section data-aos="fade-up" data-aos-delay="200">...</section>
```

### Also catches
```text
AOS.init({ duration: 800 });
<div class="animate-fade-up">
.hero h1 { animation: fadeInUp .6s both; }
const { ref, inView } = useInView({ triggerOnce: true });
```

### Fix
```jsx
<h2>What it does</h2>
<section>...</section>
{/* one entrance, on the hero only, and only when motion is allowed */}
<header className="hero motion-safe:animate-enter">...</header>
```
