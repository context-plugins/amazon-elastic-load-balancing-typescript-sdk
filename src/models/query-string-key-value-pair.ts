import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStringKeyValuePair = {
  /** The key. You can omit the key. */
  key?: string;
  /** The value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStringKeyValuePairSchema: Schema<QueryStringKeyValuePair> =
  s.object<QueryStringKeyValuePair>(
    {
      key: s.optional(s.string()),
      value: s.optional(s.string()),
      _keysMap: {
        key: "Key",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
