import { defineField, defineType } from "sanity";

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
      name: "sidebarLink",
      title: "Sidebar Link",
      type: "url",
      description: "Optional link in the sidebar text (e.g. clock webcam)",
    }),
    defineField({
      name: "sidebarLinkLabel",
      title: "Sidebar Link Label",
      type: "string",
      description: 'Text for the link (e.g. "in here")',
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
