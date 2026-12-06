---
id: cursor-glow
name: Custom cursor, cursor glow or spotlight
category: motion
severity: warn
detect:
  - 'cursor:\s*none\b'
  - '\b(cursor[-_]?(glow|follower|dot|trail|blob|ring)|custom[-_]?cursor|spotlight[-_]?(effect|card|hover)|mouse[-_]?(glow|follower|spotlight|light))\b'
  - '--(mouse|cursor|pointer)-(x|y)\b'
sources: hallmark craft.md (never custom cursors or cursor followers) · design-taste-frontend motion.md (no glow at cursor, no magnetic cards)
---
**Tell:** A blurred dot that chases the pointer, or cards that light up where the mouse is. It replaces a perfectly good native cursor and costs a mousemove listener on every frame.
**Fix:** Keep the native cursor. Show interactivity with real hover and focus states on the controls themselves.

### Slop
```html
<style>
  body { cursor: none; }
  .cursor-glow { position: fixed; width: 200px; height: 200px; border-radius: 50%; pointer-events: none;
    background: radial-gradient(circle, rgba(99,102,241,.35), transparent 60%); left: var(--mouse-x); top: var(--mouse-y); }
</style>
<div class="cursor-glow"></div>
```

### Fix
```html
<style>
  a { color: #1f4d7a; text-underline-offset: 3px; font: 16px system-ui; }
  a:hover { text-decoration-thickness: 2px; }
  a:focus-visible { outline: 2px solid #1f4d7a; outline-offset: 2px; }
</style>
<a href="#">Read the changelog</a>
```
