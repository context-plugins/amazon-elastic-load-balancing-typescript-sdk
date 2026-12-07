import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  healthCheckProtocolTargetGroupSchema,
  type HealthCheckProtocolTargetGroup,
} from "./health-check-protocol-target-group.js";
import {
  ipAddressTypeElasticLoadBalancingTargetGroupsApiSchema,
  type IpAddressTypeElasticLoadBalancingTargetGroupsApi,
} from "./ip-address-type-elastic-load-balancing-target-groups-api.js";
import { matcherSchema, type Matcher } from "./matcher.js";
import { protocolTargetGroupSchema, type ProtocolTargetGroup } from "./protocol-target-group.js";
import { targetTypeTargetGroupSchema, type TargetTypeTargetGroup } from "./target-type-target-group.js";

export type TargetGroup = {
  /** The Amazon Resource Name (ARN) of the target group. */
  targetGroupArn?: string;
  /** The name of the target group. */
  targetGroupName?: string;
  /** The protocol to use for routing traffic to the targets. */
  protocol?: ProtocolTargetGroup;
  /**
   * The port on which the targets are listening. This parameter is not used if the target is a
   * Lambda function.
   */
  port?: number;
  /** The ID of the VPC for the targets. */
  vpcId?: string;
  /**
   * The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are
   * not supported for health checks.
   */
  healthCheckProtocol?: HealthCheckProtocolTargetGroup;
  /** The port to use to connect with the target. */
  healthCheckPort?: string;
  /** Indicates whether health checks are enabled. */
  healthCheckEnabled?: boolean;
  /** The approximate amount of time, in seconds, between health checks of an individual target. */
  healthCheckIntervalSeconds?: number;
  /** The amount of time, in seconds, during which no response means a failed health check. */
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
  /** The destination for health checks on the targets. */
  healthCheckPath?: string;
  matcher?: Matcher;
  /**
   * The Amazon Resource Name (ARN) of the load balancer that routes traffic to this target group.
   * You can use each target group with only one load balancer.
   */
  loadBalancerArns?: string[];
  /**
   * The type of target that you must specify when registering targets with this target group. The
   * possible values are instance (register targets by instance ID), ip (register targets by IP
   * address), lambda (register a single Lambda function as a target), or alb (register a single
   * Application Load Balancer as a target).
   */
  targetType?: TargetTypeTargetGroup;
  /** [HTTP/HTTPS protocol] The protocol version. The possible values are GRPC, HTTP1, and HTTP2. */
  protocolVersion?: string;
  /** The IP address type. The default value is ipv4. */
  ipAddressType?: IpAddressTypeElasticLoadBalancingTargetGroupsApi;
  /**
   * The port on which the target control agent and application load balancer exchange management
   * traffic for the target optimizer feature.
   */
  targetControlPort?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetGroupSchema: Schema<TargetGroup> = s.object<TargetGroup>(
  {
    targetGroupArn: s.optional(s.string()),
    targetGroupName: s.optional(s.string()),
    protocol: s.optional(s.lazy(() => protocolTargetGroupSchema)),
    port: s.optional(s.int()),
    vpcId: s.optional(s.string()),
    healthCheckProtocol: s.optional(s.lazy(() => healthCheckProtocolTargetGroupSchema)),
    healthCheckPort: s.optional(s.string()),
    healthCheckEnabled: s.optional(s.boolean()),
    healthCheckIntervalSeconds: s.optional(s.int()),
    healthCheckTimeoutSeconds: s.optional(s.int()),
    healthyThresholdCount: s.optional(s.int()),
    unhealthyThresholdCount: s.optional(s.int()),
    healthCheckPath: s.optional(s.string()),
    matcher: s.optional(s.lazy(() => matcherSchema)),
    loadBalancerArns: s.optional(s.array(s.string())),
    targetType: s.optional(s.lazy(() => targetTypeTargetGroupSchema)),
    protocolVersion: s.optional(s.string()),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeElasticLoadBalancingTargetGroupsApiSchema)),
    targetControlPort: s.optional(s.int()),
    _keysMap: {
      targetGroupArn: "TargetGroupArn",
      targetGroupName: "TargetGroupName",
      protocol: "Protocol",
      port: "Port",
      vpcId: "VpcId",
      healthCheckProtocol: "HealthCheckProtocol",
      healthCheckPort: "HealthCheckPort",
      healthCheckEnabled: "HealthCheckEnabled",
      healthCheckIntervalSeconds: "HealthCheckIntervalSeconds",
      healthCheckTimeoutSeconds: "HealthCheckTimeoutSeconds",
      healthyThresholdCount: "HealthyThresholdCount",
      unhealthyThresholdCount: "UnhealthyThresholdCount",
      healthCheckPath: "HealthCheckPath",
      matcher: "Matcher",
      loadBalancerArns: "LoadBalancerArns",
      targetType: "TargetType",
      protocolVersion: "ProtocolVersion",
      ipAddressType: "IpAddressType",
      targetControlPort: "TargetControlPort",
    },
  },
  { additionalProperties: s.json() },
);
