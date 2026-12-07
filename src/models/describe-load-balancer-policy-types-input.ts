import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoadBalancerPolicyTypesInput = {
  /**
   * The names of the policy types. If no names are specified, describes all policy types defined by
   * Elastic Load Balancing.
   */
  policyTypeNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerPolicyTypesInputSchema: Schema<DescribeLoadBalancerPolicyTypesInput> =
  s.object<DescribeLoadBalancerPolicyTypesInput>(
    {
      policyTypeNames: s.optional(s.array(s.string())),
      _keysMap: {
        policyTypeNames: "PolicyTypeNames",
      },
    },
    { additionalProperties: s.json() },
  );
