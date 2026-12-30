import { VisualEditing } from "next-sanity/visual-editing";
import { draftMode } from "next/headers";
import { type ReactNode } from "react";

import { BackgroundPictures } from "@/components/background-pictures";
import { ExitDraftMode } from "@/components/exit-draft-mode";
import { SanityLive } from "@/sanity/live";

// Imported here rather than in the root layout so Tailwind's reset never reaches the Studio.
import "../globals.css";

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <>
      <BackgroundPictures />
      {children}
      <SanityLive includeDrafts={isDraftMode} />
      {isDraftMode && (
        <>
          <VisualEditing />
          <ExitDraftMode />
        </>
      )}
    </>
  );
}
