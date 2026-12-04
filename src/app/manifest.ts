import type { MetadataRoute } from "next";
import { contentFor } from "@/i18n/content";
import { SITE_NAME } from "@/lib/site";

// The manifest is one file for the whole site, so it stays in English, the default language.
export default function manifest(): MetadataRoute.Manifest {
  const c = contentFor("en");
  return {
    name: c.common.meta.manifestName,
    short_name: SITE_NAME,
    description: c.common.meta.homeDescription,
    start_url: "/",
    display: "browser",
    background_color: "#e6eadc",
    theme_color: "#263028",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
