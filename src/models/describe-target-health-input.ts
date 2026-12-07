import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includeSchema, type Include } from "./include.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";

export type DescribeTargetHealthInput = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** The targets. */
  targets?: TargetDescription[];
  /** Used to include anomaly detection information. */
  include?: Include[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTargetHealthInputSchema: Schema<DescribeTargetHealthInput> =
  s.object<DescribeTargetHealthInput>(
    {
      targetGroupArn: s.string(),
      targets: s.optional(s.array(s.lazy(() => targetDescriptionSchema))),
      include: s.optional(s.array(s.lazy(() => includeSchema))),
      _keysMap: {
        targetGroupArn: "TargetGroupArn",
        targets: "Targets",
        include: "Include",
      },
    },
    { additionalProperties: s.json() },
  );
