---
name: front-digital-fabric-twin-style
description: "Build original industrial material technology marketing interfaces using this evidence-backed frontend style folder. Use when the user asks for UI, web app, landing page, dashboard, docs, or component styling that should feel material-led, precise, airy, industrial, technical, quietly premium, texture-rich, confident."
---

# Front Digital Fabric Twin Style

## Overview

A light, high-end material technology style that presents textile digitization as calm industrial infrastructure: heavy black headlines, pale utility text, flat theme-color panels, hard rectangular media, software/platform lists, and animated fabric-material objects. Build original textile technology, material library, 3D asset platform, rendering service, product-data/API, interior material, and digital transformation marketing interfaces with this evidence-backed style language.

Source inspiration: https://www.twinbru.com/

## Evidence Boundary

Use this public skill with the bundled references, subagent summaries, and QA artifacts. Raw source captures are kept in the local extraction workspace and are not included in the public package. Treat source-backed items as stable, inferred items as hypotheses, unknown items as risks, and absent items as hard guards.

**Source And Visual Evidence**
- Html Files: evidence/source/index.html, evidence/routes/home.html, evidence/routes/api.html, evidence/routes/about.html, evidence/routes/contact.html, evidence/routes/vlogs.html, evidence/routes/engine.html, evidence/routes/services.html, evidence/routes/3d-textures.html, evidence/routes/partnerships.html
- Css Files: evidence/css/style-00.css
- Script Files: https://www.twinbru.com/webpack-runtime-d908b53d20ab4af1d3ab.js, https://www.twinbru.com/framework-a6ddc65c5562be355b9e.js, https://www.twinbru.com/app-cd8825b2944120fd8192.js, Gatsby route chunks listed in source-map.json
- Asset Files: https://www.twinbru.com/img/frames/ring/654/webp/070.webp, https://www.twinbru.com/img/use-cases/furniture-brands/thumbnail_w480.webp, https://www.twinbru.com/img/use-cases/interior-concepts/thumbnail_w480.webp, https://www.twinbru.com/img/use-cases/leisure-industry/thumbnail_w480.webp, https://www.twinbru.com/img/use-cases/fabric-distribution/thumbnail_w480.webp, https://www.twinbru.com/img/use-cases/manufacturing/thumbnail_w480.webp, Partner logos and source brand logo captured but not reusable.
- Media Queries: Bootstrap-like breakpoints observed in CSS variables and utility classes: 640px, 768px, 1024px, 1280px, 1536px., Responsive utility classes use sm/md/lg/xl/2xl suffixes to adjust display, flex, padding, margin, and typography.
- Keyframes: Canvas and runtime-driven homepage fabric spheres; CSS includes transition utilities rather than the primary material motion., Loader circle uses SVG stroke-dash animation.
- Screenshots: evidence/screenshots/home-desktop-first.png, evidence/screenshots/home-mobile-first.png, evidence/screenshots/about-desktop-clean-top.png, evidence/screenshots/services-desktop-clean-top.png, evidence/screenshots/3d-textures-desktop-clean-top.png, evidence/screenshots/engine-desktop-clean-top.png, evidence/screenshots/vlogs-desktop-first.png, evidence/screenshots/contact-desktop-first.png
- Sections Sampled: Homepage salmon canvas hero with white nav, fabric spheres, circular progress ring, bottom controls, and rotating text., White route heroes with centered or left-aligned oversized black headlines and very pale background route labels., Green 3D texture plugin panel with hard-edge button and software logos., Blue render-engine panel below a white hero., Video/gallery cards with rectangular thumbnails and centered circular play buttons., Mega-menu platform list with pale gray text columns and hard rectangular preview media., Footer with four link columns, newsletter input, line dividers, and compact contact/legal metadata.
- Computed Style Samples: body.home: background rgb(194,154,148), font Flama/system, weight 300, base size 16px., nav links on homepage: white 18px light-weight text, no button shell., route h1 headings: black, very heavy 700/900 weight, compact line height, centered or left aligned., body variables: #0960fb blue, #22aa23 green, #ecbae1 flamingo, #b1b0f3 lilac, #abc96e olive, #c29a94 salmon, #f5d980 dust., links and controls use no rounded pill container by default; route CTA buttons use modest 0.625rem radius from source utility class.
- Hover States: Hovering 3D Textures opens a large mega menu with two columns of pale platform names, a hard rectangular preview image, and a thin active underline under the hovered nav item., Footer and menu links use hover:arrow-translate-x/text-dark behavior in CSS classes, implying subtle horizontal arrow/label motion.
- Focus States: Forms and buttons are standard HTML controls; focus styles are limited by source reset and should be made explicit in generated work.
- Mousemove Effects: No source evidence of a site-wide custom cursor, magnetic pointer, bubble, halo, or spotlight follower., Homepage canvas fabric spheres animate independently of mouse position in captured frames; no pointer-bound material reaction was observed.
- Scroll Effects: Homepage uses fixed full-viewport material scene and bottom controls during initial scroll samples, with route sections stacked below., Route pages use conventional vertical scroll with large gaps, hard-edge media blocks, and colored section panels., No sticky storytelling panel with content collision was observed in captured samples.
- Timed Animations: Homepage spinner/progress ring and rotating tagline lines are visible in timed screenshots., Source includes canvas material objects and page-loader SVG stroke animation., Video/gallery cards use overlay play circles rather than custom animated icons.

