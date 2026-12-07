import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionAddTagsRequest = {
  /** @default "AddTags" */
  action?: "AddTags";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArns: string[];
  /** The tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAddTagsRequestSchema: Schema<ActionAddTagsRequest> = s.object<ActionAddTagsRequest>(
  {
    action: s.defaulted(s.literal("AddTags"), "AddTags"),
    version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
    resourceArns: s.array(s.string()),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      action: "Action",
      version: "Version",
      resourceArns: "ResourceArns",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
