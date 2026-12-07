import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type SetRulePrioritiesOutput = {
  /** Information about the rules. */
  rules?: Rule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRulePrioritiesOutputSchema: Schema<SetRulePrioritiesOutput> =
  s.object<SetRulePrioritiesOutput>(
    {
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      _keysMap: {
        rules: "Rules",
      },
    },
    { additionalProperties: s.json() },
  );
