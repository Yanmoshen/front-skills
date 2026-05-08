---
name: gradient-fintech-platform-style
description: "Build original fintech, payments, revenue infrastructure, SaaS platform, and financial dashboard interfaces using this reusable frontend style language. Use when the user asks for landing pages, product pages, dashboards, docs, or components that should feel global, financial, precise, optimistic, technical, and premium."
---

# Gradient Fintech Platform Style

## Overview

A bright fintech platform style with oversized low-weight headings, clean white product space, vivid gradient motion fields, and dashboard-like proof blocks. The interface mixes enterprise trust with startup velocity: large declarative copy, compact navigation, crisp primary actions, partner strips, bento product cards, and soft product UI mockups. Build original fintech, payments, revenue, SaaS infrastructure, or developer platform pages with a bright enterprise trust language, vivid diagonal gradient energy, and concrete product UI proof.

Source inspiration: https://stripe.com/en-jp

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: global, financial, precise, optimistic, technical, premium.
- Make hierarchy obvious through spacing, contrast, and type scale before adding decoration.
- Keep components reusable across pages, states, and responsive breakpoints.
- Use accessible contrast, keyboard states, and clear interaction feedback.

## Tokens

### Colors

- `page-white`: `#ffffff` for primary page and card background (measured)
- `ink-navy`: `#061b31` for core headings, navigation, body emphasis (measured)
- `muted-slate`: `#64748d` for supporting text and long descriptions (measured)
- `action-violet`: `#533afd` for primary action color and link accent (measured)
- `lavender-line`: `#d6d9fc` for secondary button border and pale divider (measured)
- `soft-blue-surface`: `#e5edf5` for section wash behind product cards (measured)
- `gradient-orange`: `#ff8a1c` for large diagonal hero gradient field (inferred)
- `gradient-pink`: `#f45ac7` for large diagonal hero gradient field (inferred)
- `gradient-blue`: `#635bff` for large diagonal hero gradient field and vivid UI accents (inferred)
- `metric-orange`: `#ff6f3d` for numeric emphasis in analytics cards (inferred)

### Typography

- Font families: Sohne-style grotesk, SF Pro Display, system sans-serif
- Scale: 14px nav, 16px body, 18px mobile nav/menu, 26px card titles, 32px section lead, 48px desktop hero, 34px mobile hero
- Weights: 300 display and major headings, 400 navigation and body, 600-700 CTA labels
- Line heights: 14px compact nav, 29.12px card titles, 35.2px section lead, 55.2px desktop hero, 35.02px mobile hero
- Use unusually light heading weights to keep very large text feeling financial and confident rather than loud.
- Set letter spacing to 0 and rely on generous line-height and width for readability.
- Keep body copy clear and compact, with slate secondary text.

### Spacing

- Base unit: 8px inferred
- Section gaps: 80-140px vertical rhythm on desktop, 48-72px vertical rhythm on mobile, wide centered max-width around 1230px
- Component gaps: 8px nav gaps, 12px icon/text rows, 16px button groups, 24-40px card internal gaps

### Shape And Elevation

- Radii: 4px nav/menu controls, 6px buttons, 10-14px bento cards, 18px mobile nav shell, large rounded product mockup frames
- Borders: 1px pale blue/lavender dividers, thin card outlines over white or blue-tinted surfaces
- Shadows: very soft elevated nav on mobile, diffuse product mockup shadows, minimal hard shadows

### Motion

- Durations: 120-180ms for controls, 400-800ms for hero/media reveals when used
- Easing: ease-out for entries, standard ease for hover
- Subtle hover color shift on links and buttons.
- Gradient fields may drift or mask diagonally while the content remains stable.
- Menus and product panels should feel responsive but not playful.

## Layout Patterns

- **diagonal-gradient-enterprise-hero**: A mostly white hero with a compact top nav, huge left-aligned value statement, two CTAs, and a large diagonal gradient ribbon occupying the top-right or background edge. Responsive: Desktop keeps the headline wide with gradient crossing behind the right half. Mobile converts nav into a rounded top shell and crops the gradient behind the headline. Reuse for: fintech landing pages, payments products, platform launches, developer infrastructure homepages
- **logo-proof-strip**: A thin horizontal band of customer or ecosystem marks sits immediately after the hero to convert visual energy into trust. Responsive: Desktop displays a full-width row; mobile becomes horizontally clipped or scrollable with consistent vertical padding. Reuse for: social proof, partner ecosystems, enterprise credibility
- **soft-wash-bento-product-grid**: Product capabilities sit in a pale blue or white card field with varied card sizes, live UI mockups, metric blocks, and short benefit lists. Responsive: Desktop uses two or three-column bento spans; mobile stacks large cards and moves benefit bullets above visuals. Reuse for: feature matrices, payments product pages, dashboard showcases, revenue tooling
- **mockup-plus-metric-story**: Combine a product UI mockup with a nearby metric or analytics tile to make the product feel concrete and business-relevant. Responsive: Desktop pairs mockup and metric tiles; mobile stacks the metric below the interaction mockup. Reuse for: conversion stories, checkout flows, fraud dashboards, analytics panels

