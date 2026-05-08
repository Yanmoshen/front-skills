import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const indexHtml = fs.readFileSync(new URL("../src/index.html", import.meta.url), "utf8");
const stylesCss = fs.readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

test("home page exposes a Generate Skills nav entry and generator section", () => {
  assert.match(indexHtml, /class="top-nav top-nav--segmented"/);
  assert.match(indexHtml, /href="#generate-skills"/);
  assert.match(indexHtml, /data-i18n="nav\.generateSkills"/);
  assert.match(indexHtml, /id="generate-skills"/);
  assert.match(indexHtml, /web-style-skill-maker/);
  assert.match(indexHtml, /data-i18n="generator\.title"/);
});

test("home hero no longer contains search controls", () => {
  const heroMatch = indexHtml.match(/<section class="hero-shell"[\s\S]*?<\/section>/);
  assert.ok(heroMatch, "hero section exists");
  assert.doesNotMatch(heroMatch[0], /id="skill-search"|data-category="all"|id="visible-count"|control-panel/);
});

test("top navigation has Generate Skills then Templates without a Library duplicate", () => {
  const navMatch = indexHtml.match(/<nav class="top-nav top-nav--segmented"[\s\S]*?<\/nav>/);
  assert.ok(navMatch, "top navigation exists");
  const hrefs = [...navMatch[0].matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  const labels = [...navMatch[0].matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]);

  assert.deepEqual(hrefs, ["#generate-skills", "#gallery"]);
  assert.deepEqual(labels, ["nav.generateSkills", "nav.templates"]);
  assert.doesNotMatch(navMatch[0], /nav\.library/);
  assert.doesNotMatch(navMatch[0], /#style-systems/);
});

test("generator skill section exposes global install and skill package download", () => {
  assert.match(indexHtml, /id="generator-install"/);
  assert.match(indexHtml, /data-generator-install/);
});

test("home page includes a top-right black and white theme toggle", () => {
  assert.match(indexHtml, /data-theme-toggle/);
  assert.match(indexHtml, /class="theme-toggle"/);
  assert.match(indexHtml, /data-i18n-aria-label="theme\.aria"/);
});

test("home page header does not expose a BallBox outbound button", () => {
  assert.doesNotMatch(indexHtml, /https:\/\/ballbox\.org/);
  assert.doesNotMatch(indexHtml, />BallBox</);
});

test("top navigation stays available in compact viewports", () => {
  assert.match(stylesCss, /grid-template-areas:\s*"brand actions"\s*"nav nav"/);
  assert.match(stylesCss, /\.site-header > \.top-nav\s*\{[\s\S]*grid-area:\s*nav/);
  assert.doesNotMatch(stylesCss, /@media \(max-width: 900px\)\s*\{[\s\S]*?\.top-nav\s*\{\s*display:\s*none;/);
});

test("template gallery uses two-column cards on wide viewports", () => {
  assert.match(stylesCss, /\.skill-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(stylesCss, /\.skill-card:nth-child\(2n\)\s*\{[\s\S]*border-right:\s*0/);
});

test("gallery stats only show template and group columns before search controls", () => {
  assert.match(stylesCss, /\.stats-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2,\s*1fr\)/);
  assert.match(stylesCss, /\.gallery-controls\s*\{[\s\S]*border-bottom:\s*1px solid var\(--line\)/);
  assert.match(stylesCss, /\.filter-row--tags\s*\{/);
});

test("copy command buttons use animated feedback instead of color-only state", () => {
  assert.match(stylesCss, /@keyframes copySweep/);
  assert.match(stylesCss, /@keyframes copySuccessPop/);
  assert.match(stylesCss, /@keyframes copyShake/);
  assert.match(stylesCss, /\.install-copy-button\.copying::before\s*\{[\s\S]*animation:\s*copySweep/);
  assert.match(stylesCss, /\.install-copy-button\.copied::after\s*\{[\s\S]*animation:\s*copyCheck/);
});

test("home page no longer routes demo nav to the hero", () => {
  assert.doesNotMatch(indexHtml, /href="#page-title" data-i18n="nav\.demos"/);
});
