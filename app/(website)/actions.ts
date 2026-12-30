"use server";

import { draftMode } from "next/headers";

export async function exitDraftMode() {
  (await draftMode()).disable();
}
