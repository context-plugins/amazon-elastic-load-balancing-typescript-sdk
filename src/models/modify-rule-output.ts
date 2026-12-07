import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type ModifyRuleOutput = {
  /** Information about the modified rule. */
  rules?: Rule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyRuleOutputSchema: Schema<ModifyRuleOutput> = s.object<ModifyRuleOutput>(
  {
    rules: s.optional(s.array(s.lazy(() => ruleSchema))),
    _keysMap: {
      rules: "Rules",
    },
  },
  { additionalProperties: s.json() },
);
