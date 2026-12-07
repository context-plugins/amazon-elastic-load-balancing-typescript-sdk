import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddAvailabilityZonesInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The Availability Zones. These must be in the same region as the load balancer. */
  availabilityZones: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addAvailabilityZonesInputSchema: Schema<AddAvailabilityZonesInput> =
  s.object<AddAvailabilityZonesInput>(
    {
      loadBalancerName: s.string(),
      availabilityZones: s.array(s.string()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
