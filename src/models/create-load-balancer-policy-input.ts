import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyAttributeSchema, type PolicyAttribute } from "./policy-attribute.js";

export type CreateLoadBalancerPolicyInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /**
   * The name of the load balancer policy to be created. This name must be unique within the set of
   * policies for this load balancer.
   */
  policyName: string;
  /**
   * The name of the base policy type. To get the list of policy types, use
   * DescribeLoadBalancerPolicyTypes.
   */
  policyTypeName: string;
  /** The policy attributes. */
  policyAttributes?: PolicyAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoadBalancerPolicyInputSchema: Schema<CreateLoadBalancerPolicyInput> =
  s.object<CreateLoadBalancerPolicyInput>(
    {
      loadBalancerName: s.string(),
      policyName: s.string(),
      policyTypeName: s.string(),
      policyAttributes: s.optional(s.array(s.lazy(() => policyAttributeSchema))),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
        policyTypeName: "PolicyTypeName",
        policyAttributes: "PolicyAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
