import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetGroupSchema, type TargetGroup } from "./target-group.js";

export type DescribeTargetGroupsOutput = {
  /** Information about the target groups. */
  targetGroups?: TargetGroup[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTargetGroupsOutputSchema: Schema<DescribeTargetGroupsOutput> =
  s.object<DescribeTargetGroupsOutput>(
    {
      targetGroups: s.optional(s.array(s.lazy(() => targetGroupSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        targetGroups: "TargetGroups",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
