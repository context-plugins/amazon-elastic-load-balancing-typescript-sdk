import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLoadBalancerPoliciesRequest = {
  /** @default "DescribeLoadBalancerPolicies" */
  action?: "DescribeLoadBalancerPolicies";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName?: string;
  /** The names of the policies. */
  policyNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLoadBalancerPoliciesRequestSchema: Schema<ActionDescribeLoadBalancerPoliciesRequest> =
  s.object<ActionDescribeLoadBalancerPoliciesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLoadBalancerPolicies"), "DescribeLoadBalancerPolicies"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.optional(s.string()),
      policyNames: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
