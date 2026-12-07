import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rewriteConfigSchema, type RewriteConfig } from "./rewrite-config.js";

export type HostHeaderRewriteConfig = {
  /**
   * The host header rewrite transform. Each transform consists of a regular expression to match and
   * a replacement string.
   */
  rewrites?: RewriteConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostHeaderRewriteConfigSchema: Schema<HostHeaderRewriteConfig> =
  s.object<HostHeaderRewriteConfig>(
    {
      rewrites: s.optional(s.array(s.lazy(() => rewriteConfigSchema))),
      _keysMap: {
        rewrites: "Rewrites",
      },
    },
    { additionalProperties: s.json() },
  );
