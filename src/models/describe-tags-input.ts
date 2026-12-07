import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTagsInput = {
  /**
   * The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a
   * single call.
   */
  resourceArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsInputSchema: Schema<DescribeTagsInput> = s.object<DescribeTagsInput>(
  {
    resourceArns: s.array(s.string()),
    _keysMap: {
      resourceArns: "ResourceArns",
    },
  },
  { additionalProperties: s.json() },
);
