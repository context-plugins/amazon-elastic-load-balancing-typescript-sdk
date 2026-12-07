import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  minimumLoadBalancerCapacitySchema,
  type MinimumLoadBalancerCapacity,
} from "./minimum-load-balancer-capacity.js";

export type ModifyCapacityReservationInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  minimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  /** Resets the capacity reservation. */
  resetCapacityReservation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyCapacityReservationInputSchema: Schema<ModifyCapacityReservationInput> =
  s.object<ModifyCapacityReservationInput>(
    {
      loadBalancerArn: s.string(),
      minimumLoadBalancerCapacity: s.optional(s.lazy(() => minimumLoadBalancerCapacitySchema)),
      resetCapacityReservation: s.optional(s.boolean()),
      _keysMap: {
        loadBalancerArn: "LoadBalancerArn",
        minimumLoadBalancerCapacity: "MinimumLoadBalancerCapacity",
        resetCapacityReservation: "ResetCapacityReservation",
      },
    },
    { additionalProperties: s.json() },
  );
