import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddAvailabilityZonesOutput = {
  /** The updated list of Availability Zones for the load balancer. */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addAvailabilityZonesOutputSchema: Schema<AddAvailabilityZonesOutput> =
  s.object<AddAvailabilityZonesOutput>(
    {
      availabilityZones: s.optional(s.array(s.string())),
      _keysMap: {
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
