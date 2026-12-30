import { defineLive, resolvePerspectiveFromCookies, type LivePerspective } from "next-sanity/live";
import { cookies, draftMode } from "next/headers";

import { client } from "./client";
import { readToken } from "./token";

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken ?? false,
  // Anyone with a shared preview link would receive this token, and it can read the whole project.
  browserToken: false,
  strict: true,
});

export type DynamicFetchOptions = {
  perspective: LivePerspective;
  stega: boolean;
};

/** Reads draft mode and cookies, so call it outside `"use cache"` and pass the result in as props. */
export async function getDynamicFetchOptions(): Promise<DynamicFetchOptions> {
  const { isEnabled } = await draftMode();

  if (!isEnabled) {
    return { perspective: "published", stega: false };
  }

  const perspective = await resolvePerspectiveFromCookies({ cookies: await cookies() });

  return { perspective, stega: true };
}
