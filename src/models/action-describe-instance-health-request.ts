import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type ActionDescribeInstanceHealthRequest = {
  /** @default "DescribeInstanceHealth" */
  action?: "DescribeInstanceHealth";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The IDs of the instances. */
  instances?: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceHealthRequestSchema: Schema<ActionDescribeInstanceHealthRequest> =
  s.object<ActionDescribeInstanceHealthRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceHealth"), "DescribeInstanceHealth"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      instances: s.optional(s.array(s.lazy(() => instanceSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
