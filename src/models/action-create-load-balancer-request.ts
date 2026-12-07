import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enablePrefixForIpv6SourceNatSchema,
  type EnablePrefixForIpv6SourceNat,
} from "./enable-prefix-for-ipv6-source-nat.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";
import { ipamPoolsSchema, type IpamPools } from "./ipam-pools.js";
import { schemeSchema, type Scheme } from "./scheme.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeElasticLoadBalancingLoadBalancersApiSchema,
  type TypeElasticLoadBalancingLoadBalancersApi,
} from "./type-elastic-load-balancing-load-balancers-api.js";

export type ActionCreateLoadBalancerRequest = {
  /** @default "CreateLoadBalancer" */
  action?: "CreateLoadBalancer";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /**
   * The name of the load balancer. This name must be unique per region per account, can have a
   * maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin
   * or end with a hyphen, and must not begin with "internal-".
   */
  name: string;
  /**
   * The IDs of the subnets. You can specify only one subnet per Availability Zone. You must specify
   * either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify
   * subnet mappings instead of subnets. [Application Load Balancers] You must specify subnets from
   * at least two Availability Zones. [Application Load Balancers on Outposts] You must specify one
   * Outpost subnet. [Application Load Balancers on Local Zones] You can specify subnets from one or
   * more Local Zones. [Network Load Balancers and Gateway Load Balancers] You can specify subnets
   * from one or more Availability Zon
   */
  subnets?: string[];
  /**
   * The IDs of the subnets. You can specify only one subnet per Availability Zone. You must specify
   * either subnets or subnet mappings, but not both. [Application Load Balancers] You must specify
   * subnets from at least two Availability Zones. You can't specify Elastic IP addresses for your
   * subnets. [Application Load Balancers on Outposts] You must specify one Outpost subnet.
   * [Application Load Balancers on Local Zones] You can specify subnets from one or more Local
   * Zones. [Network Load Balancers] You can specify subnets from one or more Availability Zones.
   * You can specify one Elastic IP address per s
   */
  subnetMappings?: SubnetMapping[];
  /**
   * [Application Load Balancers and Network Load Balancers] The IDs of the security groups for the
   * load balancer.
   */
  securityGroups?: string[];
  /**
   * The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an
   * Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes.
   * Therefore, Internet-facing load balancers can route requests from clients over the internet.
   * The nodes of an internal load balancer have only private IP addresses. The DNS name of an
   * internal load balancer is publicly resolvable to the private IP addresses of the nodes.
   * Therefore, internal load balancers can route requests only from clients with access to the VPC
   * for the load balancer. The default is an Internet
   */
  scheme?: Scheme;
  /** The tags to assign to the load balancer. */
  tags?: Tag[];
  /** The type of load balancer. The default is application. */
  type?: TypeElasticLoadBalancingLoadBalancersApi;
  /**
   * The IP address type. Internal load balancers must use ipv4. [Application Load Balancers] The
   * possible values are ipv4 (IPv4 addresses), dualstack (IPv4 and IPv6 addresses), and
   * dualstack-without-public-ipv4 (public IPv6 addresses and private IPv4 and IPv6 addresses).
   * [Network Load Balancers and Gateway Load Balancers] The possible values are ipv4 (IPv4
   * addresses) and dualstack (IPv4 and IPv6 addresses).
   */
  ipAddressType?: IpAddressType;
  /**
   * [Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).
   */
  customerOwnedIpv4Pool?: string;
  /**
   * [Network Load Balancers with UDP listeners] Indicates whether to use an IPv6 prefix from each
   * subnet for source NAT. The IP address type must be dualstack. The default value is off.
   */
  enablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNat;
  ipamPools?: IpamPools;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLoadBalancerRequestSchema: Schema<ActionCreateLoadBalancerRequest> =
  s.object<ActionCreateLoadBalancerRequest>(
    {
      action: s.defaulted(s.literal("CreateLoadBalancer"), "CreateLoadBalancer"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      name: s.string(),
      subnets: s.optional(s.array(s.string())),
      subnetMappings: s.optional(s.array(s.lazy(() => subnetMappingSchema))),
      securityGroups: s.optional(s.array(s.string())),
      scheme: s.optional(s.lazy(() => schemeSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      type: s.optional(s.lazy(() => typeElasticLoadBalancingLoadBalancersApiSchema)),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
      customerOwnedIpv4Pool: s.optional(s.string()),
      enablePrefixForIpv6SourceNat: s.optional(s.lazy(() => enablePrefixForIpv6SourceNatSchema)),
      ipamPools: s.optional(s.lazy(() => ipamPoolsSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        subnets: "Subnets",
        subnetMappings: "SubnetMappings",
        securityGroups: "SecurityGroups",
        scheme: "Scheme",
        tags: "Tags",
        type: "Type",
        ipAddressType: "IpAddressType",
        customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
        enablePrefixForIpv6SourceNat: "EnablePrefixForIpv6SourceNat",
        ipamPools: "IpamPools",
      },
    },
    { additionalProperties: s.json() },
  );
