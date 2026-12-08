# DESIGN.md — ALVRYX Corporate Visual Language & System

## 1. Brand Essence
ALVRYX is a multi-division technology company uniting infrastructure (`Zalvryx Host`), digital interfaces (`Alvryx Co. Web`), artificial intelligence research (`Alvryx DeepCore`), future ecosystem expansion (`Alvryx X`), products, and experimental innovation.

Visual character: **Architectural Graphite & Precision Cobalt** — engineered surfaces, deliberate editorial pacing, optical glass reserved strictly for floating navigation/controls, and zero generic AI-slop aesthetics.

## 2. Color Palette (Tokens)
| Role | Token | Value | Usage |
|---|---|---|---|
| Surface Base (Dark) | `--alv-bg` | `#0A0F14` (`oklch(15% 0.018 239)`) | Primary dark canvas |
| Surface Raised | `--alv-surface` | `#101820` (`oklch(20% 0.022 236)`) | Elevated panels & division bands |
| Surface Editorial Light | `--alv-paper` | `#EFECE6` (`oklch(94% 0.018 92)`) | High-contrast editorial alternating bands |
| Text Primary (Dark) | `--alv-text` | `#F4F7F9` | Primary typography on dark |
| Text Secondary (Dark) | `--alv-muted` | `#9BB0C1` | Secondary copy (WCAG AA >= 4.5:1) |
| Brand Accent (Alvryx Blue) | `--alv-blue` | `#0070F3` (`oklch(60% 0.19 252)`) | Official brand mark accent & active focus |
| Brand Highlight (Ice) | `--alv-ice` | `#8FD8E8` (`oklch(83% 0.055 210)`) | Technical indices, active cues, subtle rim glow |
| Hairline Border | `--alv-line` | `rgba(255, 255, 255, 0.13)` | Architectural dividers |

**Banned:** Generic purple gradients, excessive neon glow, low-contrast muted labels, stacked glass-on-glass over dense text.

## 3. Typography
- **Display / Headings:** `Space Grotesk` (`--font-display`), tight editorial tracking (`-0.055em`), balanced line wrap.
- **Body / UI:** `Plus Jakarta Sans` (`--font-jakarta`), `15px–16px` base, line-height `1.65`, `text-wrap: pretty`.
- **Technical / Indices / Metadata:** `JetBrains Mono` (`--font-jetbrains`), uppercase tracking `0.11em–0.14em`.

## 4. Layout & Composition
- **Editorial Rhythm:** Alternate graphite dark bands and warm architectural paper bands; never repeat identical 3-column card grids across consecutive sections.
- **Double-Bezel Containers:** Major interactive showcases use an outer architectural shell (`1px` hairline border + subtle tint) wrapping an inner recessed core with concentric radii.
- **Adaptive Mobile:** Safe-area aware (`env(safe-area-inset-*)`), `100dvh` drawers, `min-height: 100svh` hero, minimum `44×44px` touch targets, single-column collapse below `768px`.

## 5. Motion & 3D
- **Curves:** Custom spring/cubic-bezier (`cubic-bezier(0.22, 1, 0.36, 1)`), compositor-only (`transform`, `opacity`).
- **3D Assets:** Pre-rendered Blender 5.3 studio imagery (`alvryx-3d-hero.png`, `alvryx-3d-emblem.png`) with lightweight 2D SVG geometric intro fallback for mobile and `prefers-reduced-motion: reduce`.
- **Accessibility:** Strict `prefers-reduced-motion` and `prefers-reduced-transparency` compliance; native `<dialog>` / Popover patterns with visible `:focus-visible` outlines.
