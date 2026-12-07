import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";

export type ActionDeregisterTargetsRequest = {
  /** @default "DeregisterTargets" */
  action?: "DeregisterTargets";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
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

export const actionDeregisterTargetsRequestSchema: Schema<ActionDeregisterTargetsRequest> =
  s.object<ActionDeregisterTargetsRequest>(
    {
      action: s.defaulted(s.literal("DeregisterTargets"), "DeregisterTargets"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      targetGroupArn: s.string(),
      targets: s.array(s.lazy(() => targetDescriptionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetGroupArn: "TargetGroupArn",
        targets: "Targets",
      },
    },
    { additionalProperties: s.json() },
  );
