import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";
import {
  enablePrefixForIpv6SourceNatSchema,
  type EnablePrefixForIpv6SourceNat,
} from "./enable-prefix-for-ipv6-source-nat.js";
import {
  ipAddressTypeLoadBalancerSchema,
  type IpAddressTypeLoadBalancer,
} from "./ip-address-type-load-balancer.js";
import { ipamPoolsSchema, type IpamPools } from "./ipam-pools.js";
import { loadBalancerStateSchema, type LoadBalancerState } from "./load-balancer-state.js";
import { schemeLoadBalancerSchema, type SchemeLoadBalancer } from "./scheme-load-balancer.js";
import { typeLoadBalancerSchema, type TypeLoadBalancer } from "./type-load-balancer.js";

export type LoadBalancer = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The public DNS name of the load balancer. */
  dnsName?: string;
  /** The ID of the Amazon Route 53 hosted zone associated with the load balancer. */
  canonicalHostedZoneId?: string;
  /** The date and time the load balancer was created. */
  createdTime?: Date;
  /** The name of the load balancer. */
  loadBalancerName?: string;
  /**
   * The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an
   * Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes.
   * Therefore, Internet-facing load balancers can route requests from clients over the internet.
   * The nodes of an internal load balancer have only private IP addresses. The DNS name of an
   * internal load balancer is publicly resolvable to the private IP addresses of the nodes.
   * Therefore, internal load balancers can route requests only from clients with access to the VPC
   * for the load balancer.
   */
  scheme?: SchemeLoadBalancer;
  /** The ID of the VPC for the load balancer. */
  vpcId?: string;
  state?: LoadBalancerState;
  /** The type of load balancer. */
  type?: TypeLoadBalancer;
  /** The subnets for the load balancer. */
  availabilityZones?: AvailabilityZone[];
  /** The IDs of the security groups for the load balancer. */
  securityGroups?: string[];
  /**
   * The type of IP addresses used for public or private connections by the subnets attached to your
   * load balancer. [Application Load Balancers] The possible values are ipv4 (IPv4 addresses),
   * dualstack (IPv4 and IPv6 addresses), and dualstack-without-public-ipv4 (public IPv6 addresses
   * and private IPv4 and IPv6 addresses). [Network Load Balancers and Gateway Load Balancers] The
   * possible values are ipv4 (IPv4 addresses) and dualstack (IPv4 and IPv6 addresses).
   */
  ipAddressType?: IpAddressTypeLoadBalancer;
  /** [Application Load Balancers on Outposts] The ID of the customer-owned address pool. */
  customerOwnedIpv4Pool?: string;
  /**
   * Indicates whether to evaluate inbound security group rules for traffic sent to a Network Load
   * Balancer through Amazon Web Services PrivateLink.
   */
  enforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: string;
  /**
   * [Network Load Balancers with UDP listeners] Indicates whether to use an IPv6 prefix from each
   * subnet for source NAT. The IP address type must be dualstack. The default value is off.
   */
  enablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNat;
  ipamPools?: IpamPools;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerSchema: Schema<LoadBalancer> = s.object<LoadBalancer>(
  {
    loadBalancerArn: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    canonicalHostedZoneId: s.optional(s.string()),
    createdTime: s.optional(s.dateTime()),
    loadBalancerName: s.optional(s.string()),
    scheme: s.optional(s.lazy(() => schemeLoadBalancerSchema)),
    vpcId: s.optional(s.string()),
    state: s.optional(s.lazy(() => loadBalancerStateSchema)),
    type: s.optional(s.lazy(() => typeLoadBalancerSchema)),
    availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
    securityGroups: s.optional(s.array(s.string())),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeLoadBalancerSchema)),
    customerOwnedIpv4Pool: s.optional(s.string()),
    enforceSecurityGroupInboundRulesOnPrivateLinkTraffic: s.optional(s.string()),
    enablePrefixForIpv6SourceNat: s.optional(s.lazy(() => enablePrefixForIpv6SourceNatSchema)),
    ipamPools: s.optional(s.lazy(() => ipamPoolsSchema)),
    _keysMap: {
      loadBalancerArn: "LoadBalancerArn",
      dnsName: "DNSName",
      canonicalHostedZoneId: "CanonicalHostedZoneId",
      createdTime: "CreatedTime",
      loadBalancerName: "LoadBalancerName",
      scheme: "Scheme",
      vpcId: "VpcId",
      state: "State",
      type: "Type",
      availabilityZones: "AvailabilityZones",
      securityGroups: "SecurityGroups",
      ipAddressType: "IpAddressType",
      customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      enforceSecurityGroupInboundRulesOnPrivateLinkTraffic:
        "EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic",
      enablePrefixForIpv6SourceNat: "EnablePrefixForIpv6SourceNat",
      ipamPools: "IpamPools",
    },
  },
  { additionalProperties: s.json() },
);
