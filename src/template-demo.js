import { skills } from "./skills-data.js?v=202605072040";
import {
  getInitialLanguage,
  getNextLanguage,
  normalizeLanguage,
  storeLanguage,
  translate
} from "./i18n.js?v=202605072040";
import {
  applyTheme,
  getInitialTheme,
  getNextTheme,
  storeTheme
} from "./theme.js?v=202605072040";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSkill() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("skill");
  return skills.find(skill => skill.name === requested) || skills[0];
}

function redirectStandaloneDemo(skill) {
  const href = skill?.demo?.href || "";
  if (!href || href.includes("template.html")) return false;

  window.location.replace(href);
  return true;
}

function renderSourceLink(inspiration, lang) {
  const label = translate("demo.sourceLabel", lang);
  if (!inspiration?.url) {
    return `<span>${escapeHtml(label)}: ${escapeHtml(inspiration?.name || translate("demo.unknownSource", lang))}</span>`;
  }
  return `<a class="demo-source-link" href="${escapeHtml(inspiration.url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}: ${escapeHtml(inspiration.name)}</a>`;
}

function getDemoVariant(skillName) {
  if (skillName === "gradient-fintech-platform-style") return "fintech";
  if (skillName === "terminal-skill-marketplace-style") return "terminal";
  if (skillName === "front-athens-26") return "mythic";
  if (skillName === "precision-product-workflow-style") return "workflow";
  if (skillName === "immersive-3d-learning-style") return "immersive";
  if (skillName === "monochrome-motion-agency-style") return "agency";
  return "minimal";
}

