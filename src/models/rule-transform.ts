import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostHeaderRewriteConfigSchema, type HostHeaderRewriteConfig } from "./host-header-rewrite-config.js";
import { typeRuleTransformSchema, type TypeRuleTransform } from "./type-rule-transform.js";
import { urlRewriteConfigSchema, type UrlRewriteConfig } from "./url-rewrite-config.js";

export type RuleTransform = {
  /**
   * The type of transform. host-header-rewrite - Rewrite the host header. url-rewrite - Rewrite the
   * request URL.
   */
  type: TypeRuleTransform;
  hostHeaderRewriteConfig?: HostHeaderRewriteConfig;
  urlRewriteConfig?: UrlRewriteConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleTransformSchema: Schema<RuleTransform> = s.object<RuleTransform>(
  {
    type: typeRuleTransformSchema,
    hostHeaderRewriteConfig: s.optional(s.lazy(() => hostHeaderRewriteConfigSchema)),
    urlRewriteConfig: s.optional(s.lazy(() => urlRewriteConfigSchema)),
    _keysMap: {
      type: "Type",
      hostHeaderRewriteConfig: "HostHeaderRewriteConfig",
      urlRewriteConfig: "UrlRewriteConfig",
    },
  },
  { additionalProperties: s.json() },
);
