import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDurations, PolicyPage } from "@/components/marketing/policy-page";
import { BUSINESS } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = { title: "Cancellation policy", description: `How to cancel a ${BRAND.name} website plan or offer letter, and what happens to your money.` };

export default function CancellationPolicyPage() {
  return (
    <PolicyPage title="Cancellation policy">
      <p>You can cancel a website plan at any time. An offer letter is delivered as soon as you pay, so it can only be cancelled before that.</p>

      <PolicyDurations
        rows={[
          ["Website, before it’s live", "Cancel any time, with a refund under our refund policy"],
          ["Website, once it’s live", "Cancel any time. It runs to the end of the month you’ve paid for"],
          ["Notice period and cancellation fee", "None"],
          ["Offer letter", "Any time before you pay. Not after"],
          ["Our reply to a cancellation request", `Within ${POLICY.replyWorkingDays} working days`],
          ["Refund sent, if one is due", `Within ${POLICY.refundStartWorkingDays} working days of approval`],
          ["Money back by UPI", POLICY.refundUpi],
          ["Money back to cards and netbanking", POLICY.refundCards],
        ]}
      />

      <h2>Before you pay</h2>
      <p>Nothing is charged until you complete the payment on PayU’s page. Close the page to cancel. Draft letters and unpaid orders cost nothing.</p>

      <h2>Cancelling a website plan</h2>
      <ul>
        <li>
          Sign in, open <strong>Website</strong> and choose <strong>Ask to cancel</strong>, or email <a href={`mailto:${BUSINESS.email}?subject=Cancel%20my%20website`}>{BUSINESS.email}</a>.
        </li>
        <li>We contact you within {POLICY.replyWorkingDays} working days to confirm, and to help you keep or move your domain.</li>
        <li>
          <strong>Before your website is live,</strong> we stop work and refund you as set out in our <Link href="/refund-policy">Refund &amp; return policy</Link>.
        </li>
        <li>
          <strong>Once it’s live,</strong> your website and email keep working until the end of the month you’ve paid for, and no more invoices are due. Part of a month isn’t refunded.
        </li>
        <li>You pay each invoice yourself. We have no automatic payment to switch off, so you can’t be charged by mistake after you leave.</li>
        <li>Copy any emails you need before the last day. We close the mailbox when the plan ends.</li>
      </ul>

      <h2>Cancelling an offer letter</h2>
      <p>
        The final PDF is ready right after you pay, so a paid letter can’t be cancelled. You can correct it free for {POLICY.correctionDays} days. If we fail to deliver it, you get a full refund:
        see our <Link href="/refund-policy">Refund &amp; return policy</Link>.
      </p>

      <h2>When we cancel</h2>
      <ul>
        <li>If we can’t provide a website you’ve paid for, we cancel the order and refund you in full.</li>
        <li>
          If an invoice stays unpaid {POLICY.graceDays} days after it’s due, we may suspend the plan. If it’s still not paid after we’ve contacted you, we may end it.
        </li>
        <li>
          If an account is used for fraud or anything else our <Link href="/terms">Terms</Link> don’t allow, we may close it.
        </li>
      </ul>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>, call {BUSINESS.phone}, or see <Link href="/contact">Contact us</Link>.
      </p>
    </PolicyPage>
  );
}
