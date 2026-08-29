import type { Category, ColorPack, Project, SiteSettings } from "@/types";

export const mockColorPacks: ColorPack[] = [
  { _id: "pack-1", title: "Pack 1", hColor: "660000", rColor: "E5D200", sColor: "8C8C8C", order: 0 },
  { _id: "pack-2", title: "Pack 2", hColor: "FF6A00", rColor: "07D700", sColor: "321D00", order: 1 },
  { _id: "pack-3", title: "Pack 3", hColor: "001AFF", rColor: "FFA6F0", sColor: "757575", order: 2 },
  { _id: "pack-4", title: "Pack 4", hColor: "803500", rColor: "FF00EA", sColor: "37FF00", order: 3 },
  { _id: "pack-5", title: "Pack 5", hColor: "FF0004", rColor: "FF8183", sColor: "4B0001", order: 4 },
];

export const mockCategories: Category[] = [
  { _id: "cat-web", title: "web" },
  { _id: "cat-research", title: "research" },
  { _id: "cat-editorial-design", title: "editorial design" },
  { _id: "cat-installation", title: "installation" },
  { _id: "cat-creative-direction", title: "creative direction" },
  { _id: "cat-acknowledgement", title: "acknowledgement" },
];

function cat(id: string): Category {
  const found = mockCategories.find((c) => c._id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}

export const mockProjects: Project[] = [
  {
    _id: "mock-1",
    tag: "h",
    title: "undocumented seatings",
    year: "2026",
    categories: [cat("cat-web"), cat("cat-research")],
    slug: { current: "undocumented-seatings" },
    order: 0,
    description: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Undocumented Seatings is a research project that maps informal seating arrangements across New York City. The project documents how people create temporary resting places in public space — from stoop steps to improvised benches — revealing patterns of use that official urban planning often overlooks.",
            marks: [],
          },
        ],
      },
    ],
    url: "https://undocumentedseatings.url",
  },
  {
    _id: "mock-2",
    tag: "r",
    title: "'gmtc sessions' by jenny wu",
    subtitle: "gmtc-golden monkey trading company",
    year: "2025-",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "gmtc-sessions" },
    order: 1,
  },
  {
    _id: "mock-3",
    tag: "h",
    title: "centrifugal island",
    year: "2025",
    categories: [cat("cat-web")],
    slug: { current: "centrifugal-island" },
    order: 2,
  },
  {
    _id: "mock-4",
    tag: "r",
    title: "pixel intaglio",
    year: "2025",
    categories: [cat("cat-web"), cat("cat-installation")],
    slug: { current: "pixel-intaglio" },
    order: 3,
  },
  {
    _id: "mock-5",
    tag: "s",
    title: "sounds of 10",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-installation")],
    slug: { current: "sounds-of-10" },
    order: 4,
  },
  {
    _id: "mock-6",
    tag: "r",
    title: "site curation",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "site-curation" },
    order: 5,
  },
  {
    _id: "mock-7",
    tag: "h",
    title: "audible",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "audible" },
    order: 6,
  },
  {
    _id: "mock-8",
    tag: "r",
    title: "monkey tail bag",
    year: "2024",
    categories: [cat("cat-creative-direction")],
    slug: { current: "monkey-tail-bag" },
    order: 7,
  },
  {
    _id: "mock-9",
    tag: "s",
    title: "posters",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "posters" },
    order: 8,
  },
  {
    _id: "mock-10",
    tag: "*",
    title: "about",
    year: "1999-",
    categories: [cat("cat-acknowledgement")],
    slug: { current: "about" },
    order: 9,
  },
];

export const mockSiteSettings: SiteSettings = {
  sidebarText:
    "this clock runs based on the real clock, and it's been surveilled like a coffee pot which was the inspiration of the webcam. you can check its existence in here.",
  sidebarLinkLabel: "in here",
};
