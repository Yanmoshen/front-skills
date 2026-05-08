---
name: precision-product-workflow-style
description: "Build original product development, issue tracking, AI agent operations, roadmap, dashboard, changelog, and developer productivity interfaces using this reusable frontend style language. Use when the user asks for UI, web app, landing page, dashboard, product ops, agent workflow, roadmap, issue tracker, code review, or component styling that should feel dark, precise, fast, operational, premium, technical, and systematic."
---

# Precision Product Workflow Style

## Overview

A dark, precise product-workflow interface style for product development platforms, issue trackers, AI agent operations dashboards, roadmap tools, changelogs, code review surfaces, and developer productivity SaaS. It combines oversized white claims, muted gray prose, realistic dark app mockups, agent assistant overlays, fine-line product chrome, timeline canvases, code diffs, charts, and restrained status accents.

Source inspiration: [Linear](https://linear.app/)

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: precise, dark, fast, operational, agentic, premium, technical, and systematic.
- Use realistic product UI proof as the main visual language; avoid decorative hero art when app surfaces can explain the product.
- Let hierarchy come from scale, contrast, and exact alignment rather than noisy color.
- Make AI/agent workflows feel embedded in the product system, not pasted on as a separate chatbot.

## Tokens

### Colors

- `near-black`: `#08090a` for the global background and hero canvas (measured)
- `panel-black`: `#0f1011` for product UI mockup panels and cards (measured)
- `white-ink`: `#f7f8f8` for primary headings and high-emphasis interface labels (measured)
- `muted-gray`: `#8a8f98` for body copy, nav text, captions, and secondary labels (measured)
- `line-gray`: `rgba(255, 255, 255, 0.08)` for borders, app chrome, and dashboard gridlines (measured)
- `soft-panel`: `rgba(255, 255, 255, 0.05)` for subtle raised surfaces (measured)
- `agent-indigo`: `#6366f1` for agent focus dots, active navigation, and AI workflow accents (measured)
- `alert-yellow`: `#ffd23f` for priority and in-progress indicators (inferred)
- `insight-cyan`: `#02b8cc` for dashboard charts and roadmap markers (measured)
- `diff-green`: `#27a644` for added diff rows and success states (measured)
- `diff-red`: `#f34e52` for removed diff rows and risk states (measured)

### Typography

- Font families: Inter Variable, SF Pro Display, system-ui, sans-serif; use SFMono-Regular or ui-monospace for code and IDs
- Scale: 13px nav/captions, 14px UI labels, 16px body, 44-64px section headings, 72px+ wide hero headings
- Weights: 400 body, 510-650 UI emphasis, 600-700 headings
- Line heights: 1.0-1.08 display, 1.45-1.6 body, 1.35 app UI
- Letter spacing: 0; keep the product feel crisp through type scale and contrast.

### Spacing

- Max content shell: 1180px to 1280px
- Section padding: 96px to 160px desktop, 56px to 88px mobile
- Product mockup gutters: 8px to 16px
- Capability blocks: 2-column intro followed by a wide UI canvas
- Use large vertical gaps around hero/product proof; use dense spacing inside app chrome.

### Shape And Elevation

- Radii: 10-14px app panels, 6-8px nested controls, 999px pill CTAs
- Borders: 1px translucent white hairlines, subtle app chrome dividers
- Elevation: black shadows, bottom glows, and faint radial gradients; no bright floating card shadows
- Surfaces: dark nested panels with slightly different black values and translucent borders.

### Motion

- Durations: 160ms for controls, 4-8s for ambient mockup loops
- Easing: ease-out for hover, ease-in-out for ambient product motion
- Motion patterns: slow mockup float, agent thinking pulse, timeline shimmer, chart point drift, code diff reveal
- Keep motion understated and operational; the product should feel alive but calm.

## Layout Patterns

- **dark-product-system-hero**: A black hero with compact nav, oversized white claim, muted supporting line, a small news/status link, and a large realistic app mockup below. Responsive: stack copy and crop the app mockup while preserving the agent card.
- **agent-overlay-mockup**: Generic app chrome with sidebar, issue details, status metadata, agent task panel, and message composer. Responsive: hide secondary columns first; keep the task panel readable.
- **section-ledger**: Product capabilities use a left heading, right explanatory paragraph, a small numbered label, and a wide UI visualization below. Responsive: single-column intro with the visualization beneath.
- **roadmap-dashboard-canvas**: Use fine grid lines, timeline ticks, issue columns, dependency arcs, chart bars, and scatter dots to communicate planning and observability. Responsive: crop peripheral labels rather than shrinking until unreadable.
- **diff-review-panel**: A code/document diff card with monospaced rows, red/green washes, file path header, and split before/after panes. Responsive: stack before/after panes if needed.

## Component Recipes

### Dark App Shell

**Visual Rules**
- Use a dark panel with translucent border, sidebar, top toolbar, and nested content panes.
- Keep labels compact and muted; reserve white for active titles and key values.
- Use subtle radial glow behind the shell to separate it from the black page.

**States**
- Active sidebar rows get a faint panel fill and a small colored icon/dot.
- Hover brightens borders and text slightly.
- Focus rings stay visible in indigo or cyan.

### Agent Task Card

**Visual Rules**
- Display an agent identity row, short status copy, task steps, a thinking indicator, and a message composer.
- Use small chips for tools, repositories, or execution environments.
- Place it as an overlay on top of issue or project context.

**States**
- Thinking indicator pulses slowly.
- Completed steps can fade to muted-gray with a small check.
- Composer button responds with a soft scale/brightness change.

### Issue / Workflow Row

**Visual Rules**
- Use compact IDs, short titles, status dots, tags, assignee avatars, and tiny priority indicators.
- Keep rows dense but leave enough vertical rhythm for scanning.

**States**
- Hover row background changes to `soft-panel`.
- Drag or selected state uses indigo outline.

### Roadmap Canvas

**Visual Rules**
- Use timeline ticks, vertical gridlines, thin dependency paths, and colored milestone pills.
- Keep chart labels small and low contrast.

**States**
- Active milestone glows subtly.
- Hover reveals more metadata in compact floating cards.

### Diff Panel

**Visual Rules**
- Use a monospaced split panel with file path header.
- Red washes mark removed lines; green washes mark added lines.
- Keep line numbers muted and columns aligned.

**States**
- Hover highlights a row.
- Comments can appear as thin side rails or inline chips.

## Iconography And Media

- Icon style: thin-line product icons, tiny status dots, agent avatars, issue glyphs, branch/diff symbols, chart markers, and command/menu symbols.
- Image style: hand-built product UI mockups, dark app screenshots recreated with fictitious data, roadmap canvases, diff panels, dashboards, and agent overlays.
- Use generic company/customer marks or omit logo strips unless the user provides licensed assets.
- Use real product screenshots only when the user owns them.

## Implementation Guidance

- Build the app mockup from semantic HTML/CSS rather than screenshots when possible.
- Keep all UI text fictional or user-provided.
- Make the dark theme accessible: primary text should approach `white-ink`, secondary text should not fall below readable contrast.
- Test mobile carefully because dense dashboards can overflow; crop decorative panes before shrinking text too far.
- Use existing design-system primitives where the target app already has dark cards, tabs, badges, and tables.

## Avoid

- Do not use the Linear logo, exact customer logos, exact homepage copy, real issue IDs, real UI screenshots, or proprietary app data.
- Do not clone the exact first viewport composition; treat dark app mockups, agent overlays, fine-line dashboards, and capability ledgers as reusable patterns.
- Do not make the page black-only; add restrained status accents, chart colors, and gray surface layers.
- Do not overuse neon gradients; keep light effects soft and operational.
- Do not make dense product mockups unreadable on mobile.
