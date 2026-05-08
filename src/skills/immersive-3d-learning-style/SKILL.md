---
name: immersive-3d-learning-style
description: "Build original immersive 3D learning, creative coding course, WebGL education, interactive workshop, game-like onboarding, digital academy, and visual technology landing pages using this reusable frontend style language. Use when the user asks for UI, website, landing page, course page, learning portal, curriculum page, creative coding showcase, 3D product tour, or frontend styling that should feel dark, spatial, playful, premium, technical, cinematic, and highly animated."
---

# Immersive 3D Learning Style

## Overview

A dark, spatial, game-like frontend style for creative coding courses, WebGL learning platforms, interactive workshops, technical academies, 3D product tours, and premium education landing pages. It combines a deep violet-black canvas, oversized rounded white display type, glowing violet calls to action, warm coral line icons, floating 3D primitive visuals, curriculum ledgers, proof cards, pricing/enrollment panels, and ambient motion.

Source inspiration: [Three.js Journey](https://threejs-journey.com/)

## Design Principles

- Translate the source inspiration into original UI work; do not recreate the page, copy assets, or reuse protected identity.
- Make the interface feel like entering an interactive course world, not reading a static brochure.
- Use 3D primitives, grids, orbit lines, glows, lesson maps, and controls to imply practice and exploration.
- Balance playful spatial visuals with clear purchase, enrollment, or curriculum information.
- Keep the background dark and cinematic, but use bright white text and saturated action color for legibility.
- Let motion support learning progress: orbit, unlock, reveal, progress, hover, and play states.

## Tokens

### Colors

- `abyss`: `#10081f` for the global background and hero canvas
- `deep-plum`: `#150c21` for darker page bands and section surfaces
- `panel-plum`: `#21123a` for translucent cards, lesson rows, and overlays
- `panel-plum-strong`: `#2c184a` for active cards and curriculum modules
- `violet`: `#705df2` for primary CTA, links, active progress, and control highlights
- `violet-soft`: `#8b7cff` for secondary glows, stars, and highlighted words
- `coral`: `#ff7f66` for warm line icons, success/outcome accents, and small sparks
- `mint`: `#20e0c4` for rare achievement or completion details
- `white`: `#ffffff` for headings and high-emphasis UI text
- `muted-white`: `rgba(255, 255, 255, 0.7)` for supporting copy
- `faint-white`: `rgba(255, 255, 255, 0.1)` for borders and grid lines

### Typography

- Display family: rounded geometric display face, `Greycliff`, `Inter`, `Nunito Sans`, or a heavy system fallback
- Body family: `Roboto`, `Inter`, `system-ui`, sans-serif
- Monospace family: `SFMono-Regular`, `Consolas`, `Liberation Mono`, monospace for code labels
- Scale: 14px small nav, 16px body, 22-28px subtitles, 48-72px section headings, 72px+ immersive hero headings
- Weights: 400 body, 600-700 UI labels, 800 display headings
- Line heights: 1.0-1.08 display, 1.55-1.75 prose, 1.25 compact cards
- Letter spacing: 0 in implementation. Avoid negative letter spacing unless matching an existing brand system that already uses it.

### Spacing

- Max shell: 1180px to 1280px
- Hero: full viewport or at least 720px desktop, 620px mobile
- Section padding: 96px to 150px desktop, 56px to 84px mobile
- Card gutters: 24px to 36px
- Curriculum rows: 12px to 18px vertical gaps, dense but readable
- Keep the 3D stage spacious; do not crowd every surface with text.

### Shape And Elevation

- Radii: 24px pill CTAs, 14-18px cards, 8-12px smaller rows and chips
- Borders: 1px translucent white hairlines on panels and module cards
- Shadows: soft violet and plum glows rather than neutral drop shadows
- Surfaces: layered dark panels with small opacity shifts and radial gradients
- Controls: rounded carousel buttons, circular play buttons, small arrow glyphs, progress dots

### Motion

- Durations: 160-260ms controls, 4-9s ambient loops
- Easing: ease-out for interactions, ease-in-out for ambient orbit and float
- Patterns: floating 3D shapes, rotating orbit rings, glowing lesson nodes, CTA arrow nudge, card lift, curriculum progress pulse
- Respect reduced motion: freeze orbit loops and keep only opacity/transform hover feedback.

## Layout Patterns

### Immersive Course Hero

- Place a sticky transparent nav over a deep violet-black hero.
- Anchor the core copy to the left or lower-left.
- Use an open 3D stage on the right/center with primitive shapes, orbit rings, play controls, or a faux viewport.
- CTA should be a saturated violet pill with a right arrow or play mark.
- Include a compact stat row or trust signal, but keep it fictional unless the user supplies data.
- Responsive: stack copy above the 3D stage; hide extra objects before reducing text below readable sizes.

### Outcome Icon Strip

- Use a 3-4 column row of warm coral line icons.
- Pair each icon with a short, stacked headline.
- Keep the row airy with dark background and no heavy cards.
- Responsive: two columns, then one column.

### Curriculum Ledger

- Build a tall module list with a numbered vertical rail, active section highlight, lesson rows, duration chips, and progress dots.
- Each module can use a slightly different dark gradient tint.
- Use clear hierarchy: module title, one-sentence description, then compact lessons.
- Responsive: move the numbered rail above the modules or collapse it into horizontal tabs.

### Proof Cards

- Use dark translucent cards with hairline borders.
- Author rows, small avatars or initials, quote text, and a compact link are enough.
- Avoid real testimonials unless provided by the user.
- Horizontal scroll is acceptable for marketing proof rows if keyboard/focus access is preserved.

### Enrollment Panel

- Use a centered price/enrollment card over a violet glow.
- Include feature checks, course stats, and a primary CTA.
- Keep one high-emphasis price or metric; supporting details should stay compact.
- Responsive: card width becomes full container; feature list stacks.

### Community And Project Highlights

- Use staggered cards, ghost mockups, code panels, or 3D thumbnails to show participation.
- Vary card sizes and opacity to feel like a gallery of student projects.
- Use generated primitives or licensed screenshots only.

## Component Recipes

### 3D Stage Mockup

**Visual Rules**
- Use CSS 3D transforms, Three.js, or SVG/canvas primitives depending on the project stack.
- Combine one central object with smaller orbiting objects, rings, particles, and tiny viewport controls.
- Use violet, coral, mint, and white highlights on a dark plum stage.

**States**
- Hover can tilt the stage, brighten outlines, or pause orbit.
- Loading state uses dim skeleton shapes and a small progress percentage.
- Reduced-motion state freezes rotation but preserves depth and glow.

### Lesson Module Card

**Visual Rules**
- Use module number, title, duration, one-line description, and compact lesson rows.
- Active modules get a stronger panel fill and a violet/coral side accent.
- Lesson rows should use icons or dots for locked, playing, complete, and challenge states.

**States**
- Hover lifts the module by 2-4px and brightens the border.
- Complete rows use mint or violet check dots.
- Locked rows dim opacity but remain readable.

### Play / Preview Control

**Visual Rules**
- Use a circular play button, rounded carousel arrows, or a compact video control bar.
- Controls should appear embedded in the 3D stage rather than floating randomly.

**States**
- Hover scales the icon slightly and moves the arrow 2-4px.
- Active state changes glow color to violet-soft.

### Outcome Icon

**Visual Rules**
- Use thick-but-simple coral line icons.
- Pair with bold white copy.
- Keep icons generic: code brackets, target, stack, handoff, spark, orbit, play, cube.

**States**
- Hover draws a short stroke or shifts the icon up slightly.

### Testimonial / Proof Card

**Visual Rules**
- Dark plum card, 1px faint border, compact identity row, quote/proof body, and a small underlined action.
- Use initials or abstract avatars, not copied profile images.

**States**
- Hover border changes to violet-soft and the action arrow nudges.

## Iconography And Media

- Use generic 3D primitives, cubes, rings, paths, viewport frames, code brackets, play buttons, targets, and progress dots.
- Use lucide or similar icons if the host project already uses an icon set.
- Do not use the source logo, course mascot, exact 3D models, course screenshots, real testimonials, real price, or exact copy.
- Use custom CSS/Three.js for important visuals; avoid flat stock imagery for the primary hero.

## Implementation Guidance

- If the project supports Three.js, make the primary visual a lightweight full-bleed or large unframed scene.
- If not, CSS 3D primitives are acceptable for a template demo and can still communicate depth.
- Verify that dark text contrast is accessible; secondary copy should remain legible on `abyss`.
- Test mobile for horizontal overflow because 3D stages and curriculum ledgers often exceed the viewport.
- Use `prefers-reduced-motion` to disable orbit/float loops.
- Keep all course names, module names, metrics, and testimonials fictional unless provided by the user.

## Avoid

- Do not clone Three.js Journey's logo, copy, exact page structure, mascot, pricing, testimonials, course content, screenshots, or 3D models.
- Do not make the design only purple; include white hierarchy, coral accents, mint completion states, and dark plum layers.
- Do not let the 3D art hide the CTA or curriculum information.
- Do not use oversized hero type inside dense cards or sidebars.
- Do not rely on animations that make the page unusable on mobile.
