# Blocking Rules

Any one of these fails the generated skill and demo regardless of numeric score:

- User's explicit visual or interaction requirement is missing.
- Source style is seriously misclassified.
- Demo contains a visual trait not present in source evidence, such as an invented grid, gradient, dark shell, bento layout, or 3D scene.
- Browser-reachable seed/Tier A routes lack frontend runtime audit reports for hydrated DOM, computed styles, CSS/font/network/resource evidence, accessibility summary, performance metrics, layout overflow, and framework/runtime signals.
- Demo adds a custom cursor follower, bubble, halo, magnetic pointer, or pointer overlay not present in source evidence, especially after the user rejects it.
- Demo uses a CSS/canvas pseudo-halo, radial hover glow, or broad pointer spotlight that visually behaves like a custom cursor effect without source evidence.
- Mobile or desktop core path is unusable.
- Text, controls, or media visibly overlap or overflow.
- Important cards, tablets, controls, or text collide at any normal scroll offset.
- Sticky or long-scroll panels crop or exit prematurely because their scroll track/container was not implemented or tested.
- Custom source lettering is replaced by generic stretched text.
- Hover, mousemove, scroll, or timed motion that defines the source is not tested.
- Tier A dynamic routes lack Playwright video/trace capture or an equivalent browser-automation recording with hover, mousemove, instant-scroll, wheel-scroll, and timed-frame probes.
- Source has visible canvas/WebGL/video/material/scroll motion, but the demo only implements static panels or tiny CSS drift.
- Source has real 3D/PBR/GLB/normal-map/roughness-map/reflection-map/frame-sequence evidence, but the demo fakes it with 2D circles, generic gradients, flat grids, static stickers, or only a nonblank canvas check.
- Runtime visual tier is missing, causing WebGL/frame-sequence/video evidence to be downgraded into CSS or Canvas 2D.
- User-reported hover, pointer, material, color, lighting, or location-specific effects are dismissed without targeted retesting.
- Runnable demo files under `demo/` are missing.
- QA evidence is missing.
- Local paths, credentials, private URLs, or user-only deployment data are exposed.
- Unauthorized logos, screenshots, illustrations, paid fonts, or exact copy are included.
- Generated skill is a single `SKILL.md` instead of a `front-<site-slug>` folder.
- Score at or below 9.8 is treated as finished, or the iteration plateau rule is skipped.
- Score at or below 9.8 with latest full rework delta `<= 0.5` is accepted as convergence instead of triggering strategy escalation.
- A plateau redo continues only tiny CSS/text/spacing tweaks when the failed evidence requires a stronger asset, runtime visual, typography, interaction/scroll, or component/layout strategy.
- A user-provided low score or explicit rejection is ignored during calibration of the final score.
