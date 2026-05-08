import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  buildSkillRecord,
  buildInstallCommands,
  classifySkill,
  createSkillsDataModule,
  extractSourceInspiration,
  filterFrontendTemplateSkills,
  isFrontendTemplateSkill,
  parseFrontmatter,
  parseOpenAiYaml,
  selectPublicSkillRecords
} from "../scripts/generate-skills-data.mjs";

test("parseFrontmatter reads YAML metadata and body", () => {
  const parsed = parseFrontmatter(`---
name: demo-skill
description: "Use when building demos."
---

# Demo
Body text.
`);

  assert.equal(parsed.meta.name, "demo-skill");
  assert.equal(parsed.meta.description, "Use when building demos.");
  assert.match(parsed.body, /Body text/);
});

test("parseFrontmatter reads folded and literal block scalar descriptions", () => {
  const folded = parseFrontmatter(`---
name: folded-skill
description: >
  First line.
  Second line.
---
# Body
`);
  const literal = parseFrontmatter(`---
name: literal-skill
description: |
  Keep line one.
  Keep line two.
---
# Body
`);

  assert.equal(folded.meta.description, "First line. Second line.");
  assert.equal(literal.meta.description, "Keep line one.\nKeep line two.");
});

test("parseOpenAiYaml extracts interface fields without external YAML dependency", () => {
  const parsed = parseOpenAiYaml(`interface:
  display_name: "Demo Skill"
  short_description: "A concise demo"
  default_prompt: "Use $demo-skill to do the thing."
`);

  assert.equal(parsed.displayName, "Demo Skill");
  assert.equal(parsed.shortDescription, "A concise demo");
  assert.equal(parsed.defaultPrompt, "Use $demo-skill to do the thing.");
});

test("classifySkill maps known trigger language to gallery categories", () => {
  assert.equal(classifySkill({ name: "vps-manager", description: "deploying a project to a VPS" }), "ops");
  assert.equal(classifySkill({ name: "pdf", description: "review PDF files" }), "docs");
  assert.equal(classifySkill({ name: "web-style-skill-maker", description: "frontend style analysis" }), "style");
  assert.equal(classifySkill({ name: "playwright", description: "browser screenshots" }), "browser");
});

test("buildSkillRecord prefers UI metadata and marks generated styles", () => {
  const record = buildSkillRecord({
    skillPath: "global skills/minimal-developer-cloud-style/SKILL.md",
    rootLabel: "global",
    frontmatter: {
      name: "minimal-developer-cloud-style",
      description: "Build original developer infrastructure interfaces."
    },
    openAi: {
      displayName: "Minimal Developer Cloud Style",
      defaultPrompt: "Use $minimal-developer-cloud-style to style this frontend."
    },
    body: "Source inspiration: https://vercel.com/"
  });

  assert.equal(record.displayName, "Minimal Developer Cloud Style");
  assert.equal(record.status, "generated");
  assert.equal(record.category, "style");
  assert.deepEqual(record.tags, [
    "tech-feel",
    "motion-feel",
    "gradient",
    "premium-feel",
    "clean-layout",
    "minimal-feel",
    "grid-feel"
  ]);
  assert.equal(record.prompts[0], "Use $minimal-developer-cloud-style to style this frontend.");
  assert.deepEqual(record.localized, {
    zh: {
      description: "用于开发者基础设施和 AI 产品落地页的前端风格模板，适合需要精确、极简、技术感、高级感、速度感和自信表达的界面。"
    }
  });
  assert.deepEqual(record.inspiration, {
    name: "Vercel",
    url: "https://vercel.com/"
  });
  assert.equal(record.path, undefined);
  assert.deepEqual(record.skill, {
    name: "minimal-developer-cloud-style",
    prompt: "Use $minimal-developer-cloud-style to style this frontend.",
    downloadHref: "./skills/minimal-developer-cloud-style.tgz",
    install: buildInstallCommands("minimal-developer-cloud-style")
  });
  assert.deepEqual(record.demo, {
    title: "Minimal Developer Cloud Style Demo",
    href: "./template.html?skill=minimal-developer-cloud-style",
    image: "./previews/minimal-developer-cloud-style.png"
  });
});

test("buildSkillRecord points to standalone demo when the skill folder has one", () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "front-skill-demo-"));
  const skillDir = path.join(tmpRoot, "front-demo");
  fs.mkdirSync(path.join(skillDir, "demo"), { recursive: true });
  fs.writeFileSync(path.join(skillDir, "SKILL.md"), "---\nname: front-demo\n---\n", "utf8");
  fs.writeFileSync(path.join(skillDir, "demo", "index.html"), "<!doctype html>", "utf8");

  const record = buildSkillRecord({
    skillPath: path.join(skillDir, "SKILL.md"),
    rootLabel: "global",
    frontmatter: {
      name: "front-demo",
      description: "Build original frontend style demos."
    },
    openAi: {},
    body: "Source inspiration: https://example.com/"
  });

  assert.deepEqual(record.demo, {
    title: "Front Demo Demo",
    href: "./skills/front-demo/demo/index.html"
  });
});

