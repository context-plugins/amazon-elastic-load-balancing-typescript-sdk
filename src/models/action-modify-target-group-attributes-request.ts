import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupAttributeSchema, type TargetGroupAttribute } from "./target-group-attribute.js";

export type ActionModifyTargetGroupAttributesRequest = {
  /** @default "ModifyTargetGroupAttributes" */
  action?: "ModifyTargetGroupAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** The target group attributes. */
  attributes: TargetGroupAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTargetGroupAttributesRequestSchema: Schema<ActionModifyTargetGroupAttributesRequest> =
  s.object<ActionModifyTargetGroupAttributesRequest>(
    {
      action: s.defaulted(s.literal("ModifyTargetGroupAttributes"), "ModifyTargetGroupAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      targetGroupArn: s.string(),
      attributes: s.array(s.lazy(() => targetGroupAttributeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetGroupArn: "TargetGroupArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
