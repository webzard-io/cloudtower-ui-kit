import { describe, expect, it } from "vitest";

import { StatusColorMap, StatusTextColorMap } from "../progress.const";

describe("Progress status colors", () => {
  it("keeps fill tokens for the progress bar stroke", () => {
    expect(StatusColorMap).toEqual({
      success: "var(--fill-positive-base)",
      failed: "var(--fill-serious-base)",
      paused: "var(--fill-notice-base)",
      active: "var(--fill-outstanding-base)",
    });
  });

  it("uses text semantic tokens for status labels", () => {
    expect(StatusTextColorMap).toEqual({
      success: "var(--text-colorful-positive)",
      failed: "var(--text-colorful-serious)",
      paused: "var(--text-colorful-notice)",
      active: "var(--text-neutral-secondary)",
    });
  });
});
