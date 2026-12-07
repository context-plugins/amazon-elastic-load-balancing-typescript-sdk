import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { ruleConditionSchema, type RuleCondition } from "./rule-condition.js";
import { ruleTransformSchema, type RuleTransform } from "./rule-transform.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateRuleRequest = {
  /** @default "CreateRule" */
  action?: "CreateRule";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /** The conditions. */
  conditions: RuleCondition[];
  /** The rule priority. A listener can't have multiple rules with the same priority. */
  priority: number;
  /** The actions. */
  actions: Action[];
  /** The tags to assign to the rule. */
  tags?: Tag[];
  /**
   * The transforms to apply to requests that match this rule. You can add one host header rewrite
   * transform and one URL rewrite transform.
   */
  transforms?: RuleTransform[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRuleRequestSchema: Schema<ActionCreateRuleRequest> =
  s.object<ActionCreateRuleRequest>(
    {
      action: s.defaulted(s.literal("CreateRule"), "CreateRule"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      conditions: s.array(s.lazy(() => ruleConditionSchema)),
      priority: s.int(),
      actions: s.array(s.lazy(() => actionSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      transforms: s.optional(s.array(s.lazy(() => ruleTransformSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
        conditions: "Conditions",
        priority: "Priority",
        actions: "Actions",
        tags: "Tags",
        transforms: "Transforms",
      },
    },
    { additionalProperties: s.json() },
  );
