import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether anomaly mitigation is in progress. */
export const MitigationInEffect = {
  Yes: "yes",
  No: "no",
} as const;
export type MitigationInEffect = (typeof MitigationInEffect)[keyof typeof MitigationInEffect] | (string & {});

export const mitigationInEffectSchema: EnumSchema<MitigationInEffect> =
  s.enumOf<MitigationInEffect>(MitigationInEffect);
