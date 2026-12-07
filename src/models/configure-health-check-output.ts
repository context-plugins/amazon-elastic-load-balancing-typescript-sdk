import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";

export type ConfigureHealthCheckOutput = {
  healthCheck?: HealthCheck;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureHealthCheckOutputSchema: Schema<ConfigureHealthCheckOutput> =
  s.object<ConfigureHealthCheckOutput>(
    {
      healthCheck: s.optional(s.lazy(() => healthCheckSchema)),
      _keysMap: {
        healthCheck: "HealthCheck",
      },
    },
    { additionalProperties: s.json() },
  );
