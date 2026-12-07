import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";

export type DeregisterTargetsInput = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /**
   * The targets. If you specified a port override when you registered a target, you must specify
   * both the target ID and the port when you deregister it.
   */
  targets: TargetDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterTargetsInputSchema: Schema<DeregisterTargetsInput> = s.object<DeregisterTargetsInput>(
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
