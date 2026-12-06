---
id: effect-library-drop-ins
name: Drop-in effect components (Aceternity, Magic UI)
category: components
severity: fail
detect:
  - '<(BackgroundBeams|BackgroundBeamsWithCollision|Meteors|Spotlight|SparklesCore|AuroraBackground|LampContainer|ShootingStars|StarsBackground|WavyBackground|BackgroundGradientAnimation|Vortex|GlowingStarsBackgroundCard|TextGenerateEffect|TypewriterEffect|FlipWords|BorderBeam|ShineBorder|Particles|AnimatedGradientText|ShimmerButton|MagicCard|NeonGradientCard|OrbitingCircles|RetroGrid|AnimatedBeam|Ripple|GridPattern|DotPattern|AnimatedGridPattern|FlickeringGrid|HeroHighlight|BentoGrid|InfiniteMovingCards|CardSpotlight|EvervaultCard)\b'
  - 'from\s+[''"]@/components/(magicui|aceternity|ui/(aurora|meteors|sparkles|spotlight|background-beams|retro-grid|border-beam|shimmer-button))'
sources: design-taste-frontend effects-usage (effects only where the trade is technical) · hallmark gate 47c · impeccable new-work
---
**Tell:** Beams, meteors, sparkles, aurora backgrounds, spotlight cards, shimmer buttons and retro grids pasted from the same two component galleries. They are the house style of vibe-coded launches, recognisable at a glance.
**Fix:** Remove them. If the page genuinely needs one effect (a technical product), build one purposeful effect tied to the subject, give it a still fallback and a reduced-motion state, and use it once.

### Slop
```jsx
import { BackgroundBeams } from "@/components/ui/background-beams";
import { SparklesCore } from "@/components/ui/sparkles";

export function Hero() {
  return (
    <section className="relative">
      <SparklesCore particleDensity={80} />
      <h1>Build the future</h1>
      <BackgroundBeams />
    </section>
  );
}
```

### Fix
```jsx
export function Hero() {
  return (
    <section className="hero">
      <h1>Query your Postgres in plain English</h1>
      <p>It writes the SQL, shows it to you, and runs it only when you approve.</p>
      <img src="/screens/query.png" alt="A question, the generated SQL, and the result table" width={1280} height={760} />
    </section>
  );
}
```
