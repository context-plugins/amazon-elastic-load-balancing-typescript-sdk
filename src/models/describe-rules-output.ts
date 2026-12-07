import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type DescribeRulesOutput = {
  /** Information about the rules. */
  rules?: Rule[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRulesOutputSchema: Schema<DescribeRulesOutput> = s.object<DescribeRulesOutput>(
  {
    rules: s.optional(s.array(s.lazy(() => ruleSchema))),
    nextMarker: s.optional(s.string()),
    _keysMap: {
      rules: "Rules",
      nextMarker: "NextMarker",
    },
  },
  { additionalProperties: s.json() },
);
