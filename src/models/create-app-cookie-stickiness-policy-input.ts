import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAppCookieStickinessPolicyInput = {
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

export const createAppCookieStickinessPolicyInputSchema: Schema<CreateAppCookieStickinessPolicyInput> =
  s.object<CreateAppCookieStickinessPolicyInput>(
    {
      loadBalancerName: s.string(),
      policyName: s.string(),
      cookieName: s.string(),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
        cookieName: "CookieName",
      },
    },
    { additionalProperties: s.json() },
  );
