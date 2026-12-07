import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type. Internal load balancers must use ipv4. [Application Load Balancers] The
 * possible values are ipv4 (IPv4 addresses), dualstack (IPv4 and IPv6 addresses), and
 * dualstack-without-public-ipv4 (public IPv6 addresses and private IPv4 and IPv6 addresses).
 * Application Load Balancer authentication supports IPv4 addresses only when connecting to an
 * Identity Provider (IdP) or Amazon Cognito endpoint. Without a public IPv4 address the load
 * balancer can't complete the authentication process, resulting in HTTP 500 errors. [Network Load
 * Balancers and Gateway Load Balancers] The possible va
 */
export const IpAddressTypeDualstack = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  DualstackWithoutPublicIpv4: "dualstack-without-public-ipv4",
} as const;
export type IpAddressTypeDualstack =
  | (typeof IpAddressTypeDualstack)[keyof typeof IpAddressTypeDualstack]
  | (string & {});

export const ipAddressTypeDualstackSchema: EnumSchema<IpAddressTypeDualstack> =
  s.enumOf<IpAddressTypeDualstack>(IpAddressTypeDualstack);
