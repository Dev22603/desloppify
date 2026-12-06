---
id: placeholder-people
name: Placeholder people and companies
category: components
severity: fail
detect:
  - '\b(john|jane)\s+doe\b'
  - '\bacme(\s+(inc|corp|co|labs))?\b'
  - '\b(sarah (johnson|chen|miller|williams)|michael (chen|scott|brown)|emily (davis|chen|rodriguez|watson)|alex (johnson|rivera|chen|thompson)|david (kim|chen|park|miller)|jessica (lee|park))\b'
  - '\b(techcorp|startupco|startupxyz|innovatech|globaltech|globex|initech|northwind|contoso|hooli|nexus (labs|ai|tech))\b'
sources: hallmark gate 19 (placeholder names) · design-taste-frontend copy-lint (default cast)
---
**Tell:** Testimonials and team cards from "Sarah Johnson, CEO at TechCorp" or "Alex Chen, Acme Inc." These are the names a model invents when it has no material; readers recognise them as fiction.
**Fix:** Use real people with permission, named the way they asked. With none, remove the testimonial or team section; do not invent a cast.

### Slop
```html
<style> blockquote { font: 18px/1.4 system-ui; margin: 0; } cite { font: 14px system-ui; color: #777; } </style>
<blockquote>"This tool changed everything for our team!"<br><cite>Sarah Johnson, CEO at TechCorp</cite></blockquote>
```

### Also catches
```text
<cite>John Doe, Product Manager</cite>
<span>Acme Inc.</span>
```

### Fix
```html
<style> p { font: 16px/1.5 system-ui; max-width: 560px; } </style>
<p>We are taking our first ten customers now. <a href="#">Write to us</a> and we will set it up with you.</p>
```
