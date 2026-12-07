import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeListenersInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The Amazon Resource Names (ARN) of the listeners. */
  listenerArns?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeListenersInputSchema: Schema<DescribeListenersInput> = s.object<DescribeListenersInput>(
  {
    loadBalancerArn: s.optional(s.string()),
    listenerArns: s.optional(s.array(s.string())),
    marker: s.optional(s.string()),
    pageSize: s.optional(s.int()),
    _keysMap: {
      loadBalancerArn: "LoadBalancerArn",
      listenerArns: "ListenerArns",
      marker: "Marker",
      pageSize: "PageSize",
    },
  },
  { additionalProperties: s.json() },
);
