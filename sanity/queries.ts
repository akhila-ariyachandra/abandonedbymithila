import { defineQuery } from "next-sanity";

/** Lets the publish webhook refresh everything that uses the query below. */
export const GRAVEYARD_TAG = "graveyard";

export const GRAVEYARD_QUERY = defineQuery(`*[_id == "graveyard"][0]{
  photo{ ..., "blurDataUrl": asset->metadata.lqip },
  intro,
  nowPlaying{
    "title": game->title,
    "cover": game->cover,
    remark
  },
  "games": games[defined(@->_id)]->{
    _id,
    title,
    link,
    epitaph,
    cover,
    abandonedFor->{ _id, title }
  },
  "reserved": reserved[defined(game->_id)]{
    "_id": game->_id,
    "title": game->title,
    description
  }
}`);

/** When the graveyard, or any game in its list of abandoned games, was last changed. */
export const LAST_UPDATED_QUERY = defineQuery(`*[
  _id == "graveyard" ||
  (_type == "game" && _id in *[_id == "graveyard"][0].games[]._ref)
] | order(_updatedAt desc)[0]._updatedAt`);
