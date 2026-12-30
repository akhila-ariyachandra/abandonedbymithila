import { defineField, defineType } from "sanity";

export const game = defineType({
  name: "game",
  title: "Game",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "link",
      description: "The game's website or store page. Its title links here.",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https", "http"] }),
    }),
    defineField({
      name: "cover",
      title: "Cover art",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "epitaph",
      description: "A few last words for the game.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(200).warning("Keep it short enough to read at a glance."),
    }),
    defineField({
      name: "abandonedFor",
      title: "Abandoned for",
      description:
        "Optional. The game he left this one for. It only gets its own entry once it is added to the graveyard.",
      type: "reference",
      to: [{ type: "game" }],
      options: {
        filter: ({ document }) => ({
          filter: "!(_id in [$id, 'drafts.' + $id])",
          params: { id: document._id.replace(/^drafts\./, "") },
        }),
      },
    }),
  ],
  orderings: [{ title: "Title", name: "title", by: [{ field: "title", direction: "asc" }] }],
  preview: {
    select: { title: "title", abandonedFor: "abandonedFor.title", media: "cover" },
    prepare: ({ title, abandonedFor, media }: Record<string, unknown>) => ({
      title: typeof title === "string" ? title : "Untitled",
      subtitle: typeof abandonedFor === "string" ? `Abandoned for ${abandonedFor}` : undefined,
      media: media as undefined,
    }),
  },
});
