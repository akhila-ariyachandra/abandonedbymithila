import { preload } from "react-dom";

import grass from "@/public/graveyard/grass.webp";
import lawn from "@/public/graveyard/lawn.webp";

import { optimizedUrl } from "./optimized-url";

// The optimizer can't make the lawn any smaller, so it is served as it is.
const LAWN_URL = lawn.src;
const GRASS_URL = optimizedUrl(grass, 414);

/** Hands the pictures that only the stylesheet uses to `globals.css`, and starts loading them early. */
export function BackgroundPictures() {
  preload(LAWN_URL, { as: "image" });
  preload(GRASS_URL, { as: "image" });

  return (
    <style href="background-pictures" precedence="default">
      {`:root{--lawn:url("${LAWN_URL}");--lawn-blur:url("${lawn.blurDataURL ?? ""}");--grass:url("${GRASS_URL}")}`}
    </style>
  );
}
