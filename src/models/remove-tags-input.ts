import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsInput = {
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArns: string[];
  /** The tag keys for the tags to remove. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsInputSchema: Schema<RemoveTagsInput> = s.object<RemoveTagsInput>(
  {
    resourceArns: s.array(s.string()),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArns: "ResourceArns",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
