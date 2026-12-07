import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enablePrefixForIpv6SourceNatSchema,
  type EnablePrefixForIpv6SourceNat,
} from "./enable-prefix-for-ipv6-source-nat.js";
import {
  ipAddressTypeWithoutIpv6Schema,
  type IpAddressTypeWithoutIpv6,
} from "./ip-address-type-without-ipv6.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";

export type ActionSetSubnetsRequest = {
  /** @default "SetSubnets" */
  action?: "SetSubnets";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /**
   * The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must
   * specify either subnets or subnet mappings. [Application Load Balancers] You must specify
   * subnets from at least two Availability Zones. [Application Load Balancers on Outposts] You must
   * specify one Outpost subnet. [Application Load Balancers on Local Zones] You can specify subnets
   * from one or more Local Zones. [Network Load Balancers] You can specify subnets from one or more
   * Availability Zones. [Gateway Load Balancers] You can specify subnets from one or more
   * Availability Zones. You must include all s
   */
  subnets?: string[];
  /**
   * The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must
   * specify either subnets or subnet mappings. [Application Load Balancers] You must specify
   * subnets from at least two Availability Zones. You can't specify Elastic IP addresses for your
   * subnets. [Application Load Balancers on Outposts] You must specify one Outpost subnet.
   * [Application Load Balancers on Local Zones] You can specify subnets from one or more Local
   * Zones. [Network Load Balancers] You can specify subnets from one or more Availability Zones.
   * You can specify one Elastic IP address per subnet i
   */
  subnetMappings?: SubnetMapping[];
  /**
   * The IP address type. [Application Load Balancers] The possible values are ipv4 (IPv4
   * addresses), dualstack (IPv4 and IPv6 addresses), and dualstack-without-public-ipv4 (public IPv6
   * addresses and private IPv4 and IPv6 addresses). [Network Load Balancers and Gateway Load
   * Balancers] The possible values are ipv4 (IPv4 addresses) and dualstack (IPv4 and IPv6
   * addresses).
   */
  ipAddressType?: IpAddressTypeWithoutIpv6;
  /**
   * [Network Load Balancers with UDP listeners] Indicates whether to use an IPv6 prefix from each
   * subnet for source NAT. The IP address type must be dualstack. The default value is off.
   */
  enablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetSubnetsRequestSchema: Schema<ActionSetSubnetsRequest> =
  s.object<ActionSetSubnetsRequest>(
    {
      action: s.defaulted(s.literal("SetSubnets"), "SetSubnets"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      subnets: s.optional(s.array(s.string())),
      subnetMappings: s.optional(s.array(s.lazy(() => subnetMappingSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeWithoutIpv6Schema)),
      enablePrefixForIpv6SourceNat: s.optional(s.lazy(() => enablePrefixForIpv6SourceNatSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        subnets: "Subnets",
        subnetMappings: "SubnetMappings",
        ipAddressType: "IpAddressType",
        enablePrefixForIpv6SourceNat: "EnablePrefixForIpv6SourceNat",
      },
    },
    { additionalProperties: s.json() },
  );
