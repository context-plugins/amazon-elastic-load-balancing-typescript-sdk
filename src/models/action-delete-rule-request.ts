import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRuleRequest = {
  /** @default "DeleteRule" */
  action?: "DeleteRule";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteRuleRequestSchema: Schema<ActionDeleteRuleRequest> =
  s.object<ActionDeleteRuleRequest>(
    {
      action: s.defaulted(s.literal("DeleteRule"), "DeleteRule"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      ruleArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        ruleArn: "RuleArn",
      },
    },
    { additionalProperties: s.json() },
  );
