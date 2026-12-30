import { useSyncExternalStore } from "react";

const PARAM = "q";
const listeners = new Set<() => void>();

/**
 * The search, kept in the address so it survives a reload and can be shared. `useSearchParams` would
 * hold the graves back from the prerendered page, so this reads the address after hydration instead.
 */
export function useSearchParam() {
  const search = useSyncExternalStore(subscribe, readSearch, () => "");

  return [search, writeSearch] as const;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function readSearch() {
  return new URLSearchParams(window.location.search).get(PARAM) ?? "";
}

function writeSearch(search: string) {
  const url = new URL(window.location.href);

  if (search) {
    url.searchParams.set(PARAM, search);
  } else {
    url.searchParams.delete(PARAM);
  }

  window.history.replaceState(null, "", url);

  for (const listener of listeners) {
    listener();
  }
}
