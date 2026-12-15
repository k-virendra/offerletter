import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/marketing/policy-page";
import { addressLine, BUSINESS, operatorName } from "@/lib/business";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = { title: "Privacy policy", description: `What personal data ${BRAND.name} collects, why, who sees it, and your rights.` };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <p>
        This policy explains how {operatorName()}, trading as {BUSINESS.tradeName}, uses personal data when you use {BRAND.domain}. It’s written to follow India’s Digital Personal Data Protection
        Act, 2023 and Information Technology Act, 2000. We collect what we need to provide the service, and we don’t sell it.
      </p>

      <h2>What we collect</h2>
      <h3>Your account and business</h3>
      <ul>
        <li>Your name and email address.</li>
        <li>The companies you add: legal name, registered address, registration number, logo, signatory, and contact details if you give them.</li>
      </ul>
      <h3>When you order a website</h3>
      <ul>
        <li>The domains you’d like, what your business does, the pages you want, and a phone or WhatsApp number so we can ask questions.</li>
      </ul>
      <h3>When you make an offer letter</h3>
      <ul>
        <li>What you enter about the candidate and the job, such as their name, address, job title, pay and start date.</li>
      </ul>
      <h3>When you pay</h3>
      <ul>
        <li>Your billing name, email, company, country, postal code and address, and the payment’s reference, status and method from PayU.</li>
        <li>We never see or store your card number, CVV, UPI PIN or netbanking password. You enter those on PayU’s page.</li>
      </ul>
      <h3>When you report misuse</h3>
      <ul>
        <li>What you tell us, and your email address if you choose to give it.</li>
      </ul>
      <h3>Technical data</h3>
      <ul>
        <li>We limit repeated requests using a scrambled form of your IP address that can’t be turned back into it. Our hosting providers keep short-term technical logs.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To provide what you bought: register your domain, build your website, set up your email, and make your letters.</li>
        <li>To take payments, send receipts and invoices, and handle refunds.</li>
        <li>To answer questions, look into misuse and prevent fraud.</li>
        <li>To meet tax, accounting and other legal duties.</li>
      </ul>
      <p>We don’t use your data for advertising, and we don’t read your letters for any other purpose.</p>

      <h2>Candidates named in a letter</h2>
      <p>
        The company making the offer decides what goes in a letter and why. We store it for that company and act on its instructions. If you’re a candidate and want your details seen, corrected or
        deleted, ask the company first. You can also write to us and we’ll help.
      </p>

      <h2>Who sees it</h2>
      <ul>
        <li>
          <strong>Our team</strong>, only as needed to set up your website, support you, handle payments or look into a report. Admin actions are recorded.
        </li>
        <li>
          <strong>Providers who work for us:</strong> PayU (payments), Supabase (database, sign-in and file storage), Vercel (hosting), Resend (email) and, when they’re switched on, Cloudflare
          Turnstile (bot protection) and Google (sign-in).
        </li>
        <li>
          <strong>Domain registrars and email providers</strong>, who need your business details to register your domain and set up your mailbox.
        </li>
        <li>
          <strong>Authorities</strong>, when the law requires it.
        </li>
      </ul>

      <h2>Where it’s stored</h2>
      <p>
        Our database and files are in Mumbai, India. Some providers may process data in other countries. If you enter data about people in the European Economic Area or the United Kingdom, it is
        stored in India. If your company needs a data processing agreement for that, write to us.
      </p>

      <h2>Cookies</h2>
      <p>We use only the cookies needed to keep you signed in and, when it’s switched on, Cloudflare’s bot check. We don’t use advertising or tracking cookies.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Your account, companies, letters and website details: while you have an account. You can ask us to delete them.</li>
        <li>Payment, invoice and receipt records: as long as tax and accounting law requires, which can be up to 8 years.</li>
        <li>Misuse reports: as long as needed to look into them and deal with any dispute.</li>
      </ul>

      <h2>Security</h2>
      <p>
        Data travels over encrypted connections, and each account can reach only its own records. No system is perfectly secure. If a breach affects you, we’ll tell you and the authorities as the
        law requires.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, withdraw consent, name someone to act for you, or complain. Write to <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. If you’re not
        satisfied with our answer, you can complain to the Data Protection Board of India, or to the data protection authority where you live.
      </p>

      <h2>Children</h2>
      <p>{BRAND.name} is for people aged 18 and over. We don’t knowingly collect children’s data.</p>

      <h2>Contact</h2>
      <p>
        {operatorName()}, {addressLine()}. Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>, or see <Link href="/contact">Contact us</Link>.
      </p>

      <h2>Changes</h2>
      <p>We’ll update this policy when our practices change. The date at the top shows the latest version.</p>
    </PolicyPage>
  );
}
