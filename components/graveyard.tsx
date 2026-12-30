"use client";

import { Input } from "@ui-sdk/react/input";
import { useState } from "react";

import { Tombstone, type Grave } from "./tombstone";

export function Graveyard({ graves }: { graves: Grave[] }) {
  const [search, setSearch] = useState("");

  if (graves.length === 0) {
    return (
      <p className="py-16 text-center text-lg text-muted">
        No graves yet. Give him a week and a Steam sale.
      </p>
    );
  }

  const term = search.trim().toLowerCase();
  const visible = graves.filter((grave) =>
    [grave.title, grave.abandonedFor?.title].some((title) => title?.toLowerCase().includes(term)),
  );
  const visibleIds = new Set(visible.map((grave) => grave._id));

  return (
    <>
      <div className="mb-10 flex flex-col items-center gap-3">
        <Input
          type="search"
          aria-label="Search the graveyard"
          placeholder="Search the graveyard"
          value={search}
          onValueChange={setSearch}
          className="h-11 w-full max-w-sm rounded-md border border-edge bg-ground px-4 text-base text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        />
        <p role="status" className="text-sm text-muted">
          {term
            ? `${String(visible.length)} of ${String(graves.length)} graves`
            : `${String(graves.length)} ${graves.length === 1 ? "game" : "games"} laid to rest`}
        </p>
      </div>
      {visible.length === 0 ? (
        <p className="py-10 text-center text-lg text-muted">
          Nothing buried under that name. He may still be playing it.
        </p>
      ) : (
        <ul className="grid grid-cols-1 items-end gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((grave) => (
            <Tombstone
              key={grave._id}
              grave={grave}
              successorIsVisible={!!grave.abandonedFor && visibleIds.has(grave.abandonedFor._id)}
            />
          ))}
        </ul>
      )}
    </>
  );
}
