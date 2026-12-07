import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HealthCheck = {
  /**
   * The instance being checked. The protocol is either TCP, HTTP, HTTPS, or SSL. The range of valid
   * ports is one (1) through 65535. TCP is the default, specified as a TCP: port pair, for example
   * "TCP:5000". In this case, a health check simply attempts to open a TCP connection to the
   * instance on the specified port. Failure to connect within the configured timeout is considered
   * unhealthy. SSL is also specified as SSL: port pair, for example, SSL:5000. For HTTP/HTTPS, you
   * must include a ping path in the string. HTTP is specified as a HTTP:port;/;PathToPing;
   * grouping, for example "HTTP:80/weather/us/w
   */
  target: string;
  /** The approximate interval, in seconds, between health checks of an individual instance. */
  interval: number;
  /**
   * The amount of time, in seconds, during which no response means a failed health check. This
   * value must be less than the Interval value.
   */
  timeout: number;
  /**
   * The number of consecutive health check failures required before moving the instance to the
   * Unhealthy state.
   */
  unhealthyThreshold: number;
  /**
   * The number of consecutive health checks successes required before moving the instance to the
   * Healthy state.
   */
  healthyThreshold: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthCheckSchema: Schema<HealthCheck> = s.object<HealthCheck>(
  {
    target: s.string(),
    interval: s.int(),
    timeout: s.int(),
    unhealthyThreshold: s.int(),
    healthyThreshold: s.int(),
    _keysMap: {
      target: "Target",
      interval: "Interval",
      timeout: "Timeout",
      unhealthyThreshold: "UnhealthyThreshold",
      healthyThreshold: "HealthyThreshold",
    },
  },
  { additionalProperties: s.json() },
);
