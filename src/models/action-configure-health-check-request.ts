import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthCheckSchema, type HealthCheck } from "./health-check.js";

export type ActionConfigureHealthCheckRequest = {
  /** @default "ConfigureHealthCheck" */
  action?: "ConfigureHealthCheck";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  healthCheck: HealthCheck;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionConfigureHealthCheckRequestSchema: Schema<ActionConfigureHealthCheckRequest> =
  s.object<ActionConfigureHealthCheckRequest>(
    {
      action: s.defaulted(s.literal("ConfigureHealthCheck"), "ConfigureHealthCheck"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      healthCheck: healthCheckSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        healthCheck: "HealthCheck",
      },
    },
    { additionalProperties: s.json() },
  );
