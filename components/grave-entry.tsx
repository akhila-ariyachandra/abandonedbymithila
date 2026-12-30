import { Toggle } from "@ui-sdk/react/toggle";
import Image, { type StaticImageData } from "next/image";

import gothicStone from "@/public/graveyard/stone-gothic.webp";
import roundStone from "@/public/graveyard/stone-round.webp";
import shoulderStone from "@/public/graveyard/stone-shoulder.webp";

import { optimizedUrl } from "./optimized-url";
import { type ReservedPlot } from "./reserved-plots";

export type Grave = {
  _id: string;
  title: string;
  link: string;
  epitaph: string | null;
  coverUrl: string | null;
  abandonedFor: { _id: string; title: string } | null;
};

const STONES = [
  { shape: "round", picture: roundStone, url: optimizedUrl(roundStone, 400) },
  { shape: "gothic", picture: gothicStone, url: optimizedUrl(gothicStone, 400) },
  { shape: "shoulder", picture: shoulderStone, url: optimizedUrl(shoulderStone, 400) },
] as const;
const TITLE = "font-display text-[1.75rem] leading-none font-normal text-balance wrap-anywhere";

type GraveEntryProps = {
  grave: Grave;
  index: number;
  /** Where the game he left for stands on this page, if it does. */
  successor: "buried" | "reserved" | null;
  isLit: boolean;
  onLitChange: (isLit: boolean) => void;
};

export function GraveEntry({ grave, index, successor, isLit, onLitChange }: GraveEntryProps) {
  const { abandonedFor } = grave;
  const stone = STONES[index % STONES.length] ?? STONES[0];

  return (
    <li
      id={grave._id}
      data-grave={grave._id}
      data-lit={isLit ? "" : undefined}
      className="grave @container scroll-mt-8"
    >
      <div className="stone" data-shape={stone.shape} style={{ "--stone": `url("${stone.url}")` }}>
        <StoneFace picture={stone.picture} url={stone.url} />
        <div className="candlelight" />
        <div className="recess">
          {grave.coverUrl ? (
            <Image src={grave.coverUrl} alt="" width={216} height={324} className="carved" />
          ) : (
            <p
              aria-hidden="true"
              className="flex h-full items-center justify-center font-display text-3xl text-panel"
            >
              R.I.P.
            </p>
          )}
        </div>
        <div className="my-auto flex flex-col gap-2.5">
          <h2 className={TITLE}>
            <a
              className="stone-link text-inherit no-underline decoration-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={grave.link}
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              {grave.title}
            </a>
          </h2>
          {abandonedFor && (
            <p className="text-balance wrap-anywhere">
              Abandoned for{" "}
              {successor ? (
                <a
                  className="relative z-1 font-bold text-inherit underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  href={`#${abandonedFor._id}`}
                >
                  {abandonedFor.title}
                </a>
              ) : (
                <span className="font-bold">{abandonedFor.title}</span>
              )}
              {successor === "buried" && ", which he also abandoned"}.
            </p>
          )}
          {grave.epitaph && <p className="text-balance wrap-anywhere">{grave.epitaph}</p>}
        </div>
        <Candle />
      </div>
      <div className="ground" />
      <Toggle
        pressed={isLit}
        onPressedChange={onLitChange}
        className="legible mx-auto mt-2 h-11 shrink-0 rounded-none border-0 bg-transparent px-2 text-lg font-medium text-ink hover:bg-transparent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-pressed:bg-transparent data-pressed:text-accent"
      >
        <span>
          Press{" "}
          <kbd className="mx-0.5 rounded-xs border-[1.5px] border-current px-1.5 font-sans font-bold">
            F
          </kbd>{" "}
          to pay respects
          <span className="sr-only"> to {grave.title}</span>
        </span>
      </Toggle>
    </li>
  );
}

/**
 * CSS draws the stone on this image as a border, so it can stretch to fit the text. The image itself
 * is there to preload the file and to show a blurred stone until it arrives.
 */
