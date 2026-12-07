import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PathPatternConditionConfig = {
  /**
   * The path patterns to compare against the request URL. The maximum length of each string is 128
   * characters. The comparison is case sensitive. The following wildcard characters are supported:
   * * (matches 0 or more characters) and ? (matches exactly 1 character). If you specify multiple
   * strings, the condition is satisfied if one of them matches the request URL. The path pattern is
   * compared only to the path of the URL, not to its query string. To compare against the query
   * string, use a query string condition.
   */
  values?: string[];
  /**
   * The regular expressions to compare against the request URL. The maximum length of each string
   * is 128 characters.
   */
  regexValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pathPatternConditionConfigSchema: Schema<PathPatternConditionConfig> =
  s.object<PathPatternConditionConfig>(
    {
      values: s.optional(s.array(s.string())),
      regexValues: s.optional(s.array(s.string())),
      _keysMap: {
        values: "Values",
        regexValues: "RegexValues",
      },
    },
    { additionalProperties: s.json() },
  );
