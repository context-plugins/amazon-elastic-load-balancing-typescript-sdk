import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateLbCookieStickinessPolicyRequest = {
  /** @default "CreateLBCookieStickinessPolicy" */
  action?: "CreateLBCookieStickinessPolicy";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /**
   * The name of the policy being created. Policy names must consist of alphanumeric characters and
   * dashes (-). This name must be unique within the set of policies for this load balancer.
   */
  policyName: string;
  /**
   * The time period, in seconds, after which the cookie should be considered stale. If you do not
   * specify this parameter, the default value is 0, which indicates that the sticky session should
   * last for the duration of the browser session.
   */
  cookieExpirationPeriod?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLbCookieStickinessPolicyRequestSchema: Schema<ActionCreateLbCookieStickinessPolicyRequest> =
  s.object<ActionCreateLbCookieStickinessPolicyRequest>(
    {
      action: s.defaulted(s.literal("CreateLBCookieStickinessPolicy"), "CreateLBCookieStickinessPolicy"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      policyName: s.string(),
      cookieExpirationPeriod: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
        cookieExpirationPeriod: "CookieExpirationPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
