import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PICTURES } from "@/components/marketing/pictures";
import { PageTitle } from "@/components/marketing/policy-page";
import { Shot } from "@/components/marketing/shot";
import { BUSINESS, operatorName } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = { title: "How it works", description: `Ordering a website or an offer letter from ${BRAND.name}, step by step: what you do, how you pay and what you get.` };

const link = "font-semibold text-evergreen-700 underline underline-offset-2";
type Step = { title: string; text: string };

const WEBSITE: Step[] = [
  { title: "Create your account", text: "Enter your email address and use the sign-in link we send. Then add your business: its name, address and registration number." },
  { title: "Tell us what you need", text: "Choose up to three domains, the name for your email address and the pages you want, and describe what your business does." },
  { title: "Pay to start", text: "Pay the first payment on PayU’s page. You get a receipt by email, and our team gets your order." },
  { title: "We set it up", text: `We register your domain, build your website and set up your email within ${POLICY.websiteWorkingDays} working days. Your website page shows each step, and we email you as we go.` },
  { title: "We look after it", text: `We host, update and support your website. An invoice arrives about ${POLICY.invoiceDaysBefore} days before the 1st of each month, and you pay it yourself.` },
];

const LETTER: Step[] = [
  { title: "Create your account", text: "Enter your email address and use the sign-in link we send. Then add the company you’re hiring for: its legal name, registered address and registration number." },
  { title: "Fill in the details", text: "Enter the candidate, job, pay and start date. The letter appears beside the form as you type, with wording for the company’s country." },
  { title: "Check the free preview", text: "Read the whole letter before paying. Every preview is marked “Preview – not valid”." },
  { title: "Confirm and pay", text: "Confirm you’re authorised to issue the letter for that company, then pay on PayU’s page." },
  { title: "Download the PDF", text: `The final letter is ready right after payment. Fix mistakes free for ${POLICY.correctionDays} days.` },
];

const SAFEGUARDS = [
  ["Every letter has a known sender", "You need a verified email address and a company with a legal name, registered address and registration number. An account can hold 5 companies unless we agree to more."],
  ["You confirm your authority", "Before each payment you confirm you’re authorised to issue the letter for that company."],
  ["Previews can’t be passed off as real", "An unpaid letter always carries a “Preview – not valid” watermark."],
  ["Every paid letter can be traced", "We keep each version with a fingerprint of its content and its payment reference."],
  ["Anyone can report a letter", "Candidates and companies can report misuse without an account. We can suspend a company while we look into it, which stops it making letters."],
] as const;

export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-6 md:py-14">
      <PageTitle>How it works</PageTitle>
      <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-ink-2">
        What you do, how you pay and what you get, for each service. The pictures are our own screens, filled in with made-up businesses and people.
      </p>

      <Journey id="website" title="Getting a business website" steps={WEBSITE}>
        <Shot {...PICTURES.websiteOrder} caption="Step 2: the order form, with the full price beside it." sizes="(min-width: 1024px) 600px, 100vw" eager />
        <Shot {...PICTURES.websiteProgress} caption="Step 4: your website page shows what’s done and what’s next." sizes="(min-width: 1024px) 600px, 100vw" />
        <Shot {...PICTURES.exampleWebsite} caption="Example of a finished website. Marigold Bakery isn’t a real business." sizes="(min-width: 1024px) 600px, 100vw" />
      </Journey>

      <Journey id="letters" title="Making an offer letter" steps={LETTER}>
        <Shot {...PICTURES.letterEditor} caption="Steps 2 and 3: the form and the watermarked preview." sizes="(min-width: 1024px) 600px, 100vw" />
        <Shot {...PICTURES.checkout} caption="Step 4: checkout, before you go to PayU." sizes="(min-width: 1024px) 600px, 100vw" />
        <Shot {...PICTURES.letterFinal} caption="Step 5: the finished letter, ready to download." sizes="(min-width: 1024px) 600px, 100vw" />
      </Journey>

      <section aria-labelledby="money-heading" className="mt-12 rounded-2xl bg-evergreen-50 p-5 md:p-8">
        <h2 id="money-heading" className="font-display text-[30px] leading-tight font-medium">
          Where your money goes
        </h2>
        <div className="mt-3 grid gap-x-10 gap-y-3 leading-relaxed text-ink-2 md:grid-cols-2">
          <p>
            You pay {operatorName()}, trading as {BUSINESS.tradeName}, for a service we provide ourselves. PayU takes the full payment and settles it to us.
          </p>
          <p>We aren’t a marketplace. There are no other sellers, and we don’t collect, hold or pass on money for anyone else.</p>
          <p>
            We start work or issue your letter only after PayU confirms the payment. If we don’t deliver, you get a refund: see the{" "}
            <Link href="/refund-policy" className={link}>
              Refund &amp; return policy
            </Link>
            .
          </p>
          <p>
            Everything is delivered online, so there’s no shipping and no cash on delivery: see the{" "}
            <Link href="/shipping-policy" className={link}>
              Shipping &amp; delivery policy
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="safeguards" aria-labelledby="safeguards-heading" className="mt-12 scroll-mt-6">
        <h2 id="safeguards-heading" className="font-display text-[30px] leading-tight font-medium">
          How we keep offer letters honest
        </h2>
        <p className="mt-2 max-w-[640px] text-ink-2">Offer letters are for real employers making real offers. These checks make misuse harder, and easier to stop.</p>
        <dl className="mt-5 grid gap-x-10 md:grid-cols-2">
          {SAFEGUARDS.map(([title, text]) => (
            <div key={title} className="border-t border-line py-4">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 text-[15px] text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-ink-2">
          Seen a letter that looks wrong?{" "}
          <Link href="/report-misuse" className={link}>
            Report misuse
          </Link>
          . A real employer never asks a candidate to pay for a job offer.
        </p>
      </section>
    </div>
  );
}

function Journey({ id, title, steps, children }: { id: string; title: string; steps: Step[]; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-12 scroll-mt-6">
      <h2 id={`${id}-heading`} className="font-display text-[34px] leading-tight font-medium">
        {title}
      </h2>
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
        <ol className="flex flex-col gap-5 lg:sticky lg:top-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-3.5">
              <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-evergreen-600 font-semibold text-white">
                {index + 1}
              </span>
              <div>
                <h3 className="pt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-0.5 leading-relaxed text-ink-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex min-w-0 flex-col gap-7">{children}</div>
      </div>
    </section>
  );
}
