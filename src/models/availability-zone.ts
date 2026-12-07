import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerAddressSchema, type LoadBalancerAddress } from "./load-balancer-address.js";

export type AvailabilityZone = {
  /** The name of the Availability Zone. */
  zoneName?: string;
  /** The ID of the subnet. You can specify one subnet per Availability Zone. */
  subnetId?: string;
  /** [Application Load Balancers on Outposts] The ID of the Outpost. */
  outpostId?: string;
  /**
   * [Network Load Balancers] If you need static IP addresses for your load balancer, you can
   * specify one Elastic IP address per Availability Zone when you create an internal-facing load
   * balancer. For internal load balancers, you can specify a private IP address from the IPv4 range
   * of the subnet.
   */
  loadBalancerAddresses?: LoadBalancerAddress[];
  /**
   * [Network Load Balancers with UDP listeners] The IPv6 prefixes to use for source NAT. For each
   * subnet, specify an IPv6 prefix (/80 netmask) from the subnet CIDR block or auto_assigned to use
   * an IPv6 prefix selected at random from the subnet CIDR block.
   */
  sourceNatIpv6Prefixes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneSchema: Schema<AvailabilityZone> = s.object<AvailabilityZone>(
  {
    zoneName: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    outpostId: s.optional(s.string()),
    loadBalancerAddresses: s.optional(s.array(s.lazy(() => loadBalancerAddressSchema))),
    sourceNatIpv6Prefixes: s.optional(s.array(s.string())),
    _keysMap: {
      zoneName: "ZoneName",
      subnetId: "SubnetId",
      outpostId: "OutpostId",
      loadBalancerAddresses: "LoadBalancerAddresses",
      sourceNatIpv6Prefixes: "SourceNatIpv6Prefixes",
    },
  },
  { additionalProperties: s.json() },
);
