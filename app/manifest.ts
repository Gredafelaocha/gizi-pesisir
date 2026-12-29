import type { MetadataRoute } from "next";

import { strings } from "@/lib/strings";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${strings.appName} — ${strings.appFullName}`,
    short_name: strings.appName,
    description: strings.tagline,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fff4e0",
    theme_color: "#fff4e0",
    lang: "id",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
