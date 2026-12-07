import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerAddress = {
  /** The static IP address. */
  ipAddress?: string;
  /**
   * [Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing
   * load balancer.
   */
  allocationId?: string;
  /** [Network Load Balancers] The private IPv4 address for an internal load balancer. */
  privateIPv4Address?: string;
  /** [Network Load Balancers] The IPv6 address. */
  iPv6Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerAddressSchema: Schema<LoadBalancerAddress> = s.object<LoadBalancerAddress>(
  {
    ipAddress: s.optional(s.string()),
    allocationId: s.optional(s.string()),
    privateIPv4Address: s.optional(s.string()),
    iPv6Address: s.optional(s.string()),
    _keysMap: {
      ipAddress: "IpAddress",
      allocationId: "AllocationId",
      privateIPv4Address: "PrivateIPv4Address",
      iPv6Address: "IPv6Address",
    },
  },
  { additionalProperties: s.json() },
);
