import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLoadBalancerAttributesRequest = {
  /** @default "DescribeLoadBalancerAttributes" */
  action?: "DescribeLoadBalancerAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeLoadBalancerAttributesRequestSchema: Schema<ActionDescribeLoadBalancerAttributesRequest> =
  s.object<ActionDescribeLoadBalancerAttributesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLoadBalancerAttributes"), "DescribeLoadBalancerAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
      },
    },
    { additionalProperties: s.json() },
  );
