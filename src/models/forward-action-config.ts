import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  targetGroupStickinessConfigSchema,
  type TargetGroupStickinessConfig,
} from "./target-group-stickiness-config.js";
import { targetGroupTupleSchema, type TargetGroupTuple } from "./target-group-tuple.js";

export type ForwardActionConfig = {
  /** The target groups. */
  targetGroups?: TargetGroupTuple[];
  targetGroupStickinessConfig?: TargetGroupStickinessConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forwardActionConfigSchema: Schema<ForwardActionConfig> = s.object<ForwardActionConfig>(
  {
    targetGroups: s.optional(s.array(s.lazy(() => targetGroupTupleSchema))),
    targetGroupStickinessConfig: s.optional(s.lazy(() => targetGroupStickinessConfigSchema)),
    _keysMap: {
      targetGroups: "TargetGroups",
      targetGroupStickinessConfig: "TargetGroupStickinessConfig",
    },
  },
  { additionalProperties: s.json() },
);
