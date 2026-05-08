async page => {
  await page.waitForTimeout(1000);
  const initial = await page.evaluate(() => ({
    cards: document.querySelectorAll("[data-skill-card]").length,
    visible: document.querySelector("#visible-count")?.textContent,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth
  }));

  await page.fill("#skill-search", "minimal developer");
  await page.waitForTimeout(300);
  const searched = await page.evaluate(() => ({
    cards: document.querySelectorAll("[data-skill-card]").length,
    visible: document.querySelector("#visible-count")?.textContent,
    names: [...document.querySelectorAll("[data-skill-card] h3")].map(node => node.textContent).slice(0, 4)
  }));

  await page.fill("#skill-search", "");
  await page.click("[data-category='style']");
  await page.waitForTimeout(300);
  const style = await page.evaluate(() => ({
    cards: document.querySelectorAll("[data-skill-card]").length,
    visible: document.querySelector("#visible-count")?.textContent
  }));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: "auto-mobile.png", fullPage: false });
  const mobile = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth,
    cards: document.querySelectorAll("[data-skill-card]").length
  }));

  return { initial, searched, style, mobile };
}
