import { defineField, defineType } from "sanity";

export const colorPackType = defineType({
  name: "colorPack",
  title: "Color Pack",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'e.g. "Pack 1"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hColor",
      title: "H tag color",
      type: "string",
      description: "Color for h-tagged projects and hebin on the clock",
      validation: (Rule) =>
        Rule.required().regex(/^#?[0-9A-Fa-f]{6}$/, "Use a 6-digit hex color (e.g. #660000)"),
    }),
    defineField({
      name: "rColor",
      title: "R tag color",
      type: "string",
      description: "Color for r-tagged projects and rachel on the clock",
      validation: (Rule) =>
        Rule.required().regex(/^#?[0-9A-Fa-f]{6}$/, "Use a 6-digit hex color (e.g. #660000)"),
    }),
    defineField({
      name: "sColor",
      title: "S tag color",
      type: "string",
      description: "Color for s-tagged projects and shin on the clock",
      validation: (Rule) =>
        Rule.required().regex(/^#?[0-9A-Fa-f]{6}$/, "Use a 6-digit hex color (e.g. #660000)"),
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      hColor: "hColor",
      rColor: "rColor",
      sColor: "sColor",
    },
    prepare({ title, hColor, rColor, sColor }) {
      return {
        title,
        subtitle: `h ${hColor} · r ${rColor} · s ${sColor}`,
      };
    },
  },
});
