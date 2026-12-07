import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to evaluate inbound security group rules for traffic sent to a Network Load
 * Balancer through Amazon Web Services PrivateLink.
 */
export const EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput = {
  On: "on",
  Off: "off",
} as const;
export type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput =
  | (typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput)[keyof typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput]
  | (string & {});

export const enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutputSchema: EnumSchema<EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput> =
  s.enumOf<EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput>(
    EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficSetSecurityGroupsOutput,
  );
