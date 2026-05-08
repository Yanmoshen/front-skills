import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HOME_DIR = os.homedir();
const DEFAULT_ROOTS = [
  ["global", path.join(HOME_DIR, ".codex", "skills")],
  ["agents", path.join(HOME_DIR, ".agents", "skills")],
  ["superpowers", path.join(HOME_DIR, ".codex", "superpowers", "skills")],
  ["minimax", path.join(HOME_DIR, ".codex", "minimax-skills", "skills")],
  ["plugins", path.join(HOME_DIR, ".codex", "plugins", "cache", "openai-bundled")],
  ["cloudflare", path.join(HOME_DIR, ".codex", "plugins", "cache", "openai-curated", "cloudflare")],
  ["runtime", path.join(HOME_DIR, ".codex", "plugins", "cache", "openai-primary-runtime")]
];

const PUBLIC_SITE_URL = "https://front-skills.ballbox.org";
const PUBLIC_SUPPORT_SKILL_NAMES = ["web-style-skill-maker", "web-style-skill-maker-zh"];
const TEMPLATE_INSPIRATION_LABELS = {
  "front-athens-26": "Wild Week Athens"
};
const DEPRECATED_TEMPLATE_SKILL_NAMES = new Set([
  "mythic-editorial-itinerary-style"
]);
const TEMPLATE_TAGS = {
  "gradient-fintech-platform-style": [
    "tech-feel",
    "motion-feel",
    "gradient",
    "premium-feel",
    "clean-layout",
    "data-feel",
    "trust-feel"
  ],
  "immersive-3d-learning-style": [
    "tech-feel",
    "motion-feel",
    "gradient",
    "premium-feel",
    "dark-feel",
    "3d-feel",
    "learning-feel",
    "game-feel"
  ],
  "minimal-developer-cloud-style": [
    "tech-feel",
    "motion-feel",
    "gradient",
    "premium-feel",
    "clean-layout",
    "minimal-feel",
    "grid-feel"
  ],
  "monochrome-motion-agency-style": [
    "motion-feel",
    "premium-feel",
    "clean-layout",
    "editorial-feel",
    "mono-feel",
    "video-feel",
    "brand-feel",
    "fullscreen-feel"
  ],
  "terminal-skill-marketplace-style": [
    "tech-feel",
    "motion-feel",
    "clean-layout",
    "code-feel",
    "terminal-feel",
    "catalog-feel",
    "dense-info"
  ],
  "mythic-editorial-itinerary-style": [
    "premium-feel",
    "clean-layout",
    "collage-feel",
    "editorial-feel",
    "event-feel",
    "travel-feel",
    "classical-feel",
    "blue-white"
  ],
  "front-athens-26": [
    "motion-feel",
    "premium-feel",
    "clean-layout",
    "editorial-feel",
    "event-feel",
    "classical-feel",
    "blue-white",
    "interactive"
  ],
  "front-digital-fabric-twin-style": [
    "tech-feel",
    "motion-feel",
    "premium-feel",
    "clean-layout",
    "texture-feel",
    "material-feel",
    "3d-feel",
    "gallery-feel"
  ],
  "precision-product-workflow-style": [
    "tech-feel",
    "motion-feel",
    "premium-feel",
    "clean-layout",
    "dark-feel",
    "workflow-feel",
    "ai-feel",
    "dashboard-feel"
  ]
};
const TEMPLATE_LOCALIZED_COPY = {
  "gradient-fintech-platform-style": {
    zh: {
      description: "用于金融科技、支付、营收基础设施、SaaS 平台和金融仪表盘的前端风格模板，适合需要全球化、精确、乐观、技术感和高级感的落地页、产品页、文档页与组件。"
    }
  },
  "immersive-3d-learning-style": {
    zh: {
      description: "用于 3D 学习平台、创意编程课程、互动学院、WebGL 工作坊和游戏化教育落地页的前端风格模板，适合需要深色、空间感、动态感、科技感和高级感的界面。"
    }
  },
  "minimal-developer-cloud-style": {
    zh: {
      description: "用于开发者基础设施和 AI 产品落地页的前端风格模板，适合需要精确、极简、技术感、高级感、速度感和自信表达的界面。"
    }
  },
  "monochrome-motion-agency-style": {
    zh: {
      description: "用于创意代理、制作公司、影视作品集、广告工作室、导演作品集和视频优先品牌站的前端风格模板，适合需要黑白、动态、全屏、编辑感、品牌感和高级感的界面。"
    }
  },
  "terminal-skill-marketplace-style": {
    zh: {
      description: "用于开发者市场、插件目录、Skill 浏览器、文档索引和 AI 工具库的前端风格模板，适合需要代码感、终端感、目录感、信息密度和开源气质的界面。"
    }
  },
  "mythic-editorial-itinerary-style": {
    zh: {
      description: "用于活动行程、旅行指南、团队周、文化项目和节日页面的前端风格模板，适合需要编辑感、古典感、蓝白视觉、拼贴分区和高级活动氛围的界面。"
    }
  },
  "front-athens-26": {
    zh: {
      description: "用于互动活动行程、团队周、旅行指南、文化项目和节日页面的前端风格模板，适合需要编辑感、古典感、蓝白视觉、持续动效、银灰浮雕质感和高级活动氛围的界面。"
    }
  },
  "front-digital-fabric-twin-style": {
    zh: {
      description: "用于纺织科技、材料库、3D 资产平台、渲染服务、产品数据 API、室内材料和数字化转型页面的前端风格模板，适合需要浅色、材质感、纹理感、工业科技感和高级感的界面。"
    }
  },
  "precision-product-workflow-style": {
    zh: {
      description: "用于产品开发平台、Issue 追踪、AI Agent 运维、路线图、代码评审和数据仪表盘的前端风格模板，适合需要深色、精密、技术感、高级感和工作流秩序的界面。"
    }
  }
};

