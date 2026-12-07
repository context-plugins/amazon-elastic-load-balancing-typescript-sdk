import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachLoadBalancerToSubnetsOutput = {
  /** The IDs of the subnets attached to the load balancer. */
  subnets?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachLoadBalancerToSubnetsOutputSchema: Schema<AttachLoadBalancerToSubnetsOutput> =
  s.object<AttachLoadBalancerToSubnetsOutput>(
    {
      subnets: s.optional(s.array(s.string())),
      _keysMap: {
        subnets: "Subnets",
      },
    },
    { additionalProperties: s.json() },
  );
