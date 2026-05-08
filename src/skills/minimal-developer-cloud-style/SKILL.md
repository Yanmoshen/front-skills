---
name: minimal-developer-cloud-style
description: "Build original developer infrastructure / AI product landing page interfaces using this reusable frontend style language. Use when the user asks for UI, web app, landing page, dashboard, docs, or component styling that should feel precise, minimal, technical, premium, fast, confident."
---

# Minimal Developer Cloud Style

## Overview

A monochrome developer-product interface that relies on strict grid structure, neutral surfaces, compact controls, and a single high-impact generative hero visual to signal speed, AI infrastructure, and technical polish. Build original developer infrastructure, AI cloud, platform, docs-adjacent landing pages, and product capability sections with a precise monochrome shell and one expressive technical accent.

Source inspiration: https://vercel.com/

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: precise, minimal, technical, premium, fast, confident.
- Make hierarchy obvious through spacing, contrast, and type scale before adding decoration.
- Keep components reusable across pages, states, and responsive breakpoints.
- Use accessible contrast, keyboard states, and clear interaction feedback.

## Tokens

### Colors

- `page-background`: `#fafafa` for global body background (measured)
- `surface`: `#ffffff` for buttons, cards, and isolated content surfaces (measured)
- `primary-text`: `#171717` for headings, primary navigation, core UI text (measured)
- `secondary-text`: `#4d4d4d` for body copy, section subtitles, navigation labels (measured)
- `line`: `#ebebeb` for grid dividers, borders, button outlines (measured)
- `action-ink`: `#171717` for primary CTA background (measured)
- `info-blue`: `#0072f5` for small event/status label (measured)
- `hero-spectrum`: `#007cf0, #00dfd8, warm yellow/orange/red inferred from screenshot` for single expressive hero accent against neutral UI (mixed)

### Typography

- Font families: Geist, Geist Mono, Arial fallback, system UI fallbacks
- Scale: 12px utility, 14px nav/button/meta, 16px body, 22px mobile hero, 24px card/section headings, 32px section intro, 40px feature heading, 48px desktop hero
- Weights: 400 regular, 500 medium, 600 semibold
- Line heights: 14px nav, 20px utility/body controls, 29.26px mobile hero, 32px small headings, 40px section intro, 48px hero/feature
- No negative letter spacing observed in sampled heading styles.
- The visual system favors semibold weight and tight but readable line-height over decorative typography.
- Monospace appears in technical UI snippets and product mockups.

### Spacing

- Base unit: 8px inferred
- Section gaps: large hero breathing room, grid sections around 1079px content width on desktop, mobile content constrained to about 357px
- Component gaps: 8px nav/header gap on mobile, 24px to 44px card/header padding, 32px desktop nav cluster gap

### Shape And Elevation

- Radii: 0px structural panels, 6px compact buttons, 50% icon buttons, 64px tabs, 100px/9999px pills
- Borders: 1px solid #ebebeb, 1px solid rgba(0,0,0,0.08) for icon circles
- Shadows: mostly none, 0 0 0 1px #ebebeb button outline, 0 2px 2px rgba(0,0,0,0.04) on small cards

### Motion

- Durations: short control transitions inferred
- Easing: standard ease/ease-out inferred
- hover/focus should be subtle: border contrast, background tint, or tiny elevation only
- animated hero can carry motion while surrounding UI stays calm

## Layout Patterns

