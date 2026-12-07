import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type. The default value is ipv4. */
export const IpAddressTypeElasticLoadBalancingTargetGroupsApi = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeElasticLoadBalancingTargetGroupsApi =
  | (typeof IpAddressTypeElasticLoadBalancingTargetGroupsApi)[keyof typeof IpAddressTypeElasticLoadBalancingTargetGroupsApi]
  | (string & {});

export const ipAddressTypeElasticLoadBalancingTargetGroupsApiSchema: EnumSchema<IpAddressTypeElasticLoadBalancingTargetGroupsApi> =
  s.enumOf<IpAddressTypeElasticLoadBalancingTargetGroupsApi>(
    IpAddressTypeElasticLoadBalancingTargetGroupsApi,
  );
