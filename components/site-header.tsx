import Image from "next/image";

import nightHill from "@/public/graveyard/night-hill.webp";

type SiteHeaderProps = {
  intro: string;
  photo: { url: string; alt: string | null; blurDataUrl: string | null } | null;
  /** The game he is on now, and a word on how long that will last. */
  nowPlaying: NowPlayingProps | null;
};

export function SiteHeader({ intro, photo, nowPlaying }: SiteHeaderProps) {
  return (
    <header className="legible pt-14 lg:pt-22">
      <div className="night-sky">
        <Image
          src={nightHill}
          alt=""
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 91rem) 100vw, 91rem"
          className="object-cover object-[70%_50%]"
        />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col px-6 pb-6 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-[clamp(2.9rem,13.2vw,6rem)] leading-none font-normal uppercase md:text-[clamp(3.5rem,8vw,6rem)]">
            Abandoned
            <br />
            by Mithila
          </h1>
          <p className="mt-4 max-w-44 text-xl leading-snug font-medium md:max-w-[34ch] md:text-2xl md:text-balance">
            {intro}
          </p>
        </div>
        {/* He stands behind the bar below, so his lower edge has to reach past this header. */}
        <div className="relative -mt-24 -mb-20 shrink-0 self-end md:-mt-4 md:-mb-28">
          {photo ? (
            <Image
              src={photo.url}
              alt={photo.alt ?? "Mithila"}
              width={1000}
              height={911}
              sizes="(min-width: 64rem) 27rem, 18rem"
              preload
              fetchPriority="high"
              placeholder={photo.blurDataUrl ? "blur" : "empty"}
              blurDataURL={photo.blurDataUrl ?? undefined}
              className="-mr-14 h-60 w-auto max-w-none mask-[linear-gradient(#000_88%,transparent)] md:mr-0 md:h-88 xl:h-96"
            />
          ) : (
            <div className="h-60 w-52 md:h-88 md:w-96 xl:h-96" />
          )}
          {nowPlaying && <NowPlaying {...nowPlaying} />}
        </div>
      </div>
    </header>
  );
}

type NowPlayingProps = {
  title: string;
  thumbnailUrl: string | null;
  remark: string;
};

function NowPlaying({ title, thumbnailUrl, remark }: NowPlayingProps) {
  return (
    <div className="notification absolute bottom-8 -left-22 flex w-max max-w-54 items-center gap-2 border-l-3 border-online bg-linear-to-r from-panel-raised/70 to-panel/65 p-1.5 pr-3 text-[0.8125rem] leading-tight shadow-xl shadow-black/50 backdrop-blur-md md:bottom-17 md:left-0 lg:bottom-[7.1rem] lg:-left-20">
      {thumbnailUrl && (
        <Image
          src={thumbnailUrl}
          alt=""
          width={48}
          height={48}
          className="size-12 shrink-0 object-cover"
        />
      )}
      <p className="min-w-0">
        <span className="font-bold">Mithila</span> is now playing{" "}
        <strong className="block text-base leading-tight font-bold wrap-anywhere text-online">
          {title}
        </strong>{" "}
        {remark}
      </p>
    </div>
  );
}
