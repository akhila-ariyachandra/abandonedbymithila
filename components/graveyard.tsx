"use client";

import { Input } from "@ui-sdk/react/input";
import { useEffect, useEffectEvent, useState } from "react";

import { GraveEntry, LowRelief, ReservedEntry, type Grave } from "./grave-entry";
import { type ReservedPlot } from "./reserved-plots";
import { useSearchParam } from "./use-search-param";

type GraveyardProps = {
  graves: Grave[];
  reservedPlots: ReservedPlot[];
};

export function Graveyard({ graves, reservedPlots }: GraveyardProps) {
  const [search, setSearch] = useSearchParam();
  const [litIds, setLitIds] = useState<ReadonlySet<string>>(() => new Set());

  const setLit = (id: string, isLit: boolean) => {
    setLitIds((current) => {
      const next = new Set(current);

      if (isLit) {
        next.add(id);
      } else {
        next.delete(id);
      }

      return next;
    });
  };

  const payRespects = useEffectEvent((event: KeyboardEvent) => {
    const isTyping =
      event.target instanceof HTMLElement &&
      (event.target.isContentEditable || event.target.matches("input, textarea, select"));

    if (
      event.key.toLowerCase() !== "f" ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isTyping
    ) {
      return;
    }

    const id = findNearestUnlitGrave();

    if (id) {
      setLit(id, true);
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      payRespects(event);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (graves.length === 0) {
    return (
      <p className="py-24 text-center text-2xl">No graves yet. Give him a week and a Steam sale.</p>
    );
  }

  const term = search.trim().toLowerCase();
  // Numbered before filtering, so a grave keeps its stone while someone searches.
  const visible = graves
    .map((grave, index) => ({ grave, index }))
    .filter(({ grave }) =>
      [grave.title, grave.abandonedFor?.title].some((title) => title?.toLowerCase().includes(term)),
    );
  const visibleIds = new Set(visible.map(({ grave }) => grave._id));
  const reserved = term ? [] : reservedPlots;
  const reservedIds = new Set(reserved.map((plot) => plot.id));

  return (
    <>
      <LowRelief />
      <div className="legible mb-10 flex flex-col gap-2 rounded-[2.125rem] bg-panel/60 p-2.5 backdrop-blur-sm md:flex-row md:items-center">
        <p
          role="status"
          className="flex-1 px-3.5 py-1.5 font-display text-2xl leading-tight text-balance md:text-[1.75rem]"
        >
          {term
            ? `${String(visible.length)} of ${String(graves.length)} graves`
            : describeRest(graves.length, litIds.size)}
        </p>
        <search className="relative shrink-0 md:w-64 lg:w-80">
          <SearchIcon />
          <Input
            type="search"
            aria-label="Search the graveyard"
            placeholder="Search the graveyard"
            value={search}
            onValueChange={setSearch}
            className="h-12 w-full rounded-full border-2 border-ink/55 bg-transparent pr-5 pl-12 text-lg font-medium text-ink placeholder:text-ink/85 hover:border-ink focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
        </search>
      </div>
      {visible.length === 0 ? (
        <p className="py-24 text-center text-2xl text-balance">
          Nothing buried under that name. He may still be playing it.
        </p>
      ) : (
        <ul className="graves">
          {visible.map(({ grave, index }) => (
            <GraveEntry
              key={grave._id}
              grave={grave}
              index={index}
              successor={findSuccessor(grave, visibleIds, reservedIds)}
              isLit={litIds.has(grave._id)}
              onLitChange={(isLit) => {
                setLit(grave._id, isLit);
              }}
            />
          ))}
          {reserved.map((plot) => (
            <ReservedEntry key={plot.id} plot={plot} />
          ))}
        </ul>
      )}
    </>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21" />
    </svg>
  );
}

function describeRest(graveCount: number, litCount: number) {
  if (graveCount > 1 && litCount >= graveCount) {
    return "You lit every candle. He would have stopped after the first.";
  }

  return `${String(graveCount)} ${graveCount === 1 ? "game" : "games"} abandoned. So far.`;
}

function findSuccessor(
  { abandonedFor }: Grave,
  buriedIds: ReadonlySet<string>,
  reservedIds: ReadonlySet<string>,
) {
  if (!abandonedFor) {
    return null;
  }

  if (buriedIds.has(abandonedFor._id)) {
    return "buried";
  }

  return reservedIds.has(abandonedFor._id) ? "reserved" : null;
}

/** With several graves on screen, F goes to the one closest to the middle that has no candle yet. */
function findNearestUnlitGrave() {
  const middleX = window.innerWidth / 2;
  const middleY = window.innerHeight / 2;
  let nearest: { id: string; distance: number } | undefined;

  for (const grave of document.querySelectorAll<HTMLElement>("[data-grave]:not([data-lit])")) {
    const { top, bottom, left, width, height } = grave.getBoundingClientRect();
    const isOnScreen = bottom > height * 0.35 && top < window.innerHeight - height * 0.35;
    const distance = Math.hypot(left + width / 2 - middleX, top + height / 2 - middleY);

    if (isOnScreen && grave.dataset.grave && distance < (nearest?.distance ?? Infinity)) {
      nearest = { id: grave.dataset.grave, distance };
    }
  }

  return nearest?.id;
}