**Site Coverage**
- Coverage level: site-level
- Entry URL: https://www.twinbru.com/
- Selected routes: home: https://www.twinbru.com/ (A); docs: https://www.twinbru.com/api (A); company: https://www.twinbru.com/about (A); contact: https://www.twinbru.com/contact (A); media: https://www.twinbru.com/vlogs (A); product: https://www.twinbru.com/engine (B); services: https://www.twinbru.com/services (B); library: https://www.twinbru.com/3d-textures (B); partners: https://www.twinbru.com/partnerships (B); legal: https://www.twinbru.com/cookies (B)
- Skipped route classes: /services/* and /use-cases/*: Several service/use-case detail pages share the same media-card/page skeleton; sampled services index plus related vlogs/media and home use-case blocks.; /partnerships/* detail pages: Partner detail pages reuse co-branding content and were lower priority after the route budget.; external blog and external Bru sites: Cross-origin routes were outside the target style extraction boundary.
- Stop reason: route budget reached with no need to follow duplicated service detail templates
- Coverage summary: Captured the public homepage, product/API/service pages, company page, contact form, media gallery, partners, and legal text route. This is site-level for public marketing surfaces, but not for private app or checkout flows.

**Observed Absences**
- no visible page-level grid or paper-grid background (evidence: Desktop and mobile screenshots plus CSS background audit show solid white, salmon, green, blue, and media backgrounds.; do not generate: technical grid, paper grid, blueprint lines)
- no gradient-orb or bokeh background vocabulary (evidence: CSS variables and screenshots use flat color panels, product/media imagery, canvas fabric spheres, and hard rectangular media.; do not generate: purple gradient wash, blurred gradient blobs, floating decorative orbs unrelated to material objects)
- no global cursor follower, halo, magnetic pointer, or bubble (evidence: Hover and timed captures did not show pointer-bound decorative layers; source controls use standard cursor and nav hover menus.; do not generate: cursor bubble, mousemove spotlight, pointer halo)
- not a rounded SaaS card stack (evidence: Source uses full-width bands, large whitespace, hard-edge media, very light text columns, and rectangular image/video blocks rather than nested cards.; do not generate: bento dashboard, nested cards, rounded glass panels)
- not a dark product shell (evidence: Most route pages are white with black type and isolated colored or dark media panels. API code is a content block, not the page shell.; do not generate: dark app background, terminal-first interface)

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: material-led, precise, airy, industrial, technical, quietly premium, texture-rich, confident.
- Make hierarchy obvious through spacing, contrast, and type scale before adding decoration.
- Use source-backed motion and interaction patterns; do not invent dynamic effects, but do not downgrade runtime/canvas/material motion into trivial CSS drift.
- Keep components reusable across pages, states, and responsive breakpoints.
- Use accessible contrast, keyboard states, and clear interaction feedback.

## Tokens

### Colors

- `ink`: `#111111` for Primary text, headings, body copy, nav on white routes. (measured); evidence: CSS variable --black and computed route h1/nav samples.
- `paper`: `#ffffff` for Default route canvas and footer sections. (measured); evidence: body route screenshots and computed backgrounds.
- `mist`: `#fafafa` for Subtle oversized background lettering and pale section surfaces. (measured); evidence: CSS variable --gray-lightest and engine route pale background word.
- `thread-gray`: `#999999` for Subcopy, nav inactive labels, footer links, platform list muted state. (measured); evidence: CSS variable --gray and computed text-gray samples.
- `line-gray`: `#d1d1d1` for Hairline dividers, platform list pale text, inactive outlines. (measured); evidence: CSS variable --gray-light and screenshots of pale platform menu.
- `twin-blue`: `#0960fb` for Logo accent, product CTA links, render-engine blue band. (measured); evidence: CSS variable --blue and engine clean top screenshot.
- `fiber-green`: `#abc96e` for 3D texture/plugin hero panel and route accent. (measured); evidence: CSS variable --olive and 3D Textures clean top screenshot.
- `fabric-salmon`: `#c29a94` for Homepage material canvas background. (measured); evidence: CSS variable --salmon and home body computed background.
- `service-pink`: `#ecbae1` for Services route accent logo/label. (measured); evidence: CSS variable --flamingo and services clean top screenshot.
- `dust`: `#f5d980` for Warm secondary accent for material swatches. (measured); evidence: CSS variable --dust.

### Typography

- Font families: Flama, ui-sans-serif, system-ui, -apple-system
- Scale: Navigation around 18px desktop, 16px base., Route heroes use very large display type around 56px desktop, 34-40px mobile., Subcopy uses 18-20px with generous line height and pale gray color., Footer and metadata use 14-16px.
- Weights: 300 for body/nav/subcopy., 700-900 for hero headlines and emphasized statements., Bold labels and CTA text are used sparingly.
- Line heights: Body 1.5., Hero headings compact, roughly 1.1-1.18., CTA and platform labels tight enough to read as interface elements.
- Letter spacing: 0; intensity comes from weight, scale, and case rather than negative tracking.
- Use heavy grotesk sans headlines with calm light-weight body copy.
- Oversized pale background words can sit behind hero headings, but must be low contrast and not become a decorative grid.
- Evidence: home-desktop.json computed body/font/nav/h1 samples.
- Evidence: about-desktop-clean-top.png and engine-desktop-clean-top.png show hero typography.

### Spacing

- Base unit: 8px with Bootstrap-like utility increments
- Section gaps: Hero sections often occupy 70-100vh desktop., Route pages use large 96-160px vertical breathing room before and after hero copy., Media grids use 24-48px gutters; footer columns use 40-80px top rhythm.
- Component gaps: Nav horizontal gaps around 48-70px., Two-column copy blocks split around center with wide gutters., CTA + logo clusters use 24px gaps.
- Evidence: screenshots of clean route tops, platform menu, footer, and computed rect samples in DOM JSON.

### Shape And Elevation

- Radii: Most media and layout surfaces are 0px hard rectangles., CTA buttons use moderate radius from .rounded utility, approximately 10px., Circular controls appear on homepage bottom controls and video play overlays.
- Borders: Thin #dee2e6 or gray hairlines for nav/menu/footer section boundaries., No heavy border card system.
- Shadows: Avoid conventional card shadows., Material objects use rendered light/shadow, not UI shadow boxes.
- Evidence: CSS .rounded: .625rem, border utilities, screenshots of rectangular media and circular play controls.

### Motion

- Durations: 0.25s for color picker collapse/opacity., 0.5s transition classes for menu and parent-item interactions., Timed homepage tagline changes every roughly 0.8-1.0s in captured samples.
- Easing: cubic-bezier(.55,.055,.675,.19) on color picker collapse., Standard ease/transition utilities for route/nav hover.
- Patterns: Canvas fabric spheres and circular ring as ambient material theatre., Large mega-menu reveal on nav hover., CTA hover should be crisp, not springy., Video/gallery cards use centered circular play overlay., Page content scrolls in calm vertical bands with no parallax-heavy clutter.
- Evidence: home-timed-0/1/2.png
- Evidence: home-nav-3d-hover-mega-menu.png
- Evidence: home-cta-hover.png
- Evidence: CSS transition samples in style-00.css and DOM JSON.

## Layout Patterns

- **Material Theatre Home**: A full-viewport color canvas with minimal white navigation, floating material objects, a circular center mark/ring, and small bottom controls. It gives the brand a tactile material-first opening without conventional cards. Responsive: Desktop spreads objects around the viewport; mobile keeps the central ring, a few cropped material objects, and a compact hamburger header. Reuse for: product landing hero, material library entry, simulation or texture product opening Evidence: home-desktop-first.png, home-mobile-first.png, home-timed-0/1/2.png, home-desktop.json canvas count 2
- **White Technical Route Hero**: A quiet white canvas with one small pale eyebrow, an oversized heavy black headline, pale gray subcopy, optional giant low-opacity background word, and one precise CTA. Responsive: Desktop centers or left-aligns the headline with wide margins; mobile centers and wraps with compact but still heavy type. Reuse for: product page, API page, company page, service page Evidence: about-desktop-clean-top.png, engine-desktop-clean-top.png, api-desktop-clean-top.png, about-mobile-first.png
- **Flat Theme Band**: A full-width, hard-edge colored section introduces a route-specific product or plugin, often with white text, a hard media asset, and a compact CTA/logo cluster. Responsive: Desktop uses split layout with large text left and media right; mobile stacks while preserving the flat color block. Reuse for: plugin announcement, render engine feature, campaign banner, integration panel Evidence: 3d-textures-desktop-clean-top.png, engine-desktop-clean-top.png
- **Platform Mega Menu**: A hover-revealed navigation layer with two columns of pale platform names, a slim active underline, and a hard rectangular preview image. It reads like a compatibility library rather than a marketing menu. Responsive: Desktop hover menu; mobile collapses to hamburger and should avoid exposing dense columns unless opened intentionally. Reuse for: partner catalog, integration matrix, resource navigation Evidence: home-nav-3d-hover-mega-menu.png, dom nav text samples
- **Hard Media Gallery**: Rectangular images/video thumbnails arranged in a plain grid, with bold labels below and circular play overlays centered on media. Responsive: Desktop 3-column media grid; mobile single-column stack with full-width media. Reuse for: vlogs, case studies, use cases, tutorial gallery Evidence: vlogs-desktop-first.png, vlogs-mobile-scroll.png
- **Two-Column Proof Copy**: After a hero or theme band, pair a bold short proof paragraph with a lighter explanatory paragraph. The contrast is semantic rather than boxed. Responsive: Desktop uses two columns with large gutters; mobile stacks with generous spacing. Reuse for: value proposition, technical explanation, customer workflow proof Evidence: services-desktop-clean-top.png, 3d-textures-desktop-clean-top.png

## Component Recipes

### Route Header Navigation

**Visual Rules**
- Use a white or transparent nav depending on hero background.
- Keep links as bare text, not pills.
- Use route accent only in a small mark or logo label; body navigation stays gray/ink.
- Use a thin underline for active/hover top navigation.

**States**
- Default gray/white depending on background.
- Hover reveals mega-menu for catalog-heavy nav items.
- Mobile collapses to a simple two-line hamburger.

**Implementation Notes**
- Make hover menus keyboard reachable with focus-within.
- Avoid source logo and exact wordmark unless licensed; use a generic circular material mark.

**Evidence**
- home-desktop-first.png
- services-desktop-clean-top.png
- home-nav-3d-hover-mega-menu.png

### Heavy Material Hero

**Visual Rules**
- Use one oversized black headline with compact line height.
- Place pale support text far enough below to create air.
- Optional pale background word can be huge and almost invisible.
- One synthetic material object or hard media block may balance the text.

**States**
- Default static hero.
- Scroll should move to content bands without overlapping hero text.
- Reduced motion should keep material object static.

**Implementation Notes**
- Do not copy source fabric scans; create CSS/canvas woven textures or user-provided assets.
- Keep the hero readable before loading decorative materials.

**Evidence**
- about-desktop-clean-top.png
- services-desktop-clean-top.png
- engine-desktop-clean-top.png

### Synthetic Fabric Material Object

**Visual Rules**
- Use procedural woven texture, fine thread lines, soft rendered shading, and cropped object placement.
- Objects can be spheres, draped cloth silhouettes, swatches, or folded textile planes.
- Texture detail should communicate material simulation, not generic 3D decoration.

**States**
- Ambient rotation or subtle weave shimmer.
- No pointer-following halo or bubble.
- Reduced motion freezes animation.

**Implementation Notes**
- Canvas is appropriate for woven surfaces and sphere shading.
- CSS gradients may be used inside texture assets, but avoid page-level gradient backgrounds.

**Evidence**
- home-desktop-first.png
- home-mobile-first.png
- home-desktop.json canvas count 2
- services-desktop-clean-top.png draped textile render

### Platform List Panel

**Visual Rules**
- Use large light-gray platform names in two columns.
- Pair with a hard rectangular product/media preview.
- Keep the panel on white with hairline separators and a single active underline.

**States**
- Hovering a platform can darken text and update preview.
- Focus state should outline or invert the active item for accessibility.

**Implementation Notes**
- Use fictional platform labels or generic integration names unless the user supplies permitted partner names.
- Avoid using real partner logos from the source.

**Evidence**
- home-nav-3d-hover-mega-menu.png
- 3d-textures-desktop.json platform nav texts

### Code/Data Panel

**Visual Rules**
- Use an isolated dark rectangular block for API or structured product data.
- Keep syntax colors restrained: cyan, violet, and muted green on near-black.
- The rest of the page remains white and airy.

**States**
- Optional copy button with clear focus and hover state.
- Loading state can show row skeletons rather than spinner overlays.

**Implementation Notes**
- Only use a code panel where the content is API/product-data oriented; do not turn the whole template into a terminal.

**Evidence**
- api-desktop-first.png
- api-desktop-scroll-1.png

### Media Play Card

**Visual Rules**
- Use hard rectangular thumbnail media.
- Place a centered circular play control with thin white outline.
- Put bold black title below the media, not inside a decorative card shell.

**States**
- Hover slightly lifts contrast or reveals a light play fill.
- Focus ring must be visible outside the media crop.
- Mobile cards stack with consistent vertical rhythm.

**Implementation Notes**
- Use generated or user-owned thumbnails; do not include source video stills.

**Evidence**
- vlogs-desktop-first.png
- vlogs-mobile-scroll.png

### Newsletter/Footer Form

**Visual Rules**
- Footer is white with thin top border, compact link columns, an email input, and black submit button.
- Input and button sit inline on desktop and stack on mobile.
- Footer metadata uses muted gray and small text.

**States**
- Focus state on input.
- Submit button hover darkens or shifts arrow.
- Error helper sits below the input at small size.

**Implementation Notes**
- Keep legal/contact labels fictional or project-specific.

**Evidence**
- home full DOM footer sample
- contact-desktop-first.png

## Iconography And Media

- Icon style: minimal circular brand-like marks, thin line arrows, hamburger lines, circular play buttons; source includes inline SVG social icons but public derivatives should use open icon sets or simple geometric symbols
- Image style: hard rectangular fabric/product/media imagery, 3D textile previews, draped cloth renderings, video thumbnails, and synthetic material swatches
- Use procedural canvas/CSS weave textures instead of source fabric scans.
- Use fictional partner/platform names and abstract marks instead of real partner logos.
- Use generated interior/product thumbnails only if licensing is clear, otherwise build vector/canvas placeholders.
- Use system sans font fallback instead of protected Flama if unavailable.
- Evidence: source-map asset_files list
- Evidence: home material sphere screenshots
- Evidence: services draped-cloth screenshot
- Evidence: vlogs media-card screenshots

## Implementation Guidance

- Start by defining design tokens, then primitives, then page patterns.
- Use framework-native conventions and existing project styling utilities where available.
- Include desktop, tablet, and mobile states.
- Verify no cross-template artifacts appear in the demo.
- If Site Coverage is page-level or partial-site, do not claim unvisited sections of the source site are represented.
- Prefer lucide or another open icon set when the target stack supports it.

## Demo QA Checklist

- Similarity to source style is treated as a near-final target and should be pushed toward 9.8+/10 after comparing source evidence, user recordings when provided, and demo screenshots.
- Interaction sensitivity is tested for hover, focus, mousemove, scroll, material changes, canvas/video/WebGL regions, and timed motion where relevant.
- The demo does not add cursor followers, bubbles, halos, stretched generic typography, or other interaction/visual layers absent from source evidence.
- Cards, tablets, controls, and text do not collide at sampled scroll offsets.
- Source-visible motion/material/scroll complexity is represented in the runnable `demo/` files with multi-frame verification.
- Source-code evidence supports the visual claims.
- Responsive layouts do not overlap, overflow, or hide core content.
- Accessibility, performance, security, and licensing checks pass.
- `qa/scorecard.json` was completed by an independent final arbiter agent/subagent; the weighted total is above 9.8, no blocking issue exists, and the latest full rework improved the score by no more than 0.5.
- If the weighted total is at or below 9.8 and the latest full rework delta is no more than 0.5, treat the result as a strategy plateau. Escalate to a stronger generic strategy such as asset fidelity, runtime visual systems, typography/lettering, interaction/scroll architecture, or component/layout systems instead of continuing tiny CSS/text/spacing tweaks.

## Avoid

- Do not clone Twinbru or use the Twinbru logo.
- Do not use source partner marks or exact platform/client names unless licensed.
- Do not replace the textile material vocabulary with generic gradients, bento cards, or terminal UI.
- Do not add pointer-following lights, bubbles, or halos.
- Do not rely on static panels only; include procedural textile/material motion when building a demo.
- Do not use traits listed in Observed Absences.
- Do not describe a single sampled page as the whole source website.
- Do not add a technical grid, paper grid, blueprint background, gradient wash, dark shell, 3D scene, bento card system, or terminal UI unless it is source-backed.
- Do not use the original site's logos, trademarks, proprietary screenshots, illustrations, paid fonts, private data, or marketing copy unless the user confirms they own or license them.
