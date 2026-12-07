import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTargetGroupsInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The Amazon Resource Names (ARN) of the target groups. */
  targetGroupArns?: string[];
  /** The names of the target groups. */
  names?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTargetGroupsInputSchema: Schema<DescribeTargetGroupsInput> =
  s.object<DescribeTargetGroupsInput>(
    {
      loadBalancerArn: s.optional(s.string()),
      targetGroupArns: s.optional(s.array(s.string())),
      names: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        loadBalancerArn: "LoadBalancerArn",
        targetGroupArns: "TargetGroupArns",
        names: "Names",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
