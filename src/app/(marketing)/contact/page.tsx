import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageTitle } from "@/components/marketing/policy-page";
import { BUSINESS, operatorName, telHref } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = { title: "Contact us", description: `How to reach ${BRAND.name}: who runs it, address, email, phone and support hours.` };

const link = "font-semibold text-evergreen-700 underline underline-offset-2";

const TOPICS: [title: string, text: ReactNode][] = [
  ["A payment or refund", "Send the payment reference from your receipt. It starts with OLP."],
  ["Your website", "Tell us your business name or domain, and what you need changed."],
  ["A letter", "Send the letter’s name or payment reference. Please don’t email us the candidate’s personal details."],
  ["More companies, or a suspended company", "Write from the email address on your account and tell us the company’s legal name."],
  [
    "A letter that looks like a scam",
    <>
      Use the{" "}
      <Link href="/report-misuse" className={link}>
        report misuse
      </Link>{" "}
      form. You don’t need an account.
    </>,
  ],
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-[1080px] px-4 py-10 md:px-6 md:py-14">
      <PageTitle>Contact us</PageTitle>
      <p className="mt-3 max-w-[600px] text-[17px] leading-relaxed text-ink-2">Questions about an order, a payment or a letter? Email is quickest. We reply within {POLICY.replyWorkingDays} working days.</p>

      <div className="mt-8 grid items-start gap-5 md:grid-cols-[1.1fr_1fr]">
        <section aria-labelledby="details-heading" className="rounded-2xl border border-line bg-white p-5 shadow-card md:p-7">
          <h2 id="details-heading" className="font-display text-2xl font-medium">
            Contact details
          </h2>
          <dl className="mt-4 flex flex-col gap-5">
            <Detail icon={<Building2 />} label="Owned and operated by">
              {operatorName()}
              <span className="block text-sm font-normal text-ink-2">Trading as {BUSINESS.tradeName}</span>
            </Detail>
            <Detail icon={<MapPin />} label="Address">
              <address className="not-italic">
                {BUSINESS.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </Detail>
            <Detail icon={<Mail />} label="Email">
              <a href={`mailto:${BUSINESS.email}`} className={link}>
                {BUSINESS.email}
              </a>
            </Detail>
            <Detail icon={<Phone />} label="Phone">
              <a href={telHref(BUSINESS.phone)} className={link}>
                {BUSINESS.phone}
              </a>
            </Detail>
            <Detail icon={<Clock />} label="Support hours">
              {BUSINESS.supportHours}
            </Detail>
          </dl>
        </section>

        <div className="flex flex-col gap-5">
          <section aria-labelledby="topics-heading" className="rounded-2xl border border-line bg-white p-5 shadow-card md:p-7">
            <h2 id="topics-heading" className="font-display text-2xl font-medium">
              What to send us
            </h2>
            <dl className="mt-3 flex flex-col text-[15px]">
              {TOPICS.map(([title, text]) => (
                <div key={title} className="border-t border-line-soft py-3 first:border-t-0">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="text-ink-2">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="grievance" aria-labelledby="grievance-heading" className="scroll-mt-6 rounded-2xl bg-evergreen-50 p-5 md:p-7">
            <h2 id="grievance-heading" className="font-display text-2xl font-medium">
              Grievance officer
            </h2>
            <p className="mt-2 text-[15px] text-ink-2">
              If we haven’t sorted something out, or your complaint is about your personal data, write to {BUSINESS.grievanceOfficer} at{" "}
              <a href={`mailto:${BUSINESS.email}?subject=Grievance`} className={link}>
                {BUSINESS.email}
              </a>{" "}
              or the address on this page. We acknowledge complaints within 48 hours and resolve them within one month.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      <span aria-hidden className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-evergreen-50 text-evergreen-700 [&_svg]:size-5">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-[13px] text-muted">{label}</dt>
        <dd className="font-semibold break-words">{children}</dd>
      </div>
    </div>
  );
}
