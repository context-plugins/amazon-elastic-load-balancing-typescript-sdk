import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachLoadBalancerToSubnetsInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The IDs of the subnets to add. You can add only one subnet per Availability Zone. */
  subnets: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachLoadBalancerToSubnetsInputSchema: Schema<AttachLoadBalancerToSubnetsInput> =
  s.object<AttachLoadBalancerToSubnetsInput>(
    {
      loadBalancerName: s.string(),
      subnets: s.array(s.string()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        subnets: "Subnets",
      },
    },
    { additionalProperties: s.json() },
  );
