import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupAttributeSchema, type TargetGroupAttribute } from "./target-group-attribute.js";

export type ModifyTargetGroupAttributesInput = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /** The target group attributes. */
  attributes: TargetGroupAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTargetGroupAttributesInputSchema: Schema<ModifyTargetGroupAttributesInput> =
  s.object<ModifyTargetGroupAttributesInput>(
    {
      targetGroupArn: s.string(),
      attributes: s.array(s.lazy(() => targetGroupAttributeSchema)),
      _keysMap: {
        targetGroupArn: "TargetGroupArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
