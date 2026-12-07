import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubnetMapping = {
  /** The ID of the subnet. */
  subnetId?: string;
  /**
   * [Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing
   * load balancer.
   */
  allocationId?: string;
  /** [Network Load Balancers] The private IPv4 address for an internal load balancer. */
  privateIPv4Address?: string;
  /** [Network Load Balancers] The IPv6 address. */
  iPv6Address?: string;
  /**
   * [Network Load Balancers with UDP listeners] The IPv6 prefix to use for source NAT. Specify an
   * IPv6 prefix (/80 netmask) from the subnet CIDR block or auto_assigned to use an IPv6 prefix
   * selected at random from the subnet CIDR block.
   */
  sourceNatIpv6Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetMappingSchema: Schema<SubnetMapping> = s.object<SubnetMapping>(
  {
    subnetId: s.optional(s.string()),
    allocationId: s.optional(s.string()),
    privateIPv4Address: s.optional(s.string()),
    iPv6Address: s.optional(s.string()),
    sourceNatIpv6Prefix: s.optional(s.string()),
    _keysMap: {
      subnetId: "SubnetId",
      allocationId: "AllocationId",
      privateIPv4Address: "PrivateIPv4Address",
      iPv6Address: "IPv6Address",
      sourceNatIpv6Prefix: "SourceNatIpv6Prefix",
    },
  },
  { additionalProperties: s.json() },
);
