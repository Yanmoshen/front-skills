---
name: monochrome-motion-agency-style
description: "Build original monochrome creative agency, production studio, film portfolio, advertising studio, director reel, campaign archive, and video-first brand websites using this reusable frontend style language. Use when the user asks for UI, website, landing page, portfolio, agency homepage, studio site, case-study gallery, campaign archive, or frontend styling that should feel black-and-white, bold, cinematic, editorial, fast, typographic, and motion-led."
---

# Monochrome Motion Agency Style

## Overview

A black-and-white, video-first frontend style for creative agencies, production studios, film portfolios, advertising shops, director reels, campaign archives, and motion-led brand websites. It combines full-bleed media, tiny uppercase monospace navigation, oversized compressed display typography, hard-edged work indexes, timecodes, hover previews, horizontal work strips, and fast page-transition slices.

Source inspiration: [Inkfish](https://inkfishnyc.com/)

Reference page: [Awwwards Inkfish](https://www.awwwards.com/sites/inkfish)

## Design Principles

- Translate the source inspiration into original UI work; do not recreate the page, copy assets, or reuse protected identity.
- Make video, motion, and case-study browsing the primary interface language.
- Use tiny technical labels against enormous display type to create tension.
- Keep the palette mostly black and white; let footage or preview imagery provide color.
- Treat project lists like an edit timeline: numbered works, clients, timecodes, categories, and `[WATCH]` states.
- Prefer hard cuts, wipes, slices, and hover previews over soft SaaS transitions.

## Tokens

### Colors

- `black`: `#000000` for type, transition slices, menu overlays, and selection bars
- `white`: `#ffffff` for the page canvas and reversed overlay text
- `ink-muted`: `#3d3d38` for logo-like muted marks and secondary overlay text
- `film-gray`: `#d9d9d4` for pale UI strips, caption bands, and inactive frame fills
- `warm-taupe`: `#8b7b5f` for muted media overlay labels
- `signal-red`: `#f15a24` for rare arrows, active progress, and kinetic cues
- `transparent-black`: `rgba(0, 0, 0, 0.84)` for menu overlays and hard media masks
- `hairline`: `rgba(0, 0, 0, 0.18)` for thin editorial dividers

### Typography

- Utility family: `Martian Mono`, `IBM Plex Mono`, `SFMono-Regular`, `Consolas`, `ui-monospace`, monospace
- Display family: compressed grotesk, `Arial Narrow`, `Helvetica Neue Condensed`, `Impact`, or a heavy uppercase sans-serif fallback
- Utility scale: 11-14px for navigation, project metadata, labels, timecodes, and brackets
- Display scale: 96-180px desktop, 48-76px mobile
- Weights: 400 for mono labels, 700-900 for display statements
- Line height: 0.86-0.98 for display, 1.15-1.3 for mono labels
- Letter spacing: 0 in implementation. Use width, uppercase, and line height for intensity.

### Spacing

- Frame padding: 20-32px desktop, 24-32px mobile
- Hero: full viewport, with media filling the entire background
- Work grid gutters: 0-1px between media tiles; metadata rows use 18-24px padding
- Statement sections: large top/bottom whitespace with tiny side labels
- Avoid rounded card spacing; the style relies on hard alignment and cropping.

### Shape And Elevation

- Radii: 0 for most surfaces; 2-4px only for small control dots if needed
- Borders: crisp 1px black dividers, no soft card borders
- Shadows: avoid conventional shadows; use opacity overlays, masks, and hard contrast
- Surfaces: full-bleed media, white editorial panels, black menu overlays, and strip-based transitions.

### Motion

- Durations: 120-220ms hover states, 500-900ms page cuts, 4-8s ambient video/ticker loops
- Easing: linear or sharp cubic-bezier for cuts; ease-out for menu and hover preview
- Motion patterns: video scrub, horizontal work strip, active selection bar, slice wipe, scroll cue pulse, timecode tick, bracket shift
- Respect reduced motion by freezing tickers and replacing wipes with opacity changes.

## Layout Patterns

### Full-Bleed Media Hero

- Use an image/video background that fills the viewport.
- Overlay a wordmark area, top navigation, menu bracket, project cue, work index, and scroll prompt.
- Keep overlay labels small, uppercase, and monospace.
- Use a hard black active bar or strip to show the selected project.
- Responsive: keep only wordmark, menu, project cue, and scroll prompt on mobile; hide large work indexes first.

### Work Index Overlay

- Split the overlay into a client column and numbered work column.
- Active item gets a black horizontal selection bar behind text.
- Include small vertical tick marks or progress slices above the active list.
- Hovering or focusing a row should update the preview media or show a compact `[WATCH]` marker.

### Latest Work Grid

- Start with an oversized cropped heading.
- Each work tile has a mono metadata row above media: title/client, campaign type, and duration/timecode.
- Use two-column or asymmetric grids; let media crop hard at edges.
- Responsive: stack work tiles while preserving metadata rows and `[WATCH]` affordance.

### Agency Manifesto Section

- Use a large white canvas with a giant compressed uppercase statement.
- Small side metadata labels can sit at left/right edges.
- Keep the statement short and original; do not reuse source copy.

### Menu Overlay

- Use a black full-screen or large overlay panel.
- Route names can be oversized and stacked.
- Add bracket marks, contact link, and a small CTA.
- Transition in with vertical or horizontal slices rather than a fade-only modal.

### Info Grid

- Use plain white sections with mono labels, service columns, location/contact rows, and short paragraphs.
- Keep visual weight low after intense video sections to create rhythm.

## Component Recipes

### Video Work Tile

**Visual Rules**
- Fill the tile with a video, still frame, or generated placeholder.
- Place a mono metadata row above or over the tile.
- Include `[WATCH]`, `[PLAY]`, or `[CASE]` as a compact action.

**States**
- Hover brightens contrast and reveals action text.
- Active state can show a black selection bar or red arrow.
- Loading state uses a gray film frame with a timecode placeholder.

### Project Index Row

**Visual Rules**
- Number rows as `[01]`, `[02]`, etc.
- Align project name in mono text with tight line height.
- Use a hard black active bar behind one row.

**States**
- Hover moves the active bar or shows preview thumbnail.
- Focus state uses inverted text for accessibility.

### Menu Bracket Button

**Visual Rules**
- Label as `MENU [=]`, `[+]`, or `CLOSE [X]`.
- Use uppercase mono text.
- No rounded button shell; text itself is the control.

**States**
- Hover shifts the bracket by 2-4px.
- Open state flips page to a black overlay.

### Transition Slices

**Visual Rules**
- Use several horizontal or vertical black/white bars.
- Let bars sweep at slightly different delays.
- Keep the effect short and decisive.

**States**
- Trigger on navigation, filtering, opening work, or switching reels.
- Reduced-motion state uses a simple instant invert.

### Scroll Prompt

**Visual Rules**
- Large `SCROLL ↓` or compact mono cue pinned near an edge.
- On mobile, keep it at bottom right and avoid overlapping the project cue.

**States**
- Pulse opacity or nudge arrow vertically.

## Iconography And Media

- Use video stills, abstract editorial frames, generated campaign thumbnails, film strips, timecodes, arrows, brackets, and simple play triangles.
- Use real footage or client logos only when the user supplies licensed assets.
- If no media exists, create synthetic black/white footage placeholders with grain, crop marks, and motion strips.
- Avoid decorative icon sets; text symbols and simple geometric controls are enough.

## Implementation Guidance

- Build core layout in semantic HTML and CSS; use video tags or background media where the host project supports them.
- Keep all client/project names fictional unless provided by the user.
- Verify mobile overlays carefully because full-bleed media can hide text.
- Ensure overlay text has sufficient contrast over video with masks or small black/white backing strips.
- Test hover and keyboard focus states for work indexes and watch actions.
- Use `prefers-reduced-motion` for slice wipes, tickers, and video-scrub illusions.

## Avoid

- Do not use the Inkfish logo, exact project names, client names, footage, campaign stills, or exact source copy.
- Do not clone the exact work list or navigation layout; reuse the design grammar.
- Do not add soft SaaS cards, gradients, glassmorphism, or rounded dashboard panels.
- Do not rely on color decoration; the style should work in black and white.
- Do not let overlay text become unreadable over media.
