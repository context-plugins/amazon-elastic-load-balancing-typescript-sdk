import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  minimumLoadBalancerCapacitySchema,
  type MinimumLoadBalancerCapacity,
} from "./minimum-load-balancer-capacity.js";
import {
  zonalCapacityReservationStateSchema,
  type ZonalCapacityReservationState,
} from "./zonal-capacity-reservation-state.js";

export type DescribeCapacityReservationOutput = {
  /** The last time the capacity reservation was modified. */
  lastModifiedTime?: Date;
  /** The amount of daily capacity decreases remaining. */
  decreaseRequestsRemaining?: number;
  minimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  /** The state of the capacity reservation. */
  capacityReservationState?: ZonalCapacityReservationState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationOutputSchema: Schema<DescribeCapacityReservationOutput> =
  s.object<DescribeCapacityReservationOutput>(
    {
      lastModifiedTime: s.optional(s.dateTime()),
      decreaseRequestsRemaining: s.optional(s.int()),
      minimumLoadBalancerCapacity: s.optional(s.lazy(() => minimumLoadBalancerCapacitySchema)),
      capacityReservationState: s.optional(s.array(s.lazy(() => zonalCapacityReservationStateSchema))),
      _keysMap: {
        lastModifiedTime: "LastModifiedTime",
        decreaseRequestsRemaining: "DecreaseRequestsRemaining",
        minimumLoadBalancerCapacity: "MinimumLoadBalancerCapacity",
        capacityReservationState: "CapacityReservationState",
      },
    },
    { additionalProperties: s.json() },
  );
