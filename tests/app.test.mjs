import test from "node:test";
import assert from "node:assert/strict";
import {
  buildInstallCommands,
  buildStats,
  filterSkills,
  groupSkills,
  getAllTags,
  getSkillTags,
  renderGallery,
  renderSkillCard,
  renderSkillInstallPanel,
  shouldIgnoreComposingSearchInput,
  slugify
} from "../src/app.js";

function sampleInstall(name) {
  const url = `https://front-skills.ballbox.org/skills/${name}.tgz`;
  return {
    target: `~/.agents/skills/${name}/`,
    commands: {
      windows: `$skill = "$HOME\\.agents\\skills\\${name}"; $tmp = Join-Path $env:TEMP "${name}.tgz"; New-Item -ItemType Directory -Force $skill | Out-Null; Invoke-WebRequest -Uri "${url}" -OutFile $tmp; tar -xzf $tmp -C $skill; Remove-Item $tmp -Force`,
      linux: `mkdir -p "$HOME/.agents/skills/${name}" && curl -fsSL "${url}" | tar -xzf - -C "$HOME/.agents/skills/${name}"`,
      macos: `mkdir -p "$HOME/.agents/skills/${name}" && curl -fsSL "${url}" | tar -xzf - -C "$HOME/.agents/skills/${name}"`
    },
    download: `curl -fsSL "${url}" -o ${name}.tgz`
  };
}

const sampleSkills = [
  {
    name: "web-style-skill-maker",
    displayName: "Web Style Skill Maker",
    category: "style",
    description: "Analyze websites into reusable style skills.",
    trigger: "analyze a website URL",
    status: "global",
    path: "global skills/web-style-skill-maker",
    prompts: ["Use $web-style-skill-maker to analyze a website."],
    localized: {
      zh: {
        description: "把网站链接分析成可复用的前端风格 Skill。",
        demoSummary: "一个简易页面预览，用来展示这个模板的布局、组件和视觉节奏。"
      }
    },
    inspiration: { name: "Example Site", url: "https://example.com/" },
    demo: {
      title: "Web Style Skill Maker Demo",
      href: "./template.html?skill=web-style-skill-maker",
      image: "./previews/web-style-skill-maker.png",
      summary: "A compact frontend page preview."
    },
    tags: ["skill-builder", "style-analysis", "website-url", "template-generator", "skill-md"],
    skill: {
      name: "web-style-skill-maker",
      prompt: "Use $web-style-skill-maker to analyze a website.",
      downloadHref: "./skills/web-style-skill-maker.tgz",
      install: sampleInstall("web-style-skill-maker")
    }
  },
  {
    name: "vps-manager",
    displayName: "VPS Manager",
    category: "ops",
    description: "Deploy projects to VPS servers.",
    trigger: "deploy to a VPS",
    status: "global",
    path: "global skills/vps-manager",
    prompts: ["Use $vps-manager to deploy this project."],
    inspiration: { name: "Example Ops", url: "https://example.com/ops" },
    demo: {
      title: "VPS Manager Demo",
      href: "./template.html?skill=vps-manager",
      summary: "A compact frontend page preview."
    },
    tags: ["ops", "vps", "deployment", "openresty", "ssh"],
    skill: {
      name: "vps-manager",
      prompt: "Use $vps-manager to deploy this project.",
      downloadHref: "./skills/vps-manager.tgz",
      install: sampleInstall("vps-manager")
    }
  },
  {
    name: "minimal-developer-cloud-style",
    displayName: "Minimal Developer Cloud Style",
    category: "style",
    description: "Build developer cloud UI.",
    trigger: "style a technical landing page",
    status: "generated",
    path: "global skills/minimal-developer-cloud-style",
    prompts: ["Use $minimal-developer-cloud-style for this interface."],
    localized: {
      zh: {
        description: "用于开发者基础设施和 AI 产品落地页的前端风格模板，适合需要精确、极简、技术感、高级感和速度感的界面。",
        demoSummary: "一个简易前端页面预览，用来展示该模板的布局、组件和视觉节奏。"
      }
    },
    inspiration: { name: "Vercel", url: "https://vercel.com/" },
    demo: {
      title: "Minimal Developer Cloud Style Demo",
      href: "./template.html?skill=minimal-developer-cloud-style",
      image: "./previews/minimal-developer-cloud-style.png",
      summary: "A compact frontend page preview."
    },
    tags: ["tech-feel", "motion-feel", "gradient", "premium-feel", "clean-layout", "minimal-feel", "grid-feel"],
    skill: {
      name: "minimal-developer-cloud-style",
      prompt: "Use $minimal-developer-cloud-style for this interface.",
      downloadHref: "./skills/minimal-developer-cloud-style.tgz",
      install: sampleInstall("minimal-developer-cloud-style")
    }
  }
];

