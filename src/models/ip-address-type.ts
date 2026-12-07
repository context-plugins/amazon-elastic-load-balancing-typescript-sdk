import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type. Internal load balancers must use ipv4. [Application Load Balancers] The
 * possible values are ipv4 (IPv4 addresses), dualstack (IPv4 and IPv6 addresses), and
 * dualstack-without-public-ipv4 (public IPv6 addresses and private IPv4 and IPv6 addresses).
 * [Network Load Balancers and Gateway Load Balancers] The possible values are ipv4 (IPv4 addresses)
 * and dualstack (IPv4 and IPv6 addresses).
 */
export const IpAddressType = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  DualstackWithoutPublicIpv4: "dualstack-without-public-ipv4",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
