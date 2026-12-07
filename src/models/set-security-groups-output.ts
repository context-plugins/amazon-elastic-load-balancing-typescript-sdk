import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutputSchema,
  type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput,
} from "./enforce-security-group-inbound-rules-on-private-link-traffic-set-security-groups-output.js";

export type SetSecurityGroupsOutput = {
  /** The IDs of the security groups associated with the load balancer. */
  securityGroupIds?: string[];
  /**
   * Indicates whether to evaluate inbound security group rules for traffic sent to a Network Load
   * Balancer through Amazon Web Services PrivateLink.
   */
  enforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSecurityGroupsOutputSchema: Schema<SetSecurityGroupsOutput> =
  s.object<SetSecurityGroupsOutput>(
    {
      securityGroupIds: s.optional(s.array(s.string())),
      enforceSecurityGroupInboundRulesOnPrivateLinkTraffic: s.optional(
        s.lazy(() => enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutputSchema),
      ),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
        enforceSecurityGroupInboundRulesOnPrivateLinkTraffic:
          "EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic",
      },
    },
    { additionalProperties: s.json() },
  );
