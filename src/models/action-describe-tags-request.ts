import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTagsRequest = {
  /** @default "DescribeTags" */
  action?: "DescribeTags";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /**
   * The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a
   * single call.
   */
  resourceArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTagsRequestSchema: Schema<ActionDescribeTagsRequest> =
  s.object<ActionDescribeTagsRequest>(
    {
      action: s.defaulted(s.literal("DescribeTags"), "DescribeTags"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      resourceArns: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceArns: "ResourceArns",
      },
    },
    { additionalProperties: s.json() },
  );
