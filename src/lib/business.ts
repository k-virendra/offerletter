import { BRAND } from "./brand";

// Who legally runs the site: shown on every policy, in the footer, on Contact and on receipts. PayU checks these
// against the owner's Aadhaar and the merchant account, so keep them word for word the same as those documents.

export const BUSINESS = {
  legalName: "Virendra Kumar",
  tradeName: BRAND.name,
  address: ["1201, A6 Tulip Lemon", "Gurgaon, Haryana", "India, 122101"],
  phone: "+91 9529542216",
  email: BRAND.supportEmail,
  supportHours: "Monday to Saturday, 10 am – 6 pm IST",
  grievanceOfficer: "Virendra Kumar",
} as const;

/** "Virendra Kumar (sole proprietor)". If the business becomes a company, only this and BUSINESS change. */
export const operatorName = () => `${BUSINESS.legalName} (sole proprietor)`;

/** "1201, A6 Tulip Lemon, Gurgaon, Haryana, India, 122101". */
export const addressLine = () => BUSINESS.address.join(", ");

/** tel: link for a phone number written with spaces or dashes. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** The seller printed on receipts: RECEIPT_SELLER when it's set ("|" starts a new line), otherwise the owner above. */
export function receiptSeller(configured?: string): string[] {
  const lines = configured?.split("|").map((line) => line.trim()).filter(Boolean) ?? [];
  return lines.length ? lines : [operatorName(), `Trading as ${BUSINESS.tradeName}`, ...BUSINESS.address, BUSINESS.email];
}
