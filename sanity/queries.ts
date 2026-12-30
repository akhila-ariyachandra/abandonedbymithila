import { defineQuery } from "next-sanity";

export const GRAVEYARD_QUERY = defineQuery(`*[_id == "graveyard"][0]{
  photo,
  intro,
  "games": games[defined(@->_id)]->{
    _id,
    title,
    link,
    epitaph,
    cover,
    abandonedFor->{ _id, title }
  }
}`);