function publicSkillPath(name) {
  return `skills/${encodeURIComponent(name)}/SKILL.md`;
}

function publicSkillPackagePath(name) {
  return `skills/${encodeURIComponent(name)}.tgz`;
}

function publicPreviewPath(name) {
  return `previews/${encodeURIComponent(name)}.png`;
}

function publicDemoPath(name) {
  return `skills/${encodeURIComponent(name)}/demo/index.html`;
}

function findPreviewImage(name) {
  const previewPath = path.resolve(process.cwd(), "src", publicPreviewPath(name));
  return fs.existsSync(previewPath) ? `./${publicPreviewPath(name)}` : "";
}

export function buildInstallCommands(name, baseUrl = PUBLIC_SITE_URL) {
  const skillName = String(name || "").trim();
  const url = `${baseUrl.replace(/\/$/, "")}/${publicSkillPackagePath(skillName)}`;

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

function unquote(value) {
  const trimmed = String(value ?? "").trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function titleCase(value) {
  return String(value || "")
    .split("-")
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function labelFromUrl(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    const label = host.split(".")[0] || host;
    return titleCase(label.replace(/[^a-z0-9]+/gi, "-"));
  } catch {
    return "Unknown source";
  }
}

export function extractSourceInspiration(body) {
  const text = String(body || "");
  const markdownMatch = text.match(/Source inspiration:\s*\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/i);
  if (markdownMatch) {
    return {
      name: markdownMatch[1].trim(),
      url: markdownMatch[2].trim()
    };
  }

  const urlMatch = text.match(/Source inspiration:\s*(https?:\/\/[^\s)]+)/i);
  if (urlMatch) {
    const url = urlMatch[1].trim();
    return {
      name: labelFromUrl(url),
      url
    };
  }

  return {
    name: "Unknown source",
    url: ""
  };
}

function readSimpleYaml(yamlText) {
  const output = {};
  const lines = String(yamlText || "").split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    const key = match[1];
    const value = match[2];

    if (value === ">" || value === "|") {
      const blockLines = [];
      index += 1;
      while (index < lines.length) {
        const blockLine = lines[index];
        if (/^\S/.test(blockLine) && blockLine.includes(":")) {
          index -= 1;
          break;
        }
        if (blockLine.trim() === "") {
          blockLines.push("");
        } else {
          blockLines.push(blockLine.replace(/^\s{2}/, ""));
        }
        index += 1;
      }
      const trimmed = blockLines.join("\n").trim();
      output[key] = value === ">"
        ? trimmed.split(/\n+/).map(part => part.trim()).filter(Boolean).join(" ")
        : trimmed;
      continue;
    }

    output[key] = unquote(value);
  }
  return output;
}

