---
name: terminal-skill-marketplace-style
description: "Build original developer marketplace interfaces using this reusable frontend style language. Use when the user asks for UI, web app, landing page, dashboard, docs, or component styling that should feel technical, terminal-like, catalog-oriented, precise, open-source, playfully coded, dense but scannable."
---

# Terminal Skill Marketplace Style

## Overview

A developer marketplace interface that feels like a live SKILL.md repository browser: white grid paper, monospace headings, command prompts, file cards, syntax-colored comments, and compact filter controls turn discovery into a terminal-style browsing workflow. Build original developer marketplaces, skill catalogs, plugin registries, docs indexes, and AI tool directories with a terminal-file-browser visual language.

Source inspiration: [SkillsMP](https://skillsmp.com/zh)

## Design Principles

- Translate the source inspiration into original UI work instead of recreating one page exactly.
- Preserve the observed personality: technical, terminal-like, catalog-oriented, precise, open-source, playfully coded, dense but scannable.
- Make hierarchy obvious through spacing, contrast, and type scale before adding decoration.
- Keep components reusable across pages, states, and responsive breakpoints.
- Use accessible contrast, keyboard states, and clear interaction feedback.

## Tokens

### Colors

- `paper`: `#ffffff` for global background and terminal card surfaces (measured)
- `ink`: `#111827` for primary heading and body text (measured)
- `muted-slate`: `#5b6370` for secondary metadata, chart labels, descriptions (measured)
- `line-slate`: `#8b929e` for terminal frames, card borders, chart axes (measured)
- `code-coral`: `#cc7a60` for prompt symbols, caret blocks, large numeric values, active search borders (measured)
- `syntax-blue`: `#2f80ff` for keyword emphasis and command tokens (inferred)
- `syntax-green`: `#00a862` for comment markers and repository metadata (inferred)
- `warning-gold`: `#f0b429` for small rating and status symbols (inferred)
- `grid-line`: `rgba(17, 24, 39, 0.045)` for paper-like background grid (inferred)

### Typography

- Font families: JetBrains Mono, ui-monospace, SFMono-Regular, system-ui
- Scale: 12px utility labels, 14px nav and metadata, 16px code/body rows, 30px section headings, 60px desktop hero, 36px mobile hero
- Weights: 400 regular, 500 navigation, 700 section headings, 800 hero display
- Line heights: 20px compact controls, 24px code/body, 36px section heading, 75px desktop hero
- Use monospace as a primary personality layer, not only for code snippets.
- Display headings can use negative letter spacing sparingly, while smaller UI labels should keep letter spacing normal.
- Mix monospace hero and command surfaces with system sans for long explanatory copy when readability matters.

### Spacing

- Base unit: 8px
- Section gaps: 64px top padding below sticky header, 80px page side margin on wide desktop, 40px internal section padding for marketplace blocks, 32px to 48px mobile section rhythm
- Component gaps: 8px nav/control icon gap, 12px button group gap, 16px code card internal gap, 24px card grid gap

### Shape And Elevation

- Radii: 8px compact nav and buttons, 10px search console, 12px terminal cards, 999px small floating action pill
- Borders: 1px slate terminal borders, 1px light section dividers, coral-tinted active search border, thin grid background lines
- Shadows: minimal shadows by default, soft colored shadow on primary command CTA, small hover lift for marketplace cards

### Motion

- Durations: 150-220ms for control hover, 250-320ms for card lift, 2-4s for subtle cursor, chart, or command-line loops
- Easing: ease-out, standard ease
- hover slightly lifts cards and changes border/accent color
- active controls scale down subtly
- terminal caret can blink or sweep slowly
- dynamic lists may reveal rows in a staggered rhythm

## Layout Patterns

- **code-paper-hero**: A white grid-paper page uses a monospace logo, small traffic-light dots, a large command-prompt headline, code-stat block, and comment block to explain the product as a live repository. Responsive: Desktop pairs hero copy with an analytic window; mobile stacks content, keeps the prompt mark, and crops any large side visual. Reuse for: developer marketplaces, agent skill browsers, open-source catalogs, docs-driven product launches
- **terminal-search-console**: Search appears as a framed terminal input with a file-window header, command prefix, and monospace placeholder rather than a plain form field. Responsive: Desktop spans the content width; mobile keeps the command prefix visible and lets placeholder text truncate. Reuse for: marketplace search, log explorer, AI prompt library, command palette
- **file-card-grid**: Results use compact file cards with browser dots, filename title, repository metadata, star/status value, short description, and date or version footer. Responsive: Desktop uses three columns; tablet two columns; mobile single column with dense metadata preserved. Reuse for: skill listings, package registries, plugin marketplaces, template catalogs
- **taxonomy-terminal-sections**: Occupation and category browsers are arranged as numbered cards under command-like headings such as `occupations.json` or `categories.json`. Responsive: Large grids collapse into stacked cards with numbers and counts still visible. Reuse for: category navigation, taxonomy browse pages, documentation indexes

## Component Recipes

### Command Header

**Visual Rules**
- Use a sticky white header with a monospace path-like brand mark.
- Nav items are small rounded rectangular buttons with line borders and tiny icons.
- Reserve one item for active/search state with a warm coral border.

**States**
- hover border shifts to the active accent
- active press scales to 0.95
- focus ring remains visible around every nav item

**Implementation Notes**
- Use generic icons from lucide or phosphor.
- Do not reproduce source logos or mascot marks.

### Terminal Search

**Visual Rules**
- Frame the input as a terminal window with three small dots in the header.
- Prefix input with `$ find` or another command token.
- Use monospace placeholder text and muted slate labels.

**States**
- focus highlights border in warm coral
- typing may animate a caret or command prefix
- clear button is compact and text-only

**Implementation Notes**
- Keep native input semantics and label text for accessibility.
- Use real input elements rather than decorative-only code text.

### Skill File Card

**Visual Rules**
- Top bar has traffic-light dots, filename, and star/count metadata.
- Body uses repository/source metadata in green and title/description in muted slate.
- Keep card borders crisp and backgrounds white or faintly warm.

**States**
- hover lifts 1-4px and deepens border
- focus outlines the whole card
- loading rows can use skeleton code lines

**Implementation Notes**
- Use fictitious filenames or user-owned data.
- Avoid copying real repository names from the source page.

### Code Stat Block

**Visual Rules**
- Represent metrics as assignment statements such as `const count = 128;`.
- Use syntax colors: blue keyword, dark identifier, coral value, green comment.
- Put the stat inside a border-only card on the grid-paper background.

**States**
- value may count up once on load
- hover is optional and should stay subtle

**Implementation Notes**
- Use accessible text equivalents for animated values.

### Taxonomy Card

**Visual Rules**
- Use a numbered corner, concise title, and count/summary line.
- Cards can include a faint decorative code glyph or bracket mark.
- Hover swaps border color based on category accent.

**States**
- hover lift
- focus visible
- selected state uses accent wash

**Implementation Notes**
- Use consistent card height in grids to keep scanning reliable.

## Iconography And Media

- Icon style: thin stroke icons mixed with monospace symbols, file dots, prompt arrows, brackets, and small chart glyphs
- Image style: hand-built interface mockups, terminal windows, code cards, chart frames, and taxonomy grids; no photos required
- Use generated terminal windows and fictitious file names instead of screenshots from the source marketplace.
- Use generic hand, puzzle, search, book, chart, star, and file icons from an open icon set.
- Use placeholder repository names and invented metrics unless real user data is provided.

## Implementation Guidance

- Start by defining design tokens, then implement primitive components, then page patterns.
- Use framework-native conventions and existing project styling utilities where available.
- Include complete responsive states rather than desktop-only compositions.
- Prefer lucide or another open icon set when the target stack supports it.

## Avoid

- Do not use the SkillsMP name, logo, mascot, exact counts, real listing data, or copied marketing copy.
- Do not reproduce the exact first viewport composition; treat command prompts, terminal cards, and grid paper as reusable patterns.
- Do not make every area monospace when long reading paragraphs need system-sans readability.
- Do not overuse colored category accents; keep the base interface mostly monochrome with a few syntax accents.
- Do not present copied marketplace listings, repository names, traffic-light card layouts, or metric counts as source-accurate data; invent neutral examples unless the user provides real content.
- Do not use the original site's logos, trademarks, proprietary screenshots, illustrations, paid fonts, or marketing copy unless the user confirms they own or license them.
