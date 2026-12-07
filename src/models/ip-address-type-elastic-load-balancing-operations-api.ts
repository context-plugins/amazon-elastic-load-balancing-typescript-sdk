import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for Network Load Balancers. The valid values are: ipv4 – IPv4 addresses only.
 * ipv6 – IPv6 addresses only.
 */
export const IpAddressTypeElasticLoadBalancingOperationsApi = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeElasticLoadBalancingOperationsApi =
  | (typeof IpAddressTypeElasticLoadBalancingOperationsApi)[keyof typeof IpAddressTypeElasticLoadBalancingOperationsApi]
  | (string & {});

export const ipAddressTypeElasticLoadBalancingOperationsApiSchema: EnumSchema<IpAddressTypeElasticLoadBalancingOperationsApi> =
  s.enumOf<IpAddressTypeElasticLoadBalancingOperationsApi>(IpAddressTypeElasticLoadBalancingOperationsApi);
