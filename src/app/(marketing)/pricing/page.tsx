import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PICTURES } from "@/components/marketing/pictures";
import { PageTitle } from "@/components/marketing/policy-page";
import { Shot } from "@/components/marketing/shot";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";
import { displayPriceLabel } from "@/lib/payments/prices.server";
import { POLICY } from "@/lib/policy";
import { activePlan, planMoney } from "@/lib/websites/queries.server";

export const metadata: Metadata = { title: "Services & pricing", description: `What ${BRAND.name} sells, what it costs, what you get and how fast it’s delivered.` };
export const revalidate = 300;

export default async function PricingPage() {
  const [letterPrice, plan] = await Promise.all([displayPriceLabel(), activePlan().catch(() => null)]);
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-6 md:py-14">
      <PageTitle>Services &amp; pricing</PageTitle>
      <p className="mt-3 max-w-[620px] text-[17px] leading-relaxed text-ink-2">Two services, both provided by us and delivered online. The price you see is the full amount you pay, in Indian rupees.</p>

      <Service
        title="Business website"
        text={plan?.description ?? "Your website, your own domain and a business email address, set up and looked after by our team."}
        price={
          plan ? (
            <>
              <Price amount={planMoney(plan, plan.onboardingMinor)} unit="to start" />
              <Price amount={planMoney(plan, plan.monthlyMinor)} unit="a month after that" />
            </>
          ) : null
        }
        note="The first payment covers setup, your domain’s first year and the rest of that month. Monthly payments are due on the 1st, and you pay each invoice yourself: nothing is taken automatically."
        features={plan?.features ?? []}
        facts={[
          ["Delivery", `Live within ${POLICY.websiteWorkingDays} working days`],
          ["Refund", `Full within ${POLICY.websiteFullRefundHours} hours if your domain isn’t registered yet. Then less the domain’s cost, until it’s live`],
          ["Cancel", "Any time. No notice period or fee"],
        ]}
        cta={{ href: "/sign-in?next=/website/new", label: "Get your website" }}
        picture={<Shot {...PICTURES.exampleWebsite} caption="Example. Marigold Bakery is a made-up business, to show what a website can look like." sizes="(min-width: 1024px) 560px, 100vw" eager />}
      />
      <Service
        title="Offer letters"
        text="Make a job offer letter in your company’s name, with wording for the country you’re hiring in. Fill in a form, check the preview, pay and download the PDF."
        price={letterPrice ? <Price amount={letterPrice} unit="per letter, no subscription" /> : null}
        note="Previews are free and carry a watermark. You pay only for a letter you want to use."
        features={["Wording for each country, with state and province rules", "Ten letter styles in your company’s colours, five of them premium", "Print-ready PDF, without the watermark", `Free corrections for ${POLICY.correctionDays} days`]}
        facts={[
          ["Delivery", "PDF ready right after payment"],
          ["Refund", `Full, if it isn’t delivered within ${POLICY.letterDeliveryHours} hours or has a fault we can’t fix`],
          ["Cancel", "Any time before you pay"],
        ]}
        cta={{ href: "/sign-in?next=/letters/new", label: "Create a letter" }}
        picture={<Shot {...PICTURES.letterEditor} caption="The letter editor, with a made-up company and candidate." sizes="(min-width: 1024px) 560px, 100vw" />}
      />

      <section aria-labelledby="paying-heading" className="mt-6 rounded-2xl bg-evergreen-50 p-5 md:p-8">
        <h2 id="paying-heading" className="font-display text-[28px] font-medium">
          How you pay
        </h2>
        <ul className="mt-3 grid gap-x-10 gap-y-2 text-ink-2 md:grid-cols-2">
          {[
            "Online through PayU: UPI, credit or debit card, or netbanking.",
            "No cash on delivery, and no shipping charges. Nothing is sent by post.",
            "You enter your card or UPI details on PayU’s page. We never see them.",
            "You get a receipt by email after each payment.",
          ].map((item) => (
            <Tick key={item}>{item}</Tick>
          ))}
        </ul>
        <p className="mt-5 flex flex-wrap gap-x-5">
          {[
            ["How it works", "/how-it-works"],
            ["Refund & return policy", "/refund-policy"],
            ["Cancellation policy", "/cancellation-policy"],
            ["Shipping & delivery policy", "/shipping-policy"],
          ].map(([label, href]) => (
            <Link key={href} href={href!} className="inline-flex min-h-11 items-center font-semibold text-evergreen-700 underline underline-offset-2">
              {label}
            </Link>
          ))}
        </p>
      </section>
    </div>
  );
}

function Service({
  title,
  text,
  price,
  note,
  features,
  facts,
  cta,
  picture,
}: {
  title: string;
  text: string;
  price: ReactNode;
  note: string;
  features: string[];
  facts: [string, string][];
  cta: { href: string; label: string };
  picture: ReactNode;
}) {
  return (
    <section aria-label={title} className="mt-8 grid items-start gap-8 rounded-2xl border border-line bg-white p-5 shadow-card md:p-8 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0 lg:order-2">{picture}</div>
      <div className="min-w-0">
        <h2 className="font-display text-[34px] leading-tight font-medium">{title}</h2>
        <p className="mt-2 text-ink-2">{text}</p>
        {price ? <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">{price}</div> : null}
        <p className="mt-2 text-sm text-ink-2">{note}</p>
        <h3 className="mt-6 font-semibold">What you get</h3>
        <ul className="mt-2 flex flex-col gap-2 text-[15px]">
          {features.map((feature) => (
            <Tick key={feature}>{feature}</Tick>
          ))}
        </ul>
        <dl className="mt-6 flex flex-col text-[15px]">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[84px_1fr] gap-3 border-t border-line-soft py-2.5">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Button asChild size="lg" className="mt-4">
          <Link href={cta.href} className="no-underline">
            {cta.label}
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function Price({ amount, unit }: { amount: string; unit: string }) {
  return (
    <p>
      <span className="block font-display text-[34px] leading-tight font-medium tabular-nums">{amount}</span>
      <span className="text-sm text-ink-2">{unit}</span>
    </p>
  );
}

function Tick({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-evergreen-600" />
      <span>{children}</span>
    </li>
  );
}
