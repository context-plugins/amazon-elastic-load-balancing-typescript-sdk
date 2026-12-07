import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type CreateRuleOutput = {
  /** Information about the rule. */
  rules?: Rule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleOutputSchema: Schema<CreateRuleOutput> = s.object<CreateRuleOutput>(
  {
    rules: s.optional(s.array(s.lazy(() => ruleSchema))),
    _keysMap: {
      rules: "Rules",
    },
  },
  { additionalProperties: s.json() },
);
