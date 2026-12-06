---
id: infinite-marquee
name: Infinite logo or testimonial marquee
category: motion
severity: warn
detect:
  - '@keyframes\s+(marquee|scroll-x|scroll-left|infinite-scroll|ticker|slide-logos|loop-scroll)\b'
  - '\banimate-(marquee|scroll|infinite-scroll|ticker|loop-scroll)\b'
  - '<(Marquee|InfiniteMovingCards|LogoCarousel|LogoMarquee)\b'
  - '<marquee\b'
sources: hallmark gate 18 · impeccable marquee rule · design-taste-frontend motion.md (no logo marquees)
---
**Tell:** A strip of logos or testimonial cards scrolling sideways forever. It hides that there are only six items, cannot be read, never stops, and usually has no pause control.
**Fix:** A static row of the real items, or a single quote. Anything that moves for more than five seconds needs a pause control and a reduced-motion state.

### Slop
```html
<style>
  @keyframes marquee { to { transform: translateX(-50%); } }
  .track { display: flex; gap: 40px; width: max-content; animation: marquee 30s linear infinite; font: 700 18px system-ui; color: #999; }
</style>
<div class="track"><span>Stripe</span><span>Vercel</span><span>Linear</span><span>Notion</span><span>Stripe</span><span>Vercel</span></div>
```

### Also catches
```text
<div class="flex animate-marquee gap-8">{logos}</div>
<Marquee pauseOnHover>{logos}</Marquee>
<marquee>Now shipping worldwide</marquee>
```

### Fix
```html
<style> p { font: 16px/1.5 system-ui; } </style>
<p>Used every day at the Leith and Portobello branches of the city library.</p>
```
