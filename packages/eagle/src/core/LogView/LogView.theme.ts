import { Color } from "@src/styles/token/color";
import { resolveColorValue } from "@src/styles/token/resolveColorValue";

export const getLogViewTheme = (element?: Element) => ({
  background: resolveColorValue(Color.fill.neutral.tooltip, element),
  foreground: resolveColorValue(Color.text.neutral.ontint, element),
  cursor: resolveColorValue(Color.text.neutral.ontint, element),
});

export const getLogViewSearchOptions = (element?: Element) => ({
  caseSensitive: false,
  decorations: {
    activeMatchColorOverviewRuler: resolveColorValue(
      Color.chart.yellow["yellow-5"],
      element,
    ),
    matchOverviewRuler: resolveColorValue(
      Color.chart.yellow["yellow-3"],
      element,
    ),
    activeMatchBackground: resolveColorValue(
      Color.chart.yellow["yellow-5"],
      element,
    ),
    matchBackground: resolveColorValue(Color.chart.yellow["yellow-1"], element),
  },
});
