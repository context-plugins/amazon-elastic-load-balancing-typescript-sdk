import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsInput = {
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArns: string[];
  /** The tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsInputSchema: Schema<AddTagsInput> = s.object<AddTagsInput>(
  {
    resourceArns: s.array(s.string()),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArns: "ResourceArns",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
