import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonTargetHealthSchema, type ReasonTargetHealth } from "./reason-target-health.js";
import { stateTargetHealthSchema, type StateTargetHealth } from "./state-target-health.js";

export type TargetHealth = {
  /** The state of the target. */
  state?: StateTargetHealth;
  /**
   * The reason code. If the target state is healthy, a reason code is not provided. If the target
   * state is initial, the reason code can be one of the following values:
   * Elb.RegistrationInProgress - The target is in the process of being registered with the load
   * balancer. Elb.InitialHealthChecking - The load balancer is still sending the target the minimum
   * number of health checks required to determine its health status. If the target state is
   * unhealthy, the reason code can be one of the following values: Target.ResponseCodeMismatch -
   * The health checks did not return an expected HTTP code. Target.Time
   */
  reason?: ReasonTargetHealth;
  /**
   * A description of the target health that provides additional details. If the state is healthy, a
   * description is not provided.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetHealthSchema: Schema<TargetHealth> = s.object<TargetHealth>(
  {
    state: s.optional(s.lazy(() => stateTargetHealthSchema)),
    reason: s.optional(s.lazy(() => reasonTargetHealthSchema)),
    description: s.optional(s.string()),
    _keysMap: {
      state: "State",
      reason: "Reason",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
