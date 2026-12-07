import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mitigationInEffectSchema, type MitigationInEffect } from "./mitigation-in-effect.js";
import { resultSchema, type Result } from "./result.js";

export type AnomalyDetection = {
  /** The latest anomaly detection result. */
  result?: Result;
  /** Indicates whether anomaly mitigation is in progress. */
  mitigationInEffect?: MitigationInEffect;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyDetectionSchema: Schema<AnomalyDetection> = s.object<AnomalyDetection>(
  {
    result: s.optional(s.lazy(() => resultSchema)),
    mitigationInEffect: s.optional(s.lazy(() => mitigationInEffectSchema)),
    _keysMap: {
      result: "Result",
      mitigationInEffect: "MitigationInEffect",
    },
  },
  { additionalProperties: s.json() },
);
