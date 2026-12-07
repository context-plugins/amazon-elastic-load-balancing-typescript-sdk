import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of transform. host-header-rewrite - Rewrite the host header. url-rewrite - Rewrite the
 * request URL.
 */
export const TypeRuleTransform = {
  HostHeaderRewrite: "host-header-rewrite",
  UrlRewrite: "url-rewrite",
} as const;
export type TypeRuleTransform = (typeof TypeRuleTransform)[keyof typeof TypeRuleTransform] | (string & {});

export const typeRuleTransformSchema: EnumSchema<TypeRuleTransform> =
  s.enumOf<TypeRuleTransform>(TypeRuleTransform);
