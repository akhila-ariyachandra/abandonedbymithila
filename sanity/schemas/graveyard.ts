import { defineArrayMember, defineField, defineType } from "sanity";

export const graveyard = defineType({
  name: "graveyard",
  title: "Graveyard",
  type: "document",
  fields: [
    defineField({
      name: "photo",
      title: "Photo of Mithila",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required().assetRequired(),
      fields: [
        defineField({
          name: "alt",
          title: "Alternative text",
          description: "Describes the photo for people who can't see it.",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "intro",
      description: "Shown under the title. Leave empty to use the default line.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "nowPlaying",
      title: "Now playing",
      description: "The card next to him at the top. It shows the game's cover art.",
      type: "object",
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: "game",
          type: "reference",
          to: [{ type: "game" }],
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "remark",
          description:
            "The small line under the title. Leave empty for “but probably not for long”.",
          type: "string",
          validation: (rule) => rule.max(60).warning("Keep it short enough for one line."),
        }),
      ],
    }),
    defineField({
      name: "games",
      title: "Abandoned games",
      description: "Drag to reorder. The site shows them in this order.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "game" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "reserved",
      title: "Reserved plots",
      description:
        "Blank stones for games he hasn't abandoned yet. Games picked under “Abandoned for” get a plot by themselves, and a plot disappears once its game is added to the abandoned games.",
      type: "array",
      of: [
        defineArrayMember({
          name: "reservedPlot",
          title: "Reserved plot",
          type: "object",
          fields: [
            defineField({
              name: "game",
              type: "reference",
              to: [{ type: "game" }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              description:
                "What the stone says under the title. Leave empty to name the games he left for this one, if there are any.",
              type: "text",
              rows: 3,
              validation: (rule) =>
                rule.max(200).warning("Keep it short enough to read at a glance."),
            }),
          ],
          preview: {
            select: { title: "game.title", subtitle: "description", media: "game.cover" },
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Graveyard" }) },
});
