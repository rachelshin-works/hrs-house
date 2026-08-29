import { defineArrayMember, defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "tag",
      title: "Tag",
      type: "string",
      description: "Single character identifier (e.g. h, r, s, *)",
      validation: (Rule) => Rule.required().max(3),
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description: "Optional text after the title (shown after |)",
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "string",
      description: 'e.g. "2026", "2025-", "1999-"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "category" }],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Display order in the index (lower = first)",
      initialValue: 0,
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  {
                    name: "href",
                    type: "url",
                    title: "URL",
                  },
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "details",
      title: "Project Details",
      type: "array",
      description:
        'Metadata shown aligned with the year and categories columns (e.g. client, duration, url). Drag to reorder.',
      of: [
        defineArrayMember({
          type: "object",
          name: "projectDetail",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              description: 'Header text (e.g. "client", "duration", "url")',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "value",
              title: "Content",
              type: "text",
              rows: 2,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "link",
              title: "Link URL",
              type: "url",
              description: "Optional — turns the content into a clickable link",
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        }),
      ],
    }),
    defineField({
      name: "url",
      title: "Project URL (legacy)",
      type: "url",
      description: "Deprecated — add a url row in Project Details instead",
      hidden: true,
    }),
    defineField({
      name: "images",
      title: "Images",
      type: "array",
      description: "Drag images to reorder. Order is preserved on the site.",
      options: {
        layout: "grid",
      },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
            }),
            defineField({
              name: "layout",
              title: "Layout",
              type: "string",
              options: {
                list: [
                  { title: "Full width", value: "full" },
                  { title: "Half width", value: "half" },
                ],
                layout: "radio",
              },
              initialValue: "full",
            }),
            defineField({
              name: "order",
              title: "Order",
              type: "number",
              description: "Optional manual sort. Leave at 0 to use drag order.",
              initialValue: 0,
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Year",
      name: "yearDesc",
      by: [{ field: "year", direction: "desc" }],
    },
    {
      title: "Title",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      tag: "tag",
      year: "year",
      media: "images.0",
    },
    prepare({ title, tag, year, media }) {
      return {
        title: `${tag} — ${title}`,
        subtitle: year,
        media,
      };
    },
  },
});
