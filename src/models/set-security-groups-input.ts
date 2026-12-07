import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSchema,
  type EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
} from "./enforce-security-group-inbound-rules-on-private-link-traffic.js";

export type SetSecurityGroupsInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /** The IDs of the security groups. */
  securityGroups: string[];
  /**
   * Indicates whether to evaluate inbound security group rules for traffic sent to a Network Load
   * Balancer through Amazon Web Services PrivateLink. Applies only if the load balancer has an
   * associated security group. The default is on.
   */
  enforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSecurityGroupsInputSchema: Schema<SetSecurityGroupsInput> = s.object<SetSecurityGroupsInput>(
  {
    loadBalancerArn: s.string(),
    securityGroups: s.array(s.string()),
    enforceSecurityGroupInboundRulesOnPrivateLinkTraffic: s.optional(
      s.lazy(() => enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSchema),
    ),
    _keysMap: {
      loadBalancerArn: "LoadBalancerArn",
      securityGroups: "SecurityGroups",
      enforceSecurityGroupInboundRulesOnPrivateLinkTraffic:
        "EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic",
    },
  },
  { additionalProperties: s.json() },
);
