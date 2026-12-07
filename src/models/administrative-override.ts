import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";
import { stateSchema, type State } from "./state.js";

export type AdministrativeOverride = {
  /** The state of the override. */
  state?: State;
  /** The reason code for the state. */
  reason?: Reason;
  /** A description of the override state that provides additional details. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const administrativeOverrideSchema: Schema<AdministrativeOverride> = s.object<AdministrativeOverride>(
  {
    state: s.optional(s.lazy(() => stateSchema)),
    reason: s.optional(s.lazy(() => reasonSchema)),
    description: s.optional(s.string()),
    _keysMap: {
      state: "State",
      reason: "Reason",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
