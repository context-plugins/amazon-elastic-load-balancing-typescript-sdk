import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoadBalancersInput = {
  /**
   * The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers
   * in a single call.
   */
  loadBalancerArns?: string[];
  /** The names of the load balancers. */
  names?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancersInputSchema: Schema<DescribeLoadBalancersInput> =
  s.object<DescribeLoadBalancersInput>(
    {
      loadBalancerArns: s.optional(s.array(s.string())),
      names: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        loadBalancerArns: "LoadBalancerArns",
        names: "Names",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
