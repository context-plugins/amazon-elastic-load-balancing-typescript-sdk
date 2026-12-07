import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of load balancer. The default is application. */
export const TypeElasticLoadBalancingLoadBalancersApi = {
  Application: "application",
  Network: "network",
  Gateway: "gateway",
} as const;
export type TypeElasticLoadBalancingLoadBalancersApi =
  | (typeof TypeElasticLoadBalancingLoadBalancersApi)[keyof typeof TypeElasticLoadBalancingLoadBalancersApi]
  | (string & {});

export const typeElasticLoadBalancingLoadBalancersApiSchema: EnumSchema<TypeElasticLoadBalancingLoadBalancersApi> =
  s.enumOf<TypeElasticLoadBalancingLoadBalancersApi>(TypeElasticLoadBalancingLoadBalancersApi);
