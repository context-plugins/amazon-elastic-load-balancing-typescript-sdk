import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";

export type RegisterTargetsInput = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** The targets. */
  targets: TargetDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTargetsInputSchema: Schema<RegisterTargetsInput> = s.object<RegisterTargetsInput>(
  {
    targetGroupArn: s.string(),
    targets: s.array(s.lazy(() => targetDescriptionSchema)),
    _keysMap: {
      targetGroupArn: "TargetGroupArn",
      targets: "Targets",
    },
  },
  { additionalProperties: s.json() },
);
