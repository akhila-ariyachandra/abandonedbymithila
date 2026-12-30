import { defineQuery } from "next-sanity";

export const GRAVEYARD_QUERY = defineQuery(`*[_id == "graveyard"][0]{
  photo,
  intro,
  nowPlaying{
    "title": game->title,
    "cover": select(defined(thumbnail.asset) => thumbnail, game->cover),
    remark
  },
  "games": games[defined(@->_id)]->{
    _id,
    title,
    link,
    epitaph,
    cover,
    abandonedFor->{ _id, title, cover }
  },
  "reserved": reserved[defined(game->_id)]{
    "_id": game->_id,
    "title": game->title,
    "cover": game->cover,
    description
  }
}`);
