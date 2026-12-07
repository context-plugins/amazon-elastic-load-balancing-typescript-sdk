import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostHeaderConditionConfigSchema,
  type HostHeaderConditionConfig,
} from "./host-header-condition-config.js";
import {
  httpHeaderConditionConfigSchema,
  type HttpHeaderConditionConfig,
} from "./http-header-condition-config.js";
import {
  httpRequestMethodConditionConfigSchema,
  type HttpRequestMethodConditionConfig,
} from "./http-request-method-condition-config.js";
import {
  pathPatternConditionConfigSchema,
  type PathPatternConditionConfig,
} from "./path-pattern-condition-config.js";
import {
  queryStringConditionConfigSchema,
  type QueryStringConditionConfig,
} from "./query-string-condition-config.js";
import { sourceIpConditionConfigSchema, type SourceIpConditionConfig } from "./source-ip-condition-config.js";

export type RuleCondition = {
  /**
   * The name of the field. The possible values are: http-header – [ALB] Matches on an HTTP header
   * field. http-request-method – [ALB] Matches on the HTTP request method. host-header – [ALB]
   * Matches on the host header. path-pattern – [ALB] Matches on the URL path of the request.
   * query-string – [ALB] Matches on a query string parameter. source-ip – [ALB, NLB] Matches on the
   * source IP address. For ALB, use SourceIpConfig with Values to specify CIDR ranges. For NLB, use
   * SourceIpConfig with IpAddressType to match the IP address type (ipv4 or ipv6).
   */
  field?: string;
  /**
   * The condition value. Specify only when Field is host-header or path-pattern. Alternatively, to
   * specify multiple host names or multiple path patterns, use HostHeaderConfig or
   * PathPatternConfig. If Field is host-header and you are not using HostHeaderConfig, you can
   * specify a single host name (for example, my.example.com) in Values. A host name is case
   * insensitive, can be up to 128 characters in length, and can contain any of the following
   * characters. A-Z, a-z, 0-9 - . * (matches 0 or more characters) ? (matches exactly 1 character)
   * If Field is path-pattern and you are not using PathPatternConfi
   */
  values?: string[];
  hostHeaderConfig?: HostHeaderConditionConfig;
  pathPatternConfig?: PathPatternConditionConfig;
  httpHeaderConfig?: HttpHeaderConditionConfig;
  queryStringConfig?: QueryStringConditionConfig;
  httpRequestMethodConfig?: HttpRequestMethodConditionConfig;
  sourceIpConfig?: SourceIpConditionConfig;
  /**
   * The regular expressions to match against the condition field. The maximum length of each string
   * is 128 characters. Specify only when Field is http-header, host-header, or path-pattern.
   */
  regexValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleConditionSchema: Schema<RuleCondition> = s.object<RuleCondition>(
  {
    field: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    hostHeaderConfig: s.optional(s.lazy(() => hostHeaderConditionConfigSchema)),
    pathPatternConfig: s.optional(s.lazy(() => pathPatternConditionConfigSchema)),
    httpHeaderConfig: s.optional(s.lazy(() => httpHeaderConditionConfigSchema)),
    queryStringConfig: s.optional(s.lazy(() => queryStringConditionConfigSchema)),
    httpRequestMethodConfig: s.optional(s.lazy(() => httpRequestMethodConditionConfigSchema)),
    sourceIpConfig: s.optional(s.lazy(() => sourceIpConditionConfigSchema)),
    regexValues: s.optional(s.array(s.string())),
    _keysMap: {
      field: "Field",
      values: "Values",
      hostHeaderConfig: "HostHeaderConfig",
      pathPatternConfig: "PathPatternConfig",
      httpHeaderConfig: "HttpHeaderConfig",
      queryStringConfig: "QueryStringConfig",
      httpRequestMethodConfig: "HttpRequestMethodConfig",
      sourceIpConfig: "SourceIpConfig",
      regexValues: "RegexValues",
    },
  },
  { additionalProperties: s.json() },
);
