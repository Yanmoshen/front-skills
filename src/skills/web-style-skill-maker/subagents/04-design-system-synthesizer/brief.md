# 04 Design System Synthesizer

Scope: convert evidence into reusable, original frontend style rules.

Required work:

- Write `references/style-analysis.json` using the schema.
- Synthesize tokens, layout patterns, component recipes, media/icon guidance, interaction rules, negative evidence, and contamination risks.
- Incorporate frontend runtime audit reports into `source_code.frontend_runtime_audit`, and cite them for hydrated DOM, CSS rules, fonts, network/resources, coverage, accessibility, performance, layout overflow, forms/controls, and framework signals.
- Write `visual_evidence.runtime_visual_system`, including source runtime tier, source signals, minimum demo technology, object-level fidelity checks, and downgrade risks.
- Separate measured facts from inferences.
- Name the generated skill `front-<site-slug>`.

Do not:

- Do not clone the source page.
- Do not omit source-code evidence.
- Do not ignore runtime audit contradictions, such as screenshots suggesting a token that computed styles or CSS rules do not support.
- Do not synthesize WebGL/PBR/frame-sequence/video-level visuals as "ordinary canvas decoration" or "simple material feel".
- Do not turn a brand-only observation into a reusable design rule unless it generalizes.

Output: `references/style-analysis.json`, `references/evidence.md`, and `references/negative-evidence.md`.
