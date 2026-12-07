import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupAttributeSchema, type TargetGroupAttribute } from "./target-group-attribute.js";

export type DescribeTargetGroupAttributesOutput = {
  /** Information about the target group attributes */
  attributes?: TargetGroupAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTargetGroupAttributesOutputSchema: Schema<DescribeTargetGroupAttributesOutput> =
  s.object<DescribeTargetGroupAttributesOutput>(
    {
      attributes: s.optional(s.array(s.lazy(() => targetGroupAttributeSchema))),
      _keysMap: {
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
