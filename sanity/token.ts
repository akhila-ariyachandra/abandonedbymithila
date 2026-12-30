/** Server only: never give it a `NEXT_PUBLIC_` name. Only draft previews need this. Published content is public, so the site works without it. */
export const readToken = process.env.SANITY_API_READ_TOKEN;
