import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  stega: { studioUrl: "/studio" },
  // `"use cache"` already caches the result under Sanity's tags. Without this, Next.js also stores the
  // raw response untagged for a year, and later builds bring back old content.
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- `sanityFetch` has no per-call equivalent.
  fetch: { cache: "no-store" },
});
