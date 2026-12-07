import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason code for the state. */
export const Reason = {
  AdministrativeOverrideUnknown: "AdministrativeOverride.Unknown",
  AdministrativeOverrideNoOverride: "AdministrativeOverride.NoOverride",
  AdministrativeOverrideZonalShiftActive: "AdministrativeOverride.ZonalShiftActive",
  AdministrativeOverrideZonalShiftDelegatedToDns: "AdministrativeOverride.ZonalShiftDelegatedToDns",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
