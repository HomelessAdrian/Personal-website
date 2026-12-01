import { useState } from "react";

const readColors = () => {
  const css = getComputedStyle(document.documentElement);
  const read = (name) => css.getPropertyValue(name).trim();

  return {
    foreground: read("--foreground"),
    muted: read("--muted"),
    surface: read("--surface"),
    accent: read("--accent"),
    accent2: read("--accent-2"),
  };
};

export const useThemeColors = () => useState(readColors)[0];
