import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { Suspense } from "react";

import { Graveyard } from "@/components/graveyard";
import { findReservedPlots } from "@/components/reserved-plots";
import { SiteHeader } from "@/components/site-header";
import thinkingPhoto from "@/public/graveyard/thinking.webp";
import { imageUrl } from "@/sanity/image";
import { getDynamicFetchOptions, sanityFetch, type DynamicFetchOptions } from "@/sanity/live";
import { GRAVEYARD_QUERY } from "@/sanity/queries";

const DEFAULT_INTRO =
  "Here lie the games Mithila swore he would finish, right up until he saw another one.";

const DEFAULT_REMARK = "but probably not for long";

export default async function HomePage() {
  const { isEnabled: isDraftMode } = await draftMode();

  if (isDraftMode) {
    return (
      <Suspense fallback={<p className="p-8 text-center">Loading the draft…</p>}>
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
  const graves = (data?.games ?? []).map(({ cover, abandonedFor, ...game }) => ({
    ...game,
    coverUrl: cover?.asset ? imageUrl(cover, 432, 648) : null,
    abandonedFor: abandonedFor && withThumbnail(abandonedFor),
  }));

  const reservedPlots = findReservedPlots(graves, (data?.reserved ?? []).map(withThumbnail));

  // Take the name and the picture from the same game, or one could end up next to the other's.
  const playing = data?.nowPlaying;
  const nowPlaying = {
    title: playing?.title ?? reservedPlots[0]?.title,
    thumbnailUrl:
      thumbnailUrl(playing?.cover) ??
      (playing?.title ? null : (reservedPlots[0]?.thumbnailUrl ?? null)),
    remark: playing?.remark ?? DEFAULT_REMARK,
  };

  return (
    <div className="relative isolate overflow-x-clip">
      <SiteHeader
        intro={data?.intro ?? DEFAULT_INTRO}
        photoUrl={data?.photo?.asset ? imageUrl(data.photo, 1000, 911) : thinkingPhoto.src}
        nowPlaying={nowPlaying}
      />
      <main className="pt-8 pb-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Graveyard graves={graves} reservedPlots={reservedPlots} />
        </div>
      </main>
      <footer className="legible bg-linear-to-b from-transparent to-field px-6 pt-6 pb-16 text-center text-xl font-medium text-balance">
        <p className="mb-4 font-display text-4xl font-normal">
          You made it to the end. He never has.
        </p>
        Inspired by{" "}
        <a
          className="text-inherit underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          href="https://killedbygoogle.com/"
        >
          Killed by Google
        </a>
        . No games were harmed, only neglected.
      </footer>
    </div>
  );
}

type Cover = Parameters<typeof imageUrl>[0] & { asset?: unknown };

function withThumbnail<Game extends { cover: Cover | null }>({ cover, ...game }: Game) {
  return { ...game, thumbnailUrl: thumbnailUrl(cover) };
}

function thumbnailUrl(cover: Cover | null | undefined) {
  return cover?.asset ? imageUrl(cover, 168, 168) : null;
}
