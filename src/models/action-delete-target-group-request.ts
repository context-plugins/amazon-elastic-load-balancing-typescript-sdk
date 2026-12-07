import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTargetGroupRequest = {
  /** @default "DeleteTargetGroup" */
  action?: "DeleteTargetGroup";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTargetGroupRequestSchema: Schema<ActionDeleteTargetGroupRequest> =
  s.object<ActionDeleteTargetGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteTargetGroup"), "DeleteTargetGroup"),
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
