import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeListenersRequest = {
  /** @default "DescribeListeners" */
  action?: "DescribeListeners";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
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

export const actionDescribeListenersRequestSchema: Schema<ActionDescribeListenersRequest> =
  s.object<ActionDescribeListenersRequest>(
    {
      action: s.defaulted(s.literal("DescribeListeners"), "DescribeListeners"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.optional(s.string()),
      listenerArns: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        listenerArns: "ListenerArns",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
