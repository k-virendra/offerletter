import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDurations, PolicyPage } from "@/components/marketing/policy-page";
import { BUSINESS } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";
import { activePlan, planMoney } from "@/lib/websites/queries.server";

export const metadata: Metadata = { title: "Refund & return policy", description: `When ${BRAND.name} refunds a payment, how much, and how long it takes.` };
export const revalidate = 300;

export default async function RefundPolicyPage() {
  const plan = await activePlan().catch(() => null);
  const domainCap = plan ? `, up to ${planMoney(plan, plan.domainAllowanceMinor)}` : "";
  return (
    <PolicyPage title="Refund & return policy">
      <p>This policy covers our two services: business websites and offer letters. Both are delivered online, so there’s nothing to send back.</p>

      <PolicyDurations
        rows={[
          ["Website: full refund", `Within ${POLICY.websiteFullRefundHours} hours of paying, if your domain isn’t registered yet`],
          ["Website: refund less the domain’s cost", "After that, until your website is live"],
          ["Offer letter: full refund", `If the PDF isn’t delivered within ${POLICY.letterDeliveryHours} hours, or has a fault we can’t fix within ${POLICY.correctionDays} days`],
          ["Paid twice", "The extra payment is refunded in full"],
          ["Our answer to your request", `Within ${POLICY.replyWorkingDays} working days`],
          ["Refund sent after approval", `Within ${POLICY.refundStartWorkingDays} working days`],
          ["Money back by UPI", POLICY.refundUpi],
          ["Money back to cards and netbanking", POLICY.refundCards],
        ]}
      />

      <h2>Business websites</h2>
      <ul>
        <li>
          <strong>Within {POLICY.websiteFullRefundHours} hours of paying,</strong> and before we’ve registered your domain: you get a full refund, for any reason.
        </li>
        <li>
          <strong>After that, until your website is live:</strong> you get a refund of the first payment less what we actually paid for your domain{domainCap}. Domain registrars don’t refund
          that cost. The domain is yours to keep.
        </li>
        <li>
          <strong>If we’re late:</strong> if your website isn’t live within {POLICY.websiteWorkingDays} working days and the delay is ours, you can cancel for a full refund.
        </li>
        <li>
          <strong>Once your website is live:</strong> the first payment isn’t refundable, because the work is done.
        </li>
        <li>
          <strong>Monthly payments:</strong> a month that has started isn’t refundable. If you’ve paid for a month that hasn’t started and you cancel, we refund that month in full.
        </li>
      </ul>

      <h2>Offer letters</h2>
      <p>You can see the whole letter free, with a watermark, before you pay. So we don’t refund a letter because you changed your mind or the candidate turned the offer down. You get a full refund if:</p>
      <ul>
        <li>the final PDF isn’t available to you within {POLICY.letterDeliveryHours} hours of paying;</li>
        <li>the PDF has a fault caused by us, and we can’t fix it within the {POLICY.correctionDays}-day correction period.</li>
      </ul>
      <p>
        For your own typos, dates or pay figures, use the free corrections on the letter’s page for {POLICY.correctionDays} days after paying. After a refund the letter can’t be corrected and
        shouldn’t be used.
      </p>

      <h2>Failed and double payments</h2>
      <ul>
        <li>If money left your account but the payment failed, your bank or PayU normally returns it automatically within {POLICY.refundCards}.</li>
        <li>If you were charged twice for the same thing, we refund the extra payment in full.</li>
      </ul>

      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${BUSINESS.email}?subject=Refund%20request`}>{BUSINESS.email}</a> from the address on your account, with your payment reference (it starts with OLP and is on your
        receipt) and what went wrong. We reply within {POLICY.replyWorkingDays} working days.
      </p>

      <h2>How long it takes</h2>
      <p>
        We send an approved refund within <strong>{POLICY.refundStartWorkingDays} working days</strong>, to the same card, account or UPI ID you paid from. UPI refunds then take {POLICY.refundUpi}. Cards
        and netbanking take <strong>{POLICY.refundCards}</strong>, depending on your bank. If it hasn’t arrived after {POLICY.refundChaseWorkingDays} working days, write to us and we’ll trace it.
      </p>

      <h2>Returns</h2>
      <p>
        We don’t sell physical goods, so there’s nothing to return and no return shipping. See our <Link href="/shipping-policy">Shipping &amp; delivery policy</Link> and{" "}
        <Link href="/cancellation-policy">Cancellation policy</Link>.
      </p>
    </PolicyPage>
  );
}
