import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { ruleConditionSchema, type RuleCondition } from "./rule-condition.js";
import { ruleTransformSchema, type RuleTransform } from "./rule-transform.js";

export type Rule = {
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn?: string;
  /** The priority. */
  priority?: string;
  /**
   * The conditions. Each rule can include zero or one of the following conditions:
   * http-request-method, host-header, path-pattern, and source-ip, and zero or more of the
   * following conditions: http-header and query-string.
   */
  conditions?: RuleCondition[];
  /**
   * The actions. Each rule must include exactly one of the following types of actions: forward,
   * redirect, or fixed-response, and it must be the last action to be performed.
   */
  actions?: Action[];
  /** Indicates whether this is the default rule. */
  isDefault?: boolean;
  /** The transforms for the rule. */
  transforms?: RuleTransform[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    ruleArn: s.optional(s.string()),
    priority: s.optional(s.string()),
    conditions: s.optional(s.array(s.lazy(() => ruleConditionSchema))),
    actions: s.optional(s.array(s.lazy(() => actionSchema))),
    isDefault: s.optional(s.boolean()),
    transforms: s.optional(s.array(s.lazy(() => ruleTransformSchema))),
    _keysMap: {
      ruleArn: "RuleArn",
      priority: "Priority",
      conditions: "Conditions",
      actions: "Actions",
      isDefault: "IsDefault",
      transforms: "Transforms",
    },
  },
  { additionalProperties: s.json() },
);
