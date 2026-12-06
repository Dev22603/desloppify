---
id: template-section-rhythm
name: The default landing-page section order
category: layout
severity: judge
sources: hallmark gates 8, 9, 85 and anatomy.md · design-taste-frontend copy-voice (section template) · impeccable new-work
---
**Tell:** Hero, logo strip, three feature cards, 01-02-03 steps, three testimonials, three pricing tiers, FAQ accordion, gradient CTA band, four-column footer. Every section opens with eyebrow, heading, lede. The order comes from the template, not from the business.
**Fix:** Build the page from what real sites in this category show (a restaurant: the menu, the room, booking; a dev tool: the product working, the docs, the price). Section count and length follow the real material; an empty section is deleted, not filled.

### Slop
```html
<style> li { font: 14px/1.8 system-ui; } </style>
<ol>
  <li>Hero: pill, gradient headline, two buttons</li><li>Trusted by: grey logos</li><li>Features: 6 icon cards</li>
  <li>How it works: 01 02 03</li><li>Testimonials: 3 cards</li><li>Pricing: 3 tiers</li><li>FAQ</li><li>CTA band</li><li>Footer: 4 columns</li>
</ol>
```

### Fix
```html
<style> li { font: 14px/1.8 system-ui; } </style>
<!-- a neighbourhood bakery -->
<ol>
  <li>Hero: a photograph of this morning's counter, the address, today's hours, "Order a cake"</li>
  <li>This week's bread, with prices</li><li>Cakes to order, with lead times</li><li>The room and the street</li><li>Visit: map link, hours, phone</li>
</ol>
```
