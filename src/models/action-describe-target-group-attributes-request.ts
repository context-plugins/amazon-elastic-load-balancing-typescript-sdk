import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTargetGroupAttributesRequest = {
  /** @default "DescribeTargetGroupAttributes" */
  action?: "DescribeTargetGroupAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTargetGroupAttributesRequestSchema: Schema<ActionDescribeTargetGroupAttributesRequest> =
  s.object<ActionDescribeTargetGroupAttributesRequest>(
    {
      action: s.defaulted(s.literal("DescribeTargetGroupAttributes"), "DescribeTargetGroupAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      targetGroupArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetGroupArn: "TargetGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
