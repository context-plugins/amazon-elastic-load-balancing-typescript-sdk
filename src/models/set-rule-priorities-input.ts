import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulePriorityPairSchema, type RulePriorityPair } from "./rule-priority-pair.js";

export type SetRulePrioritiesInput = {
  /** The rule priorities. */
  rulePriorities: RulePriorityPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRulePrioritiesInputSchema: Schema<SetRulePrioritiesInput> = s.object<SetRulePrioritiesInput>(
  {
    rulePriorities: s.array(s.lazy(() => rulePriorityPairSchema)),
    _keysMap: {
      rulePriorities: "RulePriorities",
    },
  },
  { additionalProperties: s.json() },
);
