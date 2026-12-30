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
    }),
    defineField({
      name: "intro",
      description: "Shown under the title. Leave empty to use the default line.",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "games",
      title: "Abandoned games",
      description: "Drag to reorder. The site shows them in this order.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "game" }] })],
      validation: (rule) => rule.unique(),
    }),
  ],
  preview: { prepare: () => ({ title: "Graveyard" }) },
});
