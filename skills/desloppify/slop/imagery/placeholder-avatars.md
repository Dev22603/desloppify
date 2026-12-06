---
id: placeholder-avatars
name: Generated or random avatars
category: imagery
severity: fail
detect:
  - '\b(i\.pravatar\.cc|pravatar\.cc|randomuser\.me|api\.dicebear\.com|dicebear\.com|ui-avatars\.com|robohash\.org|xsgames\.co/randomusers|thispersondoesnotexist\.com|avatar\.vercel\.sh|avatar\.iran\.liara\.run)'
sources: hallmark gate 46a (F9) · design-taste-frontend Never (invented portraits)
---
**Tell:** Testimonial and team cards with faces from pravatar or randomuser, or DiceBear cartoon heads. They are portraits of nobody attached to quotes from nobody.
**Fix:** Real photos with permission, or no photo: a name, a role and a real quote stand on their own.

### Slop
```html
<img src="https://i.pravatar.cc/80?img=12" alt="Customer">
<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="">
```

### Fix
```html
<style> cite { font: 14px system-ui; font-style: normal; } </style>
<cite>Ines Duarte, owner of Duarte Ceramics (quoted with permission, May 2026)</cite>
```
