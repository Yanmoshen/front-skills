import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { renderDemo } from "../src/template-demo.js";

const stylesCss = fs.readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

const minimalSkill = {
  name: "minimal-developer-cloud-style",
  displayName: "Minimal Developer Cloud Style",
  inspiration: { name: "Vercel", url: "https://vercel.com/" },
  prompts: ["Use $minimal-developer-cloud-style to style this frontend."],
  skill: {
    name: "minimal-developer-cloud-style",
    prompt: "Use $minimal-developer-cloud-style to style this frontend."
  }
};

const fintechSkill = {
  name: "gradient-fintech-platform-style",
  displayName: "Gradient Fintech Platform Style",
  inspiration: { name: "Stripe", url: "https://stripe.com/en-jp" },
  prompts: ["Use $gradient-fintech-platform-style to style this frontend."],
  skill: {
    name: "gradient-fintech-platform-style",
    prompt: "Use $gradient-fintech-platform-style to style this frontend."
  }
};

const terminalSkill = {
  name: "terminal-skill-marketplace-style",
  displayName: "Terminal Skill Marketplace Style",
  inspiration: { name: "SkillsMP", url: "https://skillsmp.com/zh" },
  prompts: ["Use $terminal-skill-marketplace-style to style this frontend."],
  skill: {
    name: "terminal-skill-marketplace-style",
    prompt: "Use $terminal-skill-marketplace-style to style this frontend."
  }
};

const mythicSkill = {
  name: "front-athens-26",
  displayName: "Front Athens 26",
  inspiration: { name: "Wild Week Athens", url: "https://week.wild.plus/athens-26" },
  prompts: ["Use $front-athens-26 to style this frontend."],
  skill: {
    name: "front-athens-26",
    prompt: "Use $front-athens-26 to style this frontend."
  }
};

const workflowSkill = {
  name: "precision-product-workflow-style",
  displayName: "Precision Product Workflow Style",
  inspiration: { name: "Linear", url: "https://linear.app/" },
  prompts: ["Use $precision-product-workflow-style to style this frontend."],
  skill: {
    name: "precision-product-workflow-style",
    prompt: "Use $precision-product-workflow-style to style this frontend."
  }
};

const immersiveSkill = {
  name: "immersive-3d-learning-style",
  displayName: "Immersive 3D Learning Style",
  inspiration: { name: "Threejs Journey", url: "https://threejs-journey.com/" },
  prompts: ["Use $immersive-3d-learning-style to style this frontend."],
  skill: {
    name: "immersive-3d-learning-style",
    prompt: "Use $immersive-3d-learning-style to style this frontend."
  }
};

const agencySkill = {
  name: "monochrome-motion-agency-style",
  displayName: "Monochrome Motion Agency Style",
  inspiration: { name: "Inkfish", url: "https://inkfishnyc.com/" },
  prompts: ["Use $monochrome-motion-agency-style to style this frontend."],
  skill: {
    name: "monochrome-motion-agency-style",
    prompt: "Use $monochrome-motion-agency-style to style this frontend."
  }
};

test("minimal demo uses its own grid, console, and motion feature set", () => {
  const html = renderDemo(minimalSkill, { lang: "zh" });

  assert.match(html, /demo-shell--minimal/);
  assert.match(html, /demo-deploy-rail/);
  assert.match(html, /demo-orbit/);
  assert.match(html, /技术网格/);
  assert.match(html, /控制台组件/);
  assert.match(html, /动态焦点/);
  assert.doesNotMatch(html, /斜向渐变|支付界面|业务指标|payment-mockup|fintech-flow/);
});

test("fintech demo uses a Stripe-like payment and metric feature set", () => {
  const html = renderDemo(fintechSkill, { lang: "zh" });

  assert.match(html, /demo-shell--fintech/);
  assert.match(html, /fintech-ribbon/);
  assert.match(html, /fintech-flow/);
  assert.match(html, /payment-mockup/);
  assert.match(html, /fintech-metric/);
  assert.match(html, /斜向渐变/);
  assert.match(html, /支付界面/);
  assert.match(html, /业务指标/);
  assert.doesNotMatch(html, /控制台组件|动态焦点|demo-console/);
});

test("terminal marketplace demo uses command search and file-card feature set", () => {
  const html = renderDemo(terminalSkill, { lang: "zh" });

  assert.match(html, /demo-shell--terminal/);
  assert.match(html, /terminal-code-stat/);
  assert.match(html, /terminal-search-mockup/);
  assert.match(html, /terminal-file-card/);
  assert.match(html, /terminal-taxonomy/);
  assert.match(html, /命令搜索/);
  assert.match(html, /文件卡片/);
  assert.match(html, /目录浏览/);
  assert.doesNotMatch(html, /payment-mockup|fintech-flow|demo-deploy-rail/);
});

test("mythic editorial itinerary demo uses stone collage and itinerary feature set", () => {
  const html = renderDemo(mythicSkill, { lang: "zh" });

  assert.match(html, /demo-shell--mythic/);
  assert.match(html, /mythic-wordmark/);
  assert.match(html, /mythic-vase-follower/);
  assert.match(html, /mythic-facts-card/);
  assert.match(html, /mythic-relief-panel/);
  assert.match(html, /mythic-column-card/);
  assert.match(html, /mythic-pack-list/);
  assert.match(html, /mythic-schedule-card/);
  assert.match(html, /石膏拼贴/);
  assert.match(html, /行程账本/);
  assert.match(html, /古典器物/);
  assert.match(html, /持续旋转陶罐/);
  assert.doesNotMatch(html, /terminal-search-mockup|payment-mockup|demo-deploy-rail/);
});

