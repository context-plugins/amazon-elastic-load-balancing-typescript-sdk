import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLoadBalancerPolicyRequest = {
  /** @default "DeleteLoadBalancerPolicy" */
  action?: "DeleteLoadBalancerPolicy";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The name of the policy. */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLoadBalancerPolicyRequestSchema: Schema<ActionDeleteLoadBalancerPolicyRequest> =
  s.object<ActionDeleteLoadBalancerPolicyRequest>(
    {
      action: s.defaulted(s.literal("DeleteLoadBalancerPolicy"), "DeleteLoadBalancerPolicy"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
