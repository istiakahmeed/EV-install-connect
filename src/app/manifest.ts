import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — UK EV Charger Installer Directory`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    lang: "en-GB",
    display: "standalone",
    background_color: "#FAFDFC",
    theme_color: "#051919",
    categories: ["business", "utilities", "lifestyle"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
