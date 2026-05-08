# QA Scorecard

Use this scorecard after a demo has been built from a generated style skill. Scoring must be performed by an independent final arbiter agent/subagent, not by the implementation agent and not by the score script.

`scripts/score_extraction.py` is only a calculator and Markdown formatter. It may run after the independent arbiter has inspected the evidence, filled `qa/scorecard.json`, and recorded the scoring review metadata.

## Independent Arbiter Requirements

- The arbiter must be separate from the agents that extracted the style, synthesized the skill, and implemented or reviewed the demo.
- The arbiter must inspect source evidence, DOM/CSS evidence, motion evidence, screenshots, demo notes, and all subagent findings.
- The arbiter must open or run the actual `demo/index.html` files and inspect the demo at desktop, tablet, and mobile sizes.
- When the source has canvas/WebGL/video/material/scroll motion, the arbiter must review multi-frame or video/pixel-diff evidence. DOM computed style alone is not enough to approve motion.
- When the user provides a screen recording, the arbiter must review sampled frames from that recording and explicitly compare the demo against user-visible behavior.
- The arbiter must check for overreach: custom cursor followers, bubbles, halos, decorative overlays, or typography substitutions that are not present in source evidence.
- The arbiter must check for visual overreach even when no matching DOM element exists: broad radial glows, pseudo-element spotlights, and canvas halos count as cursor effects when they follow the pointer.
- The arbiter must inspect multiple scroll offsets and fail meaningful card/tablet/control/text collisions.
- The arbiter must force instant scroll during QA, record the actual `scrollY`, and inspect sticky/scroll-track behavior for cropped or prematurely exiting panels.
- The arbiter must incorporate user calibration. If the user manually rates a previous demo around 8/10 or rejects named defects, scores above 9.8 are impossible until each named defect is fixed and retested.
- The arbiter must fill every dimension with a numeric score, responsible subagent, evidence, and required fix when applicable.
- The scorecard must include `scoring_review.arbiter_role`, `scoring_review.independent_from`, `scoring_review.evidence_reviewed`, `scoring_review.demo_reviewed`, and `scoring_review.judgment_notes`.
- Running the script without this independent review is invalid QA.

## Weighted Dimensions

| Dimension | Weight | Pass Standard |
|---|---:|---|
| Similarity to source style | 1.5 | Layout rhythm, hierarchy, palette, typography, component language, and mood match the evidence without cloning. |
| Interaction sensitivity and motion fidelity | 1.0 | Hover, focus, mousemove, scroll, timing, easing, and dynamic changes behave like the source where observed. |
| Motion/material complexity and scroll fidelity | 1.0 | Canvas/WebGL/video-like visuals, material/highlight behavior, continuous motion, sticky/scroll narratives, and multi-frame timing match the source's perceived complexity. |
| Source-code evidence coverage | 1.1 | Claims are backed by source HTML/CSS/JS, DOM, computed styles, screenshots, or explicit inference notes. |
| Production maintainability | 1.1 | Components, tokens, naming, states, and responsive rules are clean enough for real frontend work. |
| Responsive visual stability | 1.1 | Desktop, tablet, and mobile have no overlap, unreadable text, broken controls, or horizontal overflow. |
| Accessibility | 1.0 | Semantics, keyboard access, focus states, contrast, motion preferences, and readable text pass. |
| Content and brand-tone fit | 0.9 | Copy style and information density fit the source category without exposing internal process text. |
| Performance and runtime stability | 0.9 | Animation cost, media weight, load behavior, and error states are reasonable. |
| Security, privacy, and licensing safety | 0.8 | No unsafe scripts, private data, unauthorized assets, copied logos, or hidden tracking. |
| Reproducibility and artifact completeness | 0.6 | Work folder, evidence, QA files, and source limitations are complete and repeatable. |

## Release Gate

- `score > 9.8`, no blocking issues, and latest full rework delta `<= 0.5`: stop and publish.
- `9.0 <= score <= 9.8` or latest full rework delta `> 0.5`: continue; rework failed and affected dimensions.
- `8.0 <= score < 9.0`: fail; rework failed dimensions and affected dimensions.
- `score < 8.0`: fail; return to source evidence and regenerate.
- Any blocking issue: fail regardless of score.

Hard caps:

- If `demo/index.html`, `demo/styles.css`, or `demo/script.js` is missing, reproducibility is capped at 5.0 and release fails.
- If the source visibly uses canvas/WebGL/video/material motion but the demo uses only static cards or tiny CSS drift, similarity is capped at 8.0 and motion/material complexity is capped at 6.0.
- If motion evidence does not include at least three time samples or an equivalent video/pixel-diff record, interaction sensitivity and motion/material complexity are capped at 7.0.
- If a user-reported interaction was not reproduced, the arbiter must require a targeted retest before treating it as absent.
- If the demo adds a site-level cursor follower, bubble, halo, or pointer overlay not shown by source evidence, interaction sensitivity is capped at 7.5 and the issue is blocking when the user explicitly rejects it.
- If the demo adds a pointer-following visual halo/spotlight through CSS, canvas, SVG, or pseudo-elements, apply the same cap as a cursor follower even when no cursor element is present in the DOM.
- If normal scrolling causes independent cards/tablets/controls/text to overlap, responsive visual stability is capped at 7.0 and the issue is blocking.
- If a sticky/scroll panel crops important content or exits prematurely because the scroll track is too short or untested, responsive visual stability is capped at 8.0 and scroll fidelity is capped at 8.0.
- If custom source lettering is replaced by generic stretched text, similarity is capped at 8.0.
- If the user has given a lower manual score for a prior iteration, the final score may improve only through documented fixes tied to that feedback; do not jump from a rejected ~8/10 demo to release-quality scoring without evidence.

## Iteration Stop Rule

Record every scored demo in `qa/iteration-history.json`.

The process may stop only when:

- the latest score is greater than 9.8
- there are no blocking issues
- the latest full rework improved the score by no more than 0.5 points

If the score is above 9.8 but the latest rework improved more than 0.5, continue one more iteration to prove convergence.

## Required Failure Explanation

Every failed dimension must include:

- responsible subagent
- failed artifact or workflow step
- evidence proving the failure
- precise remediation
- required recheck scope
