# UI/UX DESIGN SYSTEM & GUIDELINES: TWO HEARTS, ONE WORLD

## 1. Visual Identity Principles
- **Emotional Resonance**: Soft, atmospheric lighting, dreamy glows, floating particles.
- **Glassmorphic Depth**: Semi-transparent card backings (`rgba(255, 255, 255, 0.85)` light / `rgba(34, 26, 53, 0.85)` dark), hairline glowing borders, soft lavender drop shadows.
- **Organic Fluidity**: 60fps spring transitions on tap, non-intrusive floating heart backgrounds.
- **Accessibility & Contrast**: Clear dark purple (`#2D1B4E`) and light lilac (`#F5F0FF`) foreground typography meeting WCAG AA contrast against gradient backdrops.

## 2. Color Palette Reference
| Role | Light Hex | Dark Hex | Description |
|---|---|---|---|
| Primary Pink | `#FF75A9` | `#FF75A9` | Romantic vibrant heart pink |
| Deep Pink | `#E94D91` | `#E94D91` | Active state accent |
| Lavender | `#B69CFF` | `#B69CFF` | Secondary magic gradient tone |
| Deep Purple | `#7956C8` | `#7956C8` | Gradient base and royal tone |
| Background | `#FFF6FB` | `#171020` | Canvas base layer |
| Surface Card | `rgba(255,255,255,0.85)` | `rgba(34,26,53,0.85)` | Frosted glass panel |
| Text Primary | `#2D1B4E` | `#F5F0FF` | High contrast readable content |
| Text Secondary | `#8B7FA3` | `#9B8FBB` | Subtitles, metadata, timestamps |
| Accent Soft | `#FFD5E5` | `#FFD5E5` | Gentle highlight borders & badges |

## 3. Core Component Library
1. **`GradientContainer`**: Linear gradient wrapper handling device safe-areas seamlessly.
2. **`GlassCard`**: Frosted glass container with rounded-2xl corners and subtle drop shadows.
3. **`FloatingHearts`**: Lightweight physics particles drifting gently upward with randomized velocity and opacity.
4. **`InteractiveHeart`**: Center heart button with spring-scaling bounce, haptic feedback, and broadcast pulse.
5. **`CoupleHeader`**: Interlocking partner avatar bubbles joined with an animated heart lifeline.
6. **`CustomTabBar`**: Floating rounded navigation pill with frosted background, glow indicator, and icon badge counters.
