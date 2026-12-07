import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagDescriptionSchema, type TagDescription } from "./tag-description.js";

export type DescribeTagsOutput = {
  /** Information about the tags. */
  tagDescriptions?: TagDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTagsOutputSchema: Schema<DescribeTagsOutput> = s.object<DescribeTagsOutput>(
  {
    tagDescriptions: s.optional(s.array(s.lazy(() => tagDescriptionSchema))),
    _keysMap: {
      tagDescriptions: "TagDescriptions",
    },
  },
  { additionalProperties: s.json() },
);
