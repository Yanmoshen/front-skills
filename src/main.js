import {
  bindInstallPanelInteractions,
  bootSkillsGallery,
  renderSkillInstallPanel
} from "./app.js?v=202605081445";
import {
  applyStaticTranslations,
  getInitialLanguage,
  getNextLanguage,
  storeLanguage,
  translate
} from "./i18n.js?v=202605081445";
import { skills } from "./skills-data.js?v=202605081445";
import {
  applyTheme,
  getInitialTheme,
  getNextTheme,
  storeTheme
} from "./theme.js?v=202605081445";

let language = getInitialLanguage(window);
let theme = getInitialTheme(window);
const languageButton = document.querySelector("[data-language-toggle]");
const themeButton = document.querySelector("[data-theme-toggle]");
const generatorInstall = document.querySelector("[data-generator-install]");

function renderLanguageButton() {
  if (!languageButton) return;
  languageButton.textContent = translate("language.switchTo", language);
  languageButton.setAttribute("aria-label", translate("language.aria", language));
}

function renderThemeButton() {
  if (!themeButton) return;
  const nextTheme = getNextTheme(theme);
  const label = translate(nextTheme === "black" ? "theme.toBlack" : "theme.toWhite", language);
  themeButton.setAttribute("aria-label", `${translate("theme.aria", language)}: ${label}`);
  themeButton.setAttribute("title", label);
  themeButton.querySelector("[data-theme-label]")?.replaceChildren(label);
}

function renderGeneratorInstall() {
  if (!generatorInstall) return;
  const englishTitle = language === "zh" ? "英文提取 Skill" : "English extractor skill";
  const chineseTitle = language === "zh" ? "中文提取 Skill" : "Chinese extractor skill";
  generatorInstall.innerHTML = `
    <div class="generator-install-stack">
      <section class="generator-install-item" aria-label="${englishTitle}">
        <h3>${englishTitle}</h3>
        ${renderSkillInstallPanel({
          skillName: "web-style-skill-maker",
          downloadHref: "./skills/web-style-skill-maker.tgz",
          lang: language
        })}
      </section>
      <section class="generator-install-item" aria-label="${chineseTitle}">
        <h3>${chineseTitle}</h3>
        ${renderSkillInstallPanel({
          skillName: "web-style-skill-maker-zh",
          downloadHref: "./skills/web-style-skill-maker-zh.tgz",
          lang: language
        })}
      </section>
    </div>
  `;
}

applyTheme(document, theme);
applyStaticTranslations(document, language);
renderLanguageButton();
renderThemeButton();
renderGeneratorInstall();
bindInstallPanelInteractions(generatorInstall);

const gallery = bootSkillsGallery({
  skills,
  root: document.querySelector("#gallery"),
  language
});

languageButton?.addEventListener("click", () => {
  language = getNextLanguage(language);
  storeLanguage(language);
  applyStaticTranslations(document, language);
  renderLanguageButton();
  renderThemeButton();
  renderGeneratorInstall();
  gallery.setLanguage(language);
});

themeButton?.addEventListener("click", () => {
  theme = getNextTheme(theme);
  applyTheme(document, theme);
  storeTheme(theme);
  renderThemeButton();
});
