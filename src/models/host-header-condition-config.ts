import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HostHeaderConditionConfig = {
  /**
   * The host names. The maximum length of each string is 128 characters. The comparison is case
   * insensitive. The following wildcard characters are supported: * (matches 0 or more characters)
   * and ? (matches exactly 1 character). You must include at least one "." character. You can
   * include only alphabetical characters after the final "." character. If you specify multiple
   * strings, the condition is satisfied if one of the strings matches the host name.
   */
  values?: string[];
  /**
   * The regular expressions to compare against the host header. The maximum length of each string
   * is 128 characters.
   */
  regexValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostHeaderConditionConfigSchema: Schema<HostHeaderConditionConfig> =
  s.object<HostHeaderConditionConfig>(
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