test("slugify creates stable lowercase anchors", () => {
  assert.equal(slugify("Web Style Skill Maker"), "web-style-skill-maker");
  assert.equal(slugify("  AI / Cloud Console  "), "ai-cloud-console");
});

test("filterSkills searches name, description, trigger, and prompt text", () => {
  assert.deepEqual(
    filterSkills(sampleSkills, { query: "website", category: "all" }).map(skill => skill.name),
    ["web-style-skill-maker"]
  );
  assert.deepEqual(
    filterSkills(sampleSkills, { query: "deploy", category: "ops" }).map(skill => skill.name),
    ["vps-manager"]
  );
  assert.deepEqual(
    filterSkills(sampleSkills, { query: "极简", category: "style" }).map(skill => skill.name),
    ["minimal-developer-cloud-style"]
  );
  assert.deepEqual(
    filterSkills(sampleSkills, { query: "C:/Users", category: "all" }).map(skill => skill.name),
    []
  );
  assert.deepEqual(
    filterSkills(sampleSkills, { tag: "grid-feel" }).map(skill => skill.name),
    ["minimal-developer-cloud-style"]
  );
  assert.deepEqual(
    filterSkills(sampleSkills, { query: "网格感" }).map(skill => skill.name),
    ["minimal-developer-cloud-style"]
  );
});

test("getAllTags exposes template tags for gallery filters", () => {
  assert.deepEqual(getSkillTags(sampleSkills[2]), [
    "tech-feel",
    "motion-feel",
    "gradient",
    "premium-feel",
    "clean-layout",
    "minimal-feel",
    "grid-feel"
  ]);
  assert.ok(getAllTags(sampleSkills).includes("tech-feel"));
  assert.ok(getAllTags(sampleSkills).includes("deployment"));
});

test("groupSkills keeps category order and counts", () => {
  const groups = groupSkills(sampleSkills);
  assert.deepEqual(groups.map(group => [group.category, group.skills.length]), [
    ["style", 2],
    ["ops", 1]
  ]);
});

test("buildStats summarizes public template and group counts", () => {
  assert.deepEqual(buildStats(sampleSkills), {
    total: 3,
    categories: 2
  });
});

test("renderSkillCard escapes content and includes install commands", () => {
  const html = renderSkillCard({
    ...sampleSkills[0],
    description: "<script>alert(1)</script>"
  });
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /Example Site/);
  assert.match(html, /\$ install --global/);
  assert.match(html, /Windows/);
  assert.match(html, /Linux/);
  assert.match(html, /macOS/);
  assert.match(html, /\.agents\\skills\\web-style-skill-maker/);
  assert.match(html, /\.agents\/skills\/web-style-skill-maker/);
  assert.match(html, /\$ download --local/);
  assert.match(html, /Download skill package/);
  assert.match(html, /web-style-skill-maker\.tgz/);
  assert.match(html, /Open demo/);
  assert.match(html, /Skill/);
  assert.match(html, /data-skill-card/);
  assert.match(html, /class="template-preview__image"/);
  assert.match(html, /src="\.\/previews\/web-style-skill-maker\.png"/);
  assert.match(html, /Template Generator/);
  assert.doesNotMatch(html, /Demo page|Web Style Skill Maker Demo/);
  assert.doesNotMatch(html, /skill-card__status|tag-row|>global<|>generated<|\.codex|\.claude|wlzh\/skills|skills\.sh/);
});

