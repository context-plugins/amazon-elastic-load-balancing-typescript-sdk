import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";

export type CreateLoadBalancerOutput = {
  /** Information about the load balancer. */
  loadBalancers?: LoadBalancer[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoadBalancerOutputSchema: Schema<CreateLoadBalancerOutput> =
  s.object<CreateLoadBalancerOutput>(
    {
      loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
      _keysMap: {
        loadBalancers: "LoadBalancers",
      },
    },
    { additionalProperties: s.json() },
  );
