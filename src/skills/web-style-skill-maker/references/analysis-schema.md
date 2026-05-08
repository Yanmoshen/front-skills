# Style Analysis Schema

Use this structure for `references/style-analysis.json`. Keep values evidence-based. Every major claim must reference source, DOM, CSS, screenshot, or interaction evidence.

```json
{
  "source": {
    "url": "https://example.com",
    "site_name": "Example",
    "site_slug": "example",
    "output_folder": "front-example",
    "captured_at": "YYYY-MM-DD",
    "viewports": ["1440x900", "1024x768", "390x844"],
    "limitations": []
  },
  "source_code": {
    "html_files": [],
    "css_files": [],
    "script_files": [],
    "font_files": [],
    "asset_files": [],
    "css_variables": [],
    "media_queries": [],
    "keyframes": [],
    "dom_landmarks": [],
    "evidence_files": [],
    "frontend_runtime_audit": {
      "reports": [],
      "hydrated_dom_reports": [],
      "computed_style_reports": [],
      "network_reports": [],
      "resource_inventory_reports": [],
      "coverage_reports": [],
      "font_reports": [],
      "css_rule_reports": [],
      "accessibility_reports": [],
      "performance_reports": [],
      "layout_audit_reports": [],
      "framework_signal_reports": []
    }
  },
  "site_sampling": {
    "entry_url": "https://example.com/deep/page",
    "canonical_origin": "https://example.com",
    "coverage_level": "site-level | page-level | partial-site",
    "route_budget": {
      "selected_default": "6-10",
      "hard_cap": 12,
      "tier_a_full_visual_routes": "3-5",
      "tier_b_quick_visual_routes": "0-5"
    },
    "discovery_methods": ["seed url", "root page", "nav anchors", "footer anchors", "robots sitemap", "sitemap.xml", "route manifest"],
    "candidate_routes": [
      {
        "url": "https://example.com/pricing",
        "source": "nav anchor",
        "archetype": "pricing",
        "priority": 90,
        "decision": "selected | skipped | blocked | duplicate",
        "reason": "distinct pricing page"
      }
    ],
    "selected_routes": [
      {
        "url": "https://example.com/pricing",
        "archetype": "pricing",
        "tier": "A | B | C",
        "evidence_files": []
      }
    ],
    "skipped_route_classes": [
      {
        "pattern": "/blog/*",
        "reason": "many duplicate article templates; sampled index plus one representative article"
      }
    ],
    "stop_reason": "route budget reached | no new design signals after two archetypes | public routes exhausted | access blocked",
    "coverage_summary": "short statement of what page types were covered and what remains unknown"
  },
  "visual_evidence": {
    "screenshots": [],
    "sections_sampled": [],
    "computed_style_samples": [],
    "pixel_or_screenshot_comparisons": [],
    "playwright_motion_capture": {
      "videos": [],
      "traces": [],
      "reports": [],
      "screenshots": [],
      "hover_probes": [],
      "mousemove_probes": [],
      "scroll_probes": [],
      "reduced_motion_reports": [],
      "runtime_signal_reports": []
    },
    "runtime_visual_system": {
      "tier": "css-static | svg-vector | canvas-2d | webgl-3d | frame-sequence | video-motion | mixed | unknown",
      "source_signals": [
        "canvas count/context",
        "webgl/three/babylon/r3f/lottie/rive/gsap/framer signals",
        "glb/gltf/hdr/ktx2/basis/wasm files",
        "normal/roughness/diffuse/albedo/reflection/displacement texture maps",
        "numbered frame sequence or video files"
      ],
      "minimum_demo_tech": "css/html | svg | canvas-2d | three.js/webgl | frame-sequence | video-like canvas",
      "object_fidelity_checks": [
        "volume silhouette",
        "directional highlight and terminator",
        "cast/contact shadow",
        "texture follows curvature",
        "occlusion/z-depth",
        "multi-frame motion or material change"
      ],
      "downgrade_risks": [],
      "evidence": []
    }
  },
  "interaction_evidence": {
    "hover_states": [],
    "focus_states": [],
    "mousemove_effects": [],
    "scroll_effects": [],
    "timed_animations": [],
    "lazy_loaded_states": [],
    "not_observed": []
  },
  "observed_absences": [
    {
      "trait": "no visible page-level grid background",
      "evidence": "desktop and mobile screenshots plus CSS background audit",
      "do_not_generate": ["technical grid", "paper grid", "blueprint lines"]
    }
  ],
  "identity": {
    "site_type": "saas | ai-product | dashboard | docs | editorial | ecommerce | portfolio | event | learning | other",
    "audience": "primary audience",
    "design_personality": ["precise", "warm", "technical"],
    "summary": "one short paragraph"
  },
  "tokens": {
    "colors": [
      {
        "name": "background",
        "value": "#ffffff",
        "usage": "page background",
        "confidence": "measured | inferred | unknown",
        "evidence": "computed body background"
      }
    ],
    "typography": {
      "font_families": [],
      "scale": [],
      "weights": [],
      "line_heights": [],
      "letter_spacing": [],
      "notes": [],
      "evidence": []
    },
    "spacing": {
      "base_unit": "4px | 8px | inferred",
      "section_gaps": [],
      "component_gaps": [],
      "evidence": []
    },
    "shape": {
      "radii": [],
      "borders": [],
      "shadows": [],
      "evidence": []
    },
    "motion": {
      "durations": [],
      "easing": [],
      "interaction_patterns": [],
      "evidence": []
    }
  },
  "layout_patterns": [
    {
      "name": "pattern name",
      "description": "how it works",
      "responsive_behavior": "desktop/mobile differences",
      "reuse_for": ["page type or component"],
      "evidence": []
    }
  ],
  "component_recipes": [
    {
      "component": "Button",
      "visual_rules": [],
      "states": [],
      "implementation_notes": [],
      "evidence": []
    }
  ],
  "iconography_and_media": {
    "icon_style": "stroke | filled | mixed | custom | none",
    "image_style": "photo | product screenshot | illustration | abstract | video | 3d | none",
    "safe_substitutions": [],
    "evidence": []
  },
  "contamination_checks": {
    "forbidden_without_evidence": [],
    "cross_template_risks": [],
    "source_traits_not_to_copy": []
  },
  "skill_candidate": {
    "suggested_name": "front-example",
    "scope": "what the generated skill should help build",
    "tags": [],
    "avoid": []
  },
  "qa": {
    "minimum_score": 9.8,
    "iteration_stop_rule": {
      "required_score_above": 9.8,
      "max_latest_full_rework_delta": 0.5
    },
    "plateau_escalation": {
      "trigger": "score <= 9.8 and latest_full_rework_delta <= 0.5",
      "allowed_strategies": [
        "asset-fidelity upgrade",
        "runtime visual-system upgrade",
        "typography and lettering upgrade",
        "interaction and scroll-architecture upgrade",
        "component and layout-system upgrade"
      ],
      "forbidden_response": "continuing only small CSS/text/spacing tweaks"
    },
    "blocking_rules": [],
    "required_demo_checks": []
  }
}
```