export function parseFrontmatter(markdown) {
  const match = String(markdown || "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: String(markdown || "") };
  }

  return {
    meta: readSimpleYaml(match[1]),
    body: match[2] || ""
  };
}

export function parseOpenAiYaml(yamlText) {
  const fields = {
    display_name: "displayName",
    short_description: "shortDescription",
    default_prompt: "defaultPrompt"
  };
  const output = {};
  const lines = String(yamlText || "").split(/\r?\n/);
  let inInterface = false;

  for (const line of lines) {
    if (/^interface:\s*$/.test(line)) {
      inInterface = true;
      continue;
    }
    if (inInterface && /^\S/.test(line)) break;
    if (!inInterface) continue;

    const match = line.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match || !fields[match[1]]) continue;
    output[fields[match[1]]] = unquote(match[2]);
  }

  return output;
}

export function classifySkill(skill) {
  const text = `${skill.name || ""} ${skill.description || ""}`.toLowerCase();

  if (/(browser|playwright|screenshot|web page|ui-flow|navigate|click)/.test(text)) return "browser";
  if (/(vps|deploy|deployment|ssh|server|nginx|openresty|vercel|wrangler|cloudflare|github|pull request|git\b)/.test(text)) return "ops";
  if (/(pdf|docx|document|spreadsheet|xlsx|presentation|pptx|slides|docs site|markdown)/.test(text)) return "docs";
  if (/(sora|video|image|gif|sticker|vision|multimodal|shader|tts|music|sprite)/.test(text)) return "media";
  if (/(review|evaluate|evaluation|debug|audit|lint|performance|quality|rubric)/.test(text)) return "review";
  if (/(style|frontend|front-end|ui|ux|design|landing page|dashboard|component|template|visual|web app)/.test(text)) return "style";
  if (/(skill|create|scaffold|build|implement|agent|context|memory|tool|workflow|project)/.test(text)) return "builder";
  return "utility";
}

function inferStatus(name, rootLabel) {
  if (/style$/.test(name) && name !== "ui-ux-pro-max") return "generated";
  if (rootLabel === "global") return "global";
  return rootLabel;
}

function inferTags(name, category, rootLabel) {
  if (TEMPLATE_TAGS[name]) return TEMPLATE_TAGS[name];

  const tags = new Set([rootLabel, category]);
  for (const part of String(name || "").split("-")) {
    if (part.length >= 3 && tags.size < 6) tags.add(part);
  }
  return Array.from(tags);
}

export function buildSkillRecord({ skillPath, rootLabel, frontmatter, openAi, body = "" }) {
  const name = frontmatter.name || path.basename(path.dirname(skillPath));
  const description = frontmatter.description || openAi.shortDescription || "Reusable Codex skill.";
  const displayName = openAi.displayName || titleCase(name);
  const category = classifySkill({ name, description });
  const defaultPrompt = openAi.defaultPrompt || `Use $${name} for this task.`;
  const inspiration = extractSourceInspiration(body);
  if (TEMPLATE_INSPIRATION_LABELS[name] && inspiration.url) {
    inspiration.name = TEMPLATE_INSPIRATION_LABELS[name];
  }
  const previewImage = findPreviewImage(name);
  const sourceDir = path.dirname(skillPath);
  const hasStandaloneDemo = fs.existsSync(path.join(sourceDir, "demo", "index.html"));
  const demo = {
    title: `${displayName} Demo`,
    href: hasStandaloneDemo ? `./${publicDemoPath(name)}` : `./template.html?skill=${encodeURIComponent(name)}`
  };
  if (previewImage) {
    demo.image = previewImage;
  }
  const localized = TEMPLATE_LOCALIZED_COPY[name];

  return {
    name,
    displayName,
    category,
    status: inferStatus(name, rootLabel),
    description,
    trigger: description,
    inspiration,
    _sourcePath: skillPath,
    demo,
    ...(localized ? { localized } : {}),
    skill: {
      name,
      prompt: defaultPrompt,
      downloadHref: `./${publicSkillPackagePath(name)}`,
      install: buildInstallCommands(name)
    },
    tags: inferTags(name, category, rootLabel),
    prompts: [defaultPrompt]
  };
}

