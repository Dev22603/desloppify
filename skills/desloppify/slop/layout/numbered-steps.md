---
id: numbered-steps
name: 01 / 02 / 03 numbered steps
category: layout
severity: warn
detect:
  - '>\s*0[1-9]\.?\s*<'
  - '\b(step|num|number|index):\s*["'']0[1-9]["'']'
  - '>\s*step\s+0?[1-9]\s*<'
min: 3
sources: impeccable craft-floor and numbered-section-labels · design-taste-frontend copy-lint (step numbers) · hallmark gate 66
---
**Tell:** A "How it works" section of three cards labelled 01, 02, 03 (Sign up, Connect, Grow). The numbers add order to things that have none, and the three steps are invented to fill the slot.
**Fix:** If the order is real, use an ordered list of plain sentences. If it is not, delete the section and show the product doing the thing.

### Slop
```html
<style> .s { display: inline-block; width: 150px; font: 15px system-ui; vertical-align: top; } .n { font: 800 32px system-ui; color: #a5b4fc; } </style>
<div class="s"><div class="n">01</div>Sign up</div>
<div class="s"><div class="n">02</div>Connect your tools</div>
<div class="s"><div class="n">03</div>Watch it grow</div>
```

### Also catches
```text
const steps = [{ step: "01", title: "Sign up" }];
<span>Step 1</span>
```

### Fix
```html
<style> ol { font: 16px/1.6 system-ui; max-width: 560px; padding-left: 20px; } </style>
<ol>
  <li>Add the GitHub app to one repository.</li>
  <li>Merge a pull request; the draft note appears in Slack within a minute.</li>
</ol>
```
