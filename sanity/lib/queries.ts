import { groq } from "next-sanity";

export const colorPacksQuery = groq`
  *[_type == "colorPack" && !(_id in path("drafts.**"))] | order(order asc, title asc) {
    _id,
    title,
    hColor,
    rColor,
    sColor,
    order
  }
`;

export const categoriesQuery = groq`
  *[_type == "category" && !(_id in path("drafts.**"))] | order(order asc, title asc) {
    _id,
    title,
    slug
  }
`;

export const projectsQuery = groq`
  *[_type == "project" && !(_id in path("drafts.**"))] | order(order asc, year desc) {
    _id,
    tag,
    title,
    subtitle,
    year,
    categories[]-> {
      _id,
      title,
      slug
    },
    order,
    slug,
    description,
    url,
    images[] {
      asset->,
      alt,
      layout
    }
  }
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    sidebarText,
    sidebarLink,
    sidebarLinkLabel
  }
`;
