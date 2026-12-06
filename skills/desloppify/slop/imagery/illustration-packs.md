---
id: illustration-packs
name: Stock illustration packs and 3D blobs
category: imagery
severity: warn
detect:
  - '\b(undraw|humaaans|storyset|open-?peeps|blush\.design|drawkit|manypixels|lottiefiles|lottie-player|dotlottie)\b'
  - '\b(3d[-_]?blob|blob[-_]?(shape|svg|bg|background)|isometric[-_]?(illustration|hero|scene)|abstract[-_]?shape)\b'
sources: hallmark imagery.md (packs and stock, gate 80) · impeccable shape-assembled-illustration and organic-clip-path
---
**Tell:** unDraw people pointing at charts, Humaaans, Storyset scenes, Lottie mascots, glossy 3D blobs and isometric servers. They fill the slot where a real picture of the work should be, and the same art is on thousands of sites.
**Fix:** Photograph or screenshot the real thing. If neither exists yet, leave a marked slot and say what belongs there; do not decorate.

### Slop
```html
<img src="/assets/undraw_team_collaboration.svg" alt="Team collaboration">
<lottie-player src="https://assets.lottiefiles.com/rocket.json" loop autoplay></lottie-player>
```

### Also catches
```text
<img src="/hero-3d-blob.png" class="blob-shape" alt="">
```

### Fix
```html
<style> img { width: 100%; max-width: 480px; aspect-ratio: 3 / 2; display: block; background: #e7e3da; } </style>
<img src="/photos/workshop-bench.jpg" alt="Two of the team re-wheeling a cargo bike at the bench" width="1500" height="1000">
```
