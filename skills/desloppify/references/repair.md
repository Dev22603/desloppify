# Repair and audit an existing site

This file distils hallmark (redesign), impeccable (polish, distill, quieter, critique, audit),
design-taste-frontend and copywriting into one order of work. The Floor in SKILL.md binds every
step. A repair keeps the product's truth: its content, wiring, behaviour and real brand.

## 1. Inventory

Write down:
- the framework, the entry files, and how the app runs (dev server command, build command,
  static files);
- the brand that is real: a logo, colours or fonts the client chose. These stay. Framework defaults
  do not count: Inter, indigo-600, shadcn's slate, the purple gradient;
- the **wiring to keep**: every `id`, `name`, `href`, `type`, form `action`, event handler,
  `data-testid`, route, and selector a script or test queries. Save the list (grep it out) so it
  can be diffed after;
- legal and consent text: terms, privacy, consent, cookie and licence notices, disclaimers. These
  are never reworded. The copyright line itself stays; an "All rights reserved" suffix is template
  filler and may be dropped.

## 2. Before

1. **Screenshots first:** take them at 1440x900 and 390x844, save them as the before set, and look at
   them before any findings colour your eye.
2. **Scan:** `node <skill>/scripts/scan.mjs <source folders> --json > scan-before.json`. Write it to a
   file in a temp folder; do not read it yet.
3. **Sibling checkers:** run the installed ones, as listed in SKILL.md, also to files.
4. **Four-line read,** from the screenshots:
   - what the page is for;
   - what works and stays;
   - what looks generated;
   - what is broken.

## 3. Depth

Ask once if the user did not say. Default to **polish**. Never blend depths.

- **polish:** remove the tells only. Swap tokens, delete decoration, fix copy and states. Never
  restructure. If the concept itself is the problem (a template rhythm, a mood hero with no
  product), say so and recommend a full repair; do not sneak one in.
- **restyle:** keep the layout and change the system: tokens, type, colour, surfaces, motion.
- **full:** keep the content and wiring and change the composition. Run build.md steps 3 to 5 on
  the existing material, then come back here for step 6.

**Emptied sections, at every depth.** The Floor removes invented proof and claims with no fact
behind them, which can empty a section (a stats strip, a testimonial, three feature cards with
nothing true to say). Delete a section left with no real content, even in polish. If anything
links to its `id`, move the `id` to the nearest remaining section. List each deleted section in
the report with what would bring it back.

## 4. Fix, in this order

1. **FAIL findings.** Each pattern file's Fix says what replaces the tell.
2. **Copy,** following [copy.md](copy.md).
   - Fix it from facts already on the page or in the project, or cut the claim.
   - Log every changed line as before and after.
   - An eyebrow is not just deleted: when it carried the section's name, fold that into a heading
     that names what the section holds ("Plans and prices", "What it automates"). A bare category
     word ("Features", "Why us") is a label, not a heading, and fails the swap test.
3. **WARN findings:** fix each, or keep it with a reason.
4. **Judge patterns,** checked against the screenshots. In polish and restyle, structural
   findings (template rhythm, centred everything, generic nav and footer, hero without the
   product) are **reported with a one-line suggestion, not rebuilt.**
5. **Missing states and craft:** focus-visible, hover and active, empty and error states, reduced
   motion, tabular figures, `::selection`.

**Guardrails while fixing** (impeccable distill and quieter):
- Cut down to one primary action, one or two brand colours plus neutrals, and one type family
  with three or four sizes.
- Drop unneeded cards and never nest them.
- "Quieter" must not turn generic. Grey text on white, one sans and a grid of identical cards is
  the failure mode. Replace removed decoration with real material (a screenshot, a photo, a
  specific sentence) or with confident type and spacing.
- Never edit tests to make them pass. Never delete a route, component tree or file without the
  user's approval.

## 5. Replacements for the common tells

| Tell | Replace with |
|---|---|
| Purple or indigo gradient, indigo accent | One anchor hue from the brand or subject as a token; a flat ground |
| Gradient text, accent word | Solid ink; emphasis by size, weight or a line break |
| Pill badges, announcement pill | Plain text in the body face, or nothing; news in the nav or changelog |
| Fake macOS window, div dashboard | A real screenshot in a plain `<figure>`, or a marked slot (below) |
| Sparkles, Zap and Rocket icons, emoji icons | Real logos for real integrations; one inline icon set; or no icon |
| Card grid, floating cards, card in card | A list with dividers, a table, prose, one big picture; still cards |
| Background grid, blur orbs, glass, effect components | A flat or tinted ground; real content where the decoration was |
| Fade-up everywhere, bounce, `transition: all` | Visible content; one entrance; ease-out transforms on interaction only |
| Invented stats, logos, testimonials, avatars | Delete. List what real proof would go there in the report |
| "No credit card required · Cancel anytime" | Delete under CTAs; one plain sentence beside the price if true |
| AI vocabulary, stock phrases, "not X, it's Y" | The fact the line was standing in for; or cut |

**A marked slot** is where real material will go. In the code it is a comment at that spot
(`<!-- slot: screenshot of the invoice list, 1600x1000 -->`), and in the report it is a line under
"Needed from you". On the live page, show nothing there. If the layout truly needs the space, use a
plain tinted box with fixed dimensions and no text: never "Image here", never a placeholder service.

## 6. After

1. **Re-scan** the same folders. There must be 0 FAIL.
2. **Screenshots:** take the after set at the same sizes and compare it with the before set side by
   side. Check every judge pattern.
3. **Wiring diff:** grep the kept ids, names, hrefs, handlers and test ids again and compare them
   with the inventory. Anything lost is restored.
4. **Project checks:** run the project's own typecheck, lint, build and tests. Report failures with
   their output.
5. **Fresh eyes:** if a subagent tool exists, ask a reviewer with the after screenshots: "What here
   still reads as machine-made?" Fix what it finds within the chosen depth. Findings beyond it (an
   alignment or composition change during polish or restyle) go into the report as structural
   suggestions.
6. **Report** in the SKILL.md format, with counts first. For example: `Scanned 14 files, fixed 23
   findings (9 FAIL, 14 WARN), 2 WARN kept, 3 structural findings reported, 0 FAIL remaining.`

## Audit (no edits)

Run steps 1 to 3 (inventory, scan and screenshots, the four-line read), then report:
1. The four-line read.
2. Findings grouped by severity, each as `file:line  id  what it is  ->  the fix`, in the terse
   style of web-design-guidelines.
3. Judge findings from the screenshots.
4. A recommended depth (polish, restyle or full) with one sentence of why.
5. The material the client would need to supply.

End by offering to run the repair at the recommended depth.
