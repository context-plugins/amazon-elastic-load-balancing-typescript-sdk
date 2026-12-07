import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRulesInput = {
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn?: string;
  /** The Amazon Resource Names (ARN) of the rules. */
  ruleArns?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRulesInputSchema: Schema<DescribeRulesInput> = s.object<DescribeRulesInput>(
  {
    listenerArn: s.optional(s.string()),
    ruleArns: s.optional(s.array(s.string())),
    marker: s.optional(s.string()),
    pageSize: s.optional(s.int()),
    _keysMap: {
      listenerArn: "ListenerArn",
      ruleArns: "RuleArns",
      marker: "Marker",
      pageSize: "PageSize",
    },
  },
  { additionalProperties: s.json() },
);
