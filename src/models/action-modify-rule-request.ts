import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { ruleConditionSchema, type RuleCondition } from "./rule-condition.js";
import { ruleTransformSchema, type RuleTransform } from "./rule-transform.js";

export type ActionModifyRuleRequest = {
  /** @default "ModifyRule" */
  action?: "ModifyRule";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  /** The conditions. */
  conditions?: RuleCondition[];
  /** The actions. */
  actions?: Action[];
  /**
   * The transforms to apply to requests that match this rule. You can add one host header rewrite
   * transform and one URL rewrite transform. If you specify Transforms, you can't specify
   * ResetTransforms.
   */
  transforms?: RuleTransform[];
  /**
   * Indicates whether to remove all transforms from the rule. If you specify ResetTransforms, you
   * can't specify Transforms.
   */
  resetTransforms?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyRuleRequestSchema: Schema<ActionModifyRuleRequest> =
  s.object<ActionModifyRuleRequest>(
    {
      action: s.defaulted(s.literal("ModifyRule"), "ModifyRule"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      ruleArn: s.string(),
      conditions: s.optional(s.array(s.lazy(() => ruleConditionSchema))),
      actions: s.optional(s.array(s.lazy(() => actionSchema))),
      transforms: s.optional(s.array(s.lazy(() => ruleTransformSchema))),
      resetTransforms: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        ruleArn: "RuleArn",
        conditions: "Conditions",
        actions: "Actions",
        transforms: "Transforms",
        resetTransforms: "ResetTransforms",
      },
    },
    { additionalProperties: s.json() },
  );
