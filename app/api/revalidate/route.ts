import { parseBody } from "next-sanity/webhook";
import { revalidateTag } from "next/cache";
import { type NextRequest } from "next/server";

import { GRAVEYARD_TAG } from "@/sanity/queries";

/** Called by a Sanity webhook on publish, so the page updates even when nobody has it open. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  // `parseBody` skips the signature check without a secret.
  if (!secret) {
    return new Response("Set SANITY_REVALIDATE_SECRET to accept webhooks.", { status: 503 });
  }

  const { isValidSignature } = await parseBody(request, secret);

  if (!isValidSignature) {
    return new Response("Invalid signature.", { status: 401 });
  }

  // Not "max", which would still show the next visitor the old page.
  revalidateTag(GRAVEYARD_TAG, { expire: 0 });

  return Response.json({ revalidated: true });
}
