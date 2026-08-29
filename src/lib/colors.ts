import type { ColorPack } from "@/types";

const TAG_SORT_ORDER = ["*", "s", "h", "r"];

export function compareTags(a: string, b: string): number {
  const rankA = TAG_SORT_ORDER.indexOf(a);
  const rankB = TAG_SORT_ORDER.indexOf(b);

  return (
    (rankA === -1 ? TAG_SORT_ORDER.length : rankA) -
    (rankB === -1 ? TAG_SORT_ORDER.length : rankB)
  );
}

export function normalizeHex(color: string): string {
  const value = color.trim().replace(/^#/, "");
  return `#${value.toUpperCase()}`;
}

export function getColorForTag(
  tag: string,
  pack: ColorPack | null,
): string | undefined {
  if (!pack) return undefined;

  switch (tag) {
    case "h":
      return normalizeHex(pack.hColor);
    case "r":
      return normalizeHex(pack.rColor);
    case "s":
      return normalizeHex(pack.sColor);
    default:
      return undefined;
  }
}

export function pickRandomColorPack(packs: ColorPack[]): ColorPack | null {
  if (!packs.length) return null;
  const index = Math.floor(Math.random() * packs.length);
  return packs[index] ?? null;
}
