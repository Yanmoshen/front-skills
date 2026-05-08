# 05 Demo Implementation Reviewer

Scope: inspect the generated demo and skill for production maintainability.

Required work:

- Check whether the demo implements the extracted layout, components, states, and motion.
- If analysis records `runtime_visual_system`, check whether the demo reaches the minimum technology tier. When the source is WebGL/PBR/GLB/frame-sequence/video-level, 2D circles, flat grids, generic gradients, or only nonblank canvas checks cannot pass.
- For 3D/material objects, check screenshots for silhouette, lighting, shadows, occlusion, texture curvature, multi-frame change, and reduced-motion fallback.
- Search for cross-template contamination such as unrelated grids, gradients, terminal UI, dark shells, 3D objects, or bento cards.
- Review component boundaries, naming, token usage, responsive constraints, and state completeness.
- Record missing states and brittle implementation details.

Do not:

- Do not approve a demo because it is visually polished if it does not match source evidence.
- Do not let implementation convenience override evidence.
- Do not call an implementation "equivalent complexity" when it lacks the needed Three.js/WebGL/frame-sequence/video-like runtime tier.

Output: `subagents/05-demo-implementation-reviewer/findings.md`.
