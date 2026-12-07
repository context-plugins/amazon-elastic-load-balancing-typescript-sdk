import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLoadBalancerPolicyTypesRequest = {
  /** @default "DescribeLoadBalancerPolicyTypes" */
  action?: "DescribeLoadBalancerPolicyTypes";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /**
   * The names of the policy types. If no names are specified, describes all policy types defined by
   * Elastic Load Balancing.
   */
  policyTypeNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLoadBalancerPolicyTypesRequestSchema: Schema<ActionDescribeLoadBalancerPolicyTypesRequest> =
  s.object<ActionDescribeLoadBalancerPolicyTypesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLoadBalancerPolicyTypes"), "DescribeLoadBalancerPolicyTypes"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      policyTypeNames: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyTypeNames: "PolicyTypeNames",
      },
    },
    { additionalProperties: s.json() },
  );
