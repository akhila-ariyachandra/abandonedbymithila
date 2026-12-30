import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abandoned by Mithila",
    short_name: "Abandoned",
    description: "A graveyard of the games Mithila abandoned to go and play something else.",
    start_url: "/",
    display: "standalone",
    background_color: "#141f20",
    theme_color: "#141f20",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      // Android crops these to its own shape, so the stone stands well inside the edges.
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
