import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLbCookieStickinessPolicyInput = {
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

export const createLbCookieStickinessPolicyInputSchema: Schema<CreateLbCookieStickinessPolicyInput> =
  s.object<CreateLbCookieStickinessPolicyInput>(
    {
      loadBalancerName: s.string(),
      policyName: s.string(),
      cookieExpirationPeriod: s.optional(s.int()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
        cookieExpirationPeriod: "CookieExpirationPeriod",
      },
    },
    { additionalProperties: s.json() },
  );