function findSkillFiles(root) {
  const files = [];
  const stack = [root];
  while (stack.length) {
    const current = stack.pop();
    let entries = [];
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "__pycache__") continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
      } else if (entry.isFile() && entry.name === "SKILL.md") {
        files.push(fullPath);
      }
    }
  }
  return files;
}

function readSkill(skillPath, rootLabel) {
  const markdown = fs.readFileSync(skillPath, "utf8");
  const { meta, body } = parseFrontmatter(markdown);
  const openAiPath = path.join(path.dirname(skillPath), "agents", "openai.yaml");
  const openAi = fs.existsSync(openAiPath)
    ? parseOpenAiYaml(fs.readFileSync(openAiPath, "utf8"))
    : {};
  return buildSkillRecord({ skillPath, rootLabel, frontmatter: meta, openAi, body });
}

export function discoverSkills(roots = DEFAULT_ROOTS) {
  const records = [];
  const seen = new Set();

  for (const [rootLabel, rootPath] of roots) {
    if (!fs.existsSync(rootPath)) continue;
    for (const skillFile of findSkillFiles(rootPath)) {
      const record = readSkill(skillFile, rootLabel);
      const key = record.name;
      if (seen.has(key)) continue;
      seen.add(key);
      records.push(record);
    }
  }

  return records;
}

export function isFrontendTemplateSkill(record) {
  const name = String(record.name || "").toLowerCase();
  const text = `${record.category || ""} ${record.description || ""} ${record.trigger || ""}`.toLowerCase();
  if (DEPRECATED_TEMPLATE_SKILL_NAMES.has(name)) return false;
  if (!name.endsWith("-style") && !name.startsWith("front-")) return false;
  if (name === "ui-ux-pro-max") return false;
  return /(frontend|front-end|ui|web|landing|dashboard|component|template|style|interface|developer|cloud|product)/.test(text);
}

export function filterFrontendTemplateSkills(records) {
  return records.filter(isFrontendTemplateSkill);
}

function stripPrivateFields(record) {
  const { path: _path, _sourcePath, skill, ...publicRecord } = record;
  const name = publicRecord.name;
  if (publicRecord.demo) {
    const { summary: _summary, ...publicDemo } = publicRecord.demo;
    publicRecord.demo = publicDemo;
  }
  if (publicRecord.localized) {
    publicRecord.localized = Object.fromEntries(
      Object.entries(publicRecord.localized).map(([lang, copy]) => {
        const { demoSummary: _demoSummary, ...publicCopy } = copy || {};
        return [lang, publicCopy];
      })
    );
  }
  if (skill) {
    const { path: _skillPath, ...publicSkill } = skill;
    publicRecord.skill = {
      ...publicSkill,
      downloadHref: publicSkill.downloadHref || `./${publicSkillPackagePath(publicSkill.name || name)}`,
      install: publicSkill.install || buildInstallCommands(publicSkill.name || name)
    };
  } else {
    publicRecord.skill = {
      name,
      prompt: publicRecord.prompts?.[0] || `Use $${name} for this task.`,
      downloadHref: `./${publicSkillPackagePath(name)}`,
      install: buildInstallCommands(name)
    };
  }
  return publicRecord;
}

