import type { SidebarLinkItem, SiteSettings } from "@/types";
import { urlFor } from "../../sanity/lib/image";

export const COFFEE_POT_FALLBACK_IMAGE = "/images/trojan-room-coffee-pot.png";

const FALLBACK_PREVIEW_IMAGES: Record<string, string> = {
  "coffee pot": COFFEE_POT_FALLBACK_IMAGE,
};

export interface ResolvedSidebarLink {
  label: string;
  url: string;
  previewImageUrl?: string;
}

function previewUrlForLabel(label: string, previewImage?: SidebarLinkItem["previewImage"]) {
  if (previewImage?.asset?._ref) {
    return urlFor(previewImage).width(480).url();
  }

  return FALLBACK_PREVIEW_IMAGES[label.toLowerCase()];
}

export function resolveSidebarLinks(
  settings?: SiteSettings | null,
): ResolvedSidebarLink[] {
  if (settings?.sidebarLinks?.length) {
    return settings.sidebarLinks.map((link) => ({
      label: link.label,
      url: link.url,
      previewImageUrl: previewUrlForLabel(link.label, link.previewImage),
    }));
  }

  const links: ResolvedSidebarLink[] = [
    {
      label: "coffee pot",
      url: "https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot",
      previewImageUrl: COFFEE_POT_FALLBACK_IMAGE,
    },
  ];

  if (settings?.sidebarLink && settings?.sidebarLinkLabel) {
    links.push({
      label: settings.sidebarLinkLabel,
      url: settings.sidebarLink,
    });
  }

  return links;
}

export function sortLinksForInsertion(links: ResolvedSidebarLink[]) {
  return [...links].sort((a, b) => b.label.length - a.label.length);
}