test("buildInstallCommands creates public global install commands", () => {
  const commands = buildInstallCommands("minimal-developer-cloud-style");

  assert.equal(commands.target, "~/.agents/skills/minimal-developer-cloud-style/");
  assert.match(commands.commands.windows, /Invoke-WebRequest -Uri "https:\/\/front-skills\.ballbox\.org\/skills\/minimal-developer-cloud-style\.tgz"/);
  assert.match(commands.commands.windows, /tar -xzf \$tmp -C \$skill/);
  assert.match(commands.commands.linux, /curl -fsSL "https:\/\/front-skills\.ballbox\.org\/skills\/minimal-developer-cloud-style\.tgz" \| tar -xzf - -C/);
  assert.match(commands.commands.macos, /curl -fsSL "https:\/\/front-skills\.ballbox\.org\/skills\/minimal-developer-cloud-style\.tgz" \| tar -xzf - -C/);
  assert.match(commands.download, /curl -fsSL "https:\/\/front-skills\.ballbox\.org\/skills\/minimal-developer-cloud-style\.tgz" -o minimal-developer-cloud-style\.tgz/);
  assert.doesNotMatch(JSON.stringify(commands), /wlzh\/skills|skills\.sh/);
  assert.doesNotMatch(JSON.stringify(commands), /\.codex|\.claude/);
});

test("extractSourceInspiration reads source URLs from skill body", () => {
  assert.deepEqual(
    extractSourceInspiration("Intro\n\nSource inspiration: https://vercel.com/\n\n## Tokens"),
    { name: "Vercel", url: "https://vercel.com/" }
  );
  assert.deepEqual(
    extractSourceInspiration("No source line here."),
    { name: "Unknown source", url: "" }
  );
});

test("isFrontendTemplateSkill only accepts generated frontend style templates", () => {
  assert.equal(
    isFrontendTemplateSkill({
      name: "minimal-developer-cloud-style",
      category: "style",
      description: "Build original developer infrastructure and AI cloud interfaces."
    }),
    true
  );
  assert.equal(
    isFrontendTemplateSkill({
      name: "front-linear",
      category: "style",
      description: "Build original frontend product interfaces from source evidence."
    }),
    true
  );
  assert.equal(
    isFrontendTemplateSkill({
      name: "mythic-editorial-itinerary-style",
      category: "style",
      description: "Build original event itinerary frontend template."
    }),
    false
  );
  assert.equal(
    isFrontendTemplateSkill({
      name: "web-style-skill-maker",
      category: "style",
      description: "Analyze websites into reusable style skills."
    }),
    false
  );
  assert.equal(
    isFrontendTemplateSkill({
      name: "android-native-dev",
      category: "style",
      description: "Android native application development and UI design guide."
    }),
    false
  );
});

test("filterFrontendTemplateSkills keeps only template style records", () => {
  const records = [
    { name: "minimal-developer-cloud-style", category: "style", description: "Frontend landing page style." },
    { name: "web-style-skill-maker", category: "style", description: "Make style skills." },
    { name: "vps-manager", category: "ops", description: "Deploy to a VPS." }
  ];

  assert.deepEqual(filterFrontendTemplateSkills(records).map(record => record.name), [
    "minimal-developer-cloud-style"
  ]);
});

test("selectPublicSkillRecords includes the generator skill for public download", () => {
  const template = { name: "minimal-developer-cloud-style", _sourcePath: "template/SKILL.md" };
  const generator = { name: "web-style-skill-maker", _sourcePath: "generator/SKILL.md" };

  assert.deepEqual(
    selectPublicSkillRecords([template], [template, generator]).map(record => record.name),
    ["minimal-developer-cloud-style", "web-style-skill-maker"]
  );
});

test("createSkillsDataModule emits stable sorted ESM data", () => {
  const moduleText = createSkillsDataModule([
    {
      name: "zeta",
      displayName: "Zeta",
      category: "ops",
      status: "global",
      description: "Z",
      trigger: "Z",
      path: "global skills/zeta/SKILL.md",
      skill: { name: "zeta", prompt: "Use $zeta.", path: "global skills/zeta/SKILL.md" },
      prompts: ["Use $zeta."]
    },
    {
      name: "alpha",
      displayName: "Alpha",
      category: "style",
      status: "global",
      description: "A",
      trigger: "A",
      localized: { zh: { description: "中文摘要", demoSummary: "中文演示说明" } },
      path: "global skills/alpha/SKILL.md",
      skill: { name: "alpha", prompt: "Use $alpha.", path: "global skills/alpha/SKILL.md" },
      prompts: ["Use $alpha."]
    }
  ]);

  assert.match(moduleText, /^export const skills = /);
  assert.ok(moduleText.indexOf('"alpha"') < moduleText.indexOf('"zeta"'));
  assert.doesNotMatch(moduleText, /\.codex|"path"|"_sourcePath"/);
  assert.doesNotMatch(moduleText, /demoSummary|compact frontend page preview|视觉节奏/);
  assert.match(moduleText, /"downloadHref"/);
  assert.match(moduleText, /"install"/);
  assert.match(moduleText, /"中文摘要"/);
});
