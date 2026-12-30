import { defineQuery } from "next-sanity";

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
