import { expect, test } from "@playwright/test";
import { addressLine, BUSINESS, operatorName } from "../src/lib/business";
import { PAGE_ALIASES } from "../src/lib/page-aliases";
import { SITE_LINKS } from "../src/lib/policy";
import { activePrice } from "./support/accounts";

// The public website as a visitor without an account sees it, and as PayU's website check reads it: every policy is
// there, says who issues it and how long things take, and nothing leads to a missing page.

const PAGES: Record<(typeof SITE_LINKS)[number]["href"], { heading: string; says: (string | RegExp)[] }> = {
  "/about": { heading: "About us", says: [operatorName(), BUSINESS.phone] },
  "/how-it-works": { heading: "How it works", says: ["We aren’t a marketplace.", "How we keep offer letters honest"] },
  "/pricing": { heading: "Services & pricing", says: ["₹4,999.00", "No cash on delivery", "Live within 10 working days"] },
  "/contact": { heading: "Contact us", says: [operatorName(), BUSINESS.phone, BUSINESS.supportHours, "Grievance officer"] },
  "/terms": { heading: "Terms and conditions", says: ["sole proprietor trading as AI Company Wala", "authorised to represent"] },
  "/privacy": { heading: "Privacy policy", says: ["PayU (payments)", "Mumbai, India"] },
  "/refund-policy": { heading: "Refund & return policy", says: ["Within 24 hours of paying", "5–7 working days", "up to ₹1,499.00"] },
  "/cancellation-policy": { heading: "Cancellation policy", says: ["Notice period and cancellation fee", "Within 2 working days"] },
  "/shipping-policy": { heading: "Shipping & delivery policy", says: ["Live within 10 working days", "Not available. You pay online at checkout"] },
  "/report-misuse": { heading: "Report misuse", says: ["A real employer never asks a candidate to pay"] },
};

for (const { href } of SITE_LINKS) {
  test(`${href} loads for a visitor and says what it should`, async ({ page }) => {
    const response = await page.goto(href);
    expect(response?.status()).toBe(200);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1, name: PAGES[href].heading, exact: true })).toBeVisible();
    for (const text of PAGES[href].says) await expect(main.getByText(text).first()).toBeVisible();

    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText(`Owned and operated by ${operatorName()}`)).toBeVisible();
    await expect(footer.getByText(addressLine())).toBeVisible();
    // Nothing is wider than the screen.
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const href of ["/terms", "/privacy", "/refund-policy", "/cancellation-policy", "/shipping-policy"]) {
  test(`${href} names its issuer and can be printed`, async ({ page }) => {
    await page.goto(href);
    const main = page.getByRole("main");
    await expect(main.getByText(/^Last updated .* Issued by/)).toContainText(`${operatorName()}, trading as ${BUSINESS.tradeName}, ${addressLine()}`);
    await page.emulateMedia({ media: "print" });
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeHidden();
  });
}

test("the home page shows both services with prices and pictures", async ({ page }) => {
  const price = await activePrice();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your business online, done for you.");
  await expect(page.getByText("₹4,999.00").first()).toBeVisible();
  await expect(page.getByText(`${price.short} per letter, no subscription`)).toBeVisible();
});

test("every link and picture on the public pages works", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "The same links and pictures at every width.");
  test.setTimeout(180_000);
  const links = new Set<string>();
  for (const path of ["/", "/sign-in", "/a-page-that-does-not-exist", ...SITE_LINKS.map((link) => link.href)]) {
    await page.goto(path);
    for (const href of await page.locator("a[href^='/']").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")!))) links.add(href);
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", /.{20,}/);
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
    }
  }
  expect(links.size).toBeGreaterThan(12);
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("common addresses, robots.txt and the sitemap lead to the policies", async ({ request, isMobile }) => {
  test.skip(isMobile, "Nothing here depends on the screen.");
  for (const [from, to] of Object.entries(PAGE_ALIASES)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(new URL(response.headers().location!, "http://localhost:3300").pathname).toBe(to);
  }
  expect(await (await request.get("/robots.txt")).text()).toContain("/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const { href } of SITE_LINKS) expect(sitemap).toContain(`${href}</loc>`);
});
