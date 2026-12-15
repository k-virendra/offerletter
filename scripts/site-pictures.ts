import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";
import { seedCompanies, seedLetter, signInAsNewUser, testAdmin, withUpcomingDates } from "../e2e/support/accounts";
import { sampleValues } from "../src/lib/letter/samples";
import { monthEnd } from "../src/lib/websites/periods";

// Takes the pictures on the public website (src/assets/site) from the real app with made-up sample data. Run it
// after a visible change to those screens, against the local stack and a production build on port 3300:
//   pnpm build && pnpm start    then    pnpm exec tsx --env-file=.env.local scripts/site-pictures.ts

const OUT = join(__dirname, "../src/assets/site/");
const today = new Date().toISOString().slice(0, 10);

if (!/^http:\/\/(127\.0\.0\.1|localhost):/.test(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "")) throw new Error("Only against the local Supabase stack");

async function shoot(page: Page, name: string, clip?: { x: number; y: number; width: number; height: number }) {
  // The development-only "Unreviewed wording" notice never shows on the live site.
  await page.evaluate(() => {
    for (const node of document.querySelectorAll("p, span, div")) {
      if (node.children.length <= 1 && node.textContent?.trim().startsWith("Unreviewed wording.")) (node.closest("[role]") ?? node).remove();
    }
    // The sidebar shows the throwaway address this script signs in with.
    for (const node of document.querySelectorAll("span")) if (/^e2e-pictures-/.test(node.textContent ?? "") && !node.children.length) node.remove();
    (document.activeElement as HTMLElement | null)?.blur();
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  await sharp(await page.screenshot({ clip })).webp({ quality: 86 }).toFile(`${OUT}${name}.webp`);
  console.log("saved", name);
}

async function payWithSimulator(page: Page, button: RegExp, done: RegExp) {
  await page.getByRole("button", { name: button }).click();
  await page.getByRole("button", { name: "Pay by card — success" }).click();
  await page.waitForURL(done, { timeout: 60_000 });
  await page.getByRole("heading", { name: /^Payment received/ }).waitFor({ timeout: 60_000 });
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({ baseURL: "http://localhost:3300", viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, locale: "en-IN" });
  const page = await context.newPage();

  // --- An offer letter: editor, checkout, the finished letter ------------------------------------------------------
  const hr = await signInAsNewUser(page, "pictures-letter", "/dashboard");
  await testAdmin().from("profiles").update({ full_name: "Maya Collins", email: "maya@harbourlane.example" }).eq("id", hr.userId);
  const [studio] = await seedCompanies(hr.userId, ["Harbour Lane Studio Ltd"], { country_code: "GB" });
  await testAdmin()
    .from("companies")
    .update({
      registered_address: "12 Example Street, London EC1A 1AA",
      registration_number: "00000000",
      contact_phone: "+44 20 7946 0000",
      contact_email: "people@harbourlane.example",
      signatory_name: "Maya Collins",
      signatory_title: "Head of People",
      brand_color: "#0F6E5F",
    })
    .eq("id", studio!.id);
  const letterId = await seedLetter(hr.userId, studio!.id, {
    jurisdiction: "GB",
    template: "modern",
    name: "Daniel Osei – Product Designer",
    values: {
      ...withUpcomingDates(sampleValues("GB")),
      "candidate.full_name": "Daniel Osei",
      "candidate.greeting_name": "Daniel",
      "candidate.address": "34 Sample Road\nLondon N1 0AA",
      "position.job_title": "Product Designer",
      "position.department": "Design",
      "position.reports_to": "Maya Collins, Head of People",
      "workplace.location": "our London studio, with up to two days of remote work a week",
      "pay.base_amount": "52000",
      "benefits.description": "a company pension contribution and a learning budget of £1,000 a year",
      "relocation.description": "a one-off relocation allowance of £2,000 gross",
      "acceptance.place": "London",
      "signatory.name": "Maya Collins",
      "signatory.title": "Head of People",
    },
  });
  await page.goto(`/letters/${letterId}/edit`);
  await page.waitForTimeout(2500);
  await shoot(page, "letter-editor");

  await page.goto(`/letters/${letterId}/checkout`);
  await page.getByLabel("Full name").fill("Maya Collins");
  await page.getByLabel("Email for the receipt").fill("maya@harbourlane.example");
  await page.getByLabel("Postal code").fill("EC1A 1AA");
  await page.getByRole("checkbox", { name: /authorised to issue this letter/ }).check();
  await page.waitForTimeout(1500);
  await shoot(page, "checkout");
  await payWithSimulator(page, /^Pay .* with PayU/, /\/checkout\/OLP-/);
  await page.goto(`/letters/${letterId}`);
  await page.waitForTimeout(2500);
  await shoot(page, "letter-final");

  // --- A website order: the form, then its progress page -----------------------------------------------------------
  await context.clearCookies();
  const owner = await signInAsNewUser(page, "pictures-website", "/dashboard");
  await testAdmin().from("profiles").update({ full_name: "Asha Rao", email: "asha@marigoldbakery.example" }).eq("id", owner.userId);
  const [bakery] = await seedCompanies(owner.userId, ["Marigold Bakery"], { country_code: "IN" });
  await testAdmin().from("companies").update({ registered_address: "5 Sample Market Road, Pune, Maharashtra 411001" }).eq("id", bakery!.id);
  await page.goto("/website/new");
  await page.getByLabel("Domain you’d like most").fill("marigoldbakery.example");
  await page.getByLabel("Second choice").fill("marigold-bakes.example");
  await page.waitForTimeout(800);
  await shoot(page, "website-order");
  await page.getByLabel("What does your business do?").fill("We bake bread, pav and celebration cakes every morning and deliver nearby.");
  await page.getByLabel("Phone or WhatsApp number").fill("+91 90000 00000");
  await page.getByLabel("Full name").fill("Asha Rao");
  await page.getByLabel("Postal code").fill("411001");
  await page.getByRole("checkbox", { name: /I agree to the Terms/ }).check();
  await payWithSimulator(page, /^Pay .* with PayU/, /\/website\/payments\/OLP-/);

  const db = testAdmin();
  const { data: plan } = await db.from("subscriptions").select("id").eq("company_id", bakery!.id).single();
  const now = new Date().toISOString();
  await db.from("subscriptions").update({ domain: "marigoldbakery.example", domain_ready_at: now, domain_expires_on: monthEnd(today).replace(/^\d{4}/, (y) => String(Number(y) + 1)), website_url: "https://marigoldbakery.example", website_ready_at: now }).eq("id", plan!.id);
  await db.from("subscription_events").insert([
    { subscription_id: plan!.id, kind: "domain_ready", message: "Your domain marigoldbakery.example is registered." },
    { subscription_id: plan!.id, kind: "website_ready", message: "Your website is live. Have a look and tell us what to change." },
  ]);
  await page.goto(`/website/${plan!.id}`);
  await page.waitForTimeout(1000);
  await shoot(page, "website-progress");

  // --- The example website -----------------------------------------------------------------------------------------
  await page.setContent(readFileSync(join(__dirname, "example-website.html"), "utf8"));
  await shoot(page, "example-website");

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
