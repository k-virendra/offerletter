import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDurations, PolicyPage } from "@/components/marketing/policy-page";
import { BUSINESS } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = {
  title: "Shipping & delivery policy",
  description: `${BRAND.name} delivers online. How and when you get your website or offer letter. Nothing is shipped and there is no cash on delivery.`,
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPage title="Shipping & delivery policy">
      <p>Everything we sell is a digital service, delivered online. Nothing is shipped by post or courier.</p>

      <PolicyDurations
        rows={[
          ["Offer letter", `Right after payment, usually within a minute. At the latest within ${POLICY.letterDeliveryHours} hours`],
          ["Business website", `Live within ${POLICY.websiteWorkingDays} working days`],
          ["Where it’s delivered", "Your account on this website, with an email to tell you"],
          ["Shipping charges", "None"],
          ["Cash on delivery", "Not available. You pay online at checkout"],
        ]}
      />

      <h2>Offer letters</h2>
      <ul>
        <li>Your final PDF is made as soon as PayU confirms the payment. Download it from the letter’s page, which stays in your account.</li>
        <li>We email you a receipt with a link to the letter.</li>
        <li>
          If the PDF isn’t there after {POLICY.letterDeliveryHours} hours, you get a full refund under our <Link href="/refund-policy">Refund &amp; return policy</Link>.
        </li>
      </ul>

      <h2>Business websites</h2>
      <ul>
        <li>We register your domain, build your website, then set up your business email. You can follow each step on your website page, and we email you as we go.</li>
        <li>
          Your website is live within <strong>{POLICY.websiteWorkingDays} working days</strong>. The time runs from your payment, or from when we have the details we need from you, if that’s later.
          Working days are Monday to Friday, except public holidays in India.
        </li>
        <li>If something outside our control holds it up, such as a problem at the domain registrar, we tell you and give you a new date.</li>
        <li>
          If the delay is ours, you can cancel for a full refund under our <Link href="/refund-policy">Refund &amp; return policy</Link>.
        </li>
      </ul>

      <h2>Cash on delivery</h2>
      <p>We don’t offer cash on delivery. You pay online, in full, at checkout through PayU, and we start once the payment succeeds.</p>

      <h2>Something missing?</h2>
      <p>
        Check your spam folder first. Then email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> with your payment reference, or see <Link href="/contact">Contact us</Link>.
      </p>
    </PolicyPage>
  );
}
