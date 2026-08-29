import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "sidebarText",
      title: "Sidebar Text",
      type: "text",
      rows: 4,
      description: "Text displayed below the logo in the sidebar",
    }),
    defineField({
      name: "sidebarLinks",
      title: "Sidebar Links",
      type: "array",
      description:
        'Words in the sidebar text to link. Match the label exactly (e.g. "coffee pot", "in here"). Upload a hover preview image to show on mouseover.',
      of: [
        defineArrayMember({
          type: "object",
          name: "sidebarLink",
          fields: [
            defineField({
              name: "label",
              title: "Link Label",
              type: "string",
              description: 'Exact text to link in the sidebar copy',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "previewImage",
              title: "Hover Preview Image",
              type: "image",
              description: "Image shown next to the cursor when hovering the link",
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "url",
              media: "previewImage",
            },
          },
        }),
      ],
    }),
    defineField({
      name: "sidebarLink",
      title: "Sidebar Link (legacy)",
      type: "url",
      description: "Deprecated — use Sidebar Links instead",
      hidden: true,
    }),
    defineField({
      name: "sidebarLinkLabel",
      title: "Sidebar Link Label (legacy)",
      type: "string",
      description: "Deprecated — use Sidebar Links instead",
      hidden: true,
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