- **technical grid hero**: A centered hero sits inside a visible but quiet grid frame. The page keeps copy and CTAs simple, then gives one large visual system moment below. Responsive: Desktop uses a wide centered frame; mobile narrows to a tall column and crops/scales the hero visual. Reuse for: AI product landing pages, developer tools, infrastructure products
- **neutral shell plus one expressive accent**: Most UI is monochrome and restrained; color is reserved for a single memorable graphic or status label. Responsive: Accent remains visible on mobile but becomes more vertical and tightly cropped. Reuse for: product launches, AI feature pages, technical SaaS homepages
- **border-grid product matrix**: Product capabilities appear in a 3-column grid with thin separators, large white space, compact arrows, and small mockup fragments. Responsive: Desktop shows multi-column comparison; mobile stacks the product cards into a long single-column feed. Reuse for: feature matrices, platform capability pages, use-case sections
- **sticky compact top nav**: Logo, grouped product/resource menus, and small CTAs form a shallow header with little vertical height and strong alignment. Responsive: Mobile hides the expanded nav and keeps logo, Ask AI, and a circular menu button. Reuse for: developer SaaS, docs-adjacent marketing sites, platform products

## Component Recipes

### Primary CTA

**Visual Rules**
- Use near-black background with white text.
- Use compact height around 32-48px depending on context.
- Prefer 6px radius for rectangular nav CTAs and full-pill radius for hero/event CTAs.
- Pair with a simple icon only when it reinforces product identity.

**States**
- hover darken/lighten subtly
- focus ring in blue or neutral outline
- disabled lower contrast

**Implementation Notes**
- Do not reuse the Vercel triangle logo; substitute a generic deploy/cloud/play icon.

### Secondary CTA

**Visual Rules**
- White surface, #ebebeb outline, #171717 text.
- Same height rhythm as adjacent primary CTA.
- Use restrained shadow or outline ring instead of filled color.

**States**
- hover #fafafa background
- focus visible outline
- pressed slight inset effect

**Implementation Notes**
- Works well for demo, docs, pricing, or learn-more actions.

### Pill announcement

**Visual Rules**
- Small blue-tinted label followed by neutral event text and a black pill CTA.
- Keep the row centered above hero copy.
- Use 12-14px text with generous pill radius.

**States**
- hover on CTA
- wrap cleanly on mobile

**Implementation Notes**
- Replace event copy with product-relevant announcement text.

### Grid feature card

**Visual Rules**
- Use border-only separation rather than heavy card chrome.
- Keep headings 24px/32px semibold on desktop and 16-24px on mobile.
- Use small circular arrow affordances for drill-down links.
- Add a low-detail UI mockup fragment near the lower edge.

**States**
- hover arrow movement or border contrast
- focus visible around entire card

**Implementation Notes**
- Use original mockups; do not embed screenshots copied from the source site.

### Tabs / segmented control

**Visual Rules**
- Use a low-height rounded pill container.
- Active item appears as a white pill with subtle outline/shadow.
- Inactive items are text-only and neutral.

**States**
- active
- hover
- keyboard focus

**Implementation Notes**
- On mobile, allow horizontal scrolling and keep labels short.

## Iconography And Media

- Icon style: minimal stroke icons, simple geometric product symbols, small monochrome pictograms
- Image style: procedural/generative hero art plus simplified product mockup fragments
- Use lucide icons or custom generic line icons.
- Create an original abstract hero field using gradients, fine grid lines, and a neutral geometric focal object.
- Use generated or hand-built mockups instead of screenshots from Vercel.
- Use Geist only if licensing is acceptable for the target project; otherwise use Inter, system-ui, or another open font.

## Implementation Guidance

- Start by defining design tokens, then implement primitive components, then page patterns.
- Use framework-native conventions and existing project styling utilities where available.
- Include complete responsive states rather than desktop-only compositions.
- Prefer lucide or another open icon set when the target stack supports it.

## Avoid

- Do not use Vercel name, logos, triangle mark, proprietary screenshots, exact page copy, or exact hero artwork.
- Do not overuse rainbow gradients; keep color reserved for one intentional focal moment.
- Do not turn every section into floating rounded cards; the style depends on grid lines, flat surfaces, and disciplined spacing.
- Do not make the layout too playful or decorative; the tone should remain technical and confident.
- Do not use the original site's logos, trademarks, proprietary screenshots, illustrations, paid fonts, or marketing copy unless the user confirms they own or license them.
