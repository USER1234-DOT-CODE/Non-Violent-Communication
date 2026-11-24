import type { MetadataRoute } from "next";
import { APP_NAME, APP_TAGLINE } from "@/lib/site";

// Lets people "Add to Home Screen" on phones so it opens like an app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_TAGLINE,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f3",
    theme_color: "#1f7a6d",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
