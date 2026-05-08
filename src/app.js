import { normalizeLanguage, translate } from "./i18n.js?v=202605081445";

const CATEGORY_LABELS = {
  style: "Style Systems",
  builder: "Skill Builders",
  ops: "Ops",
  browser: "Browser",
  docs: "Docs",
  media: "Media",
  review: "Review",
  utility: "Utility"
};

const CATEGORY_ORDER = ["style", "builder", "ops", "browser", "docs", "media", "review", "utility"];
const DEFAULT_PUBLIC_SITE_URL = "https://front-skills.ballbox.org";
const INSTALL_PLATFORM_ORDER = ["windows", "linux", "macos"];
const INSTALL_PLATFORM_LABELS = {
  windows: "Windows",
  linux: "Linux",
  macos: "macOS"
};
const TAG_LABELS = {
  "tech-feel": { zh: "科技感", en: "Tech feel" },
  "motion-feel": { zh: "动态感", en: "Motion feel" },
  gradient: { zh: "渐变", en: "Gradient" },
  "premium-feel": { zh: "高级感", en: "Premium feel" },
  "clean-layout": { zh: "简洁感", en: "Clean feel" },
  "data-feel": { zh: "数据感", en: "Data feel" },
  "trust-feel": { zh: "信任感", en: "Trust feel" },
  "minimal-feel": { zh: "极简感", en: "Minimal feel" },
  "grid-feel": { zh: "网格感", en: "Grid feel" },
  "collage-feel": { zh: "拼贴感", en: "Collage feel" },
  "code-feel": { zh: "代码感", en: "Code feel" },
  "terminal-feel": { zh: "终端感", en: "Terminal feel" },
  "catalog-feel": { zh: "目录感", en: "Catalog feel" },
  "dense-info": { zh: "信息密度", en: "Dense information" },
  "editorial-feel": { zh: "编辑感", en: "Editorial feel" },
  "event-feel": { zh: "活动感", en: "Event feel" },
  "travel-feel": { zh: "旅行感", en: "Travel feel" },
  "classical-feel": { zh: "古典感", en: "Classical feel" },
  "blue-white": { zh: "蓝白", en: "Blue and white" },
  "dark-feel": { zh: "深色感", en: "Dark feel" },
  "workflow-feel": { zh: "工作流", en: "Workflow feel" },
  "ai-feel": { zh: "AI 感", en: "AI feel" },
  "dashboard-feel": { zh: "仪表盘感", en: "Dashboard feel" },
  "3d-feel": { zh: "3D 感", en: "3D feel" },
  "learning-feel": { zh: "学习感", en: "Learning feel" },
  "game-feel": { zh: "游戏感", en: "Game feel" },
  "mono-feel": { zh: "黑白感", en: "Monochrome feel" },
  "video-feel": { zh: "视频感", en: "Video feel" },
  "brand-feel": { zh: "品牌感", en: "Brand feel" },
  "fullscreen-feel": { zh: "全屏感", en: "Fullscreen feel" },
  "texture-feel": { zh: "纹理感", en: "Texture feel" },
  "material-feel": { zh: "材质感", en: "Material feel" },
  "gallery-feel": { zh: "图库感", en: "Gallery feel" }
};

export function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function searchableText(skill) {
  const localizedText = Object.values(skill.localized || {})
    .flatMap(value => Object.values(value || {}));
  const tagText = getSkillTags(skill).flatMap(tag => [
    tag,
    tagLabel(tag, "zh"),
    tagLabel(tag, "en")
  ]);
  return [
    skill.name,
    skill.displayName,
    skill.category,
    ...tagText,
    skill.description,
    ...localizedText,
    skill.trigger,
    skill.status,
    skill.inspiration?.name,
    skill.inspiration?.url,
    skill.demo?.title,
    skill.demo?.summary,
    skill.skill?.name,
    skill.skill?.prompt,
    ...(skill.prompts || [])
  ]
    .join(" ")
    .toLowerCase();
}

export function filterSkills(skills, { query = "", category = "all", tag = "all" } = {}) {
  const needle = query.trim().toLowerCase();
  return skills.filter(skill => {
    const categoryMatch = category === "all" || skill.category === category;
    const tagMatch = tag === "all" || getSkillTags(skill).includes(tag);
    const queryMatch = !needle || searchableText(skill).includes(needle);
    return categoryMatch && tagMatch && queryMatch;
  });
}

