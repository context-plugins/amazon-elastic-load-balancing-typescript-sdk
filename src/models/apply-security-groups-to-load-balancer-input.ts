import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplySecurityGroupsToLoadBalancerInput = {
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

export const applySecurityGroupsToLoadBalancerInputSchema: Schema<ApplySecurityGroupsToLoadBalancerInput> =
  s.object<ApplySecurityGroupsToLoadBalancerInput>(
    {
      loadBalancerName: s.string(),
      securityGroups: s.array(s.string()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
