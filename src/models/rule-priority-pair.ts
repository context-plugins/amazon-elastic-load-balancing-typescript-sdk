import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RulePriorityPair = {
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn?: string;
  /** The rule priority. */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulePriorityPairSchema: Schema<RulePriorityPair> = s.object<RulePriorityPair>(
  {
    ruleArn: s.optional(s.string()),
    priority: s.optional(s.int()),
    _keysMap: {
      ruleArn: "RuleArn",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
