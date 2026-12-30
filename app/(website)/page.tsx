import { ProfilePageJsonLd } from "next-seo";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import { Suspense } from "react";

import { Graveyard } from "@/components/graveyard";
import { findReservedPlots } from "@/components/reserved-plots";
import { SiteHeader } from "@/components/site-header";
import { imageUrl } from "@/sanity/image";
import { getDynamicFetchOptions, sanityFetch, type DynamicFetchOptions } from "@/sanity/live";
import { GRAVEYARD_QUERY, GRAVEYARD_TAG } from "@/sanity/queries";

const DEFAULT_INTRO =
  "Here lie the games Mithila swore he would finish, right up until he saw another one.";

const DEFAULT_REMARK = "but probably not for long";

/** Tells search engines which Mithila this is. */
const MITHILA = {
  "@type": "Person" as const,
  name: "Mithila Panagoda",
  url: "https://www.linkedin.com/in/mithila-panagoda/",
  sameAs: ["https://www.linkedin.com/in/mithila-panagoda/", "https://mithila.dev/"],
};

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

  // The publish webhook and Sanity Live refresh the page. This is the fallback if both miss a change.
  cacheLife({ revalidate: 300 });

  const { data } = await sanityFetch({
    query: GRAVEYARD_QUERY,
    perspective,
    stega,
    tags: [GRAVEYARD_TAG],
  });
  const graves = (data?.games ?? []).map(({ cover, ...game }) => ({
    ...game,
    coverUrl: cover?.asset ? imageUrl(cover, 432, 648) : null,
  }));

  const reservedPlots = findReservedPlots(graves, data?.reserved ?? []);

  // Required in the Studio too, but a draft can still be missing it.
  const playing = data?.nowPlaying;
  const nowPlaying = playing?.title
    ? {
        title: playing.title,
        thumbnailUrl: playing.cover?.asset ? imageUrl(playing.cover, 168, 168) : null,
        remark: playing.remark ?? DEFAULT_REMARK,
      }
    : null;

  // The Studio won't publish without a photo, but a draft can still be missing one.
  const photo = data?.photo?.asset
    ? {
        url: imageUrl(data.photo, 1000, 911),
        alt: data.photo.alt,
        blurDataUrl: data.photo.blurDataUrl,
      }
    : null;

  return (
    <div className="relative isolate overflow-x-clip">
      <ProfilePageJsonLd mainEntity={{ ...MITHILA, ...(photo && { image: photo.url }) }} />
      <SiteHeader intro={data?.intro ?? DEFAULT_INTRO} photo={photo} nowPlaying={nowPlaying} />
      <main className="pt-8 pb-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <Graveyard graves={graves} reservedPlots={reservedPlots} />
        </div>
      </main>
      <footer className="legible bg-linear-to-b from-transparent to-field px-6 pt-6 pb-16 text-center text-lg font-medium text-balance">
        <p className="mb-4 font-display text-[1.75rem] leading-tight font-normal">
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
