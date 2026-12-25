import { Color } from "@src/styles/token/color";

/** Fill colors for the progress bar stroke. */
export const StatusColorMap = {
  success: Color.fill.positive.base,
  failed: Color.fill.serious.base,
  paused: Color.fill.notice.base,
  active: Color.fill.outstanding.base,
};

/**
 * Status labels are text on neutral surfaces, so they must use the text
 * semantic tokens instead of the fill tokens above. The light values match
 * the fill tokens, while the dark values stay readable.
 */
export const StatusTextColorMap = {
  success: Color.text.colorful.positive,
  failed: Color.text.colorful.serious,
  paused: Color.text.colorful.notice,
  active: Color.text.neutral.secondary,
};
