import { expectTypeOf, it } from "vitest";

import type { KitSelectProps } from "../select.type";

it("accepts a string or a string array as the Select default value", () => {
  expectTypeOf<KitSelectProps["defaultValue"]>().toEqualTypeOf<
    string | string[] | undefined
  >();
});
