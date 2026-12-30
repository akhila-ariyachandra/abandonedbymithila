import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { client } from "@/sanity/client";
import { readToken } from "@/sanity/token";

export async function GET(request: Request) {
  if (!readToken) {
    return new Response("Set SANITY_API_READ_TOKEN to preview drafts.", { status: 503 });
  }

  return defineEnableDraftMode({ client: client.withConfig({ token: readToken }) }).GET(request);
}
