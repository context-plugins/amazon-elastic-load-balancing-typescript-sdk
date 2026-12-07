import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetHealthDescriptionSchema, type TargetHealthDescription } from "./target-health-description.js";

export type DescribeTargetHealthOutput = {
  /** Information about the health of the targets. */
  targetHealthDescriptions?: TargetHealthDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTargetHealthOutputSchema: Schema<DescribeTargetHealthOutput> =
  s.object<DescribeTargetHealthOutput>(
    {
      targetHealthDescriptions: s.optional(s.array(s.lazy(() => targetHealthDescriptionSchema))),
      _keysMap: {
        targetHealthDescriptions: "TargetHealthDescriptions",
      },
    },
    { additionalProperties: s.json() },
  );
