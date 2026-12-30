import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";

import { sanityFetch } from "@/sanity/live";
import { GRAVEYARD_TAG, LAST_UPDATED_QUERY } from "@/sanity/queries";

import { siteUrl } from "./site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";

  // Same as the home page: the publish webhook refreshes it, and this is the fallback.
  cacheLife({ revalidate: 300 });

  const { data: lastUpdated } = await sanityFetch({
    query: LAST_UPDATED_QUERY,
    perspective: "published",
    stega: false,
    tags: [GRAVEYARD_TAG],
  });

  return [{ url: siteUrl, lastModified: lastUpdated ?? undefined }];
}
