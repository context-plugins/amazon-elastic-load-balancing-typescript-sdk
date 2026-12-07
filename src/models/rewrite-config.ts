import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RewriteConfig = {
  /**
   * The regular expression to match in the input string. The maximum length of the string is 1,024
   * characters.
   */
  regex: string;
  /**
   * The replacement string to use when rewriting the matched input. The maximum length of the
   * string is 1,024 characters. You can specify capture groups in the regular expression (for
   * example, $1 and $2).
   */
  replace: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rewriteConfigSchema: Schema<RewriteConfig> = s.object<RewriteConfig>(
  {
    regex: s.string(),
    replace: s.string(),
    _keysMap: {
      regex: "Regex",
      replace: "Replace",
    },
  },
  { additionalProperties: s.json() },
);
