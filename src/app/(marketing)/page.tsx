import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PICTURES } from "@/components/marketing/pictures";
import { Shot } from "@/components/marketing/shot";
import { Button } from "@/components/ui/button";
import { displayPriceLabel } from "@/lib/payments/prices.server";
import { POLICY } from "@/lib/policy";
import { activePlan, planMoney } from "@/lib/websites/queries.server";

// Prices come from the database; the page is rebuilt every few minutes so a new price shows without a deploy.
export const revalidate = 300;

export default async function HomePage() {
  const [letterPrice, plan] = await Promise.all([displayPriceLabel(), activePlan().catch(() => null)]);
  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 pt-10 pb-12 md:px-6 md:pt-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(40px,6vw,62px)] leading-[1.05] font-medium tracking-tight text-balance">Your business online, done for you.</h1>
          <p className="mt-5 max-w-[560px] text-[19px] leading-relaxed text-ink-2">
            A website on your own domain with a business email address, set up and looked after by our team. And offer letters for hiring, ready to sign.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/sign-in?next=/website/new" className="no-underline">
                Get your website
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/how-it-works" className="no-underline">
                See how it works
              </Link>
            </Button>
          </div>
        </div>
        <Shot {...PICTURES.exampleWebsite} caption="Example website for a made-up bakery." sizes="(min-width: 1024px) 560px, 100vw" eager />
      </section>

      <section aria-label="What we offer" className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-14 md:grid-cols-2 md:px-6">
        <Product
          title="Business website"
          text={plan?.description ?? "Your website, your own domain and a business email address, set up for you."}
          features={plan?.features ?? []}
          price={
            plan ? (
              <>
                <Amount>{planMoney(plan, plan.onboardingMinor)}</Amount> to start, then {planMoney(plan, plan.monthlyMinor)} a month
              </>
            ) : null
          }
          delivery={`Live within ${POLICY.websiteWorkingDays} working days`}
          cta={
            <Button asChild size="lg">
              <Link href="/sign-in?next=/website/new" className="no-underline">
                Get your website
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
          picture={<Shot {...PICTURES.websiteProgress} sizes="(min-width: 768px) 540px, 100vw" />}
        />
        <Product
          title="Offer letters"
          text="The right offer letter for every country you hire in: Europe, the UK, Singapore, Australia, New Zealand, Canada and the US."
          features={["Wording for each country, with state and province rules", "Ten letter styles in your company’s colours, five of them premium", "Print-ready PDF with a handwritten-style signature"]}
          price={
            letterPrice ? (
              <>
                <Amount>{letterPrice}</Amount> per letter, no subscription
              </>
            ) : null
          }
          delivery="PDF ready right after payment"
          cta={
            <Button asChild size="lg" variant="secondary">
              <Link href="/sign-in?next=/letters/new" className="no-underline">
                Create a letter
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
          picture={<Shot {...PICTURES.letterEditor} sizes="(min-width: 768px) 540px, 100vw" />}
        />
      </section>

      <section aria-labelledby="steps-heading" className="bg-evergreen-50">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16">
          <h2 id="steps-heading" className="font-display text-[34px] leading-tight font-medium">
            Order online in three steps
          </h2>
          <ol className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {[
              ["Tell us what you need", "Create an account with your email, add your business and fill in a short form."],
              ["Pay online", "UPI, card or netbanking on PayU’s secure page. The price you see is the full price."],
              ["Get it online", "Follow your website’s progress in your account, or download your letter straight away."],
            ].map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden className="font-display text-[40px] leading-none font-medium text-evergreen-600">
                  {index + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-ink-2">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex flex-wrap gap-x-6">
            {[
              ["Services & pricing", "/pricing"],
              ["Refund & return policy", "/refund-policy"],
              ["How we keep offer letters honest", "/how-it-works#safeguards"],
            ].map(([label, href]) => (
              <Link key={href} href={href!} className="inline-flex min-h-11 items-center font-semibold text-evergreen-700 underline underline-offset-2">
                {label}
              </Link>
            ))}
          </p>
        </div>
      </section>
    </div>
  );
}

const Amount = ({ children }: { children: ReactNode }) => <strong className="font-display text-2xl font-medium text-ink">{children}</strong>;

function Product({ title, text, features, price, delivery, cta, picture }: { title: string; text: string; features: string[]; price: ReactNode; delivery: string; cta: ReactNode; picture: ReactNode }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card md:p-7">
      {picture}
      <h2 className="mt-6 font-display text-[30px] font-medium">{title}</h2>
      <p className="mt-2 text-ink-2">{text}</p>
      <ul className="mt-4 flex flex-col gap-2 text-[15px]">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-evergreen-600" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        {price ? <p className="text-[15px] text-ink-2">{price}</p> : null}
        <p className="mt-1 mb-5 text-[15px] text-ink-2">{delivery}</p>
        {cta}
      </div>
    </article>
  );
}
