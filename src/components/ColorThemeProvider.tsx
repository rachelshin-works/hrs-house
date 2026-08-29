"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ColorPack } from "@/types";
import { pickRandomColorPack } from "@/lib/colors";

interface ColorThemeContextValue {
  pack: ColorPack | null;
  ready: boolean;
}

const ColorThemeContext = createContext<ColorThemeContextValue>({
  pack: null,
  ready: false,
});

export function useColorTheme() {
  return useContext(ColorThemeContext);
}

interface Props {
  colorPacks: ColorPack[];
  children: React.ReactNode;
}

export function ColorThemeProvider({ colorPacks, children }: Props) {
  const [pack, setPack] = useState<ColorPack | null>(null);

  useEffect(() => {
    setPack(pickRandomColorPack(colorPacks));
  }, [colorPacks]);

  const value = useMemo(
    () => ({
      pack,
      ready: pack !== null || colorPacks.length === 0,
    }),
    [pack, colorPacks.length],
  );

  return (
    <ColorThemeContext.Provider value={value}>
      {children}
    </ColorThemeContext.Provider>
  );
}
