import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetResourcePolicyRequest = {
  /** @default "GetResourcePolicy" */
  action?: "GetResourcePolicy";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetResourcePolicyRequestSchema: Schema<ActionGetResourcePolicyRequest> =
  s.object<ActionGetResourcePolicyRequest>(
    {
      action: s.defaulted(s.literal("GetResourcePolicy"), "GetResourcePolicy"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      resourceArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
