---
id: generic-cta
name: Generic button labels
category: copy
severity: warn
detect:
  - '>\s*(get started( now| today| free| for free)?|learn more|read more|click here|submit|sign up( now| today)?|explore( now| more)?|discover( more)?|start (now|today|for free)|try (it )?(now|free|for free)|see more|find out more|book a demo|request a demo|watch (the )?demo)\s*(→|&rarr;|->)?\s*<'
min: 2
files: html,htm,jsx,tsx,vue,svelte,astro
sources: design-taste-frontend copy.md (buttons as a verb and an object) · copywriting SKILL.md · hallmark gate 19 (stock second button) · web-design-guidelines (specific button labels)
---
**Tell:** "Get Started" beside "Learn More", "Submit" on the form, "Explore" on every card. The labels could be on any site and do not say what happens next.
**Fix:** A verb plus what the visitor gets: "Book a table", "Start a 14-day trial", "Read the setup guide", "Send my question". Keep the same name through the flow (Publish, then Published).

### Slop
```html
<a href="#">Get Started</a> <a href="#">Learn More</a>
<button>Submit</button>
```

### Fix
```html
<a href="#">Book a table</a> <a href="#">See this week's menu</a>
<button>Send my question</button>
```
