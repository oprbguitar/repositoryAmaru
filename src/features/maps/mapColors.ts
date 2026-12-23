import { TRAIT_TOKENS } from "./llmModel";

function token(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

/** Concrete colors for the legend and canvas, read from the design tokens. */
export function modeColors() {
  return {
    accent: token("--accent") || "#20c8d4",
    open: token("--accent-2") || "#2ed489",
    mixed: token("--info") || "#5aa9ff",
    closed: token("--warn") || "#e8b04a",
    unknown: token("--text-subtle") || "#7d8fa3",
    halo: token("--bg-deep") || "#05121f",
    traits: Object.fromEntries(
      Object.entries(TRAIT_TOKENS).map(([key, name]) => [key, token(name)]),
    ) as Record<keyof typeof TRAIT_TOKENS, string>,
  };
}
