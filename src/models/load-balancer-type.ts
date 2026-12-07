import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of load balancer. The default lists the SSL policies for all load balancers. */
export const LoadBalancerType = {
  Application: "application",
  Network: "network",
  Gateway: "gateway",
} as const;
export type LoadBalancerType = (typeof LoadBalancerType)[keyof typeof LoadBalancerType] | (string & {});

export const loadBalancerTypeSchema: EnumSchema<LoadBalancerType> =
  s.enumOf<LoadBalancerType>(LoadBalancerType);