test("renderSkillCard supports Chinese and English UI labels", () => {
  const zhHtml = renderSkillCard(sampleSkills[2], { lang: "zh" });
  assert.match(zhHtml, /开发者基础设施和 AI 产品落地页/);
  assert.match(zhHtml, /科技感/);
  assert.match(zhHtml, /网格感/);
  assert.match(zhHtml, /灵感来源/);
  assert.match(zhHtml, /打开演示/);
  assert.match(zhHtml, /安装到全局/);
  assert.match(zhHtml, /本地下载/);
  assert.match(zhHtml, /复制/);
  assert.doesNotMatch(zhHtml, /一个简易前端页面预览|视觉节奏|Build original developer infrastructure|A compact frontend page preview/);
  assert.doesNotMatch(zhHtml, /风格系统/);
  assert.doesNotMatch(zhHtml, />演示页面</);
  assert.doesNotMatch(zhHtml, /已生成|generated|tag-row|skill-card__status/);

  const enHtml = renderSkillCard(sampleSkills[2], { lang: "en" });
  assert.match(enHtml, /Build developer cloud UI/);
  assert.match(enHtml, /Tech feel/);
  assert.match(enHtml, /Grid feel/);
  assert.match(enHtml, /Inspired by/);
  assert.match(enHtml, /Open demo/);
  assert.match(enHtml, /install --global/);
  assert.match(enHtml, /download --local/);
  assert.match(enHtml, /Copy/);
  assert.doesNotMatch(enHtml, /A compact frontend page preview|visual rhythm|Demo page/);
  assert.doesNotMatch(enHtml, /generated|tag-row|skill-card__status/);
});

test("renderSkillInstallPanel renders generator skill install and download controls", () => {
  const install = buildInstallCommands("web-style-skill-maker");
  const html = renderSkillInstallPanel({
    skillName: "web-style-skill-maker",
    downloadHref: "./skills/web-style-skill-maker.tgz",
    install,
    lang: "zh"
  });

  assert.match(html, /安装到全局/);
  assert.match(html, /下载 Skill 包/);
  assert.match(html, /web-style-skill-maker\.tgz/);
  assert.match(html, /data-copying-label="复制中"/);
  assert.match(html, /data-copied-label="已复制"/);
  assert.match(html, /data-copy-failed-label="复制失败"/);
  assert.match(html, /Windows/);
  assert.match(html, /Linux/);
  assert.match(html, /macOS/);
  assert.match(html, /front-skills\.ballbox\.org\/skills\/web-style-skill-maker\.tgz/);
  assert.match(html, /\.agents\\skills\\web-style-skill-maker/);
  assert.match(html, /\.agents\/skills\/web-style-skill-maker/);
  assert.doesNotMatch(html, />man<|wlzh\/skills|skills\.sh|\.codex|\.claude/);
});

test("renderGallery localizes stats and empty state", () => {
  const zhHtml = renderGallery(sampleSkills, { query: "missing", lang: "zh" });
  assert.match(zhHtml, /暂无匹配模板/);
  assert.match(zhHtml, /换一个分类或搜索词试试/);
  assert.match(zhHtml, /模板/);
  assert.match(zhHtml, /id="skill-search"/);
  assert.match(zhHtml, /data-tag="tech-feel"/);
  assert.match(zhHtml, /科技感/);
  assert.doesNotMatch(zhHtml, /data-category="style"|>风格模板</);
  assert.match(zhHtml, /2 个可见|0 个可见/);
  assert.doesNotMatch(zhHtml, /可安装/);

  const enHtml = renderGallery(sampleSkills, { query: "missing", lang: "en" });
  assert.match(enHtml, /No matching templates/);
  assert.match(enHtml, /Try another category or search term/);
  assert.match(enHtml, /Templates/);
  assert.doesNotMatch(enHtml, /Installable/);
});

test("search input ignores IME composition input events", () => {
  assert.equal(shouldIgnoreComposingSearchInput({ isComposing: true }, false), true);
  assert.equal(shouldIgnoreComposingSearchInput({ isComposing: false }, true), true);
  assert.equal(shouldIgnoreComposingSearchInput({ isComposing: false }, false), false);
});
