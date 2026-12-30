import { type Grave } from "./grave-entry";

export type ReservedPlot = {
  id: string;
  title: string;
  description: string | null;
  /** The games he left for this one. */
  leftBehind: string[];
};

type ReservedInStudio = {
  _id: string;
  title: string;
  description: string | null;
};

/** Only the plots listed in the Studio. Buried games lose theirs. */
export function findReservedPlots(graves: Grave[], reservedInStudio: ReservedInStudio[]) {
  const buriedIds = new Set(graves.map((grave) => grave._id));
  const plots = new Map<string, ReservedPlot>();

  for (const { _id, title, description } of reservedInStudio) {
    if (!buriedIds.has(_id) && !plots.has(_id)) {
      plots.set(_id, { id: _id, title, description, leftBehind: [] });
    }
  }

  for (const { title, abandonedFor } of graves) {
    if (abandonedFor) {
      plots.get(abandonedFor._id)?.leftBehind.push(title);
    }
  }

  return [...plots.values()];
}
