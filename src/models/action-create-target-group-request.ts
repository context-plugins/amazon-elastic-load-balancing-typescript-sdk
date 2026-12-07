import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthCheckProtocolSchema, type HealthCheckProtocol } from "./health-check-protocol.js";
import {
  ipAddressTypeElasticLoadBalancingTargetGroupsApiSchema,
  type IpAddressTypeElasticLoadBalancingTargetGroupsApi,
} from "./ip-address-type-elastic-load-balancing-target-groups-api.js";
import { matcherSchema, type Matcher } from "./matcher.js";
import {
  protocolElasticLoadBalancingTargetGroupsApiSchema,
  type ProtocolElasticLoadBalancingTargetGroupsApi,
} from "./protocol-elastic-load-balancing-target-groups-api.js";
import { tagSchema, type Tag } from "./tag.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type ActionCreateTargetGroupRequest = {
  /** @default "CreateTargetGroup" */
  action?: "CreateTargetGroup";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /**
   * The name of the target group. This name must be unique per region per account, can have a
   * maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not
   * begin or end with a hyphen.
   */
  name: string;
  /**
   * The protocol to use for routing traffic to the targets. For Application Load Balancers, the
   * supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are
   * TCP, TLS, UDP, TCP_UDP, QUIC, or TCP_QUIC. For Gateway Load Balancers, the supported protocol
   * is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. A TCP_QUIC
   * listener must be associated with a TCP_QUIC target group. If the target is a Lambda function,
   * this parameter does not apply.
   */
  protocol?: ProtocolElasticLoadBalancingTargetGroupsApi;
  /**
   * [HTTP/HTTPS protocol] The protocol version. Specify GRPC to send requests to targets using
   * gRPC. Specify HTTP2 to send requests to targets using HTTP/2. The default is HTTP1, which sends
   * requests to targets using HTTP/1.1.
   */
  protocolVersion?: string;
  /**
   * The port on which the targets receive traffic. This port is used unless you specify a port
   * override when registering the target. If the target is a Lambda function, this parameter does
   * not apply. If the protocol is GENEVE, the supported port is 6081.
   */
  port?: number;
  /**
   * The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this
   * parameter does not apply. Otherwise, this parameter is required.
   */
  vpcId?: string;
  /**
   * The protocol the load balancer uses when performing health checks on targets. For Application
   * Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the
   * default is TCP. The TCP protocol is not supported for health checks if the protocol of the
   * target group is HTTP or HTTPS. The GENEVE, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC protocols are
   * not supported for health checks.
   */
  healthCheckProtocol?: HealthCheckProtocol;
  /**
   * The port the load balancer uses when performing health checks on targets. If the protocol is
   * HTTP, HTTPS, TCP, TLS, UDP, TCP_UDP, QUIC, or TCP_QUIC the default is traffic-port, which is
   * the port on which each target receives traffic from the load balancer. If the protocol is
   * GENEVE, the default is port 80.
   */
  healthCheckPort?: string;
  /**
   * Indicates whether health checks are enabled. If the target type is lambda, health checks are
   * disabled by default but can be enabled. If the target type is instance, ip, or alb, health
   * checks are always enabled and can't be disabled.
   */
  healthCheckEnabled?: boolean;
  /**
   * [HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2
   * protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom
   * health check method with the format /package.service/method. The default is /Amazon Web
   * Services.ALB/healthcheck.
   */
  healthCheckPath?: string;
  /**
   * The approximate amount of time, in seconds, between health checks of an individual target. The
   * range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, QUIC, TCP_QUIC, HTTP or
   * HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10
   * seconds. If the target type is lambda, the default is 35 seconds.
   */
  healthCheckIntervalSeconds?: number;
  /**
   * The amount of time, in seconds, during which no response from a target means a failed health
   * check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6
   * seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For
   * target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is
   * lambda, the default is 30 seconds.
   */
  healthCheckTimeoutSeconds?: number;
  /**
   * The number of consecutive health check successes required before considering a target healthy.
   * The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the
   * default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type
   * is lambda, the default is 5.
   */
  healthyThresholdCount?: number;
  /**
   * The number of consecutive health check failures required before considering a target unhealthy.
   * The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, QUIC, TCP_QUIC, HTTP
   * or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If
   * the target type is lambda, the default is 5.
   */
  unhealthyThresholdCount?: number;
  matcher?: Matcher;
  /**
   * The type of target that you must specify when registering targets with this target group. You
   * can't specify targets for a target group using more than one target type. instance - Register
   * targets by instance ID. This is the default value. ip - Register targets by IP address. You can
   * specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group,
   * the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range
   * (100.64.0.0/10). You can't specify publicly routable IP addresses. lambda - Register a single
   * Lambda function as a target. alb - R
   */
  targetType?: TargetType;
  /** The tags to assign to the target group. */
  tags?: Tag[];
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

export const actionCreateTargetGroupRequestSchema: Schema<ActionCreateTargetGroupRequest> =
  s.object<ActionCreateTargetGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateTargetGroup"), "CreateTargetGroup"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      name: s.string(),
      protocol: s.optional(s.lazy(() => protocolElasticLoadBalancingTargetGroupsApiSchema)),
      protocolVersion: s.optional(s.string()),
      port: s.optional(s.int()),
      vpcId: s.optional(s.string()),
      healthCheckProtocol: s.optional(s.lazy(() => healthCheckProtocolSchema)),
      healthCheckPort: s.optional(s.string()),
      healthCheckEnabled: s.optional(s.boolean()),
      healthCheckPath: s.optional(s.string()),
      healthCheckIntervalSeconds: s.optional(s.int()),
      healthCheckTimeoutSeconds: s.optional(s.int()),
      healthyThresholdCount: s.optional(s.int()),
      unhealthyThresholdCount: s.optional(s.int()),
      matcher: s.optional(s.lazy(() => matcherSchema)),
      targetType: s.optional(s.lazy(() => targetTypeSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeElasticLoadBalancingTargetGroupsApiSchema)),
      targetControlPort: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        protocol: "Protocol",
        protocolVersion: "ProtocolVersion",
        port: "Port",
        vpcId: "VpcId",
        healthCheckProtocol: "HealthCheckProtocol",
        healthCheckPort: "HealthCheckPort",
        healthCheckEnabled: "HealthCheckEnabled",
        healthCheckPath: "HealthCheckPath",
        healthCheckIntervalSeconds: "HealthCheckIntervalSeconds",
        healthCheckTimeoutSeconds: "HealthCheckTimeoutSeconds",
        healthyThresholdCount: "HealthyThresholdCount",
        unhealthyThresholdCount: "UnhealthyThresholdCount",
        matcher: "Matcher",
        targetType: "TargetType",
        tags: "Tags",
        ipAddressType: "IpAddressType",
        targetControlPort: "TargetControlPort",
      },
    },
    { additionalProperties: s.json() },
  );
