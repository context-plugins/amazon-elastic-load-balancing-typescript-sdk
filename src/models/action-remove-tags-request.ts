import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveTagsRequest = {
  /** @default "RemoveTags" */
  action?: "RemoveTags";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArns: string[];
  /** The tag keys for the tags to remove. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveTagsRequestSchema: Schema<ActionRemoveTagsRequest> =
  s.object<ActionRemoveTagsRequest>(
    {
      action: s.defaulted(s.literal("RemoveTags"), "RemoveTags"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      resourceArns: s.array(s.string()),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceArns: "ResourceArns",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
