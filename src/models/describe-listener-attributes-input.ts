import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeListenerAttributesInput = {
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeListenerAttributesInputSchema: Schema<DescribeListenerAttributesInput> =
  s.object<DescribeListenerAttributesInput>(
    {
      listenerArn: s.string(),
      _keysMap: {
        listenerArn: "ListenerArn",
      },
    },
    { additionalProperties: s.json() },
  );
