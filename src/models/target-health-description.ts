import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { administrativeOverrideSchema, type AdministrativeOverride } from "./administrative-override.js";
import { anomalyDetectionSchema, type AnomalyDetection } from "./anomaly-detection.js";
import { targetDescriptionSchema, type TargetDescription } from "./target-description.js";
import { targetHealthSchema, type TargetHealth } from "./target-health.js";

export type TargetHealthDescription = {
  target?: TargetDescription;
  /** The port to use to connect with the target. */
  healthCheckPort?: string;
  targetHealth?: TargetHealth;
  anomalyDetection?: AnomalyDetection;
  administrativeOverride?: AdministrativeOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetHealthDescriptionSchema: Schema<TargetHealthDescription> =
  s.object<TargetHealthDescription>(
    {
      target: s.optional(s.lazy(() => targetDescriptionSchema)),
      healthCheckPort: s.optional(s.string()),
      targetHealth: s.optional(s.lazy(() => targetHealthSchema)),
      anomalyDetection: s.optional(s.lazy(() => anomalyDetectionSchema)),
      administrativeOverride: s.optional(s.lazy(() => administrativeOverrideSchema)),
      _keysMap: {
        target: "Target",
        healthCheckPort: "HealthCheckPort",
        targetHealth: "TargetHealth",
        anomalyDetection: "AnomalyDetection",
        administrativeOverride: "AdministrativeOverride",
      },
    },
    { additionalProperties: s.json() },
  );
