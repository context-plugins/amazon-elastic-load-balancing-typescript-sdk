import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupSchema, type TargetGroup } from "./target-group.js";

export type ModifyTargetGroupOutput = {
  /** Information about the modified target group. */
  targetGroups?: TargetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTargetGroupOutputSchema: Schema<ModifyTargetGroupOutput> =
  s.object<ModifyTargetGroupOutput>(
    {
      targetGroups: s.optional(s.array(s.lazy(() => targetGroupSchema))),
      _keysMap: {
        targetGroups: "TargetGroups",
      },
    },
    { additionalProperties: s.json() },
  );