export function groupSkills(skills) {
  const grouped = new Map();
  for (const skill of skills) {
    const key = skill.category || "utility";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(skill);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => {
      const ai = CATEGORY_ORDER.indexOf(a);
      const bi = CATEGORY_ORDER.indexOf(b);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
    })
    .map(([category, groupSkills]) => ({
      category,
      label: CATEGORY_LABELS[category] || category,
      skills: groupSkills.sort((a, b) => a.displayName.localeCompare(b.displayName))
    }));
}

function categoryLabel(category, lang) {
  return translate(`category.${category || "utility"}`, lang);
}

function formatFallbackTag(tag) {
  return String(tag || "")
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(part => part.toUpperCase() === part ? part : part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function tagLabel(tag, lang) {
  const language = normalizeLanguage(lang, "en");
  return TAG_LABELS[tag]?.[language] || TAG_LABELS[tag]?.en || formatFallbackTag(tag);
}

export function getSkillTags(skill) {
  const rawTags = Array.isArray(skill?.tags) && skill.tags.length ? skill.tags : [skill?.category].filter(Boolean);
  return Array.from(
    new Set(
      rawTags
        .map(tag => String(tag || "").trim())
        .filter(Boolean)
        .filter(tag => !["global", "agents", "generated", "style"].includes(tag))
    )
  );
}

export function getAllTags(skills) {
  const allTags = [];
  const seen = new Set();
  for (const skill of skills) {
    for (const tag of getSkillTags(skill)) {
      if (seen.has(tag)) continue;
      seen.add(tag);
      allTags.push(tag);
    }
  }
  return allTags;
}

export function buildInstallCommands(name, baseUrl = DEFAULT_PUBLIC_SITE_URL) {
  const skillName = String(name || "").trim();
  const url = `${baseUrl.replace(/\/$/, "")}/skills/${encodeURIComponent(skillName)}.tgz`;
  return {
    target: `~/.agents/skills/${skillName}/`,
    commands: {
      windows: `$skill = "$HOME\\.agents\\skills\\${skillName}"; $tmp = Join-Path $env:TEMP "${skillName}.tgz"; New-Item -ItemType Directory -Force $skill | Out-Null; Invoke-WebRequest -Uri "${url}" -OutFile $tmp; tar -xzf $tmp -C $skill; Remove-Item $tmp -Force`,
      linux: `mkdir -p "$HOME/.agents/skills/${skillName}" && curl -fsSL "${url}" | tar -xzf - -C "$HOME/.agents/skills/${skillName}"`,
      macos: `mkdir -p "$HOME/.agents/skills/${skillName}" && curl -fsSL "${url}" | tar -xzf - -C "$HOME/.agents/skills/${skillName}"`
    },
    download: `curl -fsSL "${url}" -o ${skillName}.tgz`
  };
}

function normalizeInstallCommands(install, name) {
  const fallback = buildInstallCommands(name);
  if (!install?.commands && !install?.managers) return fallback;

  return {
    target: install.target || fallback.target,
    commands: {
      ...fallback.commands,
      ...install.commands,
      ...install.managers
    },
    download: install.download || fallback.download
  };
}

function renderInstallPanel({ install, downloadHref, language, skillName }) {
  const uid = slugify(skillName || "skill");
  const platformEntries = INSTALL_PLATFORM_ORDER
    .map(platform => [platform, install.commands?.[platform]])
    .filter(([, command]) => command);
  const [defaultPlatform, defaultCommand] = platformEntries[0] || ["windows", ""];
  const copyLabel = translate("card.copyCommand", language);
  const copyingLabel = translate("card.copying", language);
  const copiedLabel = translate("card.copied", language);
  const copyFailedLabel = translate("card.copyFailed", language);
  const copyAttrs = `
    data-copy-label="${escapeHtml(copyLabel)}"
    data-copying-label="${escapeHtml(copyingLabel)}"
    data-copied-label="${escapeHtml(copiedLabel)}"
    data-copy-failed-label="${escapeHtml(copyFailedLabel)}"
    aria-live="polite"
  `;

  return `
    <div class="install-panel">
      <div class="install-card" data-install-card>
        <div class="install-card__header">
          <div>
            <span class="terminal-prompt">$ install --global</span>
            <strong>${escapeHtml(translate("card.globalInstall", language))}</strong>
          </div>
          <span class="install-card__manual">${escapeHtml(install.target || "~/.agents/skills")}</span>
        </div>
        <div class="install-tabs" role="tablist" aria-label="${escapeHtml(translate("card.osInstallTabs", language))}">
          ${platformEntries.map(([platform, command]) => `
            <button
              class="${platform === defaultPlatform ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${platform === defaultPlatform ? "true" : "false"}"
              aria-controls="command-${escapeHtml(uid)}"
              data-install-platform="${escapeHtml(platform)}"
              data-command="${escapeHtml(command)}"
            >${escapeHtml(INSTALL_PLATFORM_LABELS[platform] || platform)}</button>
          `).join("")}
        </div>
        <div class="install-command-bar">
          <code id="command-${escapeHtml(uid)}" data-install-command>${escapeHtml(defaultCommand)}</code>
          <button class="install-copy-button" type="button" data-copy="${escapeHtml(defaultCommand)}"${copyAttrs}>${escapeHtml(copyLabel)}</button>
        </div>
      </div>
      <div class="install-card install-card--download">
        <div class="install-card__header">
          <div>
            <span class="terminal-prompt">$ download --local</span>
            <strong>${escapeHtml(translate("card.localDownload", language))}</strong>
          </div>
          <span class="install-card__manual">${escapeHtml(`${skillName}.tgz`)}</span>
        </div>
        <div class="download-command-bar">
          <a class="download-md-button" href="${escapeHtml(downloadHref)}" download>${escapeHtml(translate("card.downloadMd", language))}</a>
          <button class="install-copy-button" type="button" data-copy="${escapeHtml(install.download)}"${copyAttrs}>${escapeHtml(copyLabel)}</button>
        </div>
      </div>
    </div>
  `;
}

export function renderSkillInstallPanel({ skillName, downloadHref, install, lang = "en" }) {
  const language = normalizeLanguage(lang, "en");
  const normalizedInstall = normalizeInstallCommands(install, skillName);
  const publicDownloadHref = downloadHref || `./skills/${encodeURIComponent(skillName)}.tgz`;
  return renderInstallPanel({
    install: normalizedInstall,
    downloadHref: publicDownloadHref,
    language,
    skillName
  });
}

export function buildStats(skills) {
  return {
    total: skills.length,
    categories: new Set(skills.map(skill => skill.category)).size
  };
}

function renderTemplatePreview({ demo, language, displayName }) {
  if (demo.image) {
    return `
      <img
        class="template-preview__image"
        src="${escapeHtml(demo.image)}"
        alt="${escapeHtml(translate("card.openDemoAria", language, { name: displayName }))}"
        loading="lazy"
        decoding="async"
      >
    `;
  }

  return `
    <span class="template-preview__stage">
      <span class="template-preview__nav"></span>
      <span class="template-preview__hero"></span>
      <span class="template-preview__actions">
        <span></span><span></span>
      </span>
      <span class="template-preview__grid">
        <span></span><span></span><span></span>
      </span>
    </span>
  `;
}

function localizedSkillCopy(skill, language) {
  const localized = skill.localized?.[language] || {};
  return {
    description: localized.description || skill.description || ""
  };
}

export function renderSkillCard(skill, { lang = "en" } = {}) {
  const language = normalizeLanguage(lang, "en");
  const prompt = skill.prompts?.[0] || `Use $${skill.name}.`;
  const displayName = skill.displayName || skill.name;
  const localizedCopy = localizedSkillCopy(skill, language);
  const inspiration = skill.inspiration || { name: translate("card.unknownSource", language), url: "" };
  const demo = skill.demo || {
    title: `${displayName} Demo`,
    href: `./template.html?skill=${encodeURIComponent(skill.name)}`
  };
  const skillRef = skill.skill || { name: skill.name, prompt };
  const install = normalizeInstallCommands(skillRef.install, skillRef.name);
  const downloadHref = skillRef.downloadHref || `./skills/${encodeURIComponent(skillRef.name)}.tgz`;
  const inspirationValue = inspiration.url
    ? `<a href="${escapeHtml(inspiration.url)}" target="_blank" rel="noreferrer">${escapeHtml(inspiration.name)}</a>`
    : escapeHtml(inspiration.name);
  const skillTags = getSkillTags(skill);

  return `
    <article class="skill-card" data-skill-card id="${escapeHtml(slugify(skill.name))}">
      <a class="template-preview" href="${escapeHtml(demo.href)}" aria-label="${escapeHtml(translate("card.openDemoAria", language, { name: displayName }))}">
        <span class="template-preview__bar">
          <span></span><span></span><span></span>
        </span>
        ${renderTemplatePreview({ demo, language, displayName })}
      </a>
      <div class="skill-card__topline" aria-label="${escapeHtml(translate("card.tags", language))}">
        ${skillTags.map(tag => `<span class="skill-tag">${escapeHtml(tagLabel(tag, language))}</span>`).join("")}
      </div>
      <h3>${escapeHtml(displayName)}</h3>
      <p>${escapeHtml(localizedCopy.description)}</p>
      <dl class="skill-meta">
        <div>
          <dt>${escapeHtml(translate("card.name", language))}</dt>
          <dd>${escapeHtml(displayName)}</dd>
        </div>
        <div>
          <dt>${escapeHtml(translate("card.skill", language))}</dt>
          <dd><code>$${escapeHtml(skillRef.name)}</code></dd>
        </div>
        <div>
          <dt>${escapeHtml(translate("card.inspiredBy", language))}</dt>
          <dd>${inspirationValue}</dd>
        </div>
      </dl>
      ${renderSkillInstallPanel({ install, downloadHref, lang: language, skillName: skillRef.name })}
      <a class="demo-link" href="${escapeHtml(demo.href)}">${escapeHtml(translate("card.openDemo", language))}</a>
    </article>
  `;
}

function renderStats(stats, lang) {
  return `
    <div class="stats-grid" aria-label="${escapeHtml(translate("stats.aria", lang))}">
      <div><strong>${stats.total}</strong><span>${escapeHtml(translate("stats.templates", lang))}</span></div>
      <div><strong>${stats.categories}</strong><span>${escapeHtml(translate("stats.groups", lang))}</span></div>
    </div>
  `;
}

function renderGalleryControls({ query, activeTag, allTags, visibleCount, lang }) {
  return `
    <section class="gallery-controls" data-i18n-aria-label="filters.aria" aria-label="${escapeHtml(translate("filters.aria", lang))}">
      <div class="control-panel control-panel--gallery">
        <label class="search-box" for="skill-search">
          <span>${escapeHtml(translate("search.label", lang))}</span>
          <input
            id="skill-search"
            type="search"
            placeholder="${escapeHtml(translate("search.placeholder", lang))}"
            value="${escapeHtml(query || "")}"
          >
        </label>
        <div class="filter-row filter-row--tags" aria-label="${escapeHtml(translate("filters.tags", lang))}">
          <button class="${activeTag === "all" ? "is-active" : ""}" type="button" data-tag="all">${escapeHtml(translate("filters.all", lang))}</button>
          ${allTags.map(tag => `
            <button class="${activeTag === tag ? "is-active" : ""}" type="button" data-tag="${escapeHtml(tag)}">${escapeHtml(tagLabel(tag, lang))}</button>
          `).join("")}
        </div>
        <span id="visible-count" class="visible-count" aria-live="polite">${escapeHtml(translate("gallery.visible", lang, { count: visibleCount }))}</span>
      </div>
    </section>
  `;
}

function renderGroups(groups, lang) {
  if (!groups.length) {
    return `
      <section class="empty-state">
        <h2>${escapeHtml(translate("gallery.emptyTitle", lang))}</h2>
        <p>${escapeHtml(translate("gallery.emptyBody", lang))}</p>
      </section>
    `;
  }

  return groups
    .map(
      group => `
        <section class="skill-group" aria-labelledby="${escapeHtml(slugify(group.label))}">
          <div class="group-heading">
            <span>${escapeHtml(translate("gallery.groupCount", lang, { count: group.skills.length }))}</span>
            <h2 id="${escapeHtml(slugify(group.label))}">${escapeHtml(categoryLabel(group.category, lang))}</h2>
          </div>
          <div class="skill-grid">
            ${group.skills.map(skill => renderSkillCard(skill, { lang })).join("")}
          </div>
        </section>
      `
    )
    .join("");
}

export function renderGallery(skills, state = {}) {
  const lang = normalizeLanguage(state.lang, "en");
  const filtered = filterSkills(skills, state);
  const stats = buildStats(skills);
  const activeTag = state.tag || "all";
  return `
    ${renderStats(stats, lang)}
    ${renderGalleryControls({ query: state.query || "", activeTag, allTags: getAllTags(skills), visibleCount: filtered.length, lang })}
    ${renderGroups(groupSkills(filtered), lang)}
  `;
}

export function bindInstallPanelInteractions(root) {
  if (!root?.addEventListener) return () => {};

  function resetCopyButton(button) {
    button.classList.remove("copying", "copied", "copy-failed");
    button.textContent = button.dataset.copyLabel || button.textContent;
    button.removeAttribute("disabled");
  }

  function setCopyButtonState(button, state) {
    const labels = {
      copying: button.dataset.copyingLabel || button.dataset.copyLabel || button.textContent,
      copied: button.dataset.copiedLabel || button.dataset.copyLabel || button.textContent,
      "copy-failed": button.dataset.copyFailedLabel || button.dataset.copyLabel || button.textContent
    };
    button.classList.remove("copying", "copied", "copy-failed");
    button.classList.add(state);
    button.textContent = labels[state];
    if (state === "copying") {
      button.setAttribute("disabled", "");
    } else {
      button.removeAttribute("disabled");
    }
  }

  async function handleInstallClick(event) {
    const tab = event.target.closest("[data-install-platform]");
    if (tab) {
      const panel = tab.closest("[data-install-card]");
      const command = tab.getAttribute("data-command") || "";
      const code = panel?.querySelector("[data-install-command]");
      const copyButton = panel?.querySelector("[data-copy]");
      if (code) code.textContent = command;
      if (copyButton) {
        copyButton.setAttribute("data-copy", command);
        resetCopyButton(copyButton);
      }
      for (const sibling of panel?.querySelectorAll("[data-install-platform]") || []) {
        const isActive = sibling === tab;
        sibling.classList.toggle("is-active", isActive);
        sibling.setAttribute("aria-selected", isActive ? "true" : "false");
      }
      return;
    }

    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const text = button.getAttribute("data-copy") || "";
    const timer = globalThis.window?.setTimeout || globalThis.setTimeout;
    setCopyButtonState(button, "copying");
    try {
      const clipboard = globalThis.navigator?.clipboard;
      if (!clipboard?.writeText) throw new Error("Clipboard unavailable");
      await clipboard.writeText(text);
      setCopyButtonState(button, "copied");
      timer(() => resetCopyButton(button), 1600);
    } catch {
      setCopyButtonState(button, "copy-failed");
      timer(() => resetCopyButton(button), 1600);
    }
  }

  root.addEventListener("click", handleInstallClick);
  return () => root.removeEventListener("click", handleInstallClick);
}

export function shouldIgnoreComposingSearchInput(event, isComposingSearch = false) {
  return Boolean(isComposingSearch || event?.isComposing);
}

export function bootSkillsGallery({ skills, root, language = "en" }) {
  let state = { query: "", category: "all", tag: "all", lang: normalizeLanguage(language, "en") };
  let isComposingSearch = false;

  function render({ focusSearch = false } = {}) {
    root.innerHTML = renderGallery(skills, state);
    if (focusSearch) {
      const search = root.querySelector("#skill-search");
      search?.focus();
      search?.setSelectionRange?.(search.value.length, search.value.length);
    }
  }

  function updateSearchQuery(value) {
    const query = String(value || "");
    if (query === state.query) return;
    state = { ...state, query };
    render({ focusSearch: true });
  }

  root.addEventListener("compositionstart", event => {
    if (event.target?.id !== "skill-search") return;
    isComposingSearch = true;
  });

  root.addEventListener("compositionend", event => {
    if (event.target?.id !== "skill-search") return;
    isComposingSearch = false;
    updateSearchQuery(event.target.value);
  });

  root.addEventListener("input", event => {
    if (event.target?.id !== "skill-search") return;
    if (shouldIgnoreComposingSearchInput(event, isComposingSearch)) return;
    updateSearchQuery(event.target.value);
  });

  root.addEventListener("click", event => {
    const button = event.target.closest("[data-tag]");
    if (!button) return;
    state = { ...state, tag: button.dataset.tag || "all" };
    render();
  });

  bindInstallPanelInteractions(root);

  render();

  return {
    setLanguage(nextLanguage) {
      state = { ...state, lang: normalizeLanguage(nextLanguage, "en") };
      render();
    }
  };
}
