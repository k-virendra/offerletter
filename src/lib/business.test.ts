import { describe, expect, it } from "vitest";
import { addressLine, BUSINESS, operatorName, receiptSeller, telHref } from "./business";
import { PAGE_ALIASES } from "./page-aliases";
import { SITE_LINKS } from "./policy";

describe("business details", () => {
  it("names the owner and gives an address with a PIN code, as PayU asks", () => {
    expect(operatorName()).toBe("Virendra Kumar (sole proprietor)");
    expect(addressLine()).toMatch(/\b\d{6}\b/);
    expect(telHref(BUSINESS.phone)).toMatch(/^tel:\+91\d{10}$/);
  });

  it("prints the owner on receipts unless another seller is configured", () => {
    expect(receiptSeller()).toEqual([operatorName(), `Trading as ${BUSINESS.tradeName}`, ...BUSINESS.address, BUSINESS.email]);
    expect(receiptSeller(" | ")).toEqual(receiptSeller());
    expect(receiptSeller("Example Pvt Ltd | Pune | GSTIN 00")).toEqual(["Example Pvt Ltd", "Pune", "GSTIN 00"]);
  });
});

describe("page aliases", () => {
  it("lead to real pages and never hide one", () => {
    const pages = SITE_LINKS.map((link) => link.href as string);
    for (const [from, to] of Object.entries(PAGE_ALIASES)) {
      expect(pages).toContain(to);
      expect(pages).not.toContain(from);
    }
  });
});
