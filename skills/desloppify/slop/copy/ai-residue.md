---
id: ai-residue
name: Leftover placeholders and chatbot residue
category: copy
severity: fail
detect:
  - '\blorem ipsum\b'
  - '\bdolor sit amet\b'
  - '\[(company|product|brand|your|business) ?name\]'
  - '\[insert [a-z ]+\]'
  - '\b(certainly!|i hope this helps|as an ai( language model)?|great question!)'
  - '\bhere.s (a|an|the) (revised|updated|improved) version\b'
  - '\byour (company|brand|product) name( here)?\b'
  - '\byourcompany\.com\b'
  - '>\s*\*\*[^*<]+\*\*'
  - '>\s*#{1,3} [a-z]'
files: html,htm,jsx,tsx,vue,svelte,astro
sources: design-taste-frontend copy-lint residue · hallmark gate 19 · impeccable broken-image and placeholder checks
---
**Tell:** Lorem ipsum, "[Company Name]", "Your Company Name", "yourcompany.com", "Certainly! Here's the updated version", or `**bold**` markdown printed raw inside HTML. Shipped residue shows nobody read the page.
**Fix:** Replace with the real text. Where the text is genuinely unknown, mark the slot for the client in the hand-back report, never on the live page.

### Slop
```html
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
<footer>© 2026 [Company Name]. Contact us at hello@yourcompany.com</footer>
<p>**Fast delivery** on every order.</p>
```

### Also catches
```text
<p>[Insert testimonial here]</p>
<p>Certainly! Here is the updated hero section.</p>
<!-- Here's the revised version of the pricing section -->
<span>Your Company Name</span>
<p>## Our mission</p>
```

### Fix
```html
<p>Bread from 7am, cakes to order with two days' notice.</p>
<footer>© 2026 Fernhill Bakery. <a href="mailto:hello@fernhill.example">hello@fernhill.example</a></footer>
<p><strong>Next-morning delivery</strong> inside the ring road.</p>
```
