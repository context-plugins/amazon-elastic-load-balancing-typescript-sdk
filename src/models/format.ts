import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the claim value. */
export const Format = {
  SingleString: "single-string",
  StringArray: "string-array",
  SpaceSeparatedValues: "space-separated-values",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
