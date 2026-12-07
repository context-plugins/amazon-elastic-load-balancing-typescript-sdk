import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccountLimitsInput = {
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountLimitsInputSchema: Schema<DescribeAccountLimitsInput> =
  s.object<DescribeAccountLimitsInput>(
    {
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
