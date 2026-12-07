import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoadBalancerAttributesInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerAttributesInputSchema: Schema<DescribeLoadBalancerAttributesInput> =
  s.object<DescribeLoadBalancerAttributesInput>(
    {
      loadBalancerArn: s.string(),
      _keysMap: {
        loadBalancerArn: "LoadBalancerArn",
      },
    },
    { additionalProperties: s.json() },
  );
