---
id: invented-metrics
name: Invented metrics and social proof
category: components
severity: fail
detect:
  - '\b\d{1,3}(,\d{3})*(\.\d+)?\s*[km]?\+(\s|<[^>]+>)*(happy |active |satisfied |paying )?(users|customers|teams|developers|companies|businesses|creators|downloads|clients|members|installs|brands|startups)\b'
  - '\b\d+(\.\d+)?\s*[x×]\s+(faster|more|better|cheaper|quicker|productivity|roi|growth)\b'
  - '\b99\.9+\s*%'
  - '\btrusted by\s+(over\s+|more than\s+)?\d'
  - '\b\d+%\s+(faster|more productive|increase|reduction|less time|fewer|higher conversion|boost)\b'
  - '(\b4\.9\s*(/\s*5|★|stars?)|★★★★★)'
sources: hallmark Floor 8, gate 46a · design-taste-frontend copy-lint (stat strips) · impeccable init (no invented customers or benchmarks)
---
**Tell:** "10,000+ teams, 99.9% uptime, 10x faster, 4.9 stars" in a stat strip under the hero. Generated pages invent these because they look like proof; visitors have learned they are not.
**Fix:** Use only numbers the client gave and can source, with their unit and date. With none, cut the strip; a page with no metrics is normal. If a real number is kept, mark the line `desloppify-ignore: source <where>`.

### Slop
```html
<style> .stats { display: flex; gap: 32px; font: 700 28px system-ui; } small { display: block; font: 400 13px system-ui; color: #777; } </style>
<div class="stats">
  <div>10,000+<small>happy users</small></div>
  <div>99.9%<small>uptime</small></div>
  <div>10x faster<small>than legacy tools</small></div>
</div>
```

### Also catches
```text
<p>Trusted by 2,000+ companies worldwide</p>
<p>Teams ship 40% faster with Flowly</p>
<span>★★★★★ 4.9/5 from 1,200 reviews</span>
```

### Fix
```html
<style> p { font: 16px/1.5 system-ui; max-width: 560px; } </style>
<p>The harbour museum has run its ticket desk on it since March. <a href="#">Read their setup notes</a>.</p>
```
