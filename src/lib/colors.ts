import type { ColorPack } from "@/types";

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
