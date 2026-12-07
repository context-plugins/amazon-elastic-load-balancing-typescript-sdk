import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetachLoadBalancerFromSubnetsRequest = {
  /** @default "DetachLoadBalancerFromSubnets" */
  action?: "DetachLoadBalancerFromSubnets";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The IDs of the subnets. */
  subnets: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetachLoadBalancerFromSubnetsRequestSchema: Schema<ActionDetachLoadBalancerFromSubnetsRequest> =
  s.object<ActionDetachLoadBalancerFromSubnetsRequest>(
    {
      action: s.defaulted(s.literal("DetachLoadBalancerFromSubnets"), "DetachLoadBalancerFromSubnets"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      subnets: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        subnets: "Subnets",
      },
    },
    { additionalProperties: s.json() },
  );
