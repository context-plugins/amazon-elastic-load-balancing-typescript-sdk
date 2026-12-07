import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitSchema, type Limit } from "./limit.js";

export type DescribeAccountLimitsOutput = {
  /** Information about the limits. */
  limits?: Limit[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountLimitsOutputSchema: Schema<DescribeAccountLimitsOutput> =
  s.object<DescribeAccountLimitsOutput>(
    {
      limits: s.optional(s.array(s.lazy(() => limitSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        limits: "Limits",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