test("precision product workflow demo uses dark app and agent feature set", () => {
  const html = renderDemo(workflowSkill, { lang: "zh" });

  assert.match(html, /demo-shell--workflow/);
  assert.match(html, /workflow-app-shell/);
  assert.match(html, /workflow-agent-card/);
  assert.match(html, /workflow-roadmap/);
  assert.match(html, /workflow-diff-card/);
  assert.match(html, /workflow-chart-card/);
  assert.match(html, /产品系统/);
  assert.match(html, /Agent 工作流/);
  assert.match(html, /运营信号/);
  assert.doesNotMatch(html, /mythic-facts-card|terminal-search-mockup|payment-mockup/);
});

test("immersive 3d learning demo uses spatial course feature set", () => {
  const html = renderDemo(immersiveSkill, { lang: "zh" });

  assert.match(html, /demo-shell--immersive/);
  assert.match(html, /immersive-space-scene/);
  assert.match(html, /immersive-cube/);
  assert.match(html, /immersive-lesson-card/);
  assert.match(html, /immersive-module-map/);
  assert.match(html, /immersive-proof-card/);
  assert.match(html, /3D 舞台/);
  assert.match(html, /课程路径/);
  assert.match(html, /学习社区/);
  assert.doesNotMatch(html, /workflow-app-shell|mythic-facts-card|terminal-search-mockup|payment-mockup/);
});

test("monochrome motion agency demo uses video index and hard-cut feature set", () => {
  const html = renderDemo(agencySkill, { lang: "zh" });

  assert.match(html, /demo-shell--agency/);
  assert.match(html, /agency-video-frame/);
  assert.match(html, /agency-work-index/);
  assert.match(html, /agency-client-column/);
  assert.match(html, /agency-transition-slices/);
  assert.match(html, /视频首屏/);
  assert.match(html, /作品索引/);
  assert.match(html, /硬切转场/);
  assert.doesNotMatch(html, /immersive-space-scene|workflow-app-shell|mythic-facts-card|terminal-search-mockup|payment-mockup/);
});

test("fintech demo CSS removes the inherited technical grid and adds motion", () => {
  const fintechStageBlock = stylesCss.match(/\.demo-stage--fintech\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(fintechStageBlock, /#ffffff/);
  assert.doesNotMatch(fintechStageBlock, /linear-gradient\(90deg[\s\S]*72px 72px/);
  assert.match(stylesCss, /@keyframes fintechRibbonDrift/);
  assert.match(stylesCss, /@keyframes paymentSweep/);
  assert.match(stylesCss, /@keyframes spectrumDrift/);
});

test("terminal marketplace demo CSS uses grid paper and command motion", () => {
  const terminalStageBlock = stylesCss.match(/\.demo-stage--terminal\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(terminalStageBlock, /42px 42px/);
  assert.match(stylesCss, /\.terminal-search-mockup/);
  assert.match(stylesCss, /\.terminal-file-card/);
  assert.match(stylesCss, /@keyframes terminalCaret/);
  assert.match(stylesCss, /@keyframes terminalCardFloat/);
});

test("mythic editorial itinerary demo CSS uses stone cells and ceremonial motion", () => {
  const mythicStageBlock = stylesCss.match(/\.demo-stage--mythic\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(mythicStageBlock, /var\(--mythic-stone\)/);
  assert.doesNotMatch(mythicStageBlock, /104px 104px/);
  assert.match(stylesCss, /\.mythic-facts-card/);
  assert.match(stylesCss, /\.mythic-wordmark/);
  assert.match(stylesCss, /\.mythic-vase-follower/);
  assert.match(stylesCss, /\.mythic-column-card/);
  assert.match(stylesCss, /\.mythic-pack-list/);
  assert.match(stylesCss, /@keyframes mythicVaseDrift/);
  assert.match(stylesCss, /@keyframes mythicColumnFloat/);
  assert.match(stylesCss, /@keyframes mythicMedallionPulse/);
  assert.doesNotMatch(stylesCss, /pointermove|artifact-x|artifact-y|artifact-rotate|is-mythic-motion/);
});

test("precision product workflow demo CSS uses dark product shell and signal motion", () => {
  const workflowStageBlock = stylesCss.match(/\.demo-stage--workflow\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(workflowStageBlock, /#08090a/);
  assert.match(stylesCss, /\.workflow-app-shell/);
  assert.match(stylesCss, /\.workflow-agent-card/);
  assert.match(stylesCss, /\.workflow-diff-card/);
  assert.match(stylesCss, /@keyframes workflowShellFloat/);
  assert.match(stylesCss, /@keyframes workflowChart/);
});

test("immersive 3d learning demo CSS uses spatial stage and course motion", () => {
  const immersiveStageBlock = stylesCss.match(/\.demo-stage--immersive\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(immersiveStageBlock, /#10081f/);
  assert.match(stylesCss, /\.immersive-space-scene/);
  assert.match(stylesCss, /\.immersive-cube/);
  assert.match(stylesCss, /\.immersive-lesson-card/);
  assert.match(stylesCss, /@keyframes immersiveCubeSpin/);
  assert.match(stylesCss, /@keyframes immersiveOrbit/);
});

test("monochrome motion agency demo CSS uses video frame and hard-cut motion", () => {
  const agencyStageBlock = stylesCss.match(/\.demo-stage--agency\s*\{[\s\S]*?\n\}/)?.[0] || "";

  assert.match(agencyStageBlock, /#000000/);
  assert.match(stylesCss, /\.agency-video-frame/);
  assert.match(stylesCss, /\.agency-work-index/);
  assert.match(stylesCss, /\.agency-transition-slices/);
  assert.match(stylesCss, /@keyframes agencySlice/);
  assert.match(stylesCss, /@keyframes agencyMarquee/);
});
