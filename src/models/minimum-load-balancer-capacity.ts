import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MinimumLoadBalancerCapacity = {
  /** The number of capacity units. */
  capacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const minimumLoadBalancerCapacitySchema: Schema<MinimumLoadBalancerCapacity> =
  s.object<MinimumLoadBalancerCapacity>(
    {
      capacityUnits: s.optional(s.int()),
      _keysMap: {
        capacityUnits: "CapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
