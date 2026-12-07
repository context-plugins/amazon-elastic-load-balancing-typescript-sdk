import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetLoadBalancerPoliciesOfListenerInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The external port of the load balancer. */
  loadBalancerPort: number;
  /**
   * The names of the policies. This list must include all policies to be enabled. If you omit a
   * policy that is currently enabled, it is disabled. If the list is empty, all current policies
   * are disabled.
   */
  policyNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setLoadBalancerPoliciesOfListenerInputSchema: Schema<SetLoadBalancerPoliciesOfListenerInput> =
  s.object<SetLoadBalancerPoliciesOfListenerInput>(
    {
      loadBalancerName: s.string(),
      loadBalancerPort: s.int(),
      policyNames: s.array(s.string()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        loadBalancerPort: "LoadBalancerPort",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
