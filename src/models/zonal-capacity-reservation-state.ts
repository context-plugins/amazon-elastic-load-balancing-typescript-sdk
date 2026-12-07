import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationStatusSchema,
  type CapacityReservationStatus,
} from "./capacity-reservation-status.js";

export type ZonalCapacityReservationState = {
  state?: CapacityReservationStatus;
  /** Information about the Availability Zone. */
  availabilityZone?: string;
  /** The number of effective capacity units. */
  effectiveCapacityUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const zonalCapacityReservationStateSchema: Schema<ZonalCapacityReservationState> =
  s.object<ZonalCapacityReservationState>(
    {
      state: s.optional(s.lazy(() => capacityReservationStatusSchema)),
      availabilityZone: s.optional(s.string()),
      effectiveCapacityUnits: s.optional(s.float64()),
      _keysMap: {
        state: "State",
        availabilityZone: "AvailabilityZone",
        effectiveCapacityUnits: "EffectiveCapacityUnits",
      },
    },
    { additionalProperties: s.json() },
  );
