import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type DeregisterEndPointsOutput = {
  /** The remaining instances registered with the load balancer. */
  instances?: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterEndPointsOutputSchema: Schema<DeregisterEndPointsOutput> =
  s.object<DeregisterEndPointsOutput>(
    {
      instances: s.optional(s.array(s.lazy(() => instanceSchema))),
      _keysMap: {
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