export function createSkillsDataModule(records) {
  const sorted = [...records]
    .map(stripPrivateFields)
    .sort((a, b) => a.name.localeCompare(b.name));
  return `export const skills = ${JSON.stringify(sorted, null, 2)};\n`;
}

export function writePublicSkillFiles(records, outDir) {
  const written = [];
  for (const record of records) {
    if (!record._sourcePath || !fs.existsSync(record._sourcePath)) continue;
    const sourceDir = path.dirname(record._sourcePath);
    const targetDir = path.join(outDir, record.name);
    fs.rmSync(targetDir, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(targetDir), { recursive: true });
    fs.cpSync(sourceDir, targetDir, {
      recursive: true,
      filter: source => {
        if (/([\\/])(?:__pycache__|\.git|node_modules)([\\/]|$)/.test(source)) return false;
        const relative = path.relative(sourceDir, source).replace(/\\/g, "/");
        if (!relative || relative.startsWith("..")) return true;

        if (relative === record.name || relative.startsWith(`${record.name}/`)) return false;
        if (/artifact-manifest\.md$/i.test(relative)) return false;

        const rawEvidencePrefixes = [
          "evidence/"
        ];
        if (rawEvidencePrefixes.some(prefix => relative === prefix.slice(0, -1) || relative.startsWith(prefix))) {
          return false;
        }

        return true;
      }
    });
    sanitizePublicSkillFiles(targetDir);
    const packagePath = path.join(outDir, `${record.name}.tgz`);
    fs.rmSync(packagePath, { force: true });
    execFileSync("tar", ["-czf", packagePath, "-C", targetDir, "."], { stdio: "ignore" });
    written.push(targetDir, packagePath);
  }
  return written;
}

