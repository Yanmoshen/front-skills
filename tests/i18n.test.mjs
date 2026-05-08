import test from "node:test";
import assert from "node:assert/strict";
import {
  getBrowserDefaultLanguage,
  normalizeLanguage,
  translate
} from "../src/i18n.js";

test("normalizeLanguage supports Chinese and English aliases", () => {
  assert.equal(normalizeLanguage("zh-CN"), "zh");
  assert.equal(normalizeLanguage("en-US"), "en");
  assert.equal(normalizeLanguage("fr-FR"), "zh");
});

test("translate returns requested language text with fallback", () => {
  assert.equal(translate("nav.templates", "zh"), "模板");
  assert.equal(translate("nav.templates", "en"), "Templates");
  assert.equal(translate("missing.key", "zh"), "missing.key");
});

test("public copy explains how frontend template skills are generated", () => {
  assert.equal(translate("nav.generateSkills", "zh"), "生成 Skills");
  assert.equal(translate("nav.generateSkills", "en"), "Generate Skills");
  assert.match(translate("hero.description", "zh"), /现有网站/);
  assert.match(translate("hero.description", "zh"), /提取.*样式/);
  assert.match(translate("hero.description", "en"), /existing websites/i);
  assert.match(translate("generator.skillName", "zh"), /web-style-skill-maker/);
});

test("theme toggle labels are localized", () => {
  assert.equal(translate("theme.aria", "zh"), "切换黑白主题");
  assert.equal(translate("theme.toBlack", "zh"), "切换到黑色页面");
  assert.equal(translate("theme.toWhite", "en"), "Switch to white page");
});

test("copy feedback labels are localized", () => {
  assert.equal(translate("card.copying", "zh"), "复制中");
  assert.equal(translate("card.copied", "zh"), "已复制");
  assert.equal(translate("card.copyFailed", "en"), "Copy failed");
});

test("getBrowserDefaultLanguage prefers Chinese only for zh browser locales", () => {
  assert.equal(getBrowserDefaultLanguage({ language: "zh-CN" }), "zh");
  assert.equal(getBrowserDefaultLanguage({ language: "en-US" }), "en");
  assert.equal(getBrowserDefaultLanguage({ language: "ja-JP" }), "en");
});
