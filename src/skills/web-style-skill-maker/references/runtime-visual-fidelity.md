# Runtime Visual Fidelity

Use this to decide whether a source visual requires CSS, SVG, Canvas 2D, WebGL/Three.js, frame sequences, or video-level implementation. These rules are generic and not site-specific.

## Classify The Runtime Tier

Record the minimum acceptable implementation tier for every core visual object in `references/style-analysis.json`:

- `css-static`: color, type, borders, shadows, ordinary images, layout, and simple transitions.
- `svg-vector`: vector paths, lettering, masks, icon systems, stroke animation, or geometric illustration.
- `canvas-2d`: 2D procedural texture, particles, pixel drawing, flat noise fields, or non-PBR material hints.
- `webgl-3d`: real volume, camera, perspective, PBR materials, normal/roughness/reflection maps, GLB/GLTF, shadows, occlusion, or interactive lighting. Use WebGL/Three.js/Babylon/React Three Fiber unless an original high-fidelity frame-sequence substitute is deliberately chosen.
- `frame-sequence`: numbered image sequences, sprites, scroll frames, or pre-rendered 3D. Rebuild with original frame sequences, sprite sheets, or video-like canvas.
- `video-motion`: video, rendered clips, video masks, or live-action/CG motion. Rebuild with original video, generated frames, canvas composition, or an equivalent runtime.

## Source Signals

Escalate analysis when source evidence includes any of these:

- `<canvas>`, WebGL contexts, Three/Babylon/R3F/GSAP/Lenis/Lottie/Rive/Framer runtimes.
- `.glb`, `.gltf`, `.bin`, `.hdr`, `.exr`, `.ktx2`, `.basis`, or `.wasm`.
- Asset names containing `normal`, `roughness`, `metalness`, `diffuse`, `albedo`, `ao`, `reflection`, `displacement`, or `bump`.
- `/frames/`, `sequence`, `sprite`, or many numbered webp/png/jpg assets.
- User recordings showing volume, material highlights, texture curvature, shadows, occlusion, camera motion, or scroll-driven material changes.

## Browser Evidence

Use `scripts/playwright_motion_capture.mjs` for browser-reachable Tier A routes whenever runtime visuals are possible. Preserve the video, trace, screenshots, JSON reports, hover/mousemove probes, instant-scroll samples, wheel-scroll samples, timed frames, runtime-signal report, and reduced-motion pass when relevant. A runtime tier can be downgraded only after the browser capture and source assets both support that downgrade.

## Technology Matrix

- CSS/HTML: static UI, ordinary cards, buttons, text, color bands, and simple transitions.
- SVG: signature line art, path lettering, pattern masks, stroke animation, and scalable geometry.
- Canvas 2D: woven noise, flat texture fields, particles, hand-drawn/data fields, and non-realistic 3D hints.
- Three.js / Babylon.js / React Three Fiber: spheres, cloth, product models, cameras, PBR, normal maps, environment reflections, shadows, occlusion, and real 3D interaction.
- GLSL shader / WebGL materials: refraction, reflection, fluid surfaces, scan lines, normal perturbation, procedural surfaces, and post-processing.
- Frame sequences / sprites / video-like canvas: source visuals that rely on pre-rendered 3D or high-complexity motion. Do not copy source frames unless the user owns the rights.

## 3D And Material Acceptance

When the source object reads as 3D or PBR material, the demo should satisfy most of these:

- Credible volume silhouette, not a clipped 2D sticker.
- Directional highlight, terminator, shadow side, and environment/reflection layering.
- Contact or cast shadow that places the object in space.
- Texture bends with curvature, perspective, or normals; it is not a uniform grid across a circle.
- Occlusion and z-depth between foreground/background objects.
- Multi-frame rotation, floating, lighting, frame-sequence, or material change.
- Reduced-motion mode preserves a high-fidelity static composition.

## QA Caps

- Source `webgl-3d` / PBR / GLB / normal-map evidence represented by Canvas 2D circles, CSS circles, flat grids, generic gradients, or only nonblank canvas checks: similarity max 8.0 and motion/material max 6.0.
- Source `frame-sequence` or `video-motion` evidence without multi-frame or equivalent runtime replacement: interaction max 7.0 and motion/material max 6.5.
- Missing runtime tier and technology rationale when runtime evidence exists: source evidence max 8.5.
- Missing Playwright video/trace or equivalent browser-automation recording for dynamic Tier A routes: interaction and motion/material max 7.0, source evidence max 8.5.
- User recordings clearly showing 3D/material behavior without targeted demo comparison: no release.
- A nonblank canvas check is never enough by itself; compare volume, shadows, texture curvature, and multi-frame change.
