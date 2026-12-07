import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRuleInput = {
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRuleInputSchema: Schema<DeleteRuleInput> = s.object<DeleteRuleInput>(
  {
    ruleArn: s.string(),
    _keysMap: {
      ruleArn: "RuleArn",
    },
  },
  { additionalProperties: s.json() },
);
