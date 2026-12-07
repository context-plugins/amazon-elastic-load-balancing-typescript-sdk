import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";

export type DescribeEndPointStateOutput = {
  /** Information about the health of the instances. */
  instanceStates?: InstanceState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndPointStateOutputSchema: Schema<DescribeEndPointStateOutput> =
  s.object<DescribeEndPointStateOutput>(
    {
      instanceStates: s.optional(s.array(s.lazy(() => instanceStateSchema))),
      _keysMap: {
        instanceStates: "InstanceStates",
      },
    },
    { additionalProperties: s.json() },
  );
