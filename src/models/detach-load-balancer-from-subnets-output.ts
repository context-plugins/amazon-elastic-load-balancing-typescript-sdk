import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachLoadBalancerFromSubnetsOutput = {
  /** The IDs of the remaining subnets for the load balancer. */
  subnets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachLoadBalancerFromSubnetsOutputSchema: Schema<DetachLoadBalancerFromSubnetsOutput> =
  s.object<DetachLoadBalancerFromSubnetsOutput>(
    {
      subnets: s.optional(s.array(s.string())),
      _keysMap: {
        subnets: "Subnets",
      },
    },
    { additionalProperties: s.json() },
  );
