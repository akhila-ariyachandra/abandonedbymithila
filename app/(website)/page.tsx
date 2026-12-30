import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import Image from "next/image";
import { Suspense } from "react";

import { Graveyard } from "@/components/graveyard";
import { imageUrl } from "@/sanity/image";
import { getDynamicFetchOptions, sanityFetch, type DynamicFetchOptions } from "@/sanity/live";
import { GRAVEYARD_QUERY } from "@/sanity/queries";

const DEFAULT_INTRO =
  "Here lie the games Mithila swore he would finish, right up until he saw another one.";

export default async function HomePage() {
  const { isEnabled: isDraftMode } = await draftMode();

  if (isDraftMode) {
    return (
      <Suspense fallback={<p className="p-8 text-center text-muted">Loading the draft…</p>}>
        <DraftHomePage />
      </Suspense>
    );
  }

  return <CachedHomePage perspective="published" stega={false} />;
}

async function DraftHomePage() {
  const { perspective, stega } = await getDynamicFetchOptions();

  return <CachedHomePage perspective={perspective} stega={stega} />;
}

async function CachedHomePage({ perspective, stega }: DynamicFetchOptions) {
  "use cache";

  // Sanity Live only refreshes the page while someone has it open, so also check every few minutes.
  cacheLife({ revalidate: 300 });

  const { data } = await sanityFetch({ query: GRAVEYARD_QUERY, perspective, stega });
  const graves = (data?.games ?? []).map(({ cover, ...game }) => ({
    ...game,
    coverUrl: cover?.asset ? imageUrl(cover, 480, 270) : null,
  }));

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 sm:px-8">
      <header className="flex flex-col items-center gap-5 pt-14 pb-10 text-center sm:pt-20">
        {data?.photo?.asset && (
          <Image
            src={imageUrl(data.photo, 288, 288)}
            alt="Mithila"
            width={144}
            height={144}
            preload
            className="size-36 rounded-full border-4 border-stone object-cover grayscale"
          />
        )}
        <h1 className="font-display text-6xl leading-none text-balance sm:text-8xl">
          Abandoned by Mithila
        </h1>
        <p className="max-w-xl text-lg text-pretty text-muted">{data?.intro ?? DEFAULT_INTRO}</p>
      </header>
      <main className="flex-1 pb-20">
        <Graveyard graves={graves} />
      </main>
      <footer className="border-t border-line py-6 text-center text-sm text-muted">
        Inspired by{" "}
        <a className="underline underline-offset-4" href="https://killedbygoogle.com/">
          Killed by Google
        </a>
        . No games were harmed, only neglected.
      </footer>
    </div>
  );
}
