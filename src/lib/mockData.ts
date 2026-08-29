import type { Category, ColorPack, Project, SiteSettings } from "@/types";

export const mockColorPacks: ColorPack[] = [
  { _id: "pack-1", title: "Pack 1", hColor: "E5D200", rColor: "8C8C8C", sColor: "660000", order: 0 },
  { _id: "pack-2", title: "Pack 2", hColor: "07D700", rColor: "321D00", sColor: "FF6A00", order: 1 },
  { _id: "pack-3", title: "Pack 3", hColor: "FFA6F0", rColor: "757575", sColor: "001AFF", order: 2 },
  { _id: "pack-4", title: "Pack 4", hColor: "FF00EA", rColor: "37FF00", sColor: "803500", order: 3 },
  { _id: "pack-5", title: "Pack 5", hColor: "FF8183", rColor: "4B0001", sColor: "FF0004", order: 4 },
];

export const mockCategories: Category[] = [
  { _id: "cat-web", title: "web" },
  { _id: "cat-research", title: "research" },
  { _id: "cat-editorial-design", title: "editorial design" },
  { _id: "cat-installation", title: "installation" },
  { _id: "cat-creative-direction", title: "creative direction" },
  { _id: "cat-acknowledgement", title: "acknowledgement" },
  { _id: "cat-exhibition-design", title: "exhibition design" },
];

function cat(id: string): Category {
  const found = mockCategories.find((c) => c._id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}

export const mockProjects: Project[] = [
  {
    _id: "mock-perspective",
    tag: "h",
    title: "perspective",
    year: "2026",
    categories: [cat("cat-exhibition-design")],
    slug: { current: "perspective" },
    order: 0,
    details: [
      { label: "client", value: "Example Client" },
      { label: "duration", value: "2026" },
      {
        label: "url",
        value: "example.com/perspective",
        link: "https://example.com/perspective",
      },
    ],
  },
  {
    _id: "mock-1",
    tag: "s",
    title: "undocumented seatings",
    year: "2026",
    categories: [cat("cat-web"), cat("cat-research")],
    slug: { current: "undocumented-seatings" },
    order: 1,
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
    tag: "h",
    title: "'gmtc sessions' by jenny wu",
    subtitle: "gmtc-golden monkey trading company",
    year: "2025-",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "gmtc-sessions" },
    order: 1,
  },
  {
    _id: "mock-3",
    tag: "s",
    title: "centrifugal island",
    year: "2025",
    categories: [cat("cat-web")],
    slug: { current: "centrifugal-island" },
    order: 2,
  },
  {
    _id: "mock-4",
    tag: "h",
    title: "pixel intaglio",
    year: "2025",
    categories: [cat("cat-web"), cat("cat-installation")],
    slug: { current: "pixel-intaglio" },
    order: 3,
  },
  {
    _id: "mock-5",
    tag: "r",
    title: "sounds of 10",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-installation")],
    slug: { current: "sounds-of-10" },
    order: 4,
  },
  {
    _id: "mock-6",
    tag: "h",
    title: "site curation",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "site-curation" },
    order: 5,
  },
  {
    _id: "mock-7",
    tag: "s",
    title: "audible",
    year: "2024",
    categories: [cat("cat-web"), cat("cat-editorial-design")],
    slug: { current: "audible" },
    order: 6,
  },
  {
    _id: "mock-8",
    tag: "h",
    title: "monkey tail bag",
    year: "2024",
    categories: [cat("cat-creative-direction")],
    slug: { current: "monkey-tail-bag" },
    order: 7,
  },
  {
    _id: "mock-9",
    tag: "r",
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
    "this clock synchronizes with the real clock, and it's been surveilled like a coffee pot which was the inspiration of the webcam. you can check its existence in here.",
  sidebarLinks: [
    {
      label: "coffee pot",
      url: "https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot",
    },
    {
      label: "in here",
      url: "https://example.com/clock",
    },
  ],
};
