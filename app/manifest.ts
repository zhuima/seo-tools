import type { MetadataRoute } from "next";
import { brand, description } from "./lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand, short_name: "SEO Tools", description, start_url: "/", display: "standalone",
    theme_color: "#f8fafc", background_color: "#f8fafc", lang: "en",
    icons: [{ src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }, { src: "/favicon.ico", type: "image/x-icon" }],
  };
}
