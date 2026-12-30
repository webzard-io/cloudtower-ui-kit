import { Color } from "@src/styles/token/color";
export const COLOR_MAP = {
  primary: Color.text.colorful.outstanding,
  info: Color.text.colorful.outstanding,
  success: Color.text.colorful.positive,
  // No equivalent theme token.
  warning: "var(--text-colorful-notice)",
  danger: Color.text.colorful.serious,
  error: Color.text.colorful.serious,
  normal: Color.text.neutral.tertiary,
} as const;
