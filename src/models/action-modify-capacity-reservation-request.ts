import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  minimumLoadBalancerCapacitySchema,
  type MinimumLoadBalancerCapacity,
} from "./minimum-load-balancer-capacity.js";

export type ActionModifyCapacityReservationRequest = {
  /** @default "ModifyCapacityReservation" */
  action?: "ModifyCapacityReservation";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  minimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  /** Resets the capacity reservation. */
  resetCapacityReservation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyCapacityReservationRequestSchema: Schema<ActionModifyCapacityReservationRequest> =
  s.object<ActionModifyCapacityReservationRequest>(
    {
      action: s.defaulted(s.literal("ModifyCapacityReservation"), "ModifyCapacityReservation"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      minimumLoadBalancerCapacity: s.optional(s.lazy(() => minimumLoadBalancerCapacitySchema)),
      resetCapacityReservation: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        minimumLoadBalancerCapacity: "MinimumLoadBalancerCapacity",
        resetCapacityReservation: "ResetCapacityReservation",
      },
    },
    { additionalProperties: s.json() },
  );
