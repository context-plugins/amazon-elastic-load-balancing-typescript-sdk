import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplySecurityGroupsToLoadBalancerOutput = {
  /** The IDs of the security groups associated with the load balancer. */
  securityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applySecurityGroupsToLoadBalancerOutputSchema: Schema<ApplySecurityGroupsToLoadBalancerOutput> =
  s.object<ApplySecurityGroupsToLoadBalancerOutput>(
    {
      securityGroups: s.optional(s.array(s.string())),
      _keysMap: {
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
