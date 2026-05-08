import test from "node:test";
import assert from "node:assert/strict";
import {
  applyTheme,
  getInitialTheme,
  getNextTheme,
  normalizeTheme,
  storeTheme
} from "../src/theme.js";

test("normalizeTheme accepts only black and white modes", () => {
  assert.equal(normalizeTheme("black"), "black");
  assert.equal(normalizeTheme("white"), "white");
  assert.equal(normalizeTheme("dark"), "black");
  assert.equal(normalizeTheme("light"), "white");
  assert.equal(normalizeTheme("unknown"), "white");
});

test("getInitialTheme prefers stored value then falls back to white", () => {
  assert.equal(getInitialTheme({ localStorage: { getItem: () => "black" } }), "black");
  assert.equal(getInitialTheme({ localStorage: { getItem: () => "" } }), "white");
});

test("getNextTheme toggles black and white", () => {
  assert.equal(getNextTheme("white"), "black");
  assert.equal(getNextTheme("black"), "white");
});

test("applyTheme writes document theme and storeTheme persists normalized value", () => {
  const documentLike = {
    documentElement: {
      dataset: {},
      style: { colorScheme: "" }
    }
  };
  const storage = {
    value: "",
    setItem(_key, value) {
      this.value = value;
    }
  };

  applyTheme(documentLike, "black");
  storeTheme("black", storage);

  assert.equal(documentLike.documentElement.dataset.theme, "black");
  assert.equal(documentLike.documentElement.style.colorScheme, "dark");
  assert.equal(storage.value, "black");
});
