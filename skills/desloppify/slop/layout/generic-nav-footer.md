---
id: generic-nav-footer
name: Generic nav and four-column footer
category: layout
severity: judge
sources: hallmark gate 42 · design-taste-frontend sections-library (vague nav labels)
---
**Tell:** Nav: logo, "Product, Solutions, Resources, Pricing", a ghost "Log in" and a filled "Get started". Footer: four columns of links that mostly go nowhere, a newsletter box and "© 2024 Company. All rights reserved." It is the same on every generated site.
**Fix:** Nav labels name real pages the visitor wants (Menu, Book, Docs, Pricing). The footer holds what is true and useful: address and hours, the legal pages that exist, one way to reach a person.

### Slop
```html
<style> nav, footer { font: 14px system-ui; display: flex; gap: 18px; padding: 10px 0; } </style>
<nav><b>Logo</b><a>Product</a><a>Solutions</a><a>Resources</a><a>Pricing</a><a>Log in</a><a>Get started</a></nav>
<footer><div>Company<br>About<br>Careers<br>Press</div><div>Product<br>Features<br>Integrations</div><div>Resources<br>Blog<br>Guides</div><div>Legal<br>Privacy<br>Terms</div></footer>
```

### Fix
```html
<style> nav, footer { font: 14px system-ui; display: flex; gap: 18px; padding: 10px 0; flex-wrap: wrap; } </style>
<nav><b>Fernhill Bakery</b><a href="#menu">This week's bread</a><a href="#cakes">Cakes to order</a><a href="#visit">Visit</a></nav>
<footer><span>Hart Street, Leith. Tuesday to Sunday, 7 to 3.</span><a href="mailto:hello@fernhill.example">hello@fernhill.example</a><a href="#">Privacy</a></footer>
```
