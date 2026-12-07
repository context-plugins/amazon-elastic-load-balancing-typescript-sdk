import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpRequestMethodConditionConfig = {
  /**
   * The name of the request method. The maximum length is 40 characters. The allowed characters are
   * A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not
   * supported; therefore, the method name must be an exact match. If you specify multiple strings,
   * the condition is satisfied if one of the strings matches the HTTP request method. We recommend
   * that you route GET and HEAD requests in the same way, because the response to a HEAD request
   * may be cached.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpRequestMethodConditionConfigSchema: Schema<HttpRequestMethodConditionConfig> =
  s.object<HttpRequestMethodConditionConfig>(
    {
      values: s.optional(s.array(s.string())),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