## Component Recipes

### Primary CTA

**Visual Rules**
- Use a vivid violet/blue fill with white semibold text.
- Keep height around 48px on desktop and full-width 44px on mobile.
- Use a 6px radius and a small right arrow or chevron icon.
- Avoid heavy shadows; let color carry action hierarchy.

**States**
- hover slightly deepens violet
- focus ring in pale lavender plus dark outline
- disabled lowers saturation

**Implementation Notes**
- Use an icon from lucide or the local icon system; do not copy source brand glyphs.

### Secondary CTA

**Visual Rules**
- Use white or translucent white surface with pale lavender border.
- Use violet text and the same height rhythm as the primary CTA.
- On mobile, stack beneath the primary CTA as full-width.

**States**
- hover adds light lavender wash
- focus remains visible
- pressed lowers contrast briefly

**Implementation Notes**
- Use for pricing, docs, or sign-in style actions.

### Compact Navigation

**Visual Rules**
- Desktop nav is a slim horizontal row with logo left, product/resource groups center-left, and CTAs right.
- Mobile nav becomes a white rounded shell with logo and a small menu button.
- Use dark navy text over white, with 14px desktop labels and 18px mobile menu labels.

**States**
- hover reveals a subtle text color shift
- menus open as light panels
- focus ring around each trigger

**Implementation Notes**
- Use generic brand text or user-owned logo, not the source logo.

### Bento Capability Card

**Visual Rules**
- Use white or pale blue surfaces with 10-14px radius and thin borders.
- Combine a concise heading, muted body copy, and one visual: checkout mockup, metric tile, or list.
- Allow some cards to span wider columns for flagship product stories.

**States**
- hover may lift by 1-2px or reveal a link arrow
- focus outlines the whole card

**Implementation Notes**
- Keep card visuals original and schematic; avoid copying real source screenshots.

### Payment / Revenue Mockup

**Visual Rules**
- Build clean UI mockups with white panels, pale dividers, compact form rows, and small payment chips.
- Use business metrics in orange or violet for contrast.
- Frame mockups inside soft gradient glows rather than decorative cards.

**States**
- optional subtle loading shimmer
- hover highlights one row or metric

**Implementation Notes**
- Use fictitious data and generic payment labels unless the user provides real content.

### Benefit Check List

**Visual Rules**
- Use small circular tinted check icons with navy/slate text.
- Keep rows tight and aligned next to hero or product card copy.
- Use a warm accent for checks when the section uses orange gradients.

**States**
- static by default
- optional staggered reveal on scroll

**Implementation Notes**
- Use semantic lists for accessibility.

## Iconography And Media

- Icon style: mixed minimal UI icons, small chevrons, check badges, and product glyphs
- Image style: abstract diagonal gradients, original UI mockups, metric cards, and pale product screenshots
- Use generated diagonal gradient ribbons instead of source artwork.
- Use generic wordmarks or placeholder partner chips unless the user owns partner logos.
- Use lucide/phosphor icons for arrows, checks, menus, analytics, payments, and cards.
- Use original mockups with fictitious customer and transaction data.

## Implementation Guidance

- Start by defining design tokens, then implement primitive components, then page patterns.
- Use framework-native conventions and existing project styling utilities where available.
- Include complete responsive states rather than desktop-only compositions.
- Prefer lucide or another open icon set when the target stack supports it.

## Avoid

- Do not use Stripe name, logo, product screenshots, customer logos, proprietary illustrations, or copied marketing copy.
- Do not recreate the exact hero composition or diagonal artwork; use the gradient idea as a transferable device.
- Do not overuse saturated gradients in every section; reserve them for hero/media emphasis.
- Do not make financial UI feel playful; preserve trust, clarity, and accessible contrast.
- Do not use the original site's logos, trademarks, proprietary screenshots, illustrations, paid fonts, or marketing copy unless the user confirms they own or license them.
