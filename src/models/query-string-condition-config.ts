import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryStringKeyValuePairSchema,
  type QueryStringKeyValuePair,
} from "./query-string-key-value-pair.js";

export type QueryStringConditionConfig = {
  /**
   * The key/value pairs or values to find in the query string. The maximum length of each string is
   * 128 characters. The comparison is case insensitive. The following wildcard characters are
   * supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for
   * a literal '*' or '?' character in a query string, you must escape these characters in Values
   * using a '\' character. If you specify multiple key/value pairs or values, the condition is
   * satisfied if one of them is found in the query string.
   */
  values?: QueryStringKeyValuePair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStringConditionConfigSchema: Schema<QueryStringConditionConfig> =
  s.object<QueryStringConditionConfig>(
    {
      values: s.optional(s.array(s.lazy(() => queryStringKeyValuePairSchema))),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
