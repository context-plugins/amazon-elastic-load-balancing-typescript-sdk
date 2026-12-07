import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoadBalancerPolicyInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The name of the policy. */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLoadBalancerPolicyInputSchema: Schema<DeleteLoadBalancerPolicyInput> =
  s.object<DeleteLoadBalancerPolicyInput>(
    {
      loadBalancerName: s.string(),
      policyName: s.string(),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
