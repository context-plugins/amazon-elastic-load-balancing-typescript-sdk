import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetGroupTuple = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn?: string;
  /** The weight. The range is 0 to 999. */
  weight?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetGroupTupleSchema: Schema<TargetGroupTuple> = s.object<TargetGroupTuple>(
  {
    targetGroupArn: s.optional(s.string()),
    weight: s.optional(s.int()),
    _keysMap: {
      targetGroupArn: "TargetGroupArn",
      weight: "Weight",
    },
  },
  { additionalProperties: s.json() },
);
