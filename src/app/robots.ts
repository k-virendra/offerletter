import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";

// Search engines and payment-gateway website checks may read the website and its policies. Signed-in pages,
// receipts and print links stay out. Vercel's preview deployments aren't indexed.
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/auth/", "/admin", "/dashboard", "/companies", "/letters", "/website", "/receipts/", "/render/"],
    },
    sitemap: new URL("/sitemap.xml", publicEnv.NEXT_PUBLIC_APP_URL).href,
  };
}
