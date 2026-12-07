import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the override. */
export const State = {
  Unknown: "unknown",
  NoOverride: "no_override",
  ZonalShiftActive: "zonal_shift_active",
  ZonalShiftDelegatedToDns: "zonal_shift_delegated_to_dns",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
