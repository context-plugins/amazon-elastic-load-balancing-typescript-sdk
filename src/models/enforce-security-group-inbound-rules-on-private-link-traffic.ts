import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether to evaluate inbound security group rules for traffic sent to a Network Load
 * Balancer through Amazon Web Services PrivateLink. Applies only if the load balancer has an
 * associated security group. The default is on.
 */
export const EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic = {
  On: "on",
  Off: "off",
} as const;
export type EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic =
  | (typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic)[keyof typeof EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic]
  | (string & {});

export const enforceSecurityGroupInboundRulesOnPrivateLinkTrafficSchema: EnumSchema<EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic> =
  s.enumOf<EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic>(
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic,
  );
