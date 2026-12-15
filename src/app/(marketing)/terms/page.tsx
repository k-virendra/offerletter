import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/marketing/policy-page";
import { addressLine, BUSINESS, operatorName } from "@/lib/business";
import { BRAND } from "@/lib/brand";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = { title: "Terms and conditions", description: `The terms for using ${BRAND.name}, and who owns and operates it.` };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms and conditions">
      <p>
        These terms apply when you use {BRAND.domain} or buy a service from us. By creating an account or paying, you agree to them, together with our{" "}
        <Link href="/privacy">Privacy policy</Link>, <Link href="/refund-policy">Refund &amp; return policy</Link>, <Link href="/cancellation-policy">Cancellation policy</Link> and{" "}
        <Link href="/shipping-policy">Shipping &amp; delivery policy</Link>.
      </p>

      <h2>1. Who we are</h2>
      <p>
        {BRAND.name} ({BRAND.domain}) is owned and operated by <strong>{BUSINESS.legalName}</strong>, an individual and sole proprietor trading as {BUSINESS.tradeName}, of {addressLine()}. “We” and
        “us” mean {operatorName()}. Reach us at <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>, on {BUSINESS.phone} or through <Link href="/contact">Contact us</Link>.
      </p>

      <h2>2. What we sell</h2>
      <ul>
        <li>
          <strong>Business website:</strong> a website built by our team, a domain name, one business email address, hosting, updates and support. You pay once to start, then monthly.
        </li>
        <li>
          <strong>Offer letters:</strong> an online tool that turns the details you enter into a job offer letter, delivered as a PDF. You pay per letter.
        </li>
      </ul>
      <p>
        We provide both services ourselves. {BRAND.name} isn’t a marketplace: we don’t sell for anyone else, and we don’t collect or pass on money for anyone else. Current prices are on{" "}
        <Link href="/pricing">Services &amp; pricing</Link>.
      </p>

      <h2>3. Your account</h2>
      <ul>
        <li>You must be at least 18 and able to enter into a contract.</li>
        <li>You sign in with your email address. Keep access to that inbox secure: anyone who can read it can sign in as you.</li>
        <li>The details you give about yourself and your business must be true and up to date.</li>
      </ul>

      <h2>4. Prices and payment</h2>
      <ul>
        <li>Prices are in Indian rupees. The price at checkout is the full amount you pay.</li>
        <li>You pay online through PayU (UPI, cards or netbanking, as PayU offers them). We don’t accept cash on delivery. We never see your card number, CVV or UPI PIN.</li>
        <li>If your card is in another currency, your bank converts the amount and may charge a fee.</li>
        <li>We start work, or issue your letter, only after PayU confirms the payment. You get a receipt by email.</li>
      </ul>

      <h2>5. Business websites</h2>
      <ul>
        <li>The first payment covers setup, your domain’s first year up to the limit shown at checkout, and the rest of that calendar month.</li>
        <li>
          After that, the monthly price is due on the 1st. We email an invoice about {POLICY.invoiceDaysBefore} days before, and you pay it yourself: we don’t take money from your account
          automatically.
        </li>
        <li>An invoice not paid within {POLICY.graceDays} days of its due date is overdue. We may then suspend your website and email until it’s paid, after emailing you.</li>
        <li>If your domain costs more than the limit, or you ask for extra work, we agree the price with you first and send a separate invoice.</li>
        <li>
          We aim to have your website live within {POLICY.websiteWorkingDays} working days, as set out in our <Link href="/shipping-policy">Shipping &amp; delivery policy</Link>.
        </li>
        <li>The domain is registered for you and is yours to keep while its renewal fees are paid. If you leave, we help you move it.</li>
        <li>You’re responsible for the text, pictures and claims you give us, and for having the right to use them. We can refuse content that’s illegal, misleading or infringing.</li>
      </ul>

      <h2>6. Offer letters</h2>
      <ul>
        <li>
          <strong>Only for companies you’re authorised to represent.</strong> You confirm this every time you pay. Making a letter in another company’s name without its permission may be a
          crime.
        </li>
        <li>You can preview a letter free, with a watermark, before you pay. Check it carefully.</li>
        <li>
          After paying you have {POLICY.correctionDays} days of free corrections. The candidate’s name and job title can’t change, because that would be a different offer.
        </li>
        <li>
          The wording is general and depends on what you enter. It isn’t legal advice, and we aren’t a law firm. Have a lawyer check letters for senior, unusual or disputed hires.
        </li>
        <li>The offer is between you and the candidate. We aren’t the employer, a recruiter or a party to it.</li>
      </ul>

      <h2>7. What isn’t allowed</h2>
      <ul>
        <li>Fake job offers, impersonating a company or person, or asking candidates to pay for a job, visa, training or equipment.</li>
        <li>Letters or documents meant to deceive a bank, landlord, embassy, employer or anyone else.</li>
        <li>Websites that sell or promote anything illegal, or that contain hateful, sexually explicit, fraudulent or infringing content.</li>
        <li>Spam, scraping, attacking the service or getting around its limits.</li>
      </ul>
      <p>
        We can suspend a company or close an account that breaks these rules, and share records with the police or other authorities when the law requires it. Anyone can{" "}
        <Link href="/report-misuse">report misuse</Link>.
      </p>

      <h2>8. Cancellations and refunds</h2>
      <p>
        See our <Link href="/cancellation-policy">Cancellation policy</Link> and <Link href="/refund-policy">Refund &amp; return policy</Link>. They are part of these terms.
      </p>

      <h2>9. Ownership</h2>
      <p>
        What you give us, and the letters you make, stay yours. The finished website’s text and pictures made for you are yours once paid for. The {BRAND.name} name, software, letter styles and
        standard wording belong to us, and you may use them in the letters and website you bought.
      </p>

      <h2>10. Our responsibility</h2>
      <p>
        We provide the services with reasonable care, but we can’t promise they’ll never be interrupted or that they’ll bring a particular business result. As far as the law allows, our total
        liability for a claim is limited to what you paid us for that service in the 12 months before it, and we aren’t liable for indirect losses. Nothing here limits rights you have under the
        Consumer Protection Act, 2019 or any other law that can’t be limited.
      </p>

      <h2>11. Complaints and law</h2>
      <p>
        Write to us first, or to our <Link href="/contact#grievance">grievance officer</Link>: most problems are quick to fix. These terms are governed by the laws of India, and the courts in
        Gurgaon, Haryana have jurisdiction. This doesn’t affect your right to go to a consumer commission.
      </p>

      <h2>12. Changes</h2>
      <p>We may update these terms. The date at the top shows the latest version. Changes don’t affect what you’ve already paid for.</p>
    </PolicyPage>
  );
}
