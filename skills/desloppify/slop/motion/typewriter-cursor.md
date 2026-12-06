---
id: typewriter-cursor
name: Typewriter headline with a blinking caret
category: motion
severity: warn
detect:
  - '\b(typewriter|typed\.js|new Typed\(|react-type-animation|TypeAnimation|typewriter-effect|TextGenerateEffect|TypewriterEffect|FlipWords)\b'
  - '@keyframes\s+(blink|caret|cursor-blink|typing|blink-caret)\b'
  - 'class(Name)?=["''][^"'']*\b(typing|typewriter|blinking-cursor|cursor-blink|blink-caret|typing-caret)\b'
sources: impeccable blinking-cursor · design-taste-frontend motion.md (no typing dots or block cursor after a headline)
---
**Tell:** The hero types out "for developers... for designers... for teams" with a blinking block cursor. It delays the one sentence the visitor came to read and mimics a chatbot.
**Fix:** A static headline that says the one thing. If the audiences really differ, give each its own page or section.

### Slop
```html
<style>
  @keyframes blink { 50% { opacity: 0; } }
  .caret { display: inline-block; width: 3px; height: 1em; background: currentColor; animation: blink 1s steps(1) infinite; }
  h1 { font: 700 36px system-ui; }
</style>
<h1>Built for <span class="typewriter">developers</span><span class="caret"></span></h1>
```

### Fix
```html
<style> h1 { font: 700 36px system-ui; margin: 0; } </style>
<h1>Error tracking for Phoenix and Elixir apps</h1>
```
