import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";

export type ConfigureHealthCheckInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  healthCheck: HealthCheck;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configureHealthCheckInputSchema: Schema<ConfigureHealthCheckInput> =
  s.object<ConfigureHealthCheckInput>(
    {
      loadBalancerName: s.string(),
      healthCheck: healthCheckSchema,
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        healthCheck: "HealthCheck",
      },
    },
    { additionalProperties: s.json() },
  );
