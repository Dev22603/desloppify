# Build: a new page, site or app UI with no slop

This file distils the build flows of hallmark, impeccable (new-work), frontend-design and
design-taste-frontend into one order of work. The Floor in SKILL.md binds every step.

## 1. Pre-flight: read before asking

Look for:
- `DESIGN.md`, `PRODUCT.md` or a brand spec. A locked design system overrides every default here.
- The project's stack: `package.json`, the framework, Tailwind config, existing `:root` tokens,
  font links, motion libraries.
- Real material already in the repo: logos, photos, screenshots, copy, prices, an address.
- A running product you can screenshot: a URL, a dev server, an app that starts with one command.
  Its real screens are the best picture the page can have.

In an existing project, build in its stack and its token names. Name the files you will touch
before writing.

## 2. Ask once

Send one message, even for a five-word prompt, unless the prompt already answers it or no one can
answer (a batch run):

> Before I build, four things.
> 1. **Material**, the one that matters most. What can the page show? Screenshots or the app itself
>    (point me at its URL or folder and I will capture it), your photos, real numbers (customers,
>    prices, uptime), a quote with the name of who said it, logos you may use. I will never invent a
>    number, a quote or a logo. Pictures you do not have become marked slots.
> 2. **Audience**: who uses this and what do they care about?
> 3. **The one action** the page should drive.
> 4. **Tone**: pick an extreme (editorial, brutalist, soft, utilitarian, luxury, playful, technical,
>    austere). "Clean and modern" is not a tone.
>
> Or say **go ahead** and I will infer them and tell you what I picked.

Skipped answers are inferred and stated in one line at the top of the reply. Facts are never
inferred: a number, quote or logo not given is absent.

## 3. Mode: what success looks like on this surface

- **Persuade** (landing, marketing, pricing): the visitor decides and acts. Use full commitment
  and a point of view.
- **Operate** (dashboard, admin, settings, tool): the visitor completes a task. Ambition shows as
  precision and restraint; familiar patterns earn their place; no hero.
- **Read** (docs, articles, changelog): structure for comprehension first.
- **Experience** (portfolio, gallery, showcase): the work leads from the first viewport.

A tool's landing page is still Persuade. A dashboard is never a landing page.

## 4. Direction: decide, do not default

1. **Rule out the defaults.** Name the category's default look (an AI tool: dark, neon, gradient,
   glass; a bakery: cream, serif, terracotta) and its predictable opposite, and use neither.
2. **Choose the colour strategy before any colour.**
   - **Restrained:** neutrals plus one accent under 5% of the screen.
   - **Committed:** one hue owns 30 to 60%.
   - **Full palette.**
   - **Drenched:** one colour everywhere.
   
   Choose dark or light from one sentence about where the reader is.
3. **Pick from the subject's world.**
   - **Anchor hue:** from its material, logo, place or era. Never violet by default.
   - **Faces:** a display face off the reflex list plus a body face, two families at most.
   - **Shape and surface:** one radius scale and one surface style.
4. **Write a direction contract**, three lines:
   - **Thesis:** what the page argues.
   - **First viewport:** what it shows.
   - **Signature:** the one thing a visitor will remember, which must be the client's strongest real
     thing shown at its best, not an effect.
5. **Run the mirror test.** Would a neighbouring prompt in the same category get this exact page? If
   yes, change one decision and say which.

## 5. Shape: from the category's anatomy, not the SaaS template

Start from what real sites in this category show and where they put the action:
- **A restaurant:** the menu, the room, booking.
- **A dev tool:** the product working, the docs, the price.
- **A clinic:** the people, what they treat, how to book.

Never fall back on hero, logos, three features, 01-02-03, testimonials, three tiers, FAQ, CTA band
(see `slop/layout/template-section-rhythm.md`).

- **One idea per section.** Section count and length follow the real material. Four real features
  are four items; zero testimonials is a normal page; an empty section is deleted.
- **Hero:** a headline of about seven words or fewer, one sentence of about twelve, and one or two
  actions, visible at 1280x800. It names what is sold and for whom (or where), with one hard fact.
- **Word count:** about 80 words a screen. Fullness comes from scale and pictures, not more words.
- **Show, do not describe:**
  - real screenshots of the real product (capture them when it runs);
  - the client's photos;
  - otherwise marked slots that the client's files replace (defined in repair.md, "A marked slot").
  
  Never a fake window, a div dashboard, a stock illustration pack or a random placeholder service.
- **Page invariants:**
  - one primary button style;
  - one container width;
  - one radius per nesting level;
  - text on a shared left edge;
  - no more centred heading groups than left-aligned ones.

## 6. Copy first

Write all the copy before the layout, following [copy.md](copy.md). Make a fact sheet first: what
is sold, to whom, where, the price, every number and proof the client gave, and what is absent.
Every heading and button comes from that sheet.

## 7. Build

1. Run `node <skill>/scripts/scan.mjs --list` and read it once. Those are the things you will not
   write.
2. Declare the tokens: colours, fonts, the spacing and type scale, radius and motion durations.
3. Build the hero first. Scan it and screenshot it before building further.
4. Build the sections, then the footer (real information only).
5. Give every control its states: hover, active, `:focus-visible`, disabled, loading, error and
   empty where they apply.
6. Motion is spent once (the hero entrance or one moment that explains something), plus quick
   interaction feedback. Everything has a reduced-motion state; content is visible without JS.
7. A form that posts nowhere yet says so; never show a fake success message.

## 8. Sweep

1. **Scan:** run `node <skill>/scripts/scan.mjs <src or page>` until there are 0 FAIL. Fix every
   WARN, or keep it with a reason.
2. **Sibling checkers:** run the installed ones, as listed in SKILL.md.
3. **Screenshots:** take them at 1440x900 and 390x844 (and 768 for a full site). Check the judge
   patterns against them (`--list` marks them `judge`): centred everything, the template rhythm, card
   in card, the cream-serif look, the div dashboard, second-generation copy tells.
4. **Fresh eyes:** if a subagent tool exists, give a reviewer the screenshots and the copy and ask:
   "Which three things here look machine-made, and which three lines would fit any website?" Fix
   what it finds.
5. **Report** in the SKILL.md format, ending with the material ask: every slot, its size and what
   belongs there, then the one piece of material that would most improve the page.

Verification is budgeted: one batched inspection, one fix batch, one confirming round.
