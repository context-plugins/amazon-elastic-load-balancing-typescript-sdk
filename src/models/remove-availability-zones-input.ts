import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveAvailabilityZonesInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The Availability Zones. */
  availabilityZones: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAvailabilityZonesInputSchema: Schema<RemoveAvailabilityZonesInput> =
  s.object<RemoveAvailabilityZonesInput>(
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
