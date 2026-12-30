"use client";

import { Button } from "@ui-sdk/react/button";
import { useIsPresentationTool } from "next-sanity/hooks";

import { exitDraftMode } from "@/app/(website)/actions";

/** Draft mode outlives the Studio tab, so offer a way out anywhere but inside the Studio's preview. */
export function ExitDraftMode() {
  if (useIsPresentationTool() !== false) {
    return null;
  }

  return (
    <form action={exitDraftMode} className="fixed right-4 bottom-4">
      <Button
        type="submit"
        className="rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        Exit draft preview
      </Button>
    </form>
  );
}
