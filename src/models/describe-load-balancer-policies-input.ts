import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoadBalancerPoliciesInput = {
  /** The name of the load balancer. */
  loadBalancerName?: string;
  /** The names of the policies. */
  policyNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerPoliciesInputSchema: Schema<DescribeLoadBalancerPoliciesInput> =
  s.object<DescribeLoadBalancerPoliciesInput>(
    {
      loadBalancerName: s.optional(s.string()),
      policyNames: s.optional(s.array(s.string())),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
