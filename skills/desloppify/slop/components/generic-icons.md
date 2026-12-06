---
id: generic-icons
name: Generic feature icons (Sparkles, Zap, Rocket)
category: components
severity: warn
detect:
  - '<(Sparkles|Zap|Rocket|ShieldCheck|BarChart3?|TrendingUp|Layers|Cpu|Bot|Wand2?|WandSparkles|Brain|BrainCircuit|Lightbulb|Gauge|Workflow|Boxes|Infinity)\b[^>]*/?>'
  - '\bicon:\s*(Sparkles|Zap|Rocket|ShieldCheck|BarChart3?|TrendingUp|Layers|Cpu|Bot|Wand2?|Brain|Lightbulb|Gauge|Workflow)\b'
  - 'data-lucide=["''](sparkles|zap|rocket|shield-check|bar-chart|trending-up|layers|cpu|bot|wand|brain|lightbulb|gauge|workflow)'
  - '\bfa-(rocket|bolt|bolt-lightning|wand-magic-sparkles|shield-halved|chart-line|brain|lightbulb|gauge-high|layer-group)\b'
  - '\b(SparklesIcon|BoltIcon|RocketLaunchIcon|ShieldCheckIcon|ChartBarIcon|CpuChipIcon|LightBulbIcon|CubeTransparentIcon)\b'
min: 3
sources: reel sign 4 · design-taste-frontend icons.md (real icons, never generic glyphs) · hallmark gate 30b
---
**Tell:** The same handful of lucide or heroicons (Sparkles, Zap, Rocket, ShieldCheck, BarChart) decorate every feature card. The model never asks for the real icon, so every product's "Fast, Secure, Smart" looks identical.
**Fix:** Use real marks where they exist (the actual integrations' logos, the product's own UI crops), or drop feature icons and let a specific sentence carry the card.

### Slop
```jsx
import { Sparkles, Zap, ShieldCheck } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI-powered", body: "Smart automation for your workflow." },
  { icon: Zap, title: "Lightning fast", body: "Blazing performance at scale." },
  { icon: ShieldCheck, title: "Secure", body: "Enterprise-grade security." },
];
```

### Also catches
```text
<Sparkles className="h-6 w-6" />
<i data-lucide="sparkles"></i>
<i class="fa-solid fa-rocket"></i>
import { SparklesIcon, BoltIcon } from "@heroicons/react/24/outline";
```

### Fix
```jsx
const integrations = [
  { logo: "/logos/github.svg", name: "GitHub", body: "Opens a branch per ticket and links the PR back." },
  { logo: "/logos/linear.svg", name: "Linear", body: "Closes the issue when the PR merges." },
];
// No icon for a claim like "Secure": state the fact instead.
// "Runs in your AWS account; source code never leaves it."
```
