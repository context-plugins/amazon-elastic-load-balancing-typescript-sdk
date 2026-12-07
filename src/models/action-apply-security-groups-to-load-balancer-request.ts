import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionApplySecurityGroupsToLoadBalancerRequest = {
  /** @default "ApplySecurityGroupsToLoadBalancer" */
  action?: "ApplySecurityGroupsToLoadBalancer";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /**
   * The IDs of the security groups to associate with the load balancer. Note that you cannot
   * specify the name of the security group.
   */
  securityGroups: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionApplySecurityGroupsToLoadBalancerRequestSchema: Schema<ActionApplySecurityGroupsToLoadBalancerRequest> =
  s.object<ActionApplySecurityGroupsToLoadBalancerRequest>(
    {
      action: s.defaulted(
        s.literal("ApplySecurityGroupsToLoadBalancer"),
        "ApplySecurityGroupsToLoadBalancer",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      securityGroups: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