export function renderDemo(skill, { lang = "en" } = {}) {
  const language = normalizeLanguage(lang, "en");
  const displayName = skill.displayName || skill.name;
  const prompt = skill.skill?.prompt || skill.prompts?.[0] || `Use $${skill.name}.`;
  const source = skill.inspiration || { name: "Unknown source", url: "" };
  const variant = getDemoVariant(skill.name);
  const isFintech = variant === "fintech";
  const isTerminal = variant === "terminal";
  const isMythic = variant === "mythic";
  const isWorkflow = variant === "workflow";
  const isImmersive = variant === "immersive";
  const isAgency = variant === "agency";
  const heroTitle = isFintech
    ? translate("demo.fintechHeroTitle", language)
    : isTerminal
      ? translate("demo.terminalHeroTitle", language)
      : isMythic
        ? translate("demo.mythicHeroTitle", language)
        : isImmersive
          ? translate("demo.immersiveHeroTitle", language)
          : isAgency
            ? translate("demo.agencyHeroTitle", language)
            : isWorkflow
              ? translate("demo.workflowHeroTitle", language)
              : translate("demo.heroTitle", language);
  const heroBody = isFintech
    ? translate("demo.fintechHeroBody", language)
    : isTerminal
      ? translate("demo.terminalHeroBody", language)
      : isMythic
        ? translate("demo.mythicHeroBody", language)
        : isImmersive
          ? translate("demo.immersiveHeroBody", language)
          : isAgency
            ? translate("demo.agencyHeroBody", language)
            : isWorkflow
              ? translate("demo.workflowHeroBody", language)
              : translate("demo.heroBody", language);
  const features = isFintech
    ? [
        ["demo.fintechFeature.gradient", "demo.fintechFeature.gradientBody"],
        ["demo.fintechFeature.payment", "demo.fintechFeature.paymentBody"],
        ["demo.fintechFeature.metric", "demo.fintechFeature.metricBody"]
      ]
    : isTerminal
      ? [
          ["demo.terminalFeature.search", "demo.terminalFeature.searchBody"],
          ["demo.terminalFeature.cards", "demo.terminalFeature.cardsBody"],
          ["demo.terminalFeature.taxonomy", "demo.terminalFeature.taxonomyBody"]
        ]
      : isMythic
        ? [
            ["demo.mythicFeature.mosaic", "demo.mythicFeature.mosaicBody"],
            ["demo.mythicFeature.ledger", "demo.mythicFeature.ledgerBody"],
            ["demo.mythicFeature.artifacts", "demo.mythicFeature.artifactsBody"]
          ]
        : isImmersive
          ? [
              ["demo.immersiveFeature.stage", "demo.immersiveFeature.stageBody"],
              ["demo.immersiveFeature.curriculum", "demo.immersiveFeature.curriculumBody"],
              ["demo.immersiveFeature.community", "demo.immersiveFeature.communityBody"]
            ]
          : isAgency
            ? [
                ["demo.agencyFeature.video", "demo.agencyFeature.videoBody"],
                ["demo.agencyFeature.index", "demo.agencyFeature.indexBody"],
                ["demo.agencyFeature.transition", "demo.agencyFeature.transitionBody"]
              ]
            : isWorkflow
              ? [
                  ["demo.workflowFeature.shell", "demo.workflowFeature.shellBody"],
                  ["demo.workflowFeature.agent", "demo.workflowFeature.agentBody"],
                  ["demo.workflowFeature.signal", "demo.workflowFeature.signalBody"]
                ]
      : [
        ["demo.minimalFeature.grid", "demo.minimalFeature.gridBody"],
        ["demo.minimalFeature.console", "demo.minimalFeature.consoleBody"],
        ["demo.minimalFeature.motion", "demo.minimalFeature.motionBody"]
      ];

  return `
    <header class="demo-header">
      <a class="brand" href="./">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>${escapeHtml(translate("brand.name", language))}</span>
      </a>
      <code>$${escapeHtml(skill.skill?.name || skill.name)}</code>
      <div class="demo-header-actions">
        ${renderSourceLink(source, language)}
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="${escapeHtml(translate("theme.aria", language))}">
          <span class="theme-toggle__icon" aria-hidden="true"></span>
          <span class="sr-only" data-theme-label>${escapeHtml(translate("theme.toBlack", language))}</span>
        </button>
        <button class="language-toggle" type="button" data-language-toggle aria-label="${escapeHtml(translate("language.aria", language))}">${escapeHtml(translate("language.switchTo", language))}</button>
      </div>
    </header>

    <main class="demo-shell demo-shell--${escapeHtml(variant)}">
      <section class="demo-landing" aria-labelledby="demo-title">
        <div class="demo-hero">
          <p class="demo-eyebrow">${escapeHtml(displayName)}</p>
          <h1 id="demo-title">${escapeHtml(heroTitle)}</h1>
          <p>${escapeHtml(heroBody)}</p>
          <div class="demo-actions">
            <a href="#capabilities">${escapeHtml(translate("demo.viewLayout", language))}</a>
            <a href="${escapeHtml(source.url || "./")}" target="_blank" rel="noreferrer">${escapeHtml(translate("demo.sourceInspiration", language))}</a>
          </div>
        </div>
        <div class="demo-stage demo-stage--${escapeHtml(variant)}" aria-hidden="true">
          ${isFintech ? `
            <div class="fintech-ribbon"></div>
            <div class="fintech-flow">
              <span></span><span></span><span></span>
            </div>
            <div class="payment-mockup">
              <div class="payment-mockup__bar"><span></span><span></span><span></span></div>
              <div class="payment-mockup__body">
                <span class="payment-mockup__product"></span>
                <strong>$149</strong>
                <span class="payment-mockup__pay"><span></span></span>
                <span class="payment-mockup__pay payment-mockup__pay--green"><span></span></span>
                <span class="payment-mockup__field"></span>
                <span class="payment-mockup__field"></span>
                <span class="payment-mockup__field"></span>
              </div>
            </div>
            <div class="fintech-metric">
              <strong>3.8%</strong>
              <span>${escapeHtml(translate("demo.fintechMetric", language))}</span>
            </div>
          ` : isTerminal ? `
            <div class="terminal-code-stat">
              <span><em>const</em> skills = <strong>12,840</strong>;</span>
              <small>// ${escapeHtml(translate("demo.terminalStat", language))}</small>
            </div>
            <div class="terminal-search-mockup">
              <div class="terminal-window-bar">
                <span></span><span></span><span></span>
                <code>search.skills</code>
              </div>
              <div class="terminal-command-line">
                <strong>$</strong>
                <code>find</code>
                <span>agent skills, docs, workflows</span>
              </div>
            </div>
            <div class="terminal-card-stack">
              <article class="terminal-file-card">
                <div class="terminal-window-bar">
                  <span></span><span></span><span></span>
                  <code>skill-builder.md</code>
                  <b>★ 2.4k</b>
                </div>
                <p>from "open/tools"</p>
                <strong>Build reusable agent workflows with install-ready docs.</strong>
                <small>2026-05-07</small>
              </article>
              <article class="terminal-file-card terminal-file-card--ghost">
                <div class="terminal-window-bar">
                  <span></span><span></span><span></span>
                  <code>catalog-index.md</code>
                  <b>★ 980</b>
                </div>
                <p>from "market/ui"</p>
                <strong>Browse by taxonomy, usage, and update cadence.</strong>
                <small>ready</small>
              </article>
            </div>
            <div class="terminal-taxonomy">
              <span>01</span>
              <strong>tools.json</strong>
              <small>342 skills</small>
            </div>
            <div class="terminal-caret"></div>
          ` : isMythic ? `
            <div class="mythic-wordmark">
              <span>MYTH</span>
              <span>PATH</span>
            </div>
            <div class="mythic-vase-follower" data-mythic-artifact>
              <span>EVENT<br>GUIDE</span>
            </div>
            <div class="mythic-facts-card">
              <h2>THE FACTS</h2>
              <dl>
                <div><dt>D.</dt><dd>May 16 - 19</dd></div>
                <div><dt>P.</dt><dd>28 travelers</dd></div>
                <div><dt>H.</dt><dd>Harbor House</dd></div>
                <div><dt>I.</dt><dd>No work, only wonder</dd></div>
              </dl>
            </div>
            <div class="mythic-relief-panel" data-mythic-relief>
              <span></span><span></span><span></span><span></span><i></i>
            </div>
            <div class="mythic-column-card">
              <strong>WELCOME TO THE ISLAND EDITION.</strong>
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="mythic-pack-list">
              <h2>WHAT TO BRING</h2>
              <div><span>I</span><strong>Passport</strong></div>
              <div><span>II</span><strong>Flight tickets</strong></div>
              <div><span>III</span><strong>Notebook</strong></div>
              <div><span>IV</span><strong>Comfortable shoes</strong></div>
            </div>
            <div class="mythic-schedule-card">
              <header><span>DAY I</span><strong>THURSDAY</strong><span>MAY 16</span></header>
              <div><span>09:00</span><p>Breakfast and harbor walk with the team.</p></div>
              <div><span>14:00</span><p>Museum route, quiet breaks, and a shared dinner.</p></div>
            </div>
            <div class="mythic-play-medallion"><span></span></div>
          ` : isImmersive ? `
            <div class="immersive-space-scene">
              <div class="immersive-orbit immersive-orbit--wide"><span></span></div>
              <div class="immersive-orbit immersive-orbit--tilt"><span></span></div>
              <div class="immersive-cube">
                <span></span><span></span><span></span>
              </div>
              <div class="immersive-sphere immersive-sphere--coral"></div>
              <div class="immersive-sphere immersive-sphere--mint"></div>
              <div class="immersive-particles">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>
            <div class="immersive-lesson-card">
              <header>
                <span>${escapeHtml(translate("demo.immersiveModule", language))}</span>
                <strong>${escapeHtml(translate("demo.immersiveModuleTitle", language))}</strong>
              </header>
              <div class="immersive-lesson-card__metric">
                <strong>42%</strong>
                <span>${escapeHtml(translate("demo.immersiveMetric", language))}</span>
              </div>
              <div class="immersive-lesson-rows">
                <span><i></i> ${escapeHtml(translate("demo.immersiveLessonOne", language))}</span>
                <span><i></i> ${escapeHtml(translate("demo.immersiveLessonTwo", language))}</span>
                <span><i></i> ${escapeHtml(translate("demo.immersiveLessonThree", language))}</span>
              </div>
            </div>
            <div class="immersive-module-map">
              <span class="is-active">01</span>
              <span>02</span>
              <span>03</span>
              <span>04</span>
              <span>05</span>
              <b></b>
            </div>
            <div class="immersive-proof-card">
              <strong>${escapeHtml(translate("demo.immersiveProofTitle", language))}</strong>
              <p>${escapeHtml(translate("demo.immersiveProofBody", language))}</p>
              <span>${escapeHtml(translate("demo.immersiveProofAction", language))}</span>
            </div>
            <div class="immersive-cta-pill">${escapeHtml(translate("demo.immersiveCta", language))} <span></span></div>
          ` : isAgency ? `
            <div class="agency-video-frame">
              <div class="agency-film-grain"></div>
              <div class="agency-video-bars">
                <span></span><span></span><span></span><span></span>
              </div>
              <div class="agency-video-title">FRAME 04 / CUT 12</div>
              <div class="agency-play-cue"><span></span> ${escapeHtml(translate("demo.agencyWatch", language))}</div>
            </div>
            <div class="agency-topline">
              <strong>STUDIO</strong>
              <span>${escapeHtml(translate("demo.agencyMenu", language))}</span>
            </div>
            <div class="agency-work-index">
              <header>${escapeHtml(translate("demo.agencyIndexTitle", language))}</header>
              <div class="is-active"><span>[01]</span><strong>${escapeHtml(translate("demo.agencyWorkOne", language))}</strong></div>
              <div><span>[02]</span><strong>${escapeHtml(translate("demo.agencyWorkTwo", language))}</strong></div>
              <div><span>[03]</span><strong>${escapeHtml(translate("demo.agencyWorkThree", language))}</strong></div>
            </div>
            <div class="agency-client-column">
              <span>${escapeHtml(translate("demo.agencyClientOne", language))}</span>
              <span>${escapeHtml(translate("demo.agencyClientTwo", language))}</span>
              <span>${escapeHtml(translate("demo.agencyClientThree", language))}</span>
            </div>
            <div class="agency-timecode">CAMPAIGN<br>01:00</div>
            <div class="agency-scroll-cue">${escapeHtml(translate("demo.agencyCue", language))} ↓</div>
            <div class="agency-marquee">
              <span>BOLD WORK / FAST CUTS / CLEAN FRAME / ORIGINAL MOTION /</span>
            </div>
            <div class="agency-transition-slices">
              <span></span><span></span><span></span>
            </div>
          ` : isWorkflow ? `
            <div class="workflow-app-shell">
              <aside class="workflow-sidebar">
                <strong>Acme</strong>
                <span class="is-active">Launch quality</span>
                <span>Agent tasks</span>
                <span>Roadmap</span>
                <span>Pulse</span>
              </aside>
              <section class="workflow-issue-panel">
                <header><strong>Faster onboarding</strong><span>OPS-2048</span></header>
                <h2>Reduce setup time for new teams</h2>
                <p>Render the workspace checklist before external tools finish syncing.</p>
                <div class="workflow-activity">
                  <span></span><span></span><span></span>
                </div>
              </section>
              <aside class="workflow-meta-panel">
                <span><i></i> In progress</span>
                <span><i></i> High signal</span>
                <span><i></i> Agent ready</span>
              </aside>
            </div>
            <div class="workflow-agent-card">
              <header><strong>Codex Agent</strong><button type="button" tabindex="-1">×</button></header>
              <p>I found the setup bottleneck and opened a patch.</p>
              <code>Thinking...</code>
              <div class="workflow-agent-steps">
                <span>Search repo context</span>
                <span>Draft implementation</span>
                <span>Open review</span>
              </div>
            </div>
            <div class="workflow-roadmap">
              <span></span><span></span><span></span>
              <b></b><b></b><b></b>
            </div>
            <div class="workflow-diff-card">
              <header>src/workspace/onboarding.tsx</header>
              <div><span>07</span><code>- waitForAllIntegrations()</code></div>
              <div><span>08</span><code>+ renderChecklistFirst()</code></div>
              <div><span>09</span><code>+ hydrateSignals()</code></div>
            </div>
            <div class="workflow-chart-card">
              <strong>Cycle time by agent</strong>
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          ` : `
            <div class="demo-console">
              <div class="demo-console__bar">
                <span></span><span></span><span></span>
              </div>
              <div class="demo-console__body">
                <div class="demo-metric">
                  <strong>24 ms</strong>
                  <span>${escapeHtml(translate("demo.metricLabel", language))}</span>
                </div>
                <div class="demo-code">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div class="demo-deploy-rail">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
            <div class="demo-orbit demo-orbit--a"></div>
            <div class="demo-orbit demo-orbit--b"></div>
            <div class="demo-spectrum"></div>
          `}
        </div>
      </section>

      <section id="capabilities" class="demo-feature-grid" aria-label="${escapeHtml(translate("demo.capabilities", language))}">
        ${features.map(([titleKey, bodyKey], index) => `
          <article class="demo-feature demo-feature--${escapeHtml(variant)}">
            <span class="demo-feature__index">0${index + 1}</span>
            <h2>${escapeHtml(translate(titleKey, language))}</h2>
            <p>${escapeHtml(translate(bodyKey, language))}</p>
          </article>
        `).join("")}
      </section>
      <section class="demo-skill-call" aria-label="${escapeHtml(translate("demo.skillCall", language))}">
        <span>${escapeHtml(translate("demo.skillCall", language))}</span>
        <code>${escapeHtml(prompt)}</code>
      </section>
    </main>
  `;
}

