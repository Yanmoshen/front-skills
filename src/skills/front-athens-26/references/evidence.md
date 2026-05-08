# Evidence Summary

- Html Files: evidence/source/index.html, evidence/source/athens-26.html, evidence/dom/hydrated-html.html
- Css Files: evidence/css/stylesheet-audit.json, evidence/css/inline-style-*.css
- Script Files: evidence/source/source-manifest.json, evidence/source/bundles/*.mjs, evidence/source/bundles/*.map
- Font Files: IBM Plex Mono 300/500/700, Albert Sans 500/700, Albertus Nova Light, Albertus Nova Regular, ABC Stefan Bubble Tight, ABC Stefan Simple, Inter
- Asset Files: Framer generated canvas/WebGL and image assets for vase, relief figures, tablets, columns, medallions, and page panels
- User Recording Frames: `evidence/motion/user-recording-frame-manifest.json` indexes seven sampled frames. Frames 02, 03, and 06 show local silver/metallic change on hovered relief figures; frame 07 shows the central blue tablet between pale relief panels.
- Negative Recording Evidence: no site-owned global cursor follower, bubble, halo, or page-level spotlight is visible; only the OS cursor appears.
- Media Queries: (min-width: 1800px), (min-width: 1400px) and (max-width: 1799.98px), (min-width: 810px) and (max-width: 1399.98px), (max-width: 809.98px)
- Keyframes: shake-override, wobble-override, bounce-override, __framer-loading-spin, pulse-*, pulse-*-icon
- Screenshots: evidence/screenshots/desktop-first-viewport.png, evidence/screenshots/desktop-full-page.png, evidence/screenshots/desktop-scroll-0.png, evidence/screenshots/desktop-scroll-1.png, evidence/screenshots/desktop-scroll-2.png, evidence/screenshots/desktop-scroll-3.png, evidence/screenshots/mobile-first-viewport.png, evidence/screenshots/mobile-full-page.png, evidence/motion/desktop-after-mouse-trace.png
- Sections Sampled: first viewport wordmark and amphora visual, facts card and relief hero, welcome statement and blue column block, checklist with roman numerals, day schedule ledger, FAQ rows
- Computed Style Samples: root background rgb(203,203,203), structural CSS grid layout, stone panels background rgb(220,219,213), radius 8px, facts inner card background rgb(232,232,232), radius 4px, primary text rgb(7,85,187), Albertus Nova Light, link hover changes blue from rgb(7,85,187) to rgb(5,68,150)
- Hover States: text links darken; user recording confirms local silvering on raised relief figures; FAQ rows use plus/minus controls.
- Mousemove Effects: no source evidence supports global pointer tracking or cursor overlay; cursor location affects only the local relief material region in the recording.
- Scroll Effects: scrolling reveals a long tiled editorial board with structural gutters, blue tablet sections, and clipped media panels.
- Timed Animations: source CSS/runtime includes shake, wobble, bounce, loading spin, and pulse keyframes; generated demos must use reduced-motion support.
