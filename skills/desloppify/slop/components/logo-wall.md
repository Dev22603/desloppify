---
id: logo-wall
name: '"Trusted by" logo wall'
category: components
severity: warn
detect:
  - '\b(trusted|used|loved|chosen|backed|relied on|powering)\s+by\s+(teams|leading|the world|companies|thousands|developers|startups|industry|innovative|top|the best|over|world)'
  - 'class(Name)?=["''][^"'']*\b(logo[-_]?(wall|cloud|strip|grid|row|marquee|carousel|bar)|logos|client[-_]?logos|trusted[-_]?by)\b'
  - '^(?=.*\bgrayscale\b)(?=.*\bopacity-(30|40|50|60|70)\b)'
sources: hallmark gate 46a · design-taste-frontend sections.md (no logo wall of non-customers) · impeccable (no invented customers)
---
**Tell:** "Trusted by teams at" followed by a greyed-out row of famous logos the product has no relationship with, often scrolling. It is the most faked section on generated pages.
**Fix:** Show logos only with written permission from actual customers. One named customer with a real quote beats ten grey logos; none is fine.

### Slop
```html
<style>
  p { font: 600 12px system-ui; color: #888; } .logos { display: flex; gap: 28px; font: 700 18px system-ui; color: #999; filter: grayscale(1); opacity: .6; }
</style>
<p>Trusted by teams at</p>
<div class="logo-row logos"><span>Google</span><span>Stripe</span><span>Netflix</span><span>Airbnb</span></div>
```

### Also catches
```text
<div class="flex gap-12 grayscale opacity-60">{logos}</div>
```

### Fix
```html
<style> blockquote { margin: 0; font: 20px/1.4 Georgia, serif; max-width: 560px; } cite { display: block; margin-top: 8px; font: 14px system-ui; font-style: normal; color: #55524a; } </style>
<blockquote>"We stopped chasing invoices by hand in the first week."
  <cite>Ines Duarte, owner, Duarte Ceramics, Porto</cite></blockquote>
```
