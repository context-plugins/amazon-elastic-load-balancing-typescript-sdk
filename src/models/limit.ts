import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Limit = {
  /** The name of the limit. */
  name?: string;
  /** The maximum value of the limit. */
  max?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitSchema: Schema<Limit> = s.object<Limit>(
  {
    name: s.optional(s.string()),
    max: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
