# desloppify

An agent skill that removes "AI slop" from websites and web apps, and builds new ones that never
have it.

AI-generated sites share a look: purple gradients, pill badges everywhere, fake macOS windows,
Sparkles and Rocket icons, grids of cards, bobbing stat cards, graph-paper backgrounds, "Elevate
your workflow", and "No credit card required · Cancel anytime" under every button. desloppify keeps
a **library** of these patterns, each as a real HTML/CSS/JS example beside its fix. A
zero-dependency **scanner** finds them in your code, and the skill's instructions (distilled from
hallmark, taste-skill, impeccable, Vercel's web interface guidelines and the copywriting skill)
tell the agent how to fix them or never write them.

## Install

```bash
npx skills add <owner>/desloppify      # the skills CLI; picks up skills/desloppify
```

Or copy `skills/desloppify` into your project's `.claude/skills/` (Claude Code) or your agent's
skills folder.

## Use

```text
/desloppify build a landing page for a bike repair shop in Shoreditch
/desloppify repair src/            # find and fix the slop, keeping content and wiring
/desloppify audit https://localhost:3000   # report only
/desloppify add "every section ends with a gradient CTA band"   # grow the library
```

The scanner runs on its own, in CI or by hand:

```bash
node skills/desloppify/scripts/scan.mjs src/          # file:line findings, exit 1 on any FAIL
node skills/desloppify/scripts/scan.mjs src/ --json
node skills/desloppify/scripts/scan.mjs --list        # every pattern
node skills/desloppify/scripts/scan.mjs --self-test   # each pattern's slop example must trigger it, its fix must not
node skills/desloppify/scripts/scan.mjs --gallery     # rebuild gallery.html
```

Open [`skills/desloppify/gallery.html`](skills/desloppify/gallery.html) to see every pattern
rendered beside its fix.

## The library

`skills/desloppify/slop/<category>/<id>.md`, 71 patterns at the start:

| Category | Examples |
|---|---|
| color | purple gradient, gradient text, blur orbs, glow shadows, glassmorphism, default indigo |
| type | reflex fonts, eyebrow tracked caps, accent word in the headline, emoji icons, "Learn more →" |
| components | pill badge spam, announcement pill, fake window chrome, generic icons, card spam, floating cards, invented metrics, logo walls, Aceternity and Magic UI drop-ins |
| layout | background grid, numbered steps, `min-h-screen` heroes, the template section order |
| motion | fade-up everywhere, `transition: all`, bounce easing, marquees, typewriter headlines, no reduced motion |
| imagery | placeholder images and avatars, illustration packs, div-drawn dashboards |
| copy | AI vocabulary, stock phrases, "it's not X, it's Y", "No X. No Y. Just Z.", CTA reassurance chains, generic buttons |
| craft | `outline: none`, no focus style, `overflow-x: hidden`, clickable divs, unstyled browser defaults |

Severities: **fail** never ships, **warn** needs a reason to stay, **judge** has no regex and is
checked by eye on screenshots.

### Add a pattern

Copy `slop/_template.md` to `slop/<category>/<id>.md` and fill in:
- the Tell;
- the Fix;
- a self-contained Slop example;
- a Fix example;
- the detection regexes.

Then run `--self-test` and `--gallery`, or ask the agent: `/desloppify add <description or snippet>`.

A line can opt out with a `desloppify-ignore: <reason>` comment, for example a real metric the
client supplied.

## Credits

See [`skills/desloppify/references/credits.md`](skills/desloppify/references/credits.md).
