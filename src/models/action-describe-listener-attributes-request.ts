import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeListenerAttributesRequest = {
  /** @default "DescribeListenerAttributes" */
  action?: "DescribeListenerAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeListenerAttributesRequestSchema: Schema<ActionDescribeListenerAttributesRequest> =
  s.object<ActionDescribeListenerAttributesRequest>(
    {
      action: s.defaulted(s.literal("DescribeListenerAttributes"), "DescribeListenerAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
      },
    },
    { additionalProperties: s.json() },
  );
