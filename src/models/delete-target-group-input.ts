import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTargetGroupInput = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTargetGroupInputSchema: Schema<DeleteTargetGroupInput> = s.object<DeleteTargetGroupInput>(
  {
    targetGroupArn: s.string(),
    _keysMap: {
      targetGroupArn: "TargetGroupArn",
    },
  },
  { additionalProperties: s.json() },
);
