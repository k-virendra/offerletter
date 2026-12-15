import type { Metadata } from "next";
import Link from "next/link";
import { PICTURES } from "@/components/marketing/pictures";
import { PageTitle } from "@/components/marketing/policy-page";
import { Shot } from "@/components/marketing/shot";
import { Button } from "@/components/ui/button";
import { addressLine, BUSINESS, operatorName } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = { title: "About us", description: `${BRAND.name} sets up websites, domains and email for small businesses, and makes offer letters for companies that are hiring.` };

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-4 py-10 md:px-6 md:py-14">
      <PageTitle>About us</PageTitle>
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-ink-2">
          <p>{BRAND.name} helps small businesses with two jobs that take more time than they should: getting online, and putting a job offer in writing.</p>
          <p>
            For a <strong className="font-semibold text-ink">website</strong>, you’d normally buy a domain from one company, hosting from another and email from a third, then find someone to build
            the pages. We do all of it for one monthly price, and you deal with one team.
          </p>
          <p>
            For an <strong className="font-semibold text-ink">offer letter</strong>, you fill in a form and see the letter as you type, with wording for the country you’re hiring in. You pay only
            when it’s ready to send.
          </p>
          <p>
            See{" "}
            <Link href="/how-it-works" className="font-semibold text-evergreen-700 underline underline-offset-2">
              how it works
            </Link>{" "}
            and our{" "}
            <Link href="/pricing" className="font-semibold text-evergreen-700 underline underline-offset-2">
              services and prices
            </Link>
            .
          </p>
        </div>
        <Shot {...PICTURES.exampleWebsite} caption="Example of a website. Marigold Bakery isn’t a real business." sizes="(min-width: 1024px) 500px, 100vw" eager />
      </div>

      <section aria-labelledby="promises-heading" className="mt-12">
        <h2 id="promises-heading" className="font-display text-[30px] font-medium">
          What you can count on
        </h2>
        <dl className="mt-4 grid gap-x-10 md:grid-cols-3">
          {[
            ["A clear price", "You see the full price before you pay. We never take money from your account automatically."],
            ["A date for delivery", `Websites go live within ${POLICY.websiteWorkingDays} working days. Letters are ready right after payment.`],
            ["Your domain stays yours", "We register it for you, and help you move it if you leave."],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-line py-4">
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="mt-1 text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="who-heading" className="mt-8 rounded-2xl bg-evergreen-50 p-5 md:p-8">
        <h2 id="who-heading" className="font-display text-[30px] font-medium">
          Who runs {BRAND.name}
        </h2>
        <p className="mt-2 max-w-[680px] leading-relaxed text-ink-2">
          {BRAND.name} is owned and operated by <strong className="font-semibold text-ink">{operatorName()}</strong>, based in Gurgaon, India. Our address is {addressLine()}. You can email{" "}
          <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-evergreen-700 underline underline-offset-2">
            {BUSINESS.email}
          </a>{" "}
          or call {BUSINESS.phone}, {BUSINESS.supportHours}.
        </p>
        <Button asChild className="mt-5">
          <Link href="/contact" className="no-underline">
            Contact us
          </Link>
        </Button>
      </section>
    </div>
  );
}