function sanitizePublicSkillFiles(targetDir) {
  const safeExtensions = new Set([".md", ".json", ".yaml", ".yml"]);
  const stack = [targetDir];
  while (stack.length) {
    const current = stack.pop();
    let entries = [];
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(fullPath);
        continue;
      }
      if (!entry.isFile() || !safeExtensions.has(path.extname(entry.name).toLowerCase())) continue;

      const original = fs.readFileSync(fullPath, "utf8");
      const sanitized = original
        .replace(
          /Use this skill with the bundled evidence folder\./g,
          "Use this public skill with the bundled references, subagent summaries, and QA artifacts. Raw source captures are kept in the local extraction workspace and are not included in the public package."
        )
        .replace(/[A-Z]:\\\\Users\\\\[^\\\r\n`"]+\\\\\.agents\\\\skills\\\\([^\\\r\n`"]+)/g, "global skills/$1")
        .replace(/[A-Z]:\\\\Users\\\\[^\\\r\n`"]+\\\\\.codex\\\\skills\\\\([^\\\r\n`"]+)/g, "global skills/$1")
        .replace(/file:\/\/\/[A-Z]:\/Users\/[^/]+\/\.agents\/skills\/([^`"\s]+)/g, (_match, skillPath) => `global skills/${skillPath}`)
        .replace(/file:\/\/\/[A-Z]:\/Users\/[^/]+\/\.codex\/skills\/([^`"\s]+)/g, (_match, skillPath) => `global skills/${skillPath}`)
        .replace(/[A-Z]:\\\\[^\r\n`"]*?skills-gallery-site\\\\analysis\\\\[^\\\r\n`"]+\\\\evidence\\\\screenshots\\\\/g, "local verification screenshots/")
        .replace(/[A-Z]:\\\\[^\r\n`"]*?skills-gallery-site\\\\analysis\\\\[^\\\r\n`"]+\\\\/g, "local extraction workspace/")
        .replace(/[A-Z]:\\\\[^\r\n`"]*?skills-gallery-site\\\\src\\\\/g, "gallery source/")
        .replace(/[A-Z]:\\\\[^\r\n`"]*?skills-gallery-site/g, "gallery workspace")
        .replace(/[A-Z]:\\Users\\[^\\\r\n`"]+\\\.agents\\skills\\([^\\\r\n`"]+)/g, "global skills/$1")
        .replace(/[A-Z]:\\Users\\[^\\\r\n`"]+\\\.codex\\skills\\([^\\\r\n`"]+)/g, "global skills/$1")
        .replace(/[A-Z]:\\[^\r\n`"]*?skills-gallery-site\\analysis\\[^\\\r\n`"]+\\evidence\\screenshots\\/g, "local verification screenshots/")
        .replace(/[A-Z]:\\[^\r\n`"]*?skills-gallery-site\\analysis\\[^\\\r\n`"]+\\/g, "local extraction workspace/")
        .replace(/[A-Z]:\\[^\r\n`"]*?skills-gallery-site\\src\\/g, "gallery source/")
        .replace(/[A-Z]:\\[^\r\n`"]*?skills-gallery-site/g, "gallery workspace")
        .replace(/analysis\/athens-26-reextract/g, "local extraction workspace")
        .replace(/Wild Week\s*[–-]\s*Athens\s*\(2026\)/gi, "source event page")
        .replace(/Wild Week\s*[–-]\s*Athens/gi, "source event page")
        .replace(/WILD WEEK/gi, "SOURCE EVENT")
        .replace(/Wild Week/gi, "source event")
        .replace(/wild-week/gi, "source-event")
        .replace(/Titania Hotel Athens/gi, "source hotel")
        .replace(/Hotel Titania/gi, "source hotel")
        .replace(/Titania/gi, "source hotel")
        .replace(/Panepistimiou 52/gi, "source address")
        .replace(/Panepistimiou/gi, "source address")
        .replace(/Athina 106 78/gi, "source city")
        .replace(/\+?302103326000/g, "source phone")
        .replace(/IN A LAND ONCE HOME TO ANCIENT GODS/gi, "previous copied source phrase")
        .replace(/ANCIENT GODS/gi, "source phrase")
        .replace(/27\s+(?:Mythical|Mystical)\s+Creatures(?:\s+from\s+\d+\s+Countries)?/gi, "source attendee copy")
        .replace(/March\s+26\s*[–-]\s*29,?\s*2026/gi, "source dates")
        .replace(/March\s+26\s*[–-]\s*29/gi, "source dates");
      if (sanitized !== original) {
        fs.writeFileSync(fullPath, sanitized, "utf8");
      }
    }
  }
}

export function selectPublicSkillRecords(records, allRecords = records, supportNames = PUBLIC_SUPPORT_SKILL_NAMES) {
  const output = [...records];
  const seen = new Set(output.map(record => record.name));
  const byName = new Map(allRecords.map(record => [record.name, record]));

  for (const name of supportNames) {
    const record = byName.get(name);
    if (record && !seen.has(name)) {
      output.push(record);
      seen.add(name);
    }
  }

  return output;
}

function parseArgs(argv) {
  const args = { out: "src/skills-data.js", publicSkillsOut: "", roots: DEFAULT_ROOTS, templatesOnly: false };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--out") {
      args.out = argv[++i];
    } else if (argv[i] === "--root") {
      const [label, ...rest] = String(argv[++i] || "").split("=");
      args.roots = [[label || "custom", rest.join("=")]];
    } else if (argv[i] === "--templates-only") {
      args.templatesOnly = true;
    } else if (argv[i] === "--public-skills-out") {
      args.publicSkillsOut = argv[++i];
    }
  }
  return args;
}

function emptyDirectory(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const discovered = discoverSkills(args.roots);
  const records = args.templatesOnly ? filterFrontendTemplateSkills(discovered) : discovered;
  const output = createSkillsDataModule(records);
  const outPath = path.resolve(process.cwd(), args.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, output, "utf8");
  if (args.publicSkillsOut) {
    const publicSkillsOut = path.resolve(process.cwd(), args.publicSkillsOut);
    emptyDirectory(publicSkillsOut);
    writePublicSkillFiles(selectPublicSkillRecords(records, discovered), publicSkillsOut);
  }
  console.log(`Wrote ${records.length} skills to ${outPath}`);
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === currentFile) {
  main();
}
