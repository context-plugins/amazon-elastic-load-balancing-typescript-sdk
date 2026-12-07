import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerAttributeSchema, type LoadBalancerAttribute } from "./load-balancer-attribute.js";

export type DescribeLoadBalancerAttributesOutput = {
  /** Information about the load balancer attributes. */
  attributes?: LoadBalancerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerAttributesOutputSchema: Schema<DescribeLoadBalancerAttributesOutput> =
  s.object<DescribeLoadBalancerAttributesOutput>(
    {
      attributes: s.optional(s.array(s.lazy(() => loadBalancerAttributeSchema))),
      _keysMap: {
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
