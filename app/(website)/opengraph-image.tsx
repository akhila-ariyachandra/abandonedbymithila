/* eslint-disable @next/next/no-img-element -- `ImageResponse` can only draw a plain `<img>`. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import sharp from "sharp";

import { imageUrlAs } from "@/sanity/image";
import { sanityFetch } from "@/sanity/live";
import { GRAVEYARD_QUERY, GRAVEYARD_TAG } from "@/sanity/queries";

export const alt = "Mithila, deep in thought, behind the gravestones of games he abandoned.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

const [newRocker, nightHill, grass, roundStone, gothicStone, shoulderStone] = await Promise.all([
  readFile(join(process.cwd(), "assets/opengraph/NewRocker-Regular.ttf")),
  readPicture("night-hill.jpg"),
  readPicture("grass.png"),
  readPicture("stone-round.png"),
  readPicture("stone-gothic.png"),
  readPicture("stone-shoulder.png"),
]);

const STONE_WIDTH = 262;
const STONE_GAP = 232;

// `height` is relative to the width. `x`, `y` and `w` place the recess, as in `globals.css`.
const STONES = [
  { picture: roundStone, height: 1276 / 800, x: 0.315, y: 0.2682, w: 0.3688 },
  { picture: gothicStone, height: 1331 / 800, x: 0.305, y: 0.3679, w: 0.3875 },
  { picture: shoulderStone, height: 1181 / 800, x: 0.315, y: 0.3024, w: 0.3663 },
];

const PHOTO = { width: 626, height: 570 };
const GRASS = { width: 602, height: 64 };

export default async function OpenGraphImage() {
  return new Response(await renderImage(), { headers: { "Content-Type": contentType } });
}

/** Cached as a finished file, and redrawn with the page when something is published. */
async function renderImage() {
  "use cache";

  cacheLife({ revalidate: 300 });

  const { data } = await sanityFetch({
    query: GRAVEYARD_QUERY,
    perspective: "published",
    stega: false,
    tags: [GRAVEYARD_TAG],
  });
  const games = data?.games ?? [];
  const photoUrl = data?.photo?.asset
    ? imageUrlAs("png", data.photo, PHOTO.width, PHOTO.height)
    : null;

  const image = new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#141f20",
        color: "#f4f1ea",
        fontFamily: "New Rocker",
      }}
    >
      <img src={nightHill} alt="" {...size} style={{ position: "absolute", top: 0, left: 0 }} />
      {photoUrl && (
        <img
          src={photoUrl}
          alt=""
          {...PHOTO}
          style={{ position: "absolute", right: -40, bottom: 0 }}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 48,
          display: "flex",
          flexDirection: "column",
          textShadow: "0 2px 6px rgba(4, 12, 14, 0.75)",
        }}
      >
        <div style={{ fontSize: 104, lineHeight: 0.95 }}>ABANDONED</div>
        <div style={{ fontSize: 104, lineHeight: 0.95 }}>BY MITHILA</div>
        {games.length > 0 && (
          <div style={{ marginTop: 14, fontSize: 38, lineHeight: 1 }}>
            {`${String(games.length)} ${games.length === 1 ? "game" : "games"} abandoned. So far.`}
          </div>
        )}
      </div>
      {STONES.map((stone, index) => {
        const game = games[index];

        return (
          game && (
            <Stone
              key={game._id}
              stone={stone}
              left={24 + index * STONE_GAP}
              coverUrl={game.cover?.asset ? imageUrlAs("jpg", game.cover, 208, 312) : null}
            />
          )
        );
      })}
      {[0, GRASS.width].map((left) => (
        <img
          key={left}
          src={grass}
          alt=""
          {...GRASS}
          style={{ position: "absolute", bottom: 0, left }}
        />
      ))}
    </div>,
    {
      ...size,
      fonts: [{ name: "New Rocker", data: newRocker, style: "normal", weight: 400 }],
    },
  );

  // As a PNG it is over 1 MB, and some chat apps skip previews that large.
  const jpeg = await sharp(await image.arrayBuffer())
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();

  return new Uint8Array(jpeg);
}

type StoneProps = {
  stone: (typeof STONES)[number];
  left: number;
  coverUrl: string | null;
};

/** Stands low enough for its plinth to stay out of the picture, which leaves more room for the cover. */
function Stone({ stone, left, coverUrl }: StoneProps) {
  const recess = {
    position: "absolute",
    top: STONE_WIDTH * stone.y,
    left: STONE_WIDTH * stone.x,
    width: STONE_WIDTH * stone.w,
    height: STONE_WIDTH * stone.w * 1.5,
  } as const;

  return (
    <div style={{ position: "absolute", top: 304, left, display: "flex" }}>
      <img src={stone.picture} alt="" width={STONE_WIDTH} height={STONE_WIDTH * stone.height} />
      {coverUrl ? (
        <img src={coverUrl} alt="" style={{ ...recess, opacity: 0.93 }} />
      ) : (
        <div
          style={{
            ...recess,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#171d25",
            fontSize: 34,
          }}
        >
          R.I.P.
        </div>
      )}
    </div>
  );
}

/** Copies of the site's pictures at the size drawn here, because `ImageResponse` can't draw WebP files. */
async function readPicture(name: string) {
  const data = await readFile(join(process.cwd(), "assets/opengraph", name), "base64");
  const type = name.endsWith(".jpg") ? "image/jpeg" : "image/png";

  return `data:${type};base64,${data}`;
}
