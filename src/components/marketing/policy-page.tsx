import type { ReactNode } from "react";
import { addressLine, BUSINESS, operatorName } from "@/lib/business";
import { POLICIES_UPDATED } from "@/lib/policy";

/** A policy: its title, when it changed, who issues it, then the text in one card of plain headings and lists. */
export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[800px] px-4 py-10 md:py-14 print:p-0">
      <PageTitle>{title}</PageTitle>
      <p className="mt-3 text-sm leading-relaxed text-ink-2">
        Last updated {POLICIES_UPDATED}. Issued by <strong className="font-semibold text-ink">{operatorName()}</strong>, trading as {BUSINESS.tradeName}, {addressLine()}.
      </p>
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 leading-7 text-ink-2 shadow-card md:p-8 print:border-0 print:p-0 print:shadow-none [&_a]:font-semibold [&_a]:text-evergreen-700 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_h3]:font-semibold [&_h3]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
        {children}
      </div>
    </div>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-[clamp(34px,5vw,48px)] leading-[1.08] font-medium tracking-tight text-balance">{children}</h1>;
}

/** Each promise and how long it takes, so the durations can be read without the prose. */
export function PolicyDurations({ title = "At a glance", rows }: { title?: string; rows: [string, string][] }) {
  return (
    <section aria-label={title} className="rounded-xl bg-evergreen-50 px-4 py-3.5 text-[15px] md:px-5">
      <p className="font-semibold text-evergreen-700">{title}</p>
      <dl className="mt-1 flex flex-col">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-x-6 border-t border-evergreen-600/15 py-2 leading-6 first:border-t-0 sm:grid-cols-2">
            <dt>{label}</dt>
            <dd className="font-semibold text-ink">{value.charAt(0).toUpperCase() + value.slice(1)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