## Confidence Labels

- `measured`: directly read from source code, computed styles, DOM, screenshots, or interaction traces.
- `inferred`: derived from partial evidence and explicitly marked as inference.
- `unknown`: blocked by auth, bot protection, lazy loading, missing assets, minified code, or inaccessible state.
- `absent`: actively checked and not observed.

## Minimum Useful Analysis

A usable analysis must include:

- source URL, site name, site slug, and output folder
- site sampling inventory with coverage level, selected routes, skipped route classes, and stop reason
- source HTML/CSS/JS evidence or a clear source-access limitation
- frontend runtime audit evidence for seed and Tier A routes: hydrated DOM, computed style samples, CSS rules, fonts, network/resources, JS/CSS coverage, accessibility summary, performance metrics, layout overflow, controls/forms, and framework/runtime signals
- at least five color/token observations with evidence
- typography notes with measured or inferred font data
- two layout patterns with responsive notes
- three component recipes with states
- interaction evidence or explicit motion absences
- Playwright motion capture evidence for Tier A routes: video, trace, screenshots, JSON reports, hover/mousemove/scroll probes, and reduced-motion fallback when relevant
- runtime visual-system tier, especially when the source contains canvas/WebGL/video/3D/material/frame-sequence evidence and therefore needs a minimum demo technology tier
- at least three observed absences to prevent hallucinated traits
- one licensing-safe substitution note
- required QA checks for the demo
