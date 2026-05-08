# 07 Performance Security QA

Scope: check runtime cost, privacy, safety, and licensing.

Required work:

- Review asset weight, image/video usage, font loading, animation cost, layout thrash risk, and error states.
- Use frontend runtime audit reports for network/resource summary, performance metrics, JS/CSS coverage, failed requests, third-party domains, font/video/image weights, framework signals, storage key names, and layout overflow evidence.
- Check third-party resources, external links, user input handling, injected HTML, telemetry, secrets, private data, and license-sensitive assets.
- Flag proprietary screenshots, logos, exact copy, or paid fonts unless rights are explicit.

Do not:

- Do not approve unauthorized source assets for similarity.
- Do not ignore poor JS/CSS coverage, failed requests, or large runtime assets when the audit reports show them.
- Do not ignore external scripts or hidden tracking.

Output: `subagents/07-performance-security-qa/findings.md`.
