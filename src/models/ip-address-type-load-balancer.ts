import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of IP addresses used for public or private connections by the subnets attached to your
 * load balancer. [Application Load Balancers] The possible values are ipv4 (IPv4 addresses),
 * dualstack (IPv4 and IPv6 addresses), and dualstack-without-public-ipv4 (public IPv6 addresses and
 * private IPv4 and IPv6 addresses). [Network Load Balancers and Gateway Load Balancers] The
 * possible values are ipv4 (IPv4 addresses) and dualstack (IPv4 and IPv6 addresses).
 */
export const IpAddressTypeLoadBalancer = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  DualstackWithoutPublicIpv4: "dualstack-without-public-ipv4",
} as const;
export type IpAddressTypeLoadBalancer =
  | (typeof IpAddressTypeLoadBalancer)[keyof typeof IpAddressTypeLoadBalancer]
  | (string & {});

export const ipAddressTypeLoadBalancerSchema: EnumSchema<IpAddressTypeLoadBalancer> =
  s.enumOf<IpAddressTypeLoadBalancer>(IpAddressTypeLoadBalancer);
