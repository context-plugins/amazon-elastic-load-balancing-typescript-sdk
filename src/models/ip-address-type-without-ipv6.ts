import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type. [Application Load Balancers] The possible values are ipv4 (IPv4 addresses),
 * dualstack (IPv4 and IPv6 addresses), and dualstack-without-public-ipv4 (public IPv6 addresses and
 * private IPv4 and IPv6 addresses). [Network Load Balancers and Gateway Load Balancers] The
 * possible values are ipv4 (IPv4 addresses) and dualstack (IPv4 and IPv6 addresses).
 */
export const IpAddressTypeWithoutIpv6 = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  DualstackWithoutPublicIpv4: "dualstack-without-public-ipv4",
} as const;
export type IpAddressTypeWithoutIpv6 =
  | (typeof IpAddressTypeWithoutIpv6)[keyof typeof IpAddressTypeWithoutIpv6]
  | (string & {});

export const ipAddressTypeWithoutIpv6Schema: EnumSchema<IpAddressTypeWithoutIpv6> =
  s.enumOf<IpAddressTypeWithoutIpv6>(IpAddressTypeWithoutIpv6);
