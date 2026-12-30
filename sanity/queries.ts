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
