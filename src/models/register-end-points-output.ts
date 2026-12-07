import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type RegisterEndPointsOutput = {
  /** The updated list of instances for the load balancer. */
  instances?: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerEndPointsOutputSchema: Schema<RegisterEndPointsOutput> =
  s.object<RegisterEndPointsOutput>(
    {
      instances: s.optional(s.array(s.lazy(() => instanceSchema))),
      _keysMap: {
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
