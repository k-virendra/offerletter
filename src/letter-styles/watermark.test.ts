import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { buildLetterDocument } from "@/lib/letter/build";
import { contextFor, EXAMPLE_ENGINEERING, LENA_VALUES } from "@/lib/letter/test-context";
import { isPremiumStyle, letterStyle, STYLE_KEYS } from "./index";

// Premium styles print the company's logo as a faint watermark on every page; the other styles never do.

const LOGO = { url: "https://example.test/logo.png", width: 360, height: 90 };

function pageMarkup(key: string, index: number, logo: typeof LOGO | null) {
  const state = { name: "", templateKey: key, accentColor: null, values: LENA_VALUES, removedSections: [] };
  const doc = buildLetterDocument(contextFor("DE"), { ...EXAMPLE_ENGINEERING, logo }, state, { date: "2026-10-16" });
  return renderToStaticMarkup(letterStyle(key).Page({ doc, index, count: 3, children: null }));
}

describe.each(STYLE_KEYS)("%s", (key) => {
  it(isPremiumStyle(key) ? "has the logo watermark on every page" : "has no logo watermark", () => {
    for (const index of [0, 1, 2]) expect(pageMarkup(key, index, LOGO).includes("data-logo-watermark"), `page ${index + 1}`).toBe(isPremiumStyle(key));
  });

  it("has none without a logo", () => {
    for (const index of [0, 1, 2]) expect(pageMarkup(key, index, null)).not.toContain("data-logo-watermark");
  });
});
