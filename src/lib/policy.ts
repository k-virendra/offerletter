import { CORRECTION_DAYS } from "./letter/corrections";
import { GRACE_DAYS, ISSUE_DAYS_BEFORE } from "./websites/periods";

// Every duration the policy pages, pricing and checkout promise, in one place so they always agree. The ones the
// app enforces come from the code that enforces them; the rest are promises the team keeps by hand.

/** When the policies were last changed (shown on each one). */
export const POLICIES_UPDATED = "20 December 2026";

export const POLICY = {
  /** Free corrections to a paid letter. */
  correctionDays: CORRECTION_DAYS,
  /** A paid letter that hasn't arrived within this long is refunded in full. */
  letterDeliveryHours: 24,
  /** A website is live this many working days after payment, once we have the details we need. */
  websiteWorkingDays: 10,
  /** Full refund of a website order this long after paying, if the domain isn't registered yet. */
  websiteFullRefundHours: 24,
  /** Monthly invoices are sent this many days before the 1st. */
  invoiceDaysBefore: ISSUE_DAYS_BEFORE,
  /** An invoice is overdue this many days after its due date. */
  graceDays: GRACE_DAYS,
  /** We answer refund and cancellation requests within this long. */
  replyWorkingDays: 2,
  /** Approved refunds are sent within this many working days. */
  refundStartWorkingDays: 2,
  refundUpi: "up to 2 days",
  refundCards: "5–7 working days",
  /** Write to us if an approved refund hasn't arrived after this many working days. */
  refundChaseWorkingDays: 10,
} as const;

/** The site's pages for customers and policies, named the way payment-gateway website checks look for them. */
export const SITE_LINKS = [
  { href: "/about", label: "About us", group: "company" },
  { href: "/how-it-works", label: "How it works", group: "company" },
  { href: "/pricing", label: "Services & pricing", group: "company" },
  { href: "/contact", label: "Contact us", group: "company" },
  { href: "/terms", label: "Terms and conditions", group: "policy" },
  { href: "/privacy", label: "Privacy policy", group: "policy" },
  { href: "/refund-policy", label: "Refund & return policy", group: "policy" },
  { href: "/cancellation-policy", label: "Cancellation policy", group: "policy" },
  { href: "/shipping-policy", label: "Shipping & delivery policy", group: "policy" },
  { href: "/report-misuse", label: "Report misuse", group: "policy" },
] as const;
