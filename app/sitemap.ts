import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";

// Required by `output: "export"`: written once, at build time.
export const dynamic = "force-static";

const SITE_URL = "https://docs.exit1.dev";

/** Every folder under app/ that holds a page.mdx is one page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return readdirSync(join(process.cwd(), "app"), { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file === "page.mdx" || file.endsWith("/page.mdx"))
    .map((file) => file.slice(0, -"/page.mdx".length))
    .sort()
    .map((path) => ({ url: path ? `${SITE_URL}/${path}` : SITE_URL }));
}
