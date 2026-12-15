import checkout from "@/assets/site/checkout.webp";
import exampleWebsite from "@/assets/site/example-website.webp";
import letterEditor from "@/assets/site/letter-editor.webp";
import letterFinal from "@/assets/site/letter-final.webp";
import websiteOrder from "@/assets/site/website-order.webp";
import websiteProgress from "@/assets/site/website-progress.webp";

// The website's pictures: our own screens with made-up sample data, taken by scripts/site-pictures.ts.

export const PICTURES = {
  exampleWebsite: { src: exampleWebsite, alt: "Example website for a made-up bakery: a headline, a picture of bread, and three products with prices" },
  websiteOrder: { src: websiteOrder, alt: "The website order form: choose your business and up to three domains, with the plan’s price beside it" },
  websiteProgress: { src: websiteProgress, alt: "A customer’s website page: order paid, domain registered and website live are ticked, with billing and updates beside them" },
  letterEditor: { src: letterEditor, alt: "The letter editor: a form on the left and a live preview of the offer letter, watermarked “Preview – not valid”, on the right" },
  letterFinal: { src: letterFinal, alt: "A paid offer letter with Download PDF and Correct a mistake buttons, and 7 days of free corrections left" },
  checkout: { src: checkout, alt: "Checkout: billing details, the order summary with the price, and a Pay with PayU button" },
} as const;