function StoneFace({ picture, url }: { picture: StaticImageData; url: string }) {
  return (
    <Image
      src={url}
      alt=""
      width={picture.width}
      height={picture.height}
      // The URL is optimized already, and has to stay the same as the one in `--stone`.
      unoptimized
      preload
      placeholder="blur"
      blurDataURL={picture.blurDataURL}
      // Also makes the blur fill the whole stone.
      style={{ objectFit: "fill" }}
      className="stone-face"
    />
  );
}

/** Only the outline of a stone, for a game he hasn't abandoned yet. */
export function ReservedEntry({ plot }: { plot: ReservedPlot }) {
  const description =
    plot.description ??
    (plot.leftBehind.length > 0 && `He left ${plot.leftBehind.join(" and ")} for this one.`);

  return (
    <li id={plot.id} className="grave @container scroll-mt-8 pb-[3.9rem]">
      <div className="stone" data-shape="reserved">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 170"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0 11"
          className="absolute inset-0 -z-10 size-full overflow-visible"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M10 150V46C10 18 28 1 50 1S90 18 90 46V150M10 150H1V169H99V150H90"
          />
        </svg>
        <div className="absolute inset-x-[16%] top-[18%] bottom-[14%] flex flex-col items-center justify-center gap-2.5">
          <p>Reserved for</p>
          <h2 className={TITLE}>{plot.title}</h2>
          {description && <p className="text-balance wrap-anywhere">{description}</p>}
        </div>
      </div>
    </li>
  );
}

/** Lights a picture as if its bright parts stood out of the stone. Used by `.carved`. */
export function LowRelief() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <filter id="low-relief" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feColorMatrix type="luminanceToAlpha" />
        <feGaussianBlur stdDeviation="0.9" result="height" />
        <feDiffuseLighting
          in="height"
          surfaceScale="1.5"
          diffuseConstant="1.3"
          lightingColor="#fff"
          result="light"
        >
          <feDistantLight azimuth="225" elevation="50" />
        </feDiffuseLighting>
        <feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="0.7" k2="0.33" />
      </filter>
    </svg>
  );
}

/** The glass lantern people leave on graves. */
function Candle() {
  return (
    <div aria-hidden="true" className="absolute bottom-0 left-[5%] w-8">
      <div className="halo absolute top-1/2 left-1/2 size-72 -translate-1/2" />
      <svg viewBox="0 0 36 64" className="relative w-full overflow-visible">
        <defs>
          <linearGradient id="lantern-glass" x1="0" x2="1">
            <stop offset="0" stopColor="#3b0a0c" />
            <stop offset="0.3" stopColor="#a3242a" />
            <stop offset="0.5" stopColor="#7c161b" />
            <stop offset="1" stopColor="#2c0709" />
          </linearGradient>
          <linearGradient id="lantern-metal" x1="0" x2="1">
            <stop offset="0" stopColor="#4a3c1f" />
            <stop offset="0.35" stopColor="#d2b26a" />
            <stop offset="1" stopColor="#3d3119" />
          </linearGradient>
          <radialGradient id="lantern-flame" cx="0.5" cy="0.72" r="0.6">
            <stop offset="0" stopColor="#fffbe6" />
            <stop offset="0.45" stopColor="#ffd06b" />
            <stop offset="1" stopColor="#ff7a1c" />
          </radialGradient>
        </defs>
        <path d="M5 16h26l2 40q-15 6-30 0z" fill="url(#lantern-glass)" />
        <g className="flame">
          <path d="M5 16h26l2 40q-15 6-30 0z" fill="#ff6a2b" opacity="0.7" />
          <path
            d="M18 22c5 8 6.5 12 6.5 16a6.5 7 0 0 1-13 0c0-4 1.5-8 6.5-16z"
            fill="url(#lantern-flame)"
          />
        </g>
        <path d="M3 17q15 5 30 0l-3-7q-12-5-24 0z" fill="url(#lantern-metal)" />
        <path d="M14 7q4-7 8 0" fill="none" stroke="#b3965a" strokeWidth="1.8" />
        <path d="M2 55q16 6 32 0v5q-16 6-32 0z" fill="url(#lantern-metal)" />
      </svg>
    </div>
  );
}
