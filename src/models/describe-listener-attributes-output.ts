import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerAttributeSchema, type ListenerAttribute } from "./listener-attribute.js";

export type DescribeListenerAttributesOutput = {
  /** Information about the listener attributes. */
  attributes?: ListenerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeListenerAttributesOutputSchema: Schema<DescribeListenerAttributesOutput> =
  s.object<DescribeListenerAttributesOutput>(
    {
      attributes: s.optional(s.array(s.lazy(() => listenerAttributeSchema))),
      _keysMap: {
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
