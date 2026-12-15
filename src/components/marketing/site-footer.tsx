import Link from "next/link";
import { addressLine, BUSINESS, operatorName, telHref } from "@/lib/business";
import { SITE_LINKS } from "@/lib/policy";

/** The public website's footer: every policy, and who runs the site with their address and contacts. */
export function SiteFooter() {
  return (
    <footer className="bg-ink text-[#E9ECEF] print:hidden">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-10 text-sm md:grid-cols-[1.5fr_1fr_1fr] md:gap-12">
        <div className="flex flex-col gap-2 leading-relaxed">
          <p className="font-display text-lg font-medium text-white">{BUSINESS.tradeName}</p>
          <p>Owned and operated by {operatorName()}</p>
          <address className="not-italic">{addressLine()}</address>
          <p className="flex flex-wrap gap-x-5">
            <a href={`mailto:${BUSINESS.email}`} className="inline-flex min-h-11 items-center text-white underline underline-offset-2">
              {BUSINESS.email}
            </a>
            <a href={telHref(BUSINESS.phone)} className="inline-flex min-h-11 items-center text-white underline underline-offset-2">
              {BUSINESS.phone}
            </a>
          </p>
        </div>
        <FooterLinks label="Company" group="company" />
        <FooterLinks label="Policies" group="policy" />
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-[1200px] px-6 py-5 text-[13px]">
          © 2026 {BUSINESS.tradeName}. Prices are in Indian rupees. Payments are taken securely by PayU.
        </p>
      </div>
    </footer>
  );
}

function FooterLinks({ label, group }: { label: string; group: "company" | "policy" }) {
  return (
    <nav aria-label={label}>
      <p className="text-[13px] font-semibold text-white">{label}</p>
      <ul className="mt-1 flex flex-col">
        {SITE_LINKS.filter((link) => link.group === group).map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-9 items-center text-[#E9ECEF] no-underline hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
