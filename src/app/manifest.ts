import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "New Horizon",
    description: SITE.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "en-US",
    background_color: "#EEF3F8",
    theme_color: "#14213D",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
