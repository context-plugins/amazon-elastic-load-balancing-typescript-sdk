import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateAppCookieStickinessPolicyRequest = {
  /** @default "CreateAppCookieStickinessPolicy" */
  action?: "CreateAppCookieStickinessPolicy";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /**
   * The name of the policy being created. Policy names must consist of alphanumeric characters and
   * dashes (-). This name must be unique within the set of policies for this load balancer.
   */
  policyName: string;
  /** The name of the application cookie used for stickiness. */
  cookieName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateAppCookieStickinessPolicyRequestSchema: Schema<ActionCreateAppCookieStickinessPolicyRequest> =
  s.object<ActionCreateAppCookieStickinessPolicyRequest>(
    {
      action: s.defaulted(s.literal("CreateAppCookieStickinessPolicy"), "CreateAppCookieStickinessPolicy"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      policyName: s.string(),
      cookieName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
        cookieName: "CookieName",
      },
    },
    { additionalProperties: s.json() },
  );
