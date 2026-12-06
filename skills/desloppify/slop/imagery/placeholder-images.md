---
id: placeholder-images
name: Placeholder image services
category: imagery
severity: fail
detect:
  - '\b(picsum\.photos|placehold\.(co|it)|via\.placeholder\.com|placeholder\.com|dummyimage\.com|placekitten\.com|loremflickr\.com|fakeimg\.pl|source\.unsplash\.com|placeimg\.com|lorempixel\.com)'
sources: hallmark gate 47c · design-taste-frontend checklist (no placeholder) · impeccable broken-image
---
**Tell:** `picsum.photos/800/600` or `source.unsplash.com/random` in shipped markup: random stock that has nothing to do with the business, or a grey box with "800 x 600" in it.
**Fix:** The client's own photographs or real product screenshots. While they are missing, use a clearly marked slot with fixed dimensions and alt text, listed in the hand-back as material to supply. (Hotlinked `images.unsplash.com` photos are licensed but still stock: say so in the report.)

### Slop
```html
<img src="https://picsum.photos/800/600" alt="image">
<img src="https://via.placeholder.com/400x300" alt="">
```

### Fix
```html
<style> img { width: 100%; max-width: 400px; aspect-ratio: 4 / 3; display: block; background: #e7e3da; } </style>
<!-- slot: client supplies a photo of the shop counter, 1600x1200 -->
<img src="/photos/counter.jpg" alt="The bread counter at opening, Saturday morning" width="1600" height="1200">
```
