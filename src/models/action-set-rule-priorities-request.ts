import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulePriorityPairSchema, type RulePriorityPair } from "./rule-priority-pair.js";

export type ActionSetRulePrioritiesRequest = {
  /** @default "SetRulePriorities" */
  action?: "SetRulePriorities";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The rule priorities. */
  rulePriorities: RulePriorityPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetRulePrioritiesRequestSchema: Schema<ActionSetRulePrioritiesRequest> =
  s.object<ActionSetRulePrioritiesRequest>(
    {
      action: s.defaulted(s.literal("SetRulePriorities"), "SetRulePriorities"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      rulePriorities: s.array(s.lazy(() => rulePriorityPairSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        rulePriorities: "RulePriorities",
      },
    },
    { additionalProperties: s.json() },
  );
