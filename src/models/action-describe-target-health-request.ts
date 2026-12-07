import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";

export type ActionDescribeTargetHealthRequest = {
  /** @default "DescribeTargetHealth" */
  action?: "DescribeTargetHealth";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** The targets. */
  targets?: TargetDescription[];
  /** Used to include anomaly detection information. */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTargetHealthRequestSchema: Schema<ActionDescribeTargetHealthRequest> =
  s.object<ActionDescribeTargetHealthRequest>(
    {
      action: s.defaulted(s.literal("DescribeTargetHealth"), "DescribeTargetHealth"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      targetGroupArn: s.string(),
      targets: s.optional(s.array(s.lazy(() => targetDescriptionSchema))),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetGroupArn: "TargetGroupArn",
        targets: "Targets",
        include: "Include",
      },
    },
    { additionalProperties: s.json() },
  );
