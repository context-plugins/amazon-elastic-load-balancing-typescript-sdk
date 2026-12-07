import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rewriteConfigSchema, type RewriteConfig } from "./rewrite-config.js";

export type UrlRewriteConfig = {
  /**
   * The URL rewrite transform to apply to the request. The transform consists of a regular
   * expression to match and a replacement string.
   */
  rewrites?: RewriteConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const urlRewriteConfigSchema: Schema<UrlRewriteConfig> = s.object<UrlRewriteConfig>(
  {
    rewrites: s.optional(s.array(s.lazy(() => rewriteConfigSchema))),
    _keysMap: {
      rewrites: "Rewrites",
    },
  },
  { additionalProperties: s.json() },
);
