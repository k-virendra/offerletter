import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";
import { SITE_LINKS } from "@/lib/policy";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...SITE_LINKS.map((link) => link.href)].map((path) => ({
    url: new URL(path, publicEnv.NEXT_PUBLIC_APP_URL).href,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
