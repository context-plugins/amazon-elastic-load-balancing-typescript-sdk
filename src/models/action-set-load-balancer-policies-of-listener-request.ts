import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetLoadBalancerPoliciesOfListenerRequest = {
  /** @default "SetLoadBalancerPoliciesOfListener" */
  action?: "SetLoadBalancerPoliciesOfListener";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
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

export const actionSetLoadBalancerPoliciesOfListenerRequestSchema: Schema<ActionSetLoadBalancerPoliciesOfListenerRequest> =
  s.object<ActionSetLoadBalancerPoliciesOfListenerRequest>(
    {
      action: s.defaulted(
        s.literal("SetLoadBalancerPoliciesOfListener"),
        "SetLoadBalancerPoliciesOfListener",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      loadBalancerPort: s.int(),
      policyNames: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        loadBalancerPort: "LoadBalancerPort",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
