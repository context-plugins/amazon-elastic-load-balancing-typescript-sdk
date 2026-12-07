import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cipher = {
  /** The name of the cipher. */
  name?: string;
  /** The priority of the cipher. */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cipherSchema: Schema<Cipher> = s.object<Cipher>(
  {
    name: s.optional(s.string()),
    priority: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