const root = typeof document === "undefined" ? null : document.querySelector("#template-demo-root");
if (root) {
  const skill = getSkill();
  if (!redirectStandaloneDemo(skill)) {
    let language = getInitialLanguage(window);
    let theme = getInitialTheme(window);

    function render() {
      const variant = getDemoVariant(skill.name);
      applyTheme(document, theme);
      document.body.classList.toggle("demo-page--fintech", variant === "fintech");
      document.body.classList.toggle("demo-page--terminal", variant === "terminal");
      document.body.classList.toggle("demo-page--mythic", variant === "mythic");
      document.body.classList.toggle("demo-page--workflow", variant === "workflow");
      document.body.classList.toggle("demo-page--immersive", variant === "immersive");
      document.body.classList.toggle("demo-page--agency", variant === "agency");
      document.body.classList.toggle("demo-page--minimal", variant === "minimal");
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      document.title = `${skill.displayName || skill.name} ${translate("demo.titleSuffix", language)}`;
      root.innerHTML = renderDemo(skill, { lang: language });
      const themeButton = root.querySelector("[data-theme-toggle]");
      const nextTheme = getNextTheme(theme);
      const themeLabel = translate(nextTheme === "black" ? "theme.toBlack" : "theme.toWhite", language);
      themeButton?.setAttribute("aria-label", `${translate("theme.aria", language)}: ${themeLabel}`);
      themeButton?.setAttribute("title", themeLabel);
      themeButton?.querySelector("[data-theme-label]")?.replaceChildren(themeLabel);
      themeButton?.addEventListener("click", () => {
        theme = getNextTheme(theme);
        applyTheme(document, theme);
        storeTheme(theme);
        render();
      });
      root.querySelector("[data-language-toggle]")?.addEventListener("click", () => {
        language = getNextLanguage(language);
        storeLanguage(language);
        render();
      });
    }

    render();
  }
}
