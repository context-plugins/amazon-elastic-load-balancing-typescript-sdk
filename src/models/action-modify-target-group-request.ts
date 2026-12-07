import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  healthCheckProtocolVariantOyapegSchema,
  type HealthCheckProtocolVariantOyapeg,
} from "./health-check-protocol-variant-oyapeg.js";
import { matcherSchema, type Matcher } from "./matcher.js";

export type ActionModifyTargetGroupRequest = {
  /** @default "ModifyTargetGroup" */
  action?: "ModifyTargetGroup";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn: string;
  /**
   * The protocol the load balancer uses when performing health checks on targets. For Application
   * Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the
   * default is TCP. The TCP protocol is not supported for health checks if the protocol of the
   * target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the
   * target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC
   * protocols are not supported for health checks.
   */
  healthCheckProtocol?: HealthCheckProtocolVariantOyapeg;
  /** The port the load balancer uses when performing health checks on targets. */
  healthCheckPort?: string;
  /**
   * [HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2
   * protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom
   * health check method with the format /package.service/method. The default is /Amazon Web
   * Services.ALB/healthcheck.
   */
  healthCheckPath?: string;
  /**
   * Indicates whether health checks are enabled. If the target type is lambda, health checks are
   * disabled by default but can be enabled. If the target type is instance, ip, or alb, health
   * checks are always enabled and can't be disabled.
   */
  healthCheckEnabled?: boolean;
  /** The approximate amount of time, in seconds, between health checks of an individual target. */
  healthCheckIntervalSeconds?: number;
  /**
   * [HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a
   * failed health check.
   */
  healthCheckTimeoutSeconds?: number;
  /**
   * The number of consecutive health checks successes required before considering an unhealthy
   * target healthy.
   */
  healthyThresholdCount?: number;
  /**
   * The number of consecutive health check failures required before considering the target
   * unhealthy.
   */
  unhealthyThresholdCount?: number;
  matcher?: Matcher;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTargetGroupRequestSchema: Schema<ActionModifyTargetGroupRequest> =
  s.object<ActionModifyTargetGroupRequest>(
    {
      action: s.defaulted(s.literal("ModifyTargetGroup"), "ModifyTargetGroup"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      targetGroupArn: s.string(),
      healthCheckProtocol: s.optional(s.lazy(() => healthCheckProtocolVariantOyapegSchema)),
      healthCheckPort: s.optional(s.string()),
      healthCheckPath: s.optional(s.string()),
      healthCheckEnabled: s.optional(s.boolean()),
      healthCheckIntervalSeconds: s.optional(s.int()),
      healthCheckTimeoutSeconds: s.optional(s.int()),
      healthyThresholdCount: s.optional(s.int()),
      unhealthyThresholdCount: s.optional(s.int()),
      matcher: s.optional(s.lazy(() => matcherSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetGroupArn: "TargetGroupArn",
        healthCheckProtocol: "HealthCheckProtocol",
        healthCheckPort: "HealthCheckPort",
        healthCheckPath: "HealthCheckPath",
        healthCheckEnabled: "HealthCheckEnabled",
        healthCheckIntervalSeconds: "HealthCheckIntervalSeconds",
        healthCheckTimeoutSeconds: "HealthCheckTimeoutSeconds",
        healthyThresholdCount: "HealthyThresholdCount",
        unhealthyThresholdCount: "UnhealthyThresholdCount",
        matcher: "Matcher",
      },
    },
    { additionalProperties: s.json() },
  );
