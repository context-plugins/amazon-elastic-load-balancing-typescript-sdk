import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the target. */
export const StateTargetHealth = {
  Initial: "initial",
  Healthy: "healthy",
  Unhealthy: "unhealthy",
  UnhealthyDraining: "unhealthy.draining",
  Unused: "unused",
  Draining: "draining",
  Unavailable: "unavailable",
} as const;
export type StateTargetHealth = (typeof StateTargetHealth)[keyof typeof StateTargetHealth] | (string & {});

export const stateTargetHealthSchema: EnumSchema<StateTargetHealth> =
  s.enumOf<StateTargetHealth>(StateTargetHealth);
