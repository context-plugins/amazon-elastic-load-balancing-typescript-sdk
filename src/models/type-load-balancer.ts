import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of load balancer. */
export const TypeLoadBalancer = {
  Application: "application",
  Network: "network",
  Gateway: "gateway",
} as const;
export type TypeLoadBalancer = (typeof TypeLoadBalancer)[keyof typeof TypeLoadBalancer] | (string & {});

export const typeLoadBalancerSchema: EnumSchema<TypeLoadBalancer> =
  s.enumOf<TypeLoadBalancer>(TypeLoadBalancer);
