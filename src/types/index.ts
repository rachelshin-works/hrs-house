import type { PortableTextBlock } from "@portabletext/types";

export interface ProjectImage {
  _key?: string;
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  layout?: "full" | "half";
  order?: number;
}

export interface ProjectDetailRow {
  _key?: string;
  label: string;
  value: string;
  link?: string;
}

export interface Category {
  _id: string;
  title: string;
  slug?: { current: string };
}

export interface ColorPack {
  _id: string;
  title: string;
  hColor: string;
  rColor: string;
  sColor: string;
  order?: number;
}

export interface Project {
  _id: string;
  tag: string;
  title: string;
  subtitle?: string;
  year: string;
  categories: Category[];
  order?: number;
  slug: { current: string };
  description?: PortableTextBlock[];
  details?: ProjectDetailRow[];
  url?: string;
  images?: ProjectImage[];
}

export interface SidebarLinkItem {
  label: string;
  url: string;
  previewImage?: ProjectImage;
}

export interface SiteSettings {
  sidebarText?: string;
  sidebarLinks?: SidebarLinkItem[];
  sidebarLink?: string;
  sidebarLinkLabel?: string;
}

export type SortField = "tag" | "title" | "year";
export type SortDirection = "asc" | "desc";

export function formatCategories(categories?: Category[]) {
  return categories?.map((c) => c.title).join(", ") ?? "";
}

export function projectHasCategory(project: Project, categoryId: string) {
  return project.categories?.some((c) => c._id === categoryId) ?? false;
}
