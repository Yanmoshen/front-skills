# Blocking Rules

Any one of these fails the generated skill and demo regardless of numeric score:

- User's explicit visual or interaction requirement is missing.
- Source style is seriously misclassified.
- Demo contains a visual trait not present in source evidence, such as an invented grid, gradient, dark shell, bento layout, or 3D scene.
- Demo adds a custom cursor follower, bubble, halo, magnetic pointer, or pointer overlay not present in source evidence, especially after the user rejects it.
- Demo uses a CSS/canvas pseudo-halo, radial hover glow, or broad pointer spotlight that visually behaves like a custom cursor effect without source evidence.
- Mobile or desktop core path is unusable.
- Text, controls, or media visibly overlap or overflow.
- Important cards, tablets, controls, or text collide at any normal scroll offset.
- Sticky or long-scroll panels crop or exit prematurely because their scroll track/container was not implemented or tested.
- Custom source lettering is replaced by generic stretched text.
- Hover, mousemove, scroll, or timed motion that defines the source is not tested.
- Source has visible canvas/WebGL/video/material/scroll motion, but the demo only implements static panels or tiny CSS drift.
- User-reported hover, pointer, silver/metallic, or location-specific effects are dismissed without targeted retesting.
- Runnable demo files under `demo/` are missing.
- QA evidence is missing.
- Local paths, credentials, private URLs, or user-only deployment data are exposed.
- Unauthorized logos, screenshots, illustrations, paid fonts, or exact copy are included.
- Generated skill is a single `SKILL.md` instead of a `front-<site-slug>` folder.
- Score at or below 9.8 is treated as finished, or the iteration plateau rule is skipped.
- A user-provided low score or explicit rejection is ignored during calibration of the final score.
