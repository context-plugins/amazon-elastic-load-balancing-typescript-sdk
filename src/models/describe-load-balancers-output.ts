import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerSchema, type LoadBalancer } from "./load-balancer.js";

export type DescribeLoadBalancersOutput = {
  /** Information about the load balancers. */
  loadBalancers?: LoadBalancer[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancersOutputSchema: Schema<DescribeLoadBalancersOutput> =
  s.object<DescribeLoadBalancersOutput>(
    {
      loadBalancers: s.optional(s.array(s.lazy(() => loadBalancerSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        loadBalancers: "LoadBalancers",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
