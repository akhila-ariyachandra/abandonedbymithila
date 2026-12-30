import { type Grave } from "./grave-entry";

export type ReservedPlot = {
  id: string;
  title: string;
  thumbnailUrl: string | null;
  description: string | null;
  /** The games he left for this one. */
  leftBehind: string[];
};

type ReservedInStudio = {
  _id: string;
  title: string;
  thumbnailUrl: string | null;
  description: string | null;
};

/** The plots listed in the Studio, then any game he left another one for. Buried games lose theirs. */
export function findReservedPlots(graves: Grave[], reservedInStudio: ReservedInStudio[]) {
  const buriedIds = new Set(graves.map((grave) => grave._id));
  const plots = new Map<string, ReservedPlot>();

  for (const { _id, title, thumbnailUrl, description } of reservedInStudio) {
    if (!buriedIds.has(_id) && !plots.has(_id)) {
      plots.set(_id, { id: _id, title, thumbnailUrl, description, leftBehind: [] });
    }
  }

  for (const { title, abandonedFor } of graves) {
    if (!abandonedFor || buriedIds.has(abandonedFor._id)) {
      continue;
    }

    const plot = plots.get(abandonedFor._id) ?? {
      id: abandonedFor._id,
      title: abandonedFor.title,
      thumbnailUrl: abandonedFor.thumbnailUrl,
      description: null,
      leftBehind: [],
    };

    plot.leftBehind.push(title);
    plots.set(plot.id, plot);
  }

  return [...plots.values()];
}
